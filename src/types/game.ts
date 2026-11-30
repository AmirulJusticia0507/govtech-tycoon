export type IncidentSeverity = 'low' | 'medium' | 'critical'

export interface ServerNode {
  id: string
  name: string
  location: string
  capacityRps: number
  currentLoad: number
  health: number
  securityLevel: number
  powerUsageKw: number
}

export interface AgencyService {
  id: string
  regionId: string
  name: string
  acronym: string
  category: string
  demandRps: number
  satisfactionScore: number
  isDigitized: boolean
  isIntegrated: boolean
  status: 'online' | 'warning' | 'critical'
}

export interface IncidentEvent {
  id: string
  title: string
  description: string
  severity: IncidentSeverity
  timeRemainingTicks: number
  impactPerTick: number
}

export interface BudgetState {
  balance: number
  dailyOperatingCost: number
  quarterlyBaseBudget: number
  lastDailyNet: number
}

export interface GameState {
  day: number
  hour: number
  speed: 0 | 1 | 2 | 4
  satisfaction: number
  totalRequests: number
  errorRate: number
  seed: number
  staffCount: number
  networkLevel: number
  techUnlocks: string[]
  budget: BudgetState
  servers: ServerNode[]
  services: AgencyService[]
  incidents: IncidentEvent[]
  trafficHistory: number[]
  satisfactionHistory: number[]
  log: ActivityEntry[]
}

export interface ActivityEntry {
  id: number
  time: string
  message: string
  type: 'success' | 'warning' | 'critical' | 'info'
}

export type AuthorityLevel = 'pusat' | 'provinsi' | 'kabupaten' | 'kota'
export type AdministrativeLevel = 'country' | 'province' | 'regency' | 'district' | 'village'

export interface AdministrativeArea {
  code: string
  parentCode: string | null
  name: string
  level: AdministrativeLevel
  type: string
  leaderTitle: string
  leaderName: string
  authority: string[]
  budget: number
  satisfaction: number
  priorityWeight: 1
  x: number
  y: number
}

export interface NpcAgent {
  id: string
  role: 'pegawai' | 'pedagang' | 'pelajar' | 'warga'
  activity: 'rumah' | 'kerja' | 'pasar' | 'sekolah' | 'layanan publik' | 'perjalanan'
  currentAreaCode: string
  destinationCode: string
  route: string[]
  x: number
  y: number
}

export interface CivicEvent {
  id: string
  kind: 'pemilihan' | 'demonstrasi'
  title: string
  description: string
  areaCode: string
  day: number
  resolved: boolean
}

export interface GovernmentRegion {
  id: string
  name: string
  shortName: string
  level: AuthorityLevel
  parentId?: string
  leaderTitle: string
  leaderName: string
  authority: string[]
  budget: number
  satisfaction: number
  status: 'stable' | 'attention' | 'critical'
  x: number
  y: number
}
