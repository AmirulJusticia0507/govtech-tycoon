
# TODO.md — Roadmap Pengembangan MVP

## Fase 1: Fondasi & Core Engine

- [ ] Inisialisasi proyek Vue 3 + TypeScript + Tailwind CSS + Pinia.
- [ ] Definisikan seluruh *interface* data di `src/types/game.ts`.
- [ ] Buat `tickProcessor.ts` untuk simulasi waktu, perhitungan trafik warga, dan beban server.
- [ ] Buat `economyCalculator.ts` untuk simulasi pengeluaran harian dan pencairan anggaran kuartalan.
- [ ] Buat unit test dasar untuk memastikan rumus IKM dan beban server seimbang.

## Fase 2: Antarmuka Command Center (UI MVP)

- [ ] Bangun layout utama *Command Center* (Top HUD, Center Map/Topology, Right Incident Panel, Bottom Dock).
- [ ] Buat visualisasi node instansi dan server menggunakan SVG/Canvas interaktif (indikator warna hijau/kuning/merah sesuai beban).
- [ ] Implementasikan modal/drawer pembelian aset (Server Lokal, Cloud, Data Hub) dan rekrutmen staf IT.
- [ ] Tambahkan grafik mini (*sparkline*) untuk memantau tren trafik dan IKM 30 hari terakhir.

## Fase 3: Sistem Integrasi & Skenario Krisis

- [ ] Implementasikan mekanik koneksi antar-instansi ke *Data Hub* (mengurangi penalti *silo data*).
- [ ] Buat katalog 10 skenario *random events* (lonjakan pendaftaran, listrik padam, kabel FO putus, serangan DDoS/defacement).
- [ ] Tambahkan sistem pilihan respons insiden dengan konsekuensi biaya dan waktu pemulihan yang berbeda.

## Fase 4: Polish, Save System & Balancing

- [ ] Implementasikan *Auto-Save* ke `localStorage` serta fitur ekspor/impor *save file* JSON.
- [ ] Tambahkan efek suara (*sound effects*) halus untuk notifikasi tiket, alarm krisis, dan pencairan anggaran.
- [ ] *Playtesting* 3 kuartal penuh untuk kalibrasi angka biaya operasional dan tingkat kesulitan *event*.
