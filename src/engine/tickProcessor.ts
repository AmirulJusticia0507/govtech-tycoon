import type { AgencyService, GameState, IncidentEvent, ServerNode } from '../types/game'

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

function nextRandom(seed: number): { seed: number; value: number } {
  const nextSeed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return { seed: nextSeed, value: nextSeed / 4294967296 }
}

export function processTick(state: GameState): TickResult {
  const hour = (state.hour + 1) % 24
  const day = state.day + (hour === 0 ? 1 : 0)
  const peak = hour >= 8 && hour <= 17 ? 1.45 : hour >= 18 && hour <= 21 ? 1.15 : 0.55
  const totalRequests = Math.round(state.services.reduce((sum, service) => sum + service.demandRps * peak * (service.isIntegrated ? 1 : 1.35), 0))
  const activeCapacity = state.servers.reduce((sum, server) => sum + server.capacityRps, 0)
  const utilization = activeCapacity > 0 ? totalRequests / activeCapacity : 1
  const errorRate = Math.min(100, Math.max(0, (utilization - 0.72) * 68 + state.incidents.reduce((sum, incident) => sum + (incident.severity === 'critical' ? 8 : incident.severity === 'medium' ? 3 : 1), 0)))
  const services = state.services.map((service) => ({
    ...service,
    satisfactionScore: Math.max(0, Math.min(100, Math.round(100 - errorRate * 1.5 + (service.isIntegrated ? 6 : 0)))),
    status: (errorRate > 30 ? 'critical' : errorRate > 12 ? 'warning' : 'online') as AgencyService['status'],
  }))
  const servers = state.servers.map((server) => ({
    ...server,
    currentLoad: Math.max(0, Math.min(100, Math.round(utilization * 100))),
    health: Math.max(20, Math.min(100, server.health - (utilization > 1 ? 0.25 : 0) + (utilization < 0.7 ? 0.03 : 0))),
  }))
  const incidents = state.incidents.map((incident) => ({ ...incident, timeRemainingTicks: incident.timeRemainingTicks - 1 })).filter((incident) => incident.timeRemainingTicks > 0)
  let seed = state.seed
  let newIncident: IncidentEvent | undefined
  if (incidents.length === 0 && errorRate > 25) {
    const random = nextRandom(seed)
    seed = random.seed
    if (random.value > 0.72) newIncident = { id: `incident-${day}-${hour}`, title: 'Lonjakan trafik layanan', description: 'Antrean permintaan warga meningkat di atas ambang operasional.', severity: 'medium', timeRemainingTicks: 8, impactPerTick: 0.8 }
  }
  const quarterClosed = day !== state.day && day % 90 === 0
  const satisfaction = Math.max(0, Math.min(100, Math.round(services.reduce((sum, service) => sum + service.satisfactionScore, 0) / services.length - incidents.reduce((sum, incident) => sum + incident.impactPerTick, 0))))
  const dailyNet = day !== state.day ? -state.budget.dailyOperatingCost : state.budget.lastDailyNet
  let budgetBalance = state.budget.balance + (day !== state.day ? dailyNet : 0)
  if (quarterClosed) budgetBalance += state.budget.quarterlyBaseBudget * (0.5 + satisfaction / 100)

  return {
    day, hour, satisfaction, totalRequests, errorRate, seed, budgetBalance,
    lastDailyNet: day !== state.day ? dailyNet : state.budget.lastDailyNet,
    servers, services, incidents: newIncident ? [...incidents, newIncident] : incidents,
    ...(newIncident ? { newIncident } : {}), dayClosed: day !== state.day, quarterClosed,
  }
}
