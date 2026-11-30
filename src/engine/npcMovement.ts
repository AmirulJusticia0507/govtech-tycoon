import type { AdministrativeArea, CivicEvent, NpcAgent } from '../types/game'

export interface NpcMovementResult {
  agents: NpcAgent[]
  seed: number
}

export interface NpcWorld {
  byCode: Map<string, AdministrativeArea>
  villages: AdministrativeArea[]
  childrenByCode: Map<string, AdministrativeArea[]>
}

export function createNpcWorld(areas: AdministrativeArea[]): NpcWorld {
  const childrenByCode = new Map<string, AdministrativeArea[]>()
  for (const area of areas) if (area.parentCode) childrenByCode.set(area.parentCode, [...(childrenByCode.get(area.parentCode) ?? []), area])
  return { byCode: new Map(areas.map((area) => [area.code, area])), villages: areas.filter((area) => area.level === 'village'), childrenByCode }
}

function descendantVillages(areaCode: string, world: NpcWorld): AdministrativeArea[] {
  const result: AdministrativeArea[] = []
  const stack = [areaCode]
  while (stack.length) {
    const code = stack.pop()
    if (!code) continue
    const area = world.byCode.get(code)
    if (area?.level === 'village') result.push(area)
    else stack.push(...(world.childrenByCode.get(code) ?? []).map((child) => child.code))
  }
  return result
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
  const { byCode } = world
  const villages = descendantVillages('ID', world)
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
      role: (['pegawai', 'pedagang', 'pelajar', 'warga'] as const)[index % 4],
      activity: 'rumah',
      currentAreaCode: current.code,
      destinationCode: target.code,
      route: buildRoute(current.code, target.code, byCode),
      x: current.x,
      y: current.y,
    })
  }

  return { agents, seed: nextSeed }
}

export function createLocalNpcAgents(world: NpcWorld, seed: number, scopeCode: string, count = 24): NpcMovementResult {
  const villages = descendantVillages(scopeCode, world)
  if (villages.length === 0) return { agents: [], seed }
  let nextSeed = seed
  const agents: NpcAgent[] = []
  for (let index = 0; index < count; index += 1) {
    const start = randomIndex(nextSeed, villages.length)
    nextSeed = start.seed
    let destination = randomIndex(nextSeed, villages.length)
    nextSeed = destination.seed
    if (villages.length > 1 && destination.index === start.index) destination = { seed: nextSeed, index: (destination.index + 1) % villages.length }
    const current = villages[start.index]
    const target = villages[destination.index]
    agents.push({
      id: `npc-${index + 1}`, role: (['pegawai', 'pedagang', 'pelajar', 'warga'] as const)[index % 4], activity: 'rumah',
      currentAreaCode: current.code, destinationCode: target.code, route: buildRoute(current.code, target.code, world.byCode), x: current.x, y: current.y,
    })
  }
  return { agents, seed: nextSeed }
}

export function advanceNpcAgents(agents: NpcAgent[], world: NpcWorld, seed: number, hour: number, scopeCode: string): NpcMovementResult {
  const { byCode } = world
  const scopedVillages = descendantVillages(scopeCode, world)
  const villages = scopedVillages.length > 0 ? scopedVillages : descendantVillages('ID', world)
  if (byCode.size === 0 || villages.length === 0) return { agents, seed }
  let nextSeed = seed
  const groups = new Map<string, AdministrativeArea[]>()
  for (const village of villages) {
    const parentCode = village.parentCode ?? village.code
    groups.set(parentCode, [...(groups.get(parentCode) ?? []), village])
  }
  const nextAgents = agents.map((agent) => {
    let route = agent.route
    let destinationCode = agent.destinationCode
    const localAgent = isWithin(agent.currentAreaCode, scopeCode, byCode)
    if ((!localAgent && scopedVillages.length > 0) || route.length === 0 || !byCode.has(destinationCode) || !isWithin(destinationCode, scopeCode, byCode)) {
      const targetGroup = agent.role === 'pegawai' ? 0 : agent.role === 'pedagang' ? 1 : agent.role === 'pelajar' ? 2 : 3
      const candidates = [...groups.values()].filter((group) => group[0]?.code !== agent.currentAreaCode && (targetGroup === 0 || targetGroup === 1 || targetGroup === 2 || targetGroup === 3))
      const destination = randomIndex(nextSeed, candidates.length ? candidates.length : villages.length)
      nextSeed = destination.seed
      const group = candidates[destination.index]
      const target = group?.[destination.index % (group?.length ?? 1)] ?? villages[destination.index]
      destinationCode = target?.code ?? agent.destinationCode
      const origin = localAgent ? agent.currentAreaCode : target?.code ?? agent.currentAreaCode
      route = buildRoute(origin, destinationCode, byCode)
      if (!localAgent) return { ...agent, currentAreaCode: origin, destinationCode, route, x: target?.x ?? agent.x, y: target?.y ?? agent.y }
    }
    const nextCode = route[0] === agent.currentAreaCode ? route[1] : route[0]
    let nextArea = nextCode ? byCode.get(nextCode) : undefined
    if (nextArea && !isWithin(nextArea.code, scopeCode, byCode)) nextArea = byCode.get(agent.currentAreaCode)
    if (!nextArea) return { ...agent, route: [], destinationCode }
    const remainingRoute = route.slice(route[0] === agent.currentAreaCode ? 2 : 1)
    const reachedDestination = nextArea.code === destinationCode
    if (reachedDestination) {
      let destination = randomIndex(nextSeed, villages.length)
      nextSeed = destination.seed
      if (villages.length > 1 && villages[destination.index].code === nextArea.code) destination = { seed: nextSeed, index: (destination.index + 1) % villages.length }
      const group = [...groups.values()][destination.index % Math.max(groups.size, 1)]
      const target = group?.[destination.index % (group.length || 1)] ?? villages[destination.index]
      destinationCode = target?.code ?? destinationCode
      route = buildRoute(nextArea.code, destinationCode, byCode)
    } else route = remainingRoute
    const activity = (hour >= 7 && hour < 17 ? agent.role === 'pelajar' ? 'sekolah' : agent.role === 'pedagang' ? 'pasar' : agent.role === 'pegawai' ? 'kerja' : 'layanan publik'
      : hour >= 17 && hour < 21 ? 'pasar' : 'rumah') as NpcAgent['activity']
    return { ...agent, activity, currentAreaCode: nextArea.code, destinationCode, route, x: nextArea.x, y: nextArea.y }
  })
  return { agents: nextAgents, seed: nextSeed }
}

function isWithin(code: string, scopeCode: string, byCode: Map<string, AdministrativeArea>): boolean {
  let area = byCode.get(code)
  while (area) {
    if (area.code === scopeCode) return true
    area = area.parentCode ? byCode.get(area.parentCode) : undefined
  }
  return false
}

export function nextCivicEvent(day: number, scopeCode: string, seed: number, byCode: Map<string, AdministrativeArea>): { event?: CivicEvent; seed: number } {
  const roll = randomIndex(seed, 100)
  if (day % 30 !== 0 || roll.index > 34) return { seed: roll.seed }
  const area = byCode.get(scopeCode)
  if (!area || area.level === 'country' || area.level === 'province') return { seed: roll.seed }
  const election = day % 120 === 0
  return {
    seed: roll.seed,
    event: {
      id: `civic-${scopeCode}-${day}`,
      kind: election ? 'pemilihan' : 'demonstrasi',
      title: election ? `Pemilihan daerah: ${area.name}` : `Aksi warga di ${area.name}`,
      description: election ? 'Pemilihan simulasi berlangsung. Jaga akses informasi, layanan administrasi, dan proses yang transparan.' : 'Warga menyampaikan aspirasi tentang layanan dasar. Dialog dan tindak lanjut memengaruhi kepuasan wilayah.',
      areaCode: scopeCode,
      day,
      resolved: false,
    },
  }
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
