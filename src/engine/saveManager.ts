import type { GameState } from '../types/game'

export const SAVE_VERSION = 'save_v1'
export const SAVE_STORAGE_KEY = 'govtech-tycoon-save'

export interface SaveGame {
  version: string
  savedAt: number
  state: Pick<GameState,
    'day' | 'hour' | 'satisfaction' | 'totalRequests' | 'errorRate' | 'seed' |
    'staffCount' | 'networkLevel' | 'techUnlocks' | 'budget' | 'servers' |
    'services' | 'incidents' | 'trafficHistory' | 'satisfactionHistory' | 'log'>
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

export function validateSaveGame(value: unknown): value is SaveGame {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  if (record.version !== SAVE_VERSION) return false
  if (!isNumber(record.savedAt)) return false
  if (!record.state || typeof record.state !== 'object') return false
  const state = record.state as Record<string, unknown>
  if (!isNumber(state.day) || !isNumber(state.hour)) return false
  if (!isNumber(state.satisfaction) || !isNumber(state.totalRequests) || !isNumber(state.errorRate) || !isNumber(state.seed)) return false
  if (!isNumber(state.staffCount) || !isNumber(state.networkLevel)) return false
  if (!Array.isArray(state.techUnlocks)) return false
  if (!state.budget || typeof state.budget !== 'object') return false
  if (!Array.isArray(state.servers) || !Array.isArray(state.services) || !Array.isArray(state.incidents)) return false
  if (!Array.isArray(state.trafficHistory) || !Array.isArray(state.satisfactionHistory) || !Array.isArray(state.log)) return false
  return true
}

export function createSaveGame(state: GameState): SaveGame {
  return {
    version: SAVE_VERSION,
    savedAt: Date.now(),
    state: {
      day: state.day,
      hour: state.hour,
      satisfaction: state.satisfaction,
      totalRequests: state.totalRequests,
      errorRate: state.errorRate,
      seed: state.seed,
      staffCount: state.staffCount,
      networkLevel: state.networkLevel,
      techUnlocks: [...state.techUnlocks],
      budget: { ...state.budget },
      servers: state.servers.map((server) => ({ ...server })),
      services: state.services.map((service) => ({ ...service })),
      incidents: state.incidents.map((incident) => ({ ...incident })),
      trafficHistory: [...state.trafficHistory],
      satisfactionHistory: [...state.satisfactionHistory],
      log: state.log.map((entry) => ({ ...entry })),
    },
  }
}

export function serializeSaveGame(save: SaveGame): string {
  return JSON.stringify(save)
}

export function parseSaveGame(text: string): SaveGame | null {
  try {
    const parsed: unknown = JSON.parse(text)
    return validateSaveGame(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveToLocalStorage(save: SaveGame): void {
  localStorage.setItem(SAVE_STORAGE_KEY, serializeSaveGame(save))
}

export function loadFromLocalStorage(): SaveGame | null {
  const text = localStorage.getItem(SAVE_STORAGE_KEY)
  if (!text) return null
  return parseSaveGame(text)
}