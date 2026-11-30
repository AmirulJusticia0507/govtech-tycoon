<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGameStore } from '../stores/useGameStore'

const game = useGameStore()
const page = ref(0)
const pageSize = 8
const children = computed(() => game.areaChildren.slice(page.value * pageSize, (page.value + 1) * pageSize))
const isLocalLevel = computed(() => game.selectedArea?.level === 'regency')
const levelCounts = computed(() => {
  const result = { province: 0, regency: 0, district: 0, village: 0 }
  for (const area of game.administrativeAreas) if (area.level !== 'country') result[area.level] += 1
  return result
})
const levelTitle = computed(() => {
  const area = game.selectedArea
  if (!area) return 'WILAYAH ADMINISTRATIF'
  if (area.level === 'country') return 'PEMERINTAH PUSAT'
  if (area.level === 'province') return 'PEMERINTAH PROVINSI'
  if (area.level === 'regency') return area.type === 'KOTA' ? 'PEMERINTAH KOTA' : 'PEMERINTAH KABUPATEN'
  if (area.level === 'district') return 'PEMERINTAH KECAMATAN'
  return area.type === 'KELURAHAN' ? 'PEMERINTAH KELURAHAN' : 'PEMERINTAH DESA'
})

watch(() => game.selectedAreaCode, () => { page.value = 0 })
</script>

<template>
  <section class="panel world-panel" id="indonesia-map">
    <div class="panel-heading world-heading">
      <div><div class="section-kicker">PETA OPERASIONAL NASIONAL  SEMUA PRIORITAS SETARA</div><h2>Jelajah seluruh Indonesia <span class="service-total">{{ game.worldReady ? `${levelCounts.province} PROVINSI  ${game.npcs.length} NPC` : 'MENYIAPKAN SIMULASI' }}</span></h2></div>
      <div class="world-counts" v-if="game.worldReady"><span>{{ levelCounts.regency.toLocaleString('id-ID') }} Kab/Kota</span><span>{{ levelCounts.district.toLocaleString('id-ID') }} Kecamatan</span><span>{{ levelCounts.village.toLocaleString('id-ID') }} Desa/Kelurahan</span></div>
    </div>
    <div class="world-layout">
      <div class="world-map" aria-label="Peta skematik Indonesia dengan NPC yang menjelajah wilayah">
        <div v-if="game.activeArea" class="local-map-overlay"><span>SIMULASI WILAYAH</span><strong>{{ game.activeArea.name }}</strong><small>{{ game.localNpcMarkers.length }} warga bergerak  {{ game.formattedTime }} WIB</small><i v-for="npc in game.localNpcMarkers" :key="npc.id" class="local-map-npc" :style="{ left: `${14 + ((Number(npc.id.split('-')[1]) * 37) % 72)}%`, top: `${20 + ((Number(npc.id.split('-')[1]) * 53) % 62)}%` }" :title="`${npc.role}  ${npc.activity}`"></i></div>
        <div class="world-grid"></div><div class="world-land land-sumatra"></div><div class="world-land land-java"></div><div class="world-land land-borneo"></div><div class="world-land land-sulawesi"></div><div class="world-land land-papua"></div><div class="world-land land-nusa"></div><div class="world-land land-maluku"></div>
        <svg class="world-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M51 20 23 43M51 20 44 72M51 20 56 45M51 20 69 51M51 20 71 80M51 20 81 50M51 20 91 52"/></svg>
        <button v-for="region in game.regions.filter((area) => area.level === 'provinsi')" :key="region.id" class="world-province" :class="{ selected: game.selectedRegionId === region.id }" :style="{ left: `${region.x}%`, top: `${region.y}%` }" :title="region.name" :aria-label="`Pilih ${region.name}`" @click="game.selectRegion(region.id)"><i></i></button>
        <span v-if="!game.activeArea" v-for="npc in game.npcMarkers" :key="npc.id" class="world-npc" :style="{ left: `${npc.x}%`, top: `${npc.y}%` }" :title="`${npc.id}  ${npc.areaName}`" aria-hidden="true"><i></i></span>
        <button class="world-capital" :class="{ selected: game.selectedAreaCode === 'ID' }" title="Pemerintah Pusat" aria-label="Pilih Pemerintah Pusat" @click="game.selectArea('ID')"></button>
        <div class="world-map-caption"><span><i class="legend-dot green-dot"></i> Wilayah terjangkau</span><span><i class="world-npc-key"></i> NPC bergerak mengikuti jam simulasi</span></div>
      </div>

      <aside class="world-inspector">
        <div v-if="game.activeArea" class="local-simulation">
          <div class="local-topline"><span>SIMULASI LOKAL AKTIF</span><button @click="game.leaveLocalSimulation()">KEMBALI KE PETA</button></div>
          <h3>{{ game.activeArea.name }}</h3>
          <p>{{ game.localNpcMarkers.length }} NPC berada di wilayah ini  {{ game.formattedTime }}  rutinitas {{ game.localNpcMarkers[0]?.activity ?? 'harian' }}</p>
          <div class="civic-event" v-for="event in game.civicEvents" :key="event.id" :class="{ resolved: event.resolved }">
            <strong>{{ event.kind === 'pemilihan' ? '' : '' }} {{ event.title }}</strong><small>{{ event.description }}</small>
            <div v-if="!event.resolved" class="civic-actions"><button @click="game.respondToCivicEvent(event.id, 'dialogue')">Buka dialog</button><button @click="game.respondToCivicEvent(event.id, 'service')">Tindak lanjuti  Rp150 Jt</button><button @click="game.respondToCivicEvent(event.id, 'security')">Amankan</button></div>
            <small v-else>Respons dicatat dalam simulasi.</small>
          </div>
          <div class="npc-roster"><span v-for="npc in game.localNpcMarkers.slice(0, 8)" :key="npc.id"><i></i>{{ npc.id }}  {{ npc.role }}  {{ npc.activity }}</span></div>
          <div v-if="game.activeArea.satisfaction < 58 && !game.civicEvents.some((event) => event.kind === 'demonstrasi' && event.day === game.day)" class="civic-forecast"> Aspirasi warga meningkat  peluang demonstrasi bertambah</div>
        </div>
        <div class="world-inspector-top"><span class="world-level-badge">{{ levelTitle }}</span><span class="equal-priority"> PRIORITAS 1.0</span></div>
        <h3>{{ game.selectedArea?.name ?? game.selectedRegion.name }}</h3>
        <div v-if="game.selectedArea" class="world-leader"><span class="world-avatar">{{ game.selectedArea.code.slice(-2) }}</span><span><strong>{{ game.selectedArea.leaderTitle }}</strong><small>{{ game.selectedArea.leaderName }}  pemimpin skenario fiktif</small></span></div>
        <div v-else class="world-data-note">Data pemimpin per wilayah disiapkan dari hierarki administratif.</div>
        <div v-if="game.selectedArea" class="world-stats"><span><small>KEPUASAN</small><strong>{{ game.selectedArea.satisfaction }}/100</strong></span><span><small>ANGGARAN SIMULASI</small><strong>Rp {{ (game.selectedArea.budget / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 0 }) }} Jt</strong></span></div>
        <div class="world-authority"><div class="world-subhead">OTORITAS WILAYAH <span>MANDAT</span></div><span v-for="mandate in game.selectedArea?.authority ?? game.selectedRegion.authority" :key="mandate"><i></i>{{ mandate }}</span></div>
        <div class="world-browser">
          <div class="world-subhead"><span>STRUKTUR ADMINISTRATIF</span><span>{{ game.areaChildren.length.toLocaleString('id-ID') }} ANAK WILAYAH</span></div>
          <div class="world-breadcrumb"><button v-for="area in game.areaBreadcrumb" :key="area.code" :class="{ active: area.code === game.selectedAreaCode }" @click="game.selectArea(area.code)">{{ area.name }}</button></div>
          <div v-if="game.worldLoading" class="world-state">Memuat dataset wilayah</div>
          <div v-else-if="game.worldError" class="world-state world-error"><span>{{ game.worldError }}</span><button @click="game.loadWorld()">Ulangi</button></div>
          <div v-else-if="children.length" class="world-children">
            <button v-for="area in children" :key="area.code" class="world-child" @click="game.selectArea(area.code)"><span class="child-level">{{ area.level === 'province' ? 'P' : area.level === 'regency' ? 'K' : area.level === 'district' ? 'C' : 'D' }}</span><span class="child-name"><strong>{{ area.name }}</strong><small>{{ area.type }}  {{ area.leaderTitle }}</small></span><span class="child-priority">{{ area.level === 'regency' ? 'MASUK ' : '1.0' }}</span></button>
            <div class="world-pagination"><button :disabled="page === 0" @click="page--"></button><span>{{ page + 1 }} / {{ Math.max(1, Math.ceil(game.areaChildren.length / pageSize)) }}</span><button :disabled="(page + 1) * pageSize >= game.areaChildren.length" @click="page++"></button></div>
          </div>
          <button v-if="isLocalLevel && !game.activeArea" class="enter-local" @click="game.enterLocalSimulation()">Masuk & mulai simulasi lokal <span></span></button>
          <div v-else-if="game.worldReady" class="world-state">Desa/kelurahan terkecil. NPC tetap bergerak ke wilayah lain.</div>
          <div v-else class="world-state">Menunggu data 38 provinsi, kab/kota, kecamatan, dan desa/kelurahan</div>
        </div>
      </aside>
    </div>
    <footer class="world-footer"><span><i></i> {{ game.worldReady ? `${game.npcs.length} NPC aktif` : 'NPC akan bergerak setelah data wilayah siap' }}  semua wilayah memiliki bobot prioritas yang sama</span><span>Sumber wilayah: Kemendagri region-id v1.0.2  koordinat NPC simulasi</span></footer>
  </section>
</template>
