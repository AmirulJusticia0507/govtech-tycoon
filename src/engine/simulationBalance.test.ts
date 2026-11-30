import { describe, expect, it } from 'vitest'
import { processTick } from './tickProcessor'
import type { GameState } from '../types/game'

function createState(): GameState {
  return {
    day: 1, hour: 0, speed: 1, satisfaction: 90, totalRequests: 0, errorRate: 0, seed: 4217,
    staffCount: 4, networkLevel: 1, techUnlocks: [], budget: { balance: 18_450_000_000, dailyOperatingCost: 186_000_000, quarterlyBaseBudget: 7_500_000_000, lastDailyNet: 0 },
    servers: [{ id: 'dc-1', name: 'DC', location: 'Jakarta', capacityRps: 820, currentLoad: 0, health: 98, securityLevel: 92, powerUsageKw: 24.8 }],
    services: [{ id: 'dukcapil', regionId: 'dki', name: 'Kependudukan', acronym: 'DUK', category: 'Identitas', demandRps: 148, satisfactionScore: 94, isDigitized: true, isIntegrated: true, status: 'online' }],
    incidents: [], trafficHistory: [], satisfactionHistory: [], log: [],
  }
}

describe('simulation balance', () => {
  it('completes three quarters without invalid state', () => {
    let state = createState()
    for (let tick = 0; tick < 90 * 24 * 3; tick += 1) {
      const result = processTick(state)
      state = {
        day: result.day, hour: result.hour, speed: state.speed, satisfaction: result.satisfaction,
        totalRequests: result.totalRequests, errorRate: result.errorRate, seed: result.seed,
        staffCount: state.staffCount, networkLevel: state.networkLevel, techUnlocks: state.techUnlocks,
        budget: { balance: result.budgetBalance, dailyOperatingCost: state.budget.dailyOperatingCost, quarterlyBaseBudget: state.budget.quarterlyBaseBudget, lastDailyNet: result.lastDailyNet },
        servers: result.servers, services: result.services, incidents: result.incidents,
        trafficHistory: state.trafficHistory, satisfactionHistory: state.satisfactionHistory, log: state.log,
      }
      expect(Number.isFinite(result.satisfaction)).toBe(true)
      expect(result.satisfaction).toBeGreaterThanOrEqual(0)
      expect(result.satisfaction).toBeLessThanOrEqual(100)
      expect(Number.isFinite(result.budgetBalance)).toBe(true)
      expect(result.errorRate).toBeGreaterThanOrEqual(0)
    }
    expect(state.day).toBe(271)
  })
})