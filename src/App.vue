<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useGameStore } from './stores/useGameStore'
import type { IncidentEvent } from './types/game'
import { getIncidentChoices } from './engine/incidentCatalog'
import IndonesiaWorld from './components/IndonesiaWorld.vue'

const game = useGameStore()
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
const compactMoney = (value: number) => `Rp ${(value / 1_000_000_000).toFixed(2).replace('.', ',')} M`
const compactNumber = (value: number) => new Intl.NumberFormat('id-ID').format(value)
const trafficLine = computed(() => game.trafficHistory.map((value, index) => `${(index / (game.trafficHistory.length - 1)) * 100},${100 - value / 1.5}`).join(' '))
const satisfactionLine = computed(() => game.satisfactionHistory.map((value, index) => `${(index / (game.satisfactionHistory.length - 1)) * 100},${100 - value}`).join(' '))
const activeServiceCount = computed(() => game.regionServices.filter((service) => service.status === 'online').length)
const incidentChoices = (incident: IncidentEvent) => getIncidentChoices(incident)
const regionLevelLabel = (level: string) => ({ pusat: 'PEMERINTAH PUSAT', provinsi: 'PEMERINTAH PROVINSI', kabupaten: 'PEMERINTAH KABUPATEN', kota: 'PEMERINTAH KOTA' })[level as 'pusat' | 'provinsi' | 'kabupaten' | 'kota']
// World-detail state is managed by the store; UI integration for the 38-province drill-down
// can consume these values when the feature is promoted into the main layout.

function onImportFile(event: Event): void {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) void game.importSave(file)
}

function keyHandler(event: KeyboardEvent): void {
  if (event.code === 'Space' && (event.target as HTMLElement).tagName !== 'BUTTON') {
    event.preventDefault()
    game.setSpeed(game.speed === 0 ? 1 : 0)
  }
}

onMounted(() => {
  window.addEventListener('keydown', keyHandler)
  game.loadSaveFromStorage()
  void game.loadWorld()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', keyHandler)
  game.setSpeed(0)
})
</script>

<template>
  <main class="app-shell">
    <aside class="sidebar">
      <a class="brand" href="#overview" aria-label="GovTech Tycoon beranda">
        <span class="brand-mark"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 27 9.5v13L16 29 5 22.5v-13L16 3Z"/><path d="M16 9v14M9.8 12.5l12.4 7M22.2 12.5l-12.4 7"/></svg></span>
        <span class="brand-text">gov<span>tech</span><small>TYCOON / NOC</small></span>
      </a>
      <div class="workspace-label">WORKSPACE</div>
      <nav class="main-nav" aria-label="Navigasi utama">
        <a class="nav-link active" href="#overview"><span class="nav-icon">â—«</span> Overview <span class="nav-current"></span></a>
        <a class="nav-link" href="#indonesia-map"><span class="nav-icon">âŒ˜</span> Peta Indonesia</a>
        <a class="nav-link" href="#services"><span class="nav-icon">â–¤</span> Layanan Publik</a>
        <a class="nav-link" href="#incidents"><span class="nav-icon">â—Ž</span> Pusat Insiden <span v-if="game.incidents.length" class="nav-badge">{{ game.incidents.length }}</span></a>
        <a class="nav-link" href="#reports"><span class="nav-icon">âŒ</span> Analitik</a>
      </nav>
      <div class="sidebar-bottom">
        <div class="season-card"><div class="season-head"><span class="season-dot"></span> MUSIM ANGGARAN</div><strong>Q1 <span>2026</span></strong><div class="season-progress"><i :style="{ width: `${(game.day % 90) / 90 * 100}%` }"></i></div><div class="season-meta"><span>Hari {{ game.day }} dari 90</span><span>{{ Math.round((game.day % 90) / 90 * 100) }}%</span></div></div>
        <div class="user-profile"><div class="avatar">AD</div><div><strong>Admin Daerah</strong><small>Kepala Transformasi Digital</small></div><span class="profile-menu">Â·Â·Â·</span></div>
      </div>
    </aside>

    <section class="main-column" id="overview">
      <header class="topbar">
        <div class="breadcrumb"><span>Command Center</span><b>/</b><strong>Overview</strong></div>
        <div class="topbar-right"><span class="environment"><i></i> PRODUCTION SIM</span><span class="top-divider"></span><span class="date-display"><span class="calendar-icon">â–¦</span> 18 Maret 2026 <span class="date-chevron">âŒ„</span></span><button class="icon-button" aria-label="Notifikasi"><span>â™§</span><i></i></button></div>
      </header>

      <div class="content">
        <section class="welcome-row"><div><div class="eyebrow"><span class="eyebrow-line"></span> RABU, 18 MARET 2026 <span class="eyebrow-sep">/</span> SIKLUS {{ String(Math.floor((game.day - 1) / 90) + 1).padStart(2, '0') }}</div><h1>Command <span>Center</span></h1><p>Pantau kesehatan ekosistem digital kota secara real-time.</p></div><div class="welcome-actions"><button class="outline-button"><span>â†—</span> Unduh laporan</button><button class="outline-button" @click="game.buyServer()"><span>ï¼‹</span> Beli server</button><button class="outline-button" @click="game.saveNow()"><span>ðŸ’¾</span> Simpan</button><button class="outline-button" @click="game.exportSave()"><span>â¬‡</span> Ekspor</button><label class="outline-button"><span>â¬†</span> Impor<input type="file" accept="application/json" hidden @change="onImportFile" /></label><button class="outline-button" @click="game.toggleSound()"><span>ðŸ”Š</span> Suara {{ game.soundEnabled ? 'ON' : 'OFF' }}</button><button class="primary-button" @click="game.integrateService('perizinan')"><span>ï¼‹</span> Integrasi baru</button></div></section>

        <section class="metrics-grid" aria-label="Metrik utama">
          <article class="metric-card satisfaction-card"><div class="metric-top"><span class="metric-label">INDEKS KEPUASAN MASYARAKAT</span><span class="metric-symbol">â—Ž</span></div><div class="metric-value">{{ game.satisfaction }}<small>/100</small><span class="trend positive">â†— 2,4%</span></div><div class="metric-foot"><span class="status-pill healthy"><i></i> Sangat baik</span><span>dibanding bulan lalu</span></div><svg class="sparkline green" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><polyline :points="satisfactionLine"/></svg></article>
          <article class="metric-card budget-card"><div class="metric-top"><span class="metric-label">SISA APBD DIGITAL</span><span class="metric-symbol">â—ˆ</span></div><div class="metric-value money">{{ compactMoney(game.budgetBalance) }}</div><div class="metric-foot"><span class="trend positive">â†— 8,2%</span><span>pagu kuartal berjalan</span></div><div class="budget-bar"><i :style="{ width: `${Math.max(12, game.budgetBalance / 30_000_000_000 * 100)}%` }"></i></div><div class="budget-caption"><span>Terpakai 38,5%</span><span>{{ rupiah.format(game.dailyOperatingCost) }}<small> / hari</small></span></div></article>
          <article class="metric-card traffic-card"><div class="metric-top"><span class="metric-label">TRAFIK LAYANAN</span><span class="live-label"><i></i> LIVE</span></div><div class="metric-value">{{ compactNumber(game.totalRequests) }}<small> req/s</small><span class="trend positive">â†— 12,8%</span></div><div class="metric-foot"><span class="metric-note">Puncak hari ini</span><span>1.284 req/s</span></div><svg class="sparkline blue" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><polyline :points="trafficLine"/></svg></article>
          <article class="metric-card availability-card"><div class="metric-top"><span class="metric-label">KETERSEDIAAN SISTEM</span><span class="metric-symbol">âŒ</span></div><div class="metric-value">99,98<small>%</small><span class="trend positive">â†— 0,04%</span></div><div class="metric-foot"><span class="metric-note">SLA tercapai</span><span class="status-pill healthy"><i></i> Stabil</span></div><div class="uptime-bars"><i v-for="n in 30" :key="n" :class="n === 8 || n === 21 ? 'uptime-warn' : ''"></i></div></article>
        </section>

        <section class="panel indonesia-panel" id="regional-map-legacy">
          <div class="panel-heading"><div><div class="section-kicker">PETA KEWENANGAN NASIONAL Â· SIMULASI</div><h2>Indonesia digital <span class="service-total">38 PROVINSI</span></h2></div><div class="map-level-key"><span><i class="level-key-dot national"></i>Pusat</span><span><i class="level-key-dot province"></i>Provinsi</span><span class="map-fiction-note">Skenario fiktif Â· bukan pejabat aktual</span></div></div>
          <div class="indonesia-map-layout">
            <div class="island-map" aria-label="Peta skematik Indonesia; pilih marker untuk melihat wilayah">
              <div class="island island-sumatra" aria-hidden="true"></div><div class="island island-java" aria-hidden="true"></div><div class="island island-kalimantan" aria-hidden="true"></div><div class="island island-sulawesi" aria-hidden="true"></div><div class="island island-papua" aria-hidden="true"></div><div class="island island-bali" aria-hidden="true"></div><div class="island island-nusa" aria-hidden="true"></div><div class="island island-moluccas" aria-hidden="true"></div>
              <svg class="map-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M51 20 23 43M51 20 43 72M51 20 56 45M51 20 69 51M51 20 71 80M51 20 81 50M51 20 91 52"/></svg>
              <button v-for="region in game.regions" :key="region.id" class="map-marker" :class="[`level-${region.level}`, `state-${region.status}`, { selected: game.selectedRegionId === region.id }]" :style="{ left: `${region.x}%`, top: `${region.y}%` }" :aria-label="`Pilih ${region.name}`" :title="region.name" @click="game.selectRegion(region.id)"><i></i><span>{{ region.shortName }}</span></button>
              <div class="map-compass"><span>N</span><i>â†‘</i></div>
              <div class="map-scale">ARCHIPELAGO NETWORK <span>Â·</span> 17.000+ PULAU</div>
            </div>
            <aside class="region-card"><div class="region-card-top"><span class="region-level-pill" :class="`level-pill-${game.selectedRegion.level}`">{{ regionLevelLabel(game.selectedRegion.level) }}</span><button class="panel-menu" aria-label="Opsi wilayah">Â·Â·Â·</button></div><h3>{{ game.selectedRegion.name }}</h3><div class="region-leader"><span class="leader-avatar">{{ game.selectedRegion.level === 'pusat' ? 'RI' : game.selectedRegion.shortName.slice(0, 2) }}</span><span><strong>{{ game.selectedRegion.leaderTitle }}</strong><small>{{ game.selectedRegion.leaderName }} Â· simulasi</small></span><span class="leader-status" :class="`leader-${game.selectedRegion.status}`"><i></i>{{ game.selectedRegion.status === 'stable' ? 'STABIL' : game.selectedRegion.status === 'attention' ? 'WASPADA' : 'KRITIS' }}</span></div><div class="region-stats"><div><span>KEPUASAN WARGA</span><strong>{{ game.selectedRegion.satisfaction }}<small>/100</small></strong><i><b :style="{ width: `${game.selectedRegion.satisfaction}%` }"></b></i></div><div><span>ANGGARAN DIGITAL</span><strong>{{ compactMoney(game.selectedRegion.budget) }}</strong><small>tersedia</small></div></div><div class="authority-list"><div class="authority-title">OTORITAS WILAYAH <span>{{ game.selectedRegion.authority.length }} MANDAT</span></div><span v-for="(mandate, index) in game.selectedRegion.authority" :key="mandate"><i>{{ String(index + 1).padStart(2, '0') }}</i>{{ mandate }}</span></div><div class="authority-scope"><span>â—Ž</span><p>Keputusan wilayah ini mengikuti <strong>{{ game.selectedRegion.level === 'pusat' ? 'kewenangan nasional' : game.selectedRegion.level === 'provinsi' ? 'otonomi provinsi' : 'otonomi kabupaten/kota' }}</strong> dalam skenario.</p></div></aside>
          </div>
          <div class="map-footer"><span><i class="footer-pulse"></i> PUSAT â†’ PROVINSI â†’ KABUPATEN/KOTA</span><span>Pilih marker untuk melihat pemimpin & mandat</span><button class="text-action">Lihat semua wilayah <span>â†’</span></button></div>
        </section>

        <IndonesiaWorld />

        <section class="middle-grid">
          <article class="panel topology-panel" id="topology">
            <div class="panel-heading"><div><div class="section-kicker">INFRASTRUKTUR KOTA</div><h2>Topologi jaringan</h2></div><button class="panel-menu" aria-label="Opsi topologi">Â·Â·Â·</button></div>
            <div class="topology-legend"><span><i class="legend-dot green-dot"></i> Sistem normal</span><span><i class="legend-dot amber-dot"></i> Perlu perhatian</span><span class="legend-live"><i></i> Aliran data aktif</span></div>
            <div class="topology-canvas">
              <div class="grid-glow"></div>
              <svg class="network-lines" viewBox="0 0 700 280" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="flow" x1="0" x2="1"><stop stop-color="#24384a"/><stop offset=".5" stop-color="#42e5af"/><stop offset="1" stop-color="#24384a"/></linearGradient></defs><path class="wire" d="M350 140 132 60M350 140 130 140M350 140 134 221M350 140 566 60M350 140 570 140M350 140 566 221"/><path class="wire-active" d="M350 140 132 60M350 140 570 140M350 140 566 221"/><path class="wire-dash" d="M350 140 130 140M350 140 134 221M350 140 566 60"/></svg>
              <div class="network-node agency-node node-duk"><span class="node-symbol">âŒ‚</span><span class="node-name">DUKCAPIL</span><i class="node-state"></i></div>
              <div class="network-node agency-node node-health"><span class="node-symbol">âœš</span><span class="node-name">DINKES</span><i class="node-state"></i></div>
              <div class="network-node agency-node node-permit"><span class="node-symbol">â–¤</span><span class="node-name">PERIZINAN</span><i class="node-state warn"></i></div>
              <div class="network-node agency-node node-social"><span class="node-symbol">â—‰</span><span class="node-name">DINSOS</span><i class="node-state"></i></div>
              <div class="network-node agency-node node-transport"><span class="node-symbol">â‡„</span><span class="node-name">DISHUB</span><i class="node-state"></i></div>
              <div class="network-node agency-node node-tax"><span class="node-symbol">â–£</span><span class="node-name">BAPENDA</span><i class="node-state"></i></div>
              <div class="hub-node"><span class="hub-orbit orbit-one"></span><span class="hub-orbit orbit-two"></span><div class="hub-core"><span>âœ³</span></div><strong>DATA HUB</strong><small>ESB Â· v2.4.1</small></div>
              <div class="canvas-caption"><span>INTEGRASI AKTIF <b>{{ game.regionServices.filter((service) => service.isIntegrated).length }}/{{ game.regionServices.length }}</b></span><span>LATENSI RATA-RATA <b>24 ms</b></span></div>
            </div>
            <div class="topology-footer"><span><i class="footer-pulse"></i> Sinkronisasi terakhir {{ game.formattedTime }} WIB</span><button class="text-action">Lihat infrastruktur <span>â†’</span></button></div>
          </article>

          <article class="panel incident-panel" id="incidents">
            <div class="panel-heading"><div><div class="section-kicker">STATUS OPERASIONAL</div><h2>Pusat insiden <span class="count-badge">{{ game.incidents.length }}</span></h2></div><button class="text-action all-incidents">Semua <span>â†’</span></button></div>
            <div v-if="game.incidents.length" class="incident-list"><div v-for="incident in game.incidents" :key="incident.id" class="incident-item critical-item"><span class="incident-icon">!</span><div class="incident-copy"><strong>{{ incident.title }}</strong><span>{{ incident.description }}</span><small>Prioritas {{ incident.severity }} Â· {{ incident.timeRemainingTicks }} jam tersisa</small><div class="incident-actions"><button v-for="choice in incidentChoices(incident)" :key="choice.id" class="resolve-button" @click="game.respondToIncident(incident.id, choice.id)">{{ choice.label }} (Rp {{ (choice.cost / 1_000_000_000).toFixed(1) }}M)</button></div></div><button class="item-more" aria-label="Detail insiden" @click="game.resolveIncident(incident.id)">âœ•</button></div></div>
            <div v-else class="incident-list"><div class="incident-item warning-item"><span class="incident-icon">âŒ</span><div class="incident-copy"><strong>Integrasi Perizinan tertunda</strong><span>Data belum tersinkron dengan Data Hub</span><small>PERINGATAN Â· 12 menit lalu</small></div><button class="item-more" aria-label="Detail insiden">Â·Â·Â·</button></div><div class="incident-item info-item"><span class="incident-icon">â†—</span><div class="incident-copy"><strong>Lonjakan trafik terdeteksi</strong><span>Portal layanan warga Â· +18% dari rata-rata</span><small>INFORMASI Â· 38 menit lalu</small></div><button class="item-more" aria-label="Detail insiden">Â·Â·Â·</button></div></div>
            <div class="incident-summary"><div class="summary-icon">âœ“</div><div><strong>Semua sistem terkendali</strong><span>Tidak ada insiden kritis yang aktif.</span></div><span class="summary-chevron">âŒ„</span></div>
            <div class="incident-footer"><span><i class="status-indicator"></i> Pemantauan otomatis aktif</span><span>Terakhir diperbarui 1 mnt lalu</span></div>
          </article>
        </section>

        <section class="bottom-grid" id="services">
          <article class="panel services-panel"><div class="panel-heading"><div><div class="section-kicker">EKOSISTEM DIGITAL Â· {{ game.selectedRegion.name.toUpperCase() }}</div><h2>Layanan publik <span class="service-total">{{ String(game.regionServices.length).padStart(2, '0') }} LAYANAN</span></h2></div><button class="text-action">Direktori <span>â†’</span></button></div><div class="service-table"><div class="table-head"><span>INSTANSI</span><span>STATUS</span><span>KEPUASAN</span><span>TRAFIK</span><span>INTEGRASI</span><span></span></div><div v-for="service in game.regionServices" :key="service.id" class="service-row"><div class="agency-cell"><span class="agency-avatar" :class="`avatar-${service.id}`">{{ service.acronym.slice(0, 1) }}</span><span><strong>{{ service.name }}</strong><small>{{ service.category }}</small></span></div><div><span class="table-status" :class="service.status"><i></i>{{ service.status === 'online' ? 'Online' : service.status === 'warning' ? 'Waspada' : 'Kritis' }}</span></div><div class="score-cell"><strong>{{ service.satisfactionScore }}<small>%</small></strong><span class="mini-progress"><i :style="{ width: `${service.satisfactionScore}%` }"></i></span></div><div class="traffic-cell">{{ compactNumber(service.demandRps) }} <small>req/s</small></div><div><span class="integration-status" :class="service.isIntegrated ? 'connected' : 'disconnected'"><i></i>{{ service.isIntegrated ? 'Terhubung' : 'Belum terhubung' }}</span></div><div><button v-if="!service.isIntegrated" class="connect-button" @click="game.integrateService(service.id)">Hubungkan</button><button v-else class="row-menu" aria-label="Opsi layanan">Â·Â·Â·</button></div></div></div></article>

          <article class="panel activity-panel" id="reports"><div class="panel-heading"><div><div class="section-kicker">LOG SISTEM</div><h2>Aktivitas terkini</h2></div><button class="panel-menu" aria-label="Opsi aktivitas">Â·Â·Â·</button></div><div class="activity-list"><div v-for="entry in game.log.slice(0, 4)" :key="entry.id" class="activity-item"><span class="activity-dot" :class="entry.type"></span><div><span class="activity-time">{{ entry.time }} WIB</span><strong>{{ entry.message }}</strong></div></div></div><button class="activity-link">Lihat semua aktivitas <span>â†’</span></button></article>
        </section>
        <section class="bottom-grid" id="progression">
          <article class="panel services-panel">
            <div class="panel-heading"><div><div class="section-kicker">PROGRESI KOTA</div><h2>Staf, jaringan, dan tech tree</h2></div></div>
            <div class="service-table">
              <div class="service-row">
                <div class="agency-cell"><span class="agency-avatar">S</span><span><strong>Staf operasional</strong><small>{{ game.staffCount }} personel</small></span></div>
                <div><button class="connect-button" @click="game.hireStaff()">Rekrut (Rp 500M)</button></div>
              </div>
              <div class="service-row">
                <div class="agency-cell"><span class="agency-avatar">J</span><span><strong>Jaringan</strong><small>Level {{ game.networkLevel }}</small></span></div>
                <div><button class="connect-button" @click="game.upgradeNetwork()">Upgrade (Rp 1B)</button></div>
              </div>
              <div class="service-row">
                <div class="agency-cell"><span class="agency-avatar">T</span><span><strong>Tech tree</strong><small>{{ game.techUnlocks.length }} node terbuka</small></span></div>
                <div class="incident-actions">
                  <button class="connect-button" @click="game.unlockTech('data-hub')">Data Hub</button>
                  <button class="connect-button" @click="game.unlockTech('automation')">Automasi</button>
                  <button class="connect-button" @click="game.unlockTech('cybersecurity')">Keamanan</button>
                </div>
              </div>
            </div>
          </article>
        </section>
        <footer class="page-footer"><span>GOVTECH TYCOON <b>Â·</b> COMMAND CENTER</span><span>SIMULASI {{ game.formattedTime }} WIB <b>Â·</b> HARI {{ game.day }} <b>Â·</b> v0.1.0-alpha</span></footer>
      </div>
    </section>

    <aside class="right-rail"><div class="rail-top"><span class="rail-label">SIMULASI</span><div class="simulation-clock"><span class="clock-dot" :class="{ paused: game.speed === 0 }"></span>{{ game.speed === 0 ? 'DIJEDA' : 'BERJALAN' }}</div></div><div class="clock-display"><span>WAKTU DALAM GAME</span><strong>{{ game.formattedTime }}<small> WIB</small></strong><div class="game-date"><span>â—·</span> HARI {{ String(game.day).padStart(2, '0') }}, TAHUN 2026</div></div><div class="speed-control"><div class="control-label">KECEPATAN SIMULASI <span>SPACE</span></div><div class="speed-buttons"><button v-for="option in [0, 1, 2, 4] as const" :key="option" :class="{ selected: game.speed === option }" @click="game.setSpeed(option)">{{ option === 0 ? 'â…¡' : `${option}Ã—` }}</button></div></div><div class="rail-divider"></div><div class="rail-status"><div class="rail-section-title">STATUS OPERASIONAL <button>Â·Â·Â·</button></div><div class="status-row"><span><i class="status-bullet green-bullet"></i> Layanan aktif</span><strong>{{ activeServiceCount }}<small> / {{ game.regionServices.length }}</small></strong></div><div class="status-row"><span><i class="status-bullet blue-bullet"></i> Server online</span><strong>{{ game.servers.length }}<small> node</small></strong></div><div class="status-row"><span><i class="status-bullet amber-bullet"></i> Insiden terbuka</span><strong>{{ game.incidents.length.toString().padStart(2, '0') }}<small> tiket</small></strong></div></div><div class="rail-divider"></div><div class="capacity-section"><div class="rail-section-title">KAPASITAS INFRASTRUKTUR <span>â‹¯</span></div><div v-for="server in game.servers" :key="server.id" class="capacity-item"><div class="capacity-head"><span><i class="server-indicator" :class="server.currentLoad > 90 ? 'critical' : server.currentLoad > 75 ? 'warn' : ''"></i>{{ server.name }}</span><strong>{{ server.currentLoad }}%</strong></div><div class="capacity-bar"><i :class="server.currentLoad > 90 ? 'bar-critical' : server.currentLoad > 75 ? 'bar-warn' : ''" :style="{ width: `${server.currentLoad}%` }"></i></div><div class="capacity-meta"><span>{{ server.location }}</span><span>{{ server.health }}% health</span></div></div><div class="capacity-note"><span>â†—</span><div><strong>Headroom tersedia</strong><small>{{ compactNumber(game.servers.reduce((sum, server) => sum + server.capacityRps, 0) - game.totalRequests) }} req/s kapasitas tersisa</small></div></div></div><div class="rail-divider"></div><div class="budget-rail"><div class="rail-section-title">RINGKASAN ANGGARAN <button>Â·Â·Â·</button></div><div class="budget-rail-main"><span>Saldo tersedia</span><strong>{{ compactMoney(game.budgetBalance) }}</strong></div><div class="budget-rail-item"><span>Pengeluaran hari ini</span><strong class="expense">âˆ’ {{ compactMoney(game.dailyOperatingCost) }}</strong></div><div class="budget-rail-item"><span>Proyeksi akhir kuartal</span><strong>{{ compactMoney(Math.max(0, game.budgetBalance - game.dailyOperatingCost * (90 - (game.day % 90)))) }}</strong></div><button class="budget-detail">Buka laporan keuangan <span>â†’</span></button></div><div class="rail-footer"><span class="secure-badge">â—ˆ</span><span>SECURE CONNECTION<small>TLS 1.3 Â· ENKRIPSI AKTIF</small></span><i class="secure-dot"></i></div></aside>
  </main>
</template>
