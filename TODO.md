# Roadmap MVP — GovTech Tycoon

Roadmap ini mencatat urutan implementasi. Item dicentang setelah perubahan benar-benar tersedia di repo.

## Fase 1: Fondasi dan Kontrak

- [x] Inisialisasi Vue 3, TypeScript, Vite, Tailwind CSS, Pinia, dan skrip `dev`, `build`, `type-check`.
- [x] Definisikan tipe inti (`ServerNode`, `AgencyService`, `IncidentEvent`, `BudgetState`) di `src/types/`.
- [x] Tetapkan state awal dan aturan satuan untuk demand, kapasitas, biaya, IKM, hari, serta kuartal.
- [x] Tentukan pendekatan RNG ber-seed agar hasil simulasi dapat direproduksi.

## Fase 2: Engine Simulasi

- [x] Implementasikan kalkulasi demand, distribusi beban server, error, dan kesehatan di `src/engine/tickProcessor.ts`.
- [x] Implementasikan biaya harian dan evaluasi/pencairan anggaran kuartalan di `src/engine/economyCalculator.ts`.
- [x] Implementasikan kepuasan layanan serta aturan integrasi Data Hub.
- [x] Tambahkan pengujian unit untuk rumus, batas hari/kuartal, dan determinisme RNG.

## Fase 3: Command Center MVP

- [x] Bangun layout HUD, peta/topologi, panel tiket dan insiden, serta dock aksi.
- [x] Muat seluruh 38 provinsi, 514 kabupaten/kota, 7.285 kecamatan, dan 83.762 desa/kelurahan dengan pemimpin, mandat, APBD/IKM skenario.
- [x] Gerakkan NPC secara deterministik melintasi hirarki wilayah dengan bobot prioritas setara.
- [x] Batasi aksi integrasi layanan menggunakan kewenangan dan anggaran wilayah pemilik layanan.
- [x] Tampilkan instansi dan server dengan indikator status beban yang konsisten.
- [x] Tambahkan aksi pembelian aset dan integrasi instansi.
- [x] Tambahkan kontrol `Pause`, `1x`, `2x`, `4x` dengan satu lifecycle timer yang bersih.
- [x] Tampilkan tren trafik dan IKM 30 hari terakhir.

## Fase 4: Insiden dan Progression

- [x] Implementasikan katalog 10 event dengan syarat kemunculan dan konsekuensi yang jelas.
- [x] Tambahkan pilihan respons dengan biaya serta durasi pemulihan.
- [x] Tambahkan staf, jaringan, dan tech tree sesuai prioritas setelah loop inti dapat dimainkan.

## Fase 5: Save dan Balancing

- [x] Tambahkan autosave localStorage dengan versi skema dan validasi impor/ekspor JSON.
- [x] Kalibrasi biaya, event, IKM, dan anggaran melalui simulasi tiga kuartal.
- [x] Tambahkan efek suara opsional setelah UX inti stabil.

## Kriteria Selesai MVP

- Aplikasi dapat dijalankan dan dibangun melalui skrip npm yang terdokumentasi.
- Satu kuartal permainan dapat diselesaikan tanpa tick ganda pada batas hari/kuartal.
- Speed/pause tidak meninggalkan timer aktif ganda.
- State dapat disimpan dan dipulihkan dari save versi yang didukung.
