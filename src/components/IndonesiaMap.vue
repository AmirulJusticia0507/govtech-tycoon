<template>
  <div ref="mapEl" class="indonesia-leaflet-map"></div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { onBeforeUnmount, onMounted, ref } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useGameStore } from '../stores/useGameStore'

const game = useGameStore()
const mapEl = ref<HTMLDivElement | null>(null)
let map: ReturnType<typeof L.map> | null = null

const codeToRegion: Record<string, string> = {
  '11': 'aceh', '12': 'sumut', '13': 'sumbar', '14': 'riau', '15': 'jambi',
  '16': 'sumsel', '17': 'bengkulu', '18': 'lampung', '19': 'babel', '21': 'kepri',
  '31': 'dki', '32': 'jabar', '33': 'jateng', '34': 'diy', '35': 'jatim', '36': 'banten',
  '51': 'bali', '52': 'ntb', '53': 'ntt', '61': 'kalbar', '62': 'kalteng', '63': 'kalsel',
  '64': 'kaltim', '65': 'kaltara', '71': 'sulut', '72': 'sulteng', '73': 'sulsel',
  '74': 'sultra', '75': 'gorontalo', '76': 'sulbar', '81': 'maluku', '82': 'malut',
  '91': 'papua', '92': 'papbar', '93': 'papua-selatan', '94': 'papua-tengah',
  '95': 'papua-pegunungan', '96': 'papbar-daya',
}

onMounted(async () => {
  if (!mapEl.value) return
  map = L.map(mapEl.value, { zoomControl: true }).setView([-2.5, 118], 5)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18,
  }).addTo(map)

  try {
    const url = 'https://geoservices.big.go.id/gis/rest/services/STIG/Batas_Provinsi/MapServer/0/query?where=1%3D1&outFields=KDPPUM,WADMPR&returnGeometry=true&f=geojson&outSR=4326'
    const response = await fetch(url)
    const geojson = await response.json()
    const geoJsonFactory = (L as unknown as { geoJSON: (data: unknown, options?: unknown) => L.Layer })
    geoJsonFactory.geoJSON(geojson, {
      style: () => ({ color: '#54e0b0', weight: 1.2, fillColor: '#10202b', fillOpacity: 0.55 }),
      onEachFeature: (feature: { properties?: { KDPPUM?: string; WADMPR?: string } }, layer: L.Layer) => {
        const code = String(feature.properties?.KDPPUM ?? '').slice(0, 2)
        const regionId = codeToRegion[code]
        ;(layer as L.Path).bindTooltip(String(feature.properties?.WADMPR ?? 'Provinsi'), { sticky: true })
        layer.on('click', () => {
          if (regionId) game.selectRegion(regionId)
        })
      },
    }).addTo(map as L.Map)
  } catch (error) {
    console.error('Gagal memuat batas provinsi BIG:', error)
  }
})

onBeforeUnmount(() => {
  map?.remove()
  map = null
})
</script>

<style scoped>
.indonesia-leaflet-map {
  height: 430px;
  width: 100%;
  border: 1px solid #203543;
  border-radius: 8px;
  overflow: hidden;
}
</style>