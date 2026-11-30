import type { GameState, IncidentEvent, IncidentSeverity } from '../types/game'
import { nextRandom } from './rng'

export interface IncidentChoice {
  id: string
  label: string
  cost: number
  durationTicks: number
  impactPerTick: number
}

export interface IncidentTemplate {
  id: string
  title: string
  description: string
  severity: IncidentSeverity
  condition: (state: GameState) => boolean
  baseDuration: number
  baseImpact: number
  choices: IncidentChoice[]
}

function choicesFor(severity: IncidentSeverity): IncidentChoice[] {
  const baseCost = severity === 'critical' ? 1_000_000_000 : severity === 'medium' ? 500_000_000 : 200_000_000
  return [
    { id: 'emergency', label: 'Tangani darurat', cost: baseCost, durationTicks: 3, impactPerTick: 0.3 },
    { id: 'standard', label: 'Penanganan standar', cost: Math.round(baseCost * 0.4), durationTicks: 6, impactPerTick: 0.8 },
    { id: 'defer', label: 'Tunda', cost: 0, durationTicks: 12, impactPerTick: 1.5 },
  ]
}

export const incidentCatalog: IncidentTemplate[] = [
  { id: 'trafficSpike', title: 'Lonjakan trafik layanan', description: 'Antrean permintaan warga meningkat di atas ambang operasional.', severity: 'medium', condition: (state) => state.errorRate > 20, baseDuration: 8, baseImpact: 0.8, choices: choicesFor('medium') },
  { id: 'serverOutage', title: 'Gangguan server pusat', description: 'Kesehatan salah satu server turun dan perlu pemulihan.', severity: 'critical', condition: (state) => state.servers.some((server) => server.health < 75), baseDuration: 10, baseImpact: 1.2, choices: choicesFor('critical') },
  { id: 'integrationBacklog', title: 'Backlog integrasi Data Hub', description: 'Beberapa layanan belum terhubung dan menambah overhead trafik.', severity: 'medium', condition: (state) => state.services.some((service) => !service.isIntegrated), baseDuration: 6, baseImpact: 0.6, choices: choicesFor('medium') },
  { id: 'cyberIncident', title: 'Insiden keamanan siber', description: 'Aktivitas mencurigakan terdeteksi pada layanan digital.', severity: 'critical', condition: (state) => state.servers.some((server) => server.securityLevel < 90) && state.errorRate > 10, baseDuration: 12, baseImpact: 1.4, choices: choicesFor('critical') },
  { id: 'powerOutage', title: 'Pemadaman daya', description: 'Konsumsi daya tinggi memicu gangguan pada node infrastruktur.', severity: 'medium', condition: (state) => state.servers.some((server) => server.currentLoad > 90), baseDuration: 5, baseImpact: 1.0, choices: choicesFor('medium') },
  { id: 'healthcareDelay', title: 'Keterlambatan layanan kesehatan', description: 'Layanan kesehatan mengalami antrean di atas target.', severity: 'medium', condition: (state) => state.services.some((service) => service.id === 'kesehatan' && service.satisfactionScore < 85), baseDuration: 6, baseImpact: 0.7, choices: choicesFor('medium') },
  { id: 'permitQueue', title: 'Antrean perizinan usaha', description: 'Permohonan perizinan menumpuk karena integrasi belum selesai.', severity: 'low', condition: (state) => state.services.some((service) => service.id === 'perizinan' && !service.isIntegrated), baseDuration: 8, baseImpact: 0.5, choices: choicesFor('low') },
  { id: 'networkDisruption', title: 'Gangguan jaringan antarprovinsi', description: 'Latensi jaringan antarwilayah meningkat.', severity: 'medium', condition: (state) => state.errorRate > 15, baseDuration: 7, baseImpact: 0.9, choices: choicesFor('medium') },
  { id: 'dataSyncError', title: 'Kesalahan sinkronisasi data', description: 'Data antar-instansi tidak sinkron.', severity: 'medium', condition: (state) => state.services.filter((service) => service.isIntegrated).length > 0 && state.errorRate > 12, baseDuration: 6, baseImpact: 0.6, choices: choicesFor('medium') },
  { id: 'registrationSurge', title: 'Lonjakan pendaftaran warga', description: 'Pendaftaran warga meningkat pesat pada awal pekan.', severity: 'low', condition: (state) => state.day % 7 === 0 && state.hour >= 8 && state.hour <= 10, baseDuration: 4, baseImpact: 0.4, choices: choicesFor('low') },
]

export function pickIncident(state: GameState, seed: number): { incident?: IncidentEvent; seed: number } {
  const candidates = incidentCatalog.filter((template) => template.condition(state))
  if (candidates.length === 0) return { seed }
  const first = nextRandom(seed)
  if (first.value > 0.65) return { seed: first.seed }
  const second = nextRandom(first.seed)
  const index = Math.floor(second.value * candidates.length)
  const template = candidates[index]
  return {
    incident: {
      id: `${template.id}-${state.day}-${state.hour}`,
      title: template.title,
      description: template.description,
      severity: template.severity,
      timeRemainingTicks: template.baseDuration,
      impactPerTick: template.baseImpact,
    },
    seed: second.seed,
  }
}

export function getIncidentChoices(incident: IncidentEvent): IncidentChoice[] {
  const template = incidentCatalog.find((item) => incident.id.startsWith(`${item.id}-`))
  return template?.choices ?? []
}