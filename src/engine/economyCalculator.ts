export interface BudgetPeriodInput {
  balance: number
  dailyOperatingCost: number
  quarterlyBaseBudget: number
  satisfaction: number
}

export function calculateDailyNet(dailyOperatingCost: number): number {
  return -dailyOperatingCost
}

export function applyDailyOperatingCost(balance: number, dailyOperatingCost: number): number {
  return balance + calculateDailyNet(dailyOperatingCost)
}

export function calculateQuarterlyDisbursement(quarterlyBaseBudget: number, satisfaction: number): number {
  const normalizedSatisfaction = Math.max(0, Math.min(100, satisfaction))
  return quarterlyBaseBudget * (0.5 + normalizedSatisfaction / 100)
}

export function applyQuarterlyBudget(balance: number, quarterlyBaseBudget: number, satisfaction: number): number {
  return balance + calculateQuarterlyDisbursement(quarterlyBaseBudget, satisfaction)
}

export function advanceHour(hour: number): { hour: number; dayRolledOver: boolean } {
  const nextHour = (hour + 1) % 24
  return {
    hour: nextHour,
    dayRolledOver: nextHour === 0,
  }
}

export function advanceDay(day: number, dayRolledOver: boolean): number {
  return dayRolledOver ? day + 1 : day
}

export function isQuarterClosed(day: number, previousDay: number): boolean {
  return day !== previousDay && day % 90 === 0
}