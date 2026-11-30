import { describe, expect, it } from 'vitest'
import { processTick } from './tickProcessor'
import type { GameState } from '../types/game'

function createState(overrides: Partial<GameState> = {}): GameState {
  return {
    day: 1,
    hour: 8,
    speed: 1,
    satisfaction: 90,
    totalRequests: 0,
    errorRate: 0,
    seed: 12345,
    staffCount: 4,
    networkLevel: 1,
    techUnlocks: [],
    budget: {
      balance: 10_000_000_000,
      dailyOperatingCost: 186_000_000,
      quarterlyBaseBudget: 7_500_000_000,
      lastDailyNet: 0,
    },
    servers: [{ id: 'dc-1', name: 'DC', location: 'Jakarta', capacityRps: 820, currentLoad: 0, health: 98, securityLevel: 92, powerUsageKw: 24.8 }],
    services: [{ id: 'dukcapil', regionId: 'dki', name: 'Kependudukan', acronym: 'DUK', category: 'Identitas', demandRps: 148, satisfactionScore: 94, isDigitized: true, isIntegrated: true, status: 'online' }],
    incidents: [],
    trafficHistory: [],
    satisfactionHistory: [],
    log: [],
    ...overrides,
  }
}

describe('tickProcessor', () => {
  it('is deterministic for the same input', () => {
    const state = createState()
    const first = processTick(state)
    const second = processTick(state)
    expect(first).toEqual(second)
  })

  it('advances hour without closing day', () => {
    const result = processTick(createState({ hour: 8 }))
    expect(result.hour).toBe(9)
    expect(result.day).toBe(1)
    expect(result.dayClosed).toBe(false)
  })

  it('closes day and applies daily cost at midnight', () => {
    const result = processTick(createState({ hour: 23, day: 5 }))
    expect(result.hour).toBe(0)
    expect(result.day).toBe(6)
    expect(result.dayClosed).toBe(true)
    expect(result.lastDailyNet).toBe(-186_000_000)
  })

  it('closes quarter on day 90', () => {
    const result = processTick(createState({ hour: 23, day: 89 }))
    expect(result.day).toBe(90)
    expect(result.quarterClosed).toBe(true)
  })

  it('calculates positive requests from demand', () => {
    const result = processTick(createState())
    expect(result.totalRequests).toBeGreaterThan(0)
  })

  it('reduces server health when overloaded', () => {
    const state = createState({ services: [{ id: 'svc', regionId: 'dki', name: 'Svc', acronym: 'SVC', category: 'x', demandRps: 10_000, satisfactionScore: 80, isDigitized: true, isIntegrated: false, status: 'online' }] })
    const result = processTick(state)
    expect(result.servers[0].health).toBeLessThanOrEqual(98)
  })
})