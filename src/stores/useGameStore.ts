import { computed, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { processTick } from '../engine/tickProcessor'
import { canRegionPerform } from '../engine/authorityRules'
import { getIncidentChoices } from '../engine/incidentCatalog'
import type { SaveGame } from '../engine/saveManager'
import {
  createSaveGame,
  loadFromLocalStorage,
  parseSaveGame,
  saveToLocalStorage,
} from '../engine/saveManager'
import { parseAdministrativeData } from '../engine/worldData'
import { advanceNpcAgents, createLocalNpcAgents, createNpcAgents, createNpcWorld, findAreaBreadcrumb, nextCivicEvent, type NpcWorld } from '../engine/npcMovement'
import type { ActivityEntry, AdministrativeArea, AgencyService, CivicEvent, GameState, GovernmentRegion, IncidentEvent, NpcAgent, ServerNode } from '../types/game'

const serviceTemplates: AgencyService[] = [
  { id: 'dukcapil', regionId: 'dki', name: 'Kependudukan', acronym: 'DUK', category: 'Identitas warga', demandRps: 148, satisfactionScore: 94, isDigitized: true, isIntegrated: true, status: 'online' },
  { id: 'kesehatan', regionId: 'dki', name: 'Kesehatan', acronym: 'KES', category: 'Layanan kesehatan', demandRps: 126, satisfactionScore: 91, isDigitized: true, isIntegrated: true, status: 'online' },
  { id: 'perizinan', regionId: 'dki', name: 'Perizinan', acronym: 'IZN', category: 'Perizinan usaha', demandRps: 104, satisfactionScore: 87, isDigitized: true, isIntegrated: false, status: 'warning' },
  { id: 'dinsos', regionId: 'dki', name: 'Bantuan Sosial', acronym: 'SOS', category: 'Perlindungan sosial', demandRps: 89, satisfactionScore: 89, isDigitized: true, isIntegrated: false, status: 'online' },
  { id: 'dishub', regionId: 'dki', name: 'Transportasi', acronym: 'TRN', category: 'Mobilitas kota', demandRps: 76, satisfactionScore: 96, isDigitized: true, isIntegrated: true, status: 'online' },
]

const initialServers: ServerNode[] = [
  { id: 'dc-1', name: 'Pusat Data Kota', location: 'Jakarta Selatan  DC-01', capacityRps: 820, currentLoad: 64, health: 98, securityLevel: 92, powerUsageKw: 24.8 },
  { id: 'cloud-1', name: 'GovCloud Cluster', location: 'Zona cloud  ap-southeast-3', capacityRps: 560, currentLoad: 42, health: 100, securityLevel: 96, powerUsageKw: 12.4 },
]

const initialRegions: GovernmentRegion[] = [
  { id: 'pusat', name: 'Pemerintah Pusat', shortName: 'REPUBLIK INDONESIA', level: 'pusat', leaderTitle: 'Presiden', leaderName: 'Pemimpin Nasional', authority: ['Kebijakan nasional', 'Standar data', 'Jaringan antarprovinsi', 'Transfer APBN'], budget: 125_000_000_000, satisfaction: 88, status: 'stable', x: 51, y: 20 },
  { id: 'sumut', name: 'Sumatera Utara', shortName: 'SUMUT', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 18_200_000_000, satisfaction: 87, status: 'stable', x: 23, y: 36 },
  { id: 'sumbar', name: 'Sumatera Barat', shortName: 'SUMBAR', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 12_800_000_000, satisfaction: 91, status: 'stable', x: 22, y: 48 },
  { id: 'dki', name: 'Daerah Khusus Jakarta', shortName: 'JAKARTA', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan perkotaan', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 18_450_000_000, satisfaction: 92, status: 'attention', x: 39, y: 70 },
  { id: 'jabar', name: 'Jawa Barat', shortName: 'JABAR', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 21_700_000_000, satisfaction: 90, status: 'stable', x: 43, y: 72 },
  { id: 'jateng', name: 'Jawa Tengah', shortName: 'JATENG', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 19_100_000_000, satisfaction: 89, status: 'stable', x: 50, y: 73 },
  { id: 'jatim', name: 'Jawa Timur', shortName: 'JATIM', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 20_300_000_000, satisfaction: 86, status: 'attention', x: 57, y: 74 },
  { id: 'bali', name: 'Bali', shortName: 'BALI', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Pariwisata digital', 'Alokasi APBD provinsi'], budget: 9_600_000_000, satisfaction: 94, status: 'stable', x: 65, y: 78 },
  { id: 'kaltim', name: 'Kalimantan Timur', shortName: 'KALTIM', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 16_400_000_000, satisfaction: 88, status: 'stable', x: 57, y: 48 },
  { id: 'sulsel', name: 'Sulawesi Selatan', shortName: 'SULSEL', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 14_700_000_000, satisfaction: 90, status: 'stable', x: 74, y: 59 },
  { id: 'papua', name: 'Papua', shortName: 'PAPUA', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 13_100_000_000, satisfaction: 82, status: 'critical', x: 92, y: 50 },
  { id: 'aceh', name: 'Aceh', shortName: 'ACEH', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Otonomi khusus', 'Layanan provinsi', 'Alokasi APBD provinsi'], budget: 14_200_000_000, satisfaction: 89, status: 'stable', x: 12, y: 24 },
  { id: 'riau', name: 'Riau', shortName: 'RIAU', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 15_300_000_000, satisfaction: 88, status: 'stable', x: 21, y: 41 },
  { id: 'kepri', name: 'Kepulauan Riau', shortName: 'KEPRI', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan kepulauan', 'Konektivitas antarpulau', 'Alokasi APBD provinsi'], budget: 10_100_000_000, satisfaction: 90, status: 'stable', x: 32, y: 37 },
  { id: 'jambi', name: 'Jambi', shortName: 'JAMBI', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 11_400_000_000, satisfaction: 88, status: 'stable', x: 23, y: 50 },
  { id: 'bengkulu', name: 'Bengkulu', shortName: 'BENGKULU', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 9_700_000_000, satisfaction: 86, status: 'attention', x: 26, y: 60 },
  { id: 'sumsel', name: 'Sumatera Selatan', shortName: 'SUMSEL', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 15_100_000_000, satisfaction: 88, status: 'stable', x: 29, y: 57 },
  { id: 'babel', name: 'Kepulauan Bangka Belitung', shortName: 'BABEL', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan kepulauan', 'Konektivitas antarpulau', 'Alokasi APBD provinsi'], budget: 9_800_000_000, satisfaction: 90, status: 'stable', x: 36, y: 55 },
  { id: 'lampung', name: 'Lampung', shortName: 'LAMPUNG', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 13_700_000_000, satisfaction: 89, status: 'stable', x: 31, y: 65 },
  { id: 'banten', name: 'Banten', shortName: 'BANTEN', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 16_300_000_000, satisfaction: 88, status: 'stable', x: 35, y: 69 },
  { id: 'diy', name: 'Daerah Istimewa Yogyakarta', shortName: 'DIY', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Keistimewaan daerah', 'Layanan provinsi', 'Alokasi APBD provinsi'], budget: 10_600_000_000, satisfaction: 93, status: 'stable', x: 49, y: 77 },
  { id: 'ntb', name: 'Nusa Tenggara Barat', shortName: 'NTB', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas antarpulau', 'Alokasi APBD provinsi'], budget: 10_300_000_000, satisfaction: 88, status: 'stable', x: 70, y: 80 },
  { id: 'ntt', name: 'Nusa Tenggara Timur', shortName: 'NTT', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas antarpulau', 'Alokasi APBD provinsi'], budget: 11_200_000_000, satisfaction: 84, status: 'attention', x: 77, y: 82 },
  { id: 'kalbar', name: 'Kalimantan Barat', shortName: 'KALBAR', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 13_200_000_000, satisfaction: 86, status: 'attention', x: 47, y: 40 },
  { id: 'kalteng', name: 'Kalimantan Tengah', shortName: 'KALTENG', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 12_500_000_000, satisfaction: 87, status: 'stable', x: 52, y: 54 },
  { id: 'kalsel', name: 'Kalimantan Selatan', shortName: 'KALSEL', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 11_800_000_000, satisfaction: 89, status: 'stable', x: 60, y: 56 },
  { id: 'kaltara', name: 'Kalimantan Utara', shortName: 'KALTARA', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Konektivitas perbatasan', 'Alokasi APBD provinsi'], budget: 10_900_000_000, satisfaction: 85, status: 'attention', x: 57, y: 34 },
  { id: 'sulut', name: 'Sulawesi Utara', shortName: 'SULUT', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas kepulauan', 'Alokasi APBD provinsi'], budget: 11_100_000_000, satisfaction: 90, status: 'stable', x: 67, y: 37 },
  { id: 'gorontalo', name: 'Gorontalo', shortName: 'GORONTALO', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 9_300_000_000, satisfaction: 87, status: 'stable', x: 69, y: 44 },
  { id: 'sulteng', name: 'Sulawesi Tengah', shortName: 'SULTENG', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Koordinasi kabupaten/kota', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 12_700_000_000, satisfaction: 86, status: 'attention', x: 67, y: 51 },
  { id: 'sulbar', name: 'Sulawesi Barat', shortName: 'SULBAR', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Jaringan provinsi', 'Alokasi APBD provinsi'], budget: 9_500_000_000, satisfaction: 87, status: 'stable', x: 63, y: 58 },
  { id: 'sultra', name: 'Sulawesi Tenggara', shortName: 'SULTRA', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas kepulauan', 'Alokasi APBD provinsi'], budget: 12_100_000_000, satisfaction: 88, status: 'stable', x: 74, y: 63 },
  { id: 'maluku', name: 'Maluku', shortName: 'MALUKU', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan kepulauan', 'Konektivitas antarpulau', 'Alokasi APBD provinsi'], budget: 10_700_000_000, satisfaction: 86, status: 'attention', x: 80, y: 54 },
  { id: 'malut', name: 'Maluku Utara', shortName: 'MALUT', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan kepulauan', 'Konektivitas antarpulau', 'Alokasi APBD provinsi'], budget: 10_200_000_000, satisfaction: 87, status: 'stable', x: 82, y: 43 },
  { id: 'papbar', name: 'Papua Barat', shortName: 'PAPUA BARAT', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 10_800_000_000, satisfaction: 83, status: 'attention', x: 86, y: 46 },
  { id: 'papbar-daya', name: 'Papua Barat Daya', shortName: 'PBD', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 10_500_000_000, satisfaction: 85, status: 'stable', x: 83, y: 52 },
  { id: 'papua-tengah', name: 'Papua Tengah', shortName: 'PAPUA TENGAH', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 11_500_000_000, satisfaction: 81, status: 'critical', x: 90, y: 56 },
  { id: 'papua-pegunungan', name: 'Papua Pegunungan', shortName: 'PEGUNUNGAN', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 11_300_000_000, satisfaction: 80, status: 'critical', x: 94, y: 43 },
  { id: 'papua-selatan', name: 'Papua Selatan', shortName: 'PAPUA SELATAN', level: 'provinsi', parentId: 'pusat', leaderTitle: 'Gubernur', leaderName: 'Pemimpin Provinsi', authority: ['Layanan provinsi', 'Konektivitas wilayah', 'Alokasi APBD provinsi'], budget: 10_900_000_000, satisfaction: 84, status: 'attention', x: 94, y: 62 },
]

const provincialRegions = initialRegions.filter((region) => region.level === 'provinsi')
const initialServices: AgencyService[] = provincialRegions.flatMap((region) => serviceTemplates.map((service) => ({
  ...service,
  id: `${region.id}-${service.id}`,
  regionId: region.id,
  demandRps: service.demandRps / provincialRegions.length,
})))

const initialLog: ActivityEntry[] = [
  { id: 3, time: '08:42', message: 'Sinkronisasi data Dukcapil selesai', type: 'success' },
  { id: 2, time: '08:36', message: 'Latensi GovCloud kembali normal', type: 'info' },
  { id: 1, time: '08:12', message: 'Perizinan belum terhubung ke Data Hub', type: 'warning' },
]

const regionProvinceCode: Record<string, string> = {
  pusat: 'ID', aceh: '11', sumut: '12', sumbar: '13', riau: '14', jambi: '15', sumsel: '16', bengkulu: '17', lampung: '18', babel: '19', kepri: '21', dki: '31',
  jabar: '32', jateng: '33', diy: '34', jatim: '35', banten: '36', bali: '51', ntb: '52', ntt: '53', kalbar: '61', kalteng: '62', kalsel: '63',
  kaltim: '64', kaltara: '65', sulut: '71', sulteng: '72', sulsel: '73', sultra: '74', gorontalo: '75', sulbar: '76', maluku: '81', malut: '82',
  papbar: '91', 'papbar-daya': '92', papua: '96', 'papua-selatan': '93', 'papua-tengah': '94', 'papua-pegunungan': '95',
}

const regionDataBase = 'https://raw.githubusercontent.com/dhanyyudi/wilayah-id/main/data-region-id'

function addLog(entries: ActivityEntry[], entry: ActivityEntry): ActivityEntry[] {
  return [entry, ...entries].slice(0, 8)
}

export const useGameStore = defineStore('game', () => {
  const day = ref(18)
  const hour = ref(8)
  const speed = ref<GameState['speed']>(0)
  const satisfaction = ref(92)
  const totalRequests = ref(543)
  const errorRate = ref(1.8)
  const seed = ref(4217)
  const budgetBalance = ref(18_450_000_000)
  const dailyOperatingCost = 186_000_000
  const quarterlyBaseBudget = 7_500_000_000
  const lastDailyNet = ref(-142_000_000)
  const staffCount = ref(4)
  const networkLevel = ref(1)
  const techUnlocks = ref<string[]>([])
  const soundEnabled = ref(localStorage.getItem('govtech-sound') === 'true')
  const servers = ref<ServerNode[]>(initialServers)
  const regions = ref<GovernmentRegion[]>(initialRegions)
  const selectedRegionId = ref('dki')
  const administrativeAreas = shallowRef<AdministrativeArea[]>([])
  const administrativeIndex = shallowRef(new Map<string, AdministrativeArea>())
  const childrenByParent = shallowRef(new Map<string, AdministrativeArea[]>())
  const selectedAreaCode = ref('31')
  const activeAreaCode = ref('')
  const civicEvents = ref<CivicEvent[]>([])
  const npcs = shallowRef<NpcAgent[]>([])
  const npcWorld = shallowRef<NpcWorld | undefined>()
  const worldLoading = ref(false)
  const worldError = ref('')
  const worldReady = computed(() => administrativeAreas.value.length > 0)
  const areasLoaded = computed(() => administrativeAreas.value.length)
  const areaChildren = computed(() => childrenByParent.value.get(selectedAreaCode.value) ?? [])
  const selectedArea = computed(() => administrativeIndex.value.get(selectedAreaCode.value))
  const areaBreadcrumb = computed(() => findAreaBreadcrumb(selectedAreaCode.value, administrativeIndex.value))
  const activeArea = computed(() => administrativeIndex.value.get(activeAreaCode.value))
  const localNpcMarkers = computed(() => npcs.value.filter((npc) => {
    let area = administrativeIndex.value.get(npc.currentAreaCode)
    while (area) {
      if (area.code === activeAreaCode.value) return true
      area = area.parentCode ? administrativeIndex.value.get(area.parentCode) : undefined
    }
    return false
  }).map((npc) => ({ ...npc, areaName: administrativeIndex.value.get(npc.currentAreaCode)?.name ?? 'Wilayah lokal' })))
  const npcMarkers = computed(() => npcs.value.map((npc) => ({ ...npc, areaName: administrativeIndex.value.get(npc.currentAreaCode)?.name ?? 'Indonesia' })))
  const services = ref<AgencyService[]>(initialServices)
  const regionServices = computed(() => services.value.filter((service) => service.regionId === selectedRegionId.value))
  const incidents = ref<IncidentEvent[]>([])
  const trafficHistory = ref([38, 42, 39, 48, 45, 55, 52, 61, 58, 68, 65, 74, 70, 79, 77, 86, 82, 92, 90, 99, 94, 108, 103, 115, 112, 126, 121, 137, 131, 146])
  const satisfactionHistory = ref([82, 83, 82, 84, 85, 84, 86, 86, 87, 86, 88, 88, 89, 88, 90, 89, 90, 91, 90, 91, 92, 91, 92, 93, 92, 93, 92, 93, 94, 92])
  const log = ref(initialLog)
  let timer: ReturnType<typeof setInterval> | undefined

  const budget = computed(() => ({ balance: budgetBalance.value, dailyOperatingCost, quarterlyBaseBudget, lastDailyNet: lastDailyNet.value }))
  const formattedTime = computed(() => `${String(hour.value).padStart(2, '0')}:00`)

  function currentState(): GameState {
    return {
      day: day.value, hour: hour.value, speed: speed.value, satisfaction: satisfaction.value,
      totalRequests: totalRequests.value, errorRate: errorRate.value, seed: seed.value,
      staffCount: staffCount.value, networkLevel: networkLevel.value, techUnlocks: [...techUnlocks.value],
      budget: { ...budget.value }, servers: servers.value.map((server) => ({ ...server })),
      services: services.value.map((service) => ({ ...service })), incidents: incidents.value.map((incident) => ({ ...incident })),
      trafficHistory: [...trafficHistory.value], satisfactionHistory: [...satisfactionHistory.value], log: log.value.map((entry) => ({ ...entry })),
    }
  }

  function applySave(save: SaveGame): void {
    const state = save.state
    day.value = state.day
    hour.value = state.hour
    satisfaction.value = state.satisfaction
    totalRequests.value = state.totalRequests
    errorRate.value = state.errorRate
    seed.value = state.seed
    staffCount.value = state.staffCount
    networkLevel.value = state.networkLevel
    techUnlocks.value = [...state.techUnlocks]
    budgetBalance.value = state.budget.balance
    lastDailyNet.value = state.budget.lastDailyNet
    servers.value = state.servers.map((server) => ({ ...server }))
    services.value = state.services.map((service) => ({ ...service }))
    incidents.value = state.incidents.map((incident) => ({ ...incident }))
    trafficHistory.value = [...state.trafficHistory]
    satisfactionHistory.value = [...state.satisfactionHistory]
    log.value = state.log.map((entry) => ({ ...entry }))
  }

  function saveNow(): void {
    saveToLocalStorage(createSaveGame(currentState()))
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: 'State disimpan ke localStorage', type: 'info' })
  }

  function loadSaveFromStorage(): boolean {
    const save = loadFromLocalStorage()
    if (!save) return false
    applySave(save)
    return true
  }

  function exportSave(): void {
    const save = createSaveGame(currentState())
    const blob = new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'govtech-save.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importSave(file: File): Promise<boolean> {
    const text = await file.text()
    const save = parseSaveGame(text)
    if (!save) return false
    applySave(save)
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: 'Save JSON berhasil diimpor', type: 'success' })
    return true
  }

  function toggleSound(): void {
    soundEnabled.value = !soundEnabled.value
    localStorage.setItem('govtech-sound', String(soundEnabled.value))
  }

  function playTone(frequency: number, duration: number): void {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioContextClass) return
      const context = new AudioContextClass()
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.frequency.value = frequency
      gain.gain.value = 0.05
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + duration)
      oscillator.onended = () => { void context.close() }
    } catch {
      // Ignore browsers without Web Audio support.
    }
  }

  const selectedRegion = computed(() => regions.value.find((region) => region.id === selectedRegionId.value) ?? regions.value[0])

  function stopTimer(): void {
    if (timer !== undefined) clearInterval(timer)
    timer = undefined
  }

  function tick(): void {
    const result = processTick({
      day: day.value, hour: hour.value, speed: speed.value, satisfaction: satisfaction.value,
      totalRequests: totalRequests.value, errorRate: errorRate.value, seed: seed.value, budget: budget.value,
      servers: servers.value, services: services.value, incidents: incidents.value,
      trafficHistory: trafficHistory.value, satisfactionHistory: satisfactionHistory.value, log: log.value,
      staffCount: staffCount.value, networkLevel: networkLevel.value, techUnlocks: techUnlocks.value,
    })
    day.value = result.day
    hour.value = result.hour
    satisfaction.value = result.satisfaction
    totalRequests.value = result.totalRequests
    errorRate.value = result.errorRate
    seed.value = result.seed
    budgetBalance.value = result.budgetBalance
    lastDailyNet.value = result.lastDailyNet
    servers.value = result.servers
    services.value = result.services
    incidents.value = result.incidents
    if (worldReady.value && npcWorld.value) {
      const movement = advanceNpcAgents(npcs.value, npcWorld.value, seed.value, hour.value, activeAreaCode.value || 'ID')
      npcs.value = movement.agents
      seed.value = movement.seed
      if (activeAreaCode.value && result.hour === 0 && npcWorld.value) {
        const civic = nextCivicEvent(result.day, activeAreaCode.value, seed.value, npcWorld.value.byCode)
        seed.value = civic.seed
        if (civic.event) civicEvents.value = [civic.event, ...civicEvents.value].slice(0, 5)
      }
    }
    if (result.newIncident) {
      log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: result.newIncident.title, type: 'warning' })
      if (soundEnabled.value) playTone(440, 0.12)
    }
    if (result.dayClosed) {
      trafficHistory.value = [...trafficHistory.value.slice(1), Math.round(result.totalRequests / 5)]
      satisfactionHistory.value = [...satisfactionHistory.value.slice(1), result.satisfaction]
      log.value = addLog(log.value, { id: Date.now(), time: '00:00', message: `Operasional harian tercatat  hari ${result.day}`, type: 'info' })
      saveToLocalStorage(createSaveGame(currentState()))
    }
    if (result.quarterClosed) log.value = addLog(log.value, { id: Date.now() + 1, time: '00:00', message: 'Evaluasi dan pencairan APBD kuartalan selesai', type: 'success' })
  }

  function setSpeed(nextSpeed: GameState['speed']): void {
    stopTimer()
    speed.value = nextSpeed
    if (nextSpeed > 0) timer = setInterval(tick, 500 / nextSpeed)
  }

  function integrateService(serviceId: string): void {
    const service = services.value.find((item) => item.id === serviceId || item.id === `${selectedRegionId.value}-${serviceId}`)
    const region = regions.value.find((item) => item.id === service?.regionId)
    if (!service || !region || !canRegionPerform(region, 'local-service') || service.isIntegrated || region.budget < 450_000_000 || budgetBalance.value < 450_000_000) return
    budgetBalance.value -= 450_000_000
    region.budget -= 450_000_000
    services.value = services.value.map((item) => item.id === serviceId ? { ...item, isIntegrated: true } : item)
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `${service.name} terhubung ke Data Hub`, type: 'success' })
  }

  function buyServer(): void {
    const cost = 2_500_000_000
    if (budgetBalance.value < cost) return
    budgetBalance.value -= cost
    const index = servers.value.length + 1
    servers.value = [
      ...servers.value,
      {
        id: `dc-${index}`,
        name: `Server Tambahan ${index}`,
        location: 'Zona cloud  node baru',
        capacityRps: 420,
        currentLoad: 0,
        health: 100,
        securityLevel: 90,
        powerUsageKw: 10.2,
      },
    ]
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `Aset server baru ditambahkan ke infrastruktur`, type: 'success' })
  }

  function respondToIncident(id: string, choiceId: string): void {
    const incident = incidents.value.find((item) => item.id === id)
    if (!incident) return
    const choices = getIncidentChoices(incident)
    const choice = choices.find((item) => item.id === choiceId)
    if (!choice || budgetBalance.value < choice.cost) return
    budgetBalance.value -= choice.cost
    incidents.value = incidents.value.map((item) => item.id === id ? { ...item, timeRemainingTicks: choice.durationTicks, impactPerTick: choice.impactPerTick } : item)
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `${incident.title}: ${choice.label}`, type: 'success' })
  }

  function hireStaff(): void {
    const cost = 500_000_000
    if (budgetBalance.value < cost) return
    budgetBalance.value -= cost
    staffCount.value += 1
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `Staf tambahan direkrut (${staffCount.value})`, type: 'success' })
  }

  function upgradeNetwork(): void {
    const cost = 1_000_000_000
    if (budgetBalance.value < cost) return
    budgetBalance.value -= cost
    networkLevel.value += 1
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `Jaringan ditingkatkan ke level ${networkLevel.value}`, type: 'success' })
  }

  function unlockTech(id: string): void {
    if (techUnlocks.value.includes(id)) return
    const cost = 1_500_000_000
    if (budgetBalance.value < cost) return
    budgetBalance.value -= cost
    techUnlocks.value = [...techUnlocks.value, id]
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `Teknologi ${id} dibuka`, type: 'success' })
  }

  function resolveIncident(id: string): void {
    incidents.value = incidents.value.filter((incident) => incident.id !== id)
  }

  function selectRegion(id: string): void {
    if (regions.value.some((region) => region.id === id)) {
      selectedRegionId.value = id
      selectedAreaCode.value = regionProvinceCode[id] ?? '31'
      activeAreaCode.value = ''
    }
  }

  function selectArea(code: string): void {
    const area = administrativeIndex.value.get(code)
    if (!area) return
    selectedAreaCode.value = code
    let province = area
    while (province.level !== 'province' && province.parentCode) {
      const parent = administrativeIndex.value.get(province.parentCode)
      if (!parent) break
      province = parent
    }
    const region = regions.value.find((item) => regionProvinceCode[item.id] === province.code)
    if (region) selectedRegionId.value = region.id
  }

  function upOneLevel(): void {
    const parentCode = selectedArea.value?.parentCode
    if (parentCode) selectArea(parentCode)
  }

  function enterLocalSimulation(code = selectedAreaCode.value): void {
    const area = administrativeIndex.value.get(code)
    if (!area || area.level === 'country' || area.level === 'province') return
    activeAreaCode.value = code
    civicEvents.value = []
    if (npcWorld.value) {
      const initialized = createLocalNpcAgents(npcWorld.value, seed.value, code)
      npcs.value = initialized.agents
      seed.value = initialized.seed
    }
  }

  function leaveLocalSimulation(): void { activeAreaCode.value = ''; civicEvents.value = [] }

  function respondToCivicEvent(id: string, response: 'dialogue' | 'service' | 'security'): void {
    const event = civicEvents.value.find((item) => item.id === id)
    if (!event || event.resolved) return
    const area = administrativeIndex.value.get(event.areaCode)
    if (area) {
      const delta = response === 'service' ? 4 : response === 'dialogue' ? 2 : -2
      administrativeIndex.value.set(area.code, { ...area, satisfaction: Math.max(0, Math.min(100, area.satisfaction + delta)) })
      if (response === 'service') budgetBalance.value = Math.max(0, budgetBalance.value - 150_000_000)
    }
    civicEvents.value = civicEvents.value.map((item) => item.id === id ? { ...item, resolved: true } : item)
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `${event.title}: ${response === 'dialogue' ? 'dialog terbuka' : response === 'service' ? 'anggaran layanan dialokasikan' : 'pengamanan proporsional'}`, type: response === 'security' ? 'warning' : 'success' })
  }

  async function loadWorld(): Promise<void> {
    if (worldLoading.value || worldReady.value) return
    worldLoading.value = true
    worldError.value = ''
    try {
      const files = await Promise.all(['provinces', 'regencies', 'districts', 'villages'].map(async (file) => {
        const response = await fetch(`${regionDataBase}/${file}.csv`)
        if (!response.ok) throw new Error(`Dataset ${file} gagal dimuat (${response.status}).`)
        return response.text()
      }))
      const areas = parseAdministrativeData({ provinces: files[0], regencies: files[1], districts: files[2], villages: files[3] })
      const index = new Map(areas.map((area) => [area.code, area]))
      const children = new Map<string, AdministrativeArea[]>()
      for (const area of areas) {
        if (area.parentCode) {
          const siblings = children.get(area.parentCode) ?? []
          siblings.push(area)
          children.set(area.parentCode, siblings)
        }
      }
      administrativeAreas.value = areas
      administrativeIndex.value = index
      childrenByParent.value = children
      npcWorld.value = createNpcWorld(areas)
      const initialized = createNpcAgents(npcWorld.value, seed.value)
      npcs.value = initialized.agents
      seed.value = initialized.seed
    } catch (error) {
      worldError.value = error instanceof Error ? error.message : 'Data wilayah tidak dapat dimuat.'
    } finally {
      worldLoading.value = false
    }
  }

  return {
    day, hour, speed, satisfaction, totalRequests, errorRate, seed, budgetBalance, dailyOperatingCost,
    quarterlyBaseBudget, lastDailyNet, servers, regions, selectedRegionId, selectedRegion, administrativeAreas, areasLoaded,
    selectedAreaCode, selectedArea, areaChildren, areaBreadcrumb, npcs, npcMarkers, worldLoading, worldError, worldReady,
    activeAreaCode, activeArea, localNpcMarkers, civicEvents,
    services, regionServices, incidents, trafficHistory, satisfactionHistory, log, budget, formattedTime,
    staffCount, networkLevel, techUnlocks, soundEnabled,
    setSpeed, integrateService, buyServer, respondToIncident, hireStaff, upgradeNetwork, unlockTech, resolveIncident, selectRegion, selectArea, upOneLevel, loadWorld, enterLocalSimulation, leaveLocalSimulation, respondToCivicEvent,
    saveNow, loadSaveFromStorage, exportSave, importSave, toggleSound,
  }
})
