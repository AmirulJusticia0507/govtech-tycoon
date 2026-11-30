import type { AdministrativeArea, NpcAgent } from '../types/game'

export interface NpcMovementResult {
  agents: NpcAgent[]
  seed: number
}

export interface NpcWorld {
  byCode: Map<string, AdministrativeArea>
  villages: AdministrativeArea[]
}

export function createNpcWorld(areas: AdministrativeArea[]): NpcWorld {
  return { byCode: new Map(areas.map((area) => [area.code, area])), villages: areas.filter((area) => area.level === 'village') }
}

function randomIndex(seed: number, length: number): { seed: number; index: number } {
  const nextSeed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return { seed: nextSeed, index: length > 0 ? Math.floor((nextSeed / 4294967296) * length) : 0 }
}

function buildRoute(startCode: string, destinationCode: string, byCode: Map<string, AdministrativeArea>): string[] {
  const startAncestors: string[] = []
  let cursor = byCode.get(startCode)
  while (cursor) {
    startAncestors.push(cursor.code)
    cursor = cursor.parentCode ? byCode.get(cursor.parentCode) : undefined
  }
  const destinationAncestors: string[] = []
  cursor = byCode.get(destinationCode)
  while (cursor) {
    destinationAncestors.push(cursor.code)
    cursor = cursor.parentCode ? byCode.get(cursor.parentCode) : undefined
  }
  const destinationSet = new Set(destinationAncestors)
  const commonAncestor = startAncestors.find((code) => destinationSet.has(code))
  if (!commonAncestor) return []
  const startPath = startAncestors.slice(0, startAncestors.indexOf(commonAncestor))
  const downPath = destinationAncestors.slice(0, destinationAncestors.indexOf(commonAncestor)).reverse()
  return [...startPath, commonAncestor, ...downPath]
}

export function createNpcAgents(world: NpcWorld, seed: number, count = 24): NpcMovementResult {
  const { villages, byCode } = world
  if (villages.length === 0) return { agents: [], seed }
  let nextSeed = seed
  const agents: NpcAgent[] = []

  for (let index = 0; index < count; index += 1) {
    const start = randomIndex(nextSeed, villages.length)
    nextSeed = start.seed
    let destination = randomIndex(nextSeed, villages.length)
    nextSeed = destination.seed
    if (villages.length > 1 && villages[destination.index].code === villages[start.index].code) {
      destination = { seed: nextSeed, index: (destination.index + 1) % villages.length }
    }
    const current = villages[start.index]
    const target = villages[destination.index]
    agents.push({
      id: `npc-${index + 1}`,
      currentAreaCode: current.code,
      destinationCode: target.code,
      route: buildRoute(current.code, target.code, byCode),
      x: current.x,
      y: current.y,
    })
  }

  return { agents, seed: nextSeed }
}

export function advanceNpcAgents(agents: NpcAgent[], world: NpcWorld, seed: number): NpcMovementResult {
  const { byCode, villages } = world
  if (byCode.size === 0 || villages.length === 0) return { agents, seed }
  let nextSeed = seed
  const nextAgents = agents.map((agent) => {
    let route = agent.route
    let destinationCode = agent.destinationCode
    if (route.length === 0) {
      const destination = randomIndex(nextSeed, villages.length)
      nextSeed = destination.seed
      destinationCode = villages[destination.index]?.code ?? agent.destinationCode
      route = buildRoute(agent.currentAreaCode, destinationCode, byCode)
    }
    const nextCode = route[0] === agent.currentAreaCode ? route[1] : route[0]
    const nextArea = nextCode ? byCode.get(nextCode) : undefined
    if (!nextArea) return { ...agent, route: [], destinationCode }
    const remainingRoute = route.slice(route[0] === agent.currentAreaCode ? 2 : 1)
    const reachedDestination = nextArea.code === destinationCode
    if (reachedDestination) {
      let destination = randomIndex(nextSeed, villages.length)
      nextSeed = destination.seed
      if (villages.length > 1 && villages[destination.index].code === nextArea.code) destination = { seed: nextSeed, index: (destination.index + 1) % villages.length }
      destinationCode = villages[destination.index]?.code ?? destinationCode
      route = buildRoute(nextArea.code, destinationCode, byCode)
    } else route = remainingRoute
    return { ...agent, currentAreaCode: nextArea.code, destinationCode, route, x: nextArea.x, y: nextArea.y }
  })
  return { agents: nextAgents, seed: nextSeed }
}

export function findAreaBreadcrumb(areaCode: string, byCode: Map<string, AdministrativeArea>): AdministrativeArea[] {
  const path: AdministrativeArea[] = []
  let area = byCode.get(areaCode)
  while (area) {
    path.unshift(area)
    area = area.parentCode ? byCode.get(area.parentCode) : undefined
  }
  return path
}
