import { describe, expect, it } from 'vitest'
import {
  advanceDay,
  advanceHour,
  applyDailyOperatingCost,
  applyQuarterlyBudget,
  calculateDailyNet,
  calculateQuarterlyDisbursement,
  isQuarterClosed,
} from './economyCalculator'

describe('economyCalculator', () => {
  it('calculates daily net as negative operating cost', () => {
    expect(calculateDailyNet(186_000_000)).toBe(-186_000_000)
  })

  it('applies daily operating cost to balance', () => {
    expect(applyDailyOperatingCost(10_000_000_000, 186_000_000)).toBe(9_814_000_000)
  })

  it('calculates quarterly disbursement with satisfaction multiplier', () => {
    expect(calculateQuarterlyDisbursement(7_500_000_000, 92)).toBe(7_500_000_000 * (0.5 + 92 / 100))
  })

  it('clamps satisfaction for quarterly disbursement', () => {
    expect(calculateQuarterlyDisbursement(1_000, 150)).toBe(1_000 * 1.5)
    expect(calculateQuarterlyDisbursement(1_000, -10)).toBe(1_000 * 0.5)
  })

  it('applies quarterly budget to balance', () => {
    expect(applyQuarterlyBudget(1_000, 1_000, 100)).toBe(2_500)
  })

  it('advances hour and detects day rollover', () => {
    expect(advanceHour(23)).toEqual({ hour: 0, dayRolledOver: true })
    expect(advanceHour(8)).toEqual({ hour: 9, dayRolledOver: false })
  })

  it('advances day only on rollover', () => {
    expect(advanceDay(18, true)).toBe(19)
    expect(advanceDay(18, false)).toBe(18)
  })

  it('detects quarter boundary', () => {
    expect(isQuarterClosed(90, 89)).toBe(true)
    expect(isQuarterClosed(90, 90)).toBe(false)
    expect(isQuarterClosed(91, 90)).toBe(false)
  })
})