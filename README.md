
# GovTech Tycoon: Command Center

Game simulasi manajemen infrastruktur digital dan layanan publik (*GovTech Tycoon*) berbasis web. Pemain berperan sebagai Kepala Dinas / Arsitek Sistem Pemerintahan yang bertugas memodernisasi layanan publik kota dari sistem manual terpisah (*silo*) menjadi ekosistem digital terintegrasi, stabil, dan aman.

## Fitur Utama (MVP)

- **Simulasi Tick-Based Real-Time:** Siklus harian/mingguan yang menghitung trafik warga, beban server, pengeluaran operasional, dan Indeks Kepuasan Masyarakat (IKM).
- **Manajemen Infrastruktur & Topologi:** Pengadaan server (*on-premise* vs *cloud*), jaringan fiber optik, dan perangkat lapangan (CCTV AI).
- **Integrasi Data Antar-Instansi:** Menghubungkan database terpisah (Dukcapil, Dinsos, Perizinan, Dishub) melalui *Data Hub* untuk menghilangkan duplikasi data dan mempercepat layanan.
- **Sistem Krisis & Random Events:** Penanganan lonjakan trafik pendaftaran, pemadaman listrik/gangguan jaringan, hingga insiden keamanan siber.

## Tech Stack

- **Frontend:** Vue 3 (Composition API) + TypeScript + Tailwind CSS
- **State Management:** Pinia (menyimpan *game state*, keuangan, dan metrik simulasi)
- **Visualisasi & Map:** Canvas / SVG Interactive Topology + Lucide Icons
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
