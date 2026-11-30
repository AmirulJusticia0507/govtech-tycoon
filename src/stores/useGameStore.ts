import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { processTick } from '../engine/tickProcessor'
import type { ActivityEntry, AgencyService, GameState, IncidentEvent, ServerNode } from '../types/game'

const initialServices: AgencyService[] = [
  { id: 'dukcapil', name: 'Kependudukan', acronym: 'DUK', category: 'Identitas warga', demandRps: 148, satisfactionScore: 94, isDigitized: true, isIntegrated: true, status: 'online' },
  { id: 'kesehatan', name: 'Kesehatan', acronym: 'KES', category: 'Layanan kesehatan', demandRps: 126, satisfactionScore: 91, isDigitized: true, isIntegrated: true, status: 'online' },
  { id: 'perizinan', name: 'Perizinan', acronym: 'IZN', category: 'Perizinan usaha', demandRps: 104, satisfactionScore: 87, isDigitized: true, isIntegrated: false, status: 'warning' },
  { id: 'dinsos', name: 'Bantuan Sosial', acronym: 'SOS', category: 'Perlindungan sosial', demandRps: 89, satisfactionScore: 89, isDigitized: true, isIntegrated: false, status: 'online' },
  { id: 'dishub', name: 'Transportasi', acronym: 'TRN', category: 'Mobilitas kota', demandRps: 76, satisfactionScore: 96, isDigitized: true, isIntegrated: true, status: 'online' },
]

const initialServers: ServerNode[] = [
  { id: 'dc-1', name: 'Pusat Data Kota', location: 'Jakarta Selatan · DC-01', capacityRps: 820, currentLoad: 64, health: 98, securityLevel: 92, powerUsageKw: 24.8 },
  { id: 'cloud-1', name: 'GovCloud Cluster', location: 'Zona cloud · ap-southeast-3', capacityRps: 560, currentLoad: 42, health: 100, securityLevel: 96, powerUsageKw: 12.4 },
]

const initialLog: ActivityEntry[] = [
  { id: 3, time: '08:42', message: 'Sinkronisasi data Dukcapil selesai', type: 'success' },
  { id: 2, time: '08:36', message: 'Latensi GovCloud kembali normal', type: 'info' },
  { id: 1, time: '08:12', message: 'Perizinan belum terhubung ke Data Hub', type: 'warning' },
]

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
  const servers = ref<ServerNode[]>(initialServers)
  const services = ref<AgencyService[]>(initialServices)
  const incidents = ref<IncidentEvent[]>([])
  const trafficHistory = ref([38, 42, 39, 48, 45, 55, 52, 61, 58, 68, 65, 74, 70, 79, 77, 86, 82, 92, 90, 99, 94, 108, 103, 115, 112, 126, 121, 137, 131, 146])
  const satisfactionHistory = ref([82, 83, 82, 84, 85, 84, 86, 86, 87, 86, 88, 88, 89, 88, 90, 89, 90, 91, 90, 91, 92, 91, 92, 93, 92, 93, 92, 93, 94, 92])
  const log = ref(initialLog)
  let timer: ReturnType<typeof setInterval> | undefined

  const budget = computed(() => ({ balance: budgetBalance.value, dailyOperatingCost, quarterlyBaseBudget, lastDailyNet: lastDailyNet.value }))
  const formattedTime = computed(() => `${String(hour.value).padStart(2, '0')}:00`)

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
    if (result.newIncident) log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: result.newIncident.title, type: 'warning' })
    if (result.dayClosed) {
      trafficHistory.value = [...trafficHistory.value.slice(1), Math.round(result.totalRequests / 5)]
      satisfactionHistory.value = [...satisfactionHistory.value.slice(1), result.satisfaction]
      log.value = addLog(log.value, { id: Date.now(), time: '00:00', message: `Operasional harian tercatat · hari ${result.day}`, type: 'info' })
    }
    if (result.quarterClosed) log.value = addLog(log.value, { id: Date.now() + 1, time: '00:00', message: 'Evaluasi dan pencairan APBD kuartalan selesai', type: 'success' })
  }

  function setSpeed(nextSpeed: GameState['speed']): void {
    stopTimer()
    speed.value = nextSpeed
    if (nextSpeed > 0) timer = setInterval(tick, 500 / nextSpeed)
  }

  function integrateService(serviceId: string): void {
    const service = services.value.find((item) => item.id === serviceId)
    if (!service || service.isIntegrated || budgetBalance.value < 450_000_000) return
    budgetBalance.value -= 450_000_000
    services.value = services.value.map((item) => item.id === serviceId ? { ...item, isIntegrated: true } : item)
    log.value = addLog(log.value, { id: Date.now(), time: formattedTime.value, message: `${service.name} terhubung ke Data Hub`, type: 'success' })
  }

  function resolveIncident(id: string): void {
    incidents.value = incidents.value.filter((incident) => incident.id !== id)
  }

  return {
    day, hour, speed, satisfaction, totalRequests, errorRate, seed, budgetBalance, dailyOperatingCost,
    quarterlyBaseBudget, lastDailyNet, servers, services, incidents, trafficHistory,
    satisfactionHistory, log, budget, formattedTime, setSpeed, integrateService, resolveIncident,
  }
})
