import type { AgencyService, GameState, IncidentEvent, ServerNode } from '../types/game'
import { nextRandom as rngNextRandom } from './rng'
import { pickIncident } from './incidentCatalog'
import {
  advanceDay,
  advanceHour,
  applyDailyOperatingCost,
  applyQuarterlyBudget,
  isQuarterClosed,
} from './economyCalculator'

export interface TickResult {
  day: number
  hour: number
  satisfaction: number
  totalRequests: number
  errorRate: number
  seed: number
  budgetBalance: number
  lastDailyNet: number
  servers: ServerNode[]
  services: AgencyService[]
  incidents: IncidentEvent[]
  newIncident?: IncidentEvent
  dayClosed: boolean
  quarterClosed: boolean
}

export { rngNextRandom as nextRandom }

export function processTick(state: GameState): TickResult {
  const { hour, dayRolledOver } = advanceHour(state.hour)
  const day = advanceDay(state.day, dayRolledOver)
  const peak = hour >= 8 && hour <= 17 ? 1.45 : hour >= 18 && hour <= 21 ? 1.15 : 0.55
  const integrationOverhead = state.techUnlocks?.includes('data-hub') ? 1.2 : 1.35
  const totalRequests = Math.round(state.services.reduce((sum, service) => sum + service.demandRps * peak * (service.isIntegrated ? 1 : integrationOverhead), 0))
  const networkLevel = state.networkLevel ?? 1
  const capacityMultiplier = 1 + (networkLevel - 1) * 0.1
  const activeCapacity = state.servers.reduce((sum, server) => sum + server.capacityRps, 0) * capacityMultiplier
  const utilization = activeCapacity > 0 ? totalRequests / activeCapacity : 1
  const errorRate = Math.min(100, Math.max(0, (utilization - 0.72) * 68 + state.incidents.reduce((sum, incident) => sum + (incident.severity === 'critical' ? 8 : incident.severity === 'medium' ? 3 : 1), 0)))
  const techBonus = state.techUnlocks?.includes('automation') ? 2 : 0
  const services = state.services.map((service) => ({
    ...service,
    satisfactionScore: Math.max(0, Math.min(100, Math.round(100 - errorRate * 1.5 + (service.isIntegrated ? 6 : 0) + techBonus))),
    status: (errorRate > 30 ? 'critical' : errorRate > 12 ? 'warning' : 'online') as AgencyService['status'],
  }))
  const servers = state.servers.map((server) => ({
    ...server,
    currentLoad: Math.max(0, Math.min(100, Math.round(utilization * 100))),
    health: Math.max(20, Math.min(100, server.health - (utilization > 1 ? 0.25 : 0) + (utilization < 0.7 ? 0.03 : 0))),
  }))
  const incidents = state.incidents.map((incident) => ({ ...incident, timeRemainingTicks: incident.timeRemainingTicks - 1 })).filter((incident) => incident.timeRemainingTicks > 0)
  const staffCount = state.staffCount ?? 0
  const incidentMitigation = 1 + staffCount * 0.08
  let seed = state.seed
  let newIncident: IncidentEvent | undefined
  if (incidents.length === 0) {
    const picked = pickIncident(state, seed)
    seed = picked.seed
    newIncident = picked.incident
  }
  const dayClosed = day !== state.day
  const quarterClosed = isQuarterClosed(day, state.day)
  const satisfaction = Math.max(0, Math.min(100, Math.round(services.reduce((sum, service) => sum + service.satisfactionScore, 0) / services.length - incidents.reduce((sum, incident) => sum + incident.impactPerTick / incidentMitigation, 0))))
  const dailyNet = dayClosed ? -state.budget.dailyOperatingCost : state.budget.lastDailyNet
  let budgetBalance = dayClosed ? applyDailyOperatingCost(state.budget.balance, state.budget.dailyOperatingCost) : state.budget.balance
  if (quarterClosed) budgetBalance = applyQuarterlyBudget(budgetBalance, state.budget.quarterlyBaseBudget, satisfaction)

  return {
    day, hour, satisfaction, totalRequests, errorRate, seed, budgetBalance,
    lastDailyNet: dayClosed ? dailyNet : state.budget.lastDailyNet,
    servers, services, incidents: newIncident ? [...incidents, newIncident] : incidents,
    ...(newIncident ? { newIncident } : {}), dayClosed, quarterClosed,
  }
}
