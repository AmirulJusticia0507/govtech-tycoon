
# GovTech Tycoon: Command Center

Game simulasi manajemen infrastruktur digital dan layanan publik (*GovTech Tycoon*) berbasis web. Pemain berperan sebagai Kepala Dinas / Arsitek Sistem Pemerintahan yang bertugas memodernisasi layanan publik kota dari sistem manual terpisah (*silo*) menjadi ekosistem digital terintegrasi, stabil, dan aman.

## Fitur Saat Ini

- Dashboard Command Center responsif dengan topologi jaringan, metrik, layanan, anggaran, dan aktivitas sistem.
- Peta skematik interaktif 38 provinsi, profil pemimpin simulasi, mandat wilayah, IKM, dan APBD per wilayah.
- Hierarki 91.599 provinsi/kabupaten-kota/kecamatan/desa-kelurahan dengan navigasi bertingkat dan 24 NPC yang menjelajah semua wilayah berbobot sama.
- Aturan otoritas pusat/provinsi/daerah untuk kebijakan nasional, jaringan antarprovinsi, dan layanan lokal.
- Simulasi tick per jam dengan kontrol `Pause`, `1x`, `2x`, dan `4x`.
- Integrasi layanan Data Hub, kapasitas server, IKM, insiden sederhana, dan perubahan anggaran periodik.

## Target Fitur MVP

- **Simulasi Tick-Based Real-Time:** Siklus harian/mingguan yang menghitung trafik warga, beban server, pengeluaran operasional, dan Indeks Kepuasan Masyarakat (IKM).
- **Manajemen Infrastruktur & Topologi:** Pengadaan server (*on-premise* vs *cloud*), jaringan fiber optik, dan perangkat lapangan (CCTV AI).
- **Integrasi Data Antar-Instansi:** Menghubungkan database terpisah (Dukcapil, Dinsos, Perizinan, Dishub) melalui *Data Hub* untuk menghilangkan duplikasi data dan mempercepat layanan.
- **Sistem Krisis & Random Events:** Penanganan lonjakan trafik pendaftaran, pemadaman listrik/gangguan jaringan, hingga insiden keamanan siber.

## Tech Stack

- **Frontend:** Vue 3 (Composition API) + TypeScript + Vite
- **State Management:** Pinia (menyimpan *game state*, keuangan, dan metrik simulasi)
- **Visualisasi & Map:** SVG dan CSS
- **Backend (Opsional - Fase 2):** Python FastAPI + PostgreSQL (untuk *cloud save* dan *leaderboard* efisiensi kota)

## Cara Menjalankan (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Jalankan server development
npm run dev

# 3. Build untuk produksi
npm run build
```

Pemeriksaan tipe TypeScript:

```bash
npm run type-check
```

Data kode dan nama wilayah dimuat dari rilis [wilayah-id v1.0.2](https://github.com/dhanyyudi/wilayah-id/tree/v1.0.2), yang merujuk kode wilayah Kemendagri 2025. Aplikasi memerlukan internet saat pertama kali memuat data. Posisi kecamatan, desa, dan NPC adalah koordinat simulasi untuk gameplay, bukan batas atau peta geospasial resmi. Nama pemimpin, APBD, dan IKM di bawah provinsi adalah data fiktif skenario.
