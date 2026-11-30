
---

### 5. `docs/DESIGN.md`

```markdown
# Game Design Document (GDD) — GovTech Tycoon

## 1. Identitas & Tema
- **Genre:** Management / Infrastructure Tycoon / Strategy
- **Target Audiens:** Penggemar game simulasi sistem (*Game Dev Tycoon*, *Mini Motorways*, *Software Inc.*) serta praktisi teknologi.
- **Atmosfer:** Modern, taktis, satir ringan khas dinamika birokrasi dan proyek IT pemerintahan.

## 2. Core Gameplay Loop
1. **Pantau Keluhan:** Warga dan instansi mengirim tiket masalah (antrean panjang, server lambat, butuh pantauan lalu lintas).
2. **Bangun & Hubungkan:** Alokasikan APBD untuk membeli perangkat keras, merekrut tim teknis, dan menyambungkan instansi ke *Data Hub*.
3. **Jaga Stabilitas:** Tangani insiden mendadak (*traffic spike*, pemadaman listrik, serangan siber) sebelum skor kepercayaan publik anjlok.
4. **Evaluasi Kuartalan:** Setiap akhir kuartal (90 hari simulasi), skor IKM dievaluasi untuk menentukan kenaikan pagu anggaran berikutnya dan membuka wilayah/fitur baru.

## 3. Rumus Simulasi & Keseimbangan Awal
- **Skor Kepuasan Layanan ($S$):**
  $$S = 100 - (\text{ErrorRate} \times 1.5) - (\text{UnresolvedTickets} \times 3) + \text{IntegrationBonus}$$
- **Pencairan Anggaran Kuartalan:**
  $$\text{APBD}_{\text{baru}} = \text{BaseBudget} \times \left(0.5 + \frac{\text{IKM}}{100}\right)$$
  *(Jika IKM < 40%, pemain mendapat peringatan keras dari pimpinan daerah; jika IKM < 20% di akhir kuartal, Game Over / dicopot dari jabatan).*

## 4. Pohon Teknologi (Tech Tree)
- **Tier 1 (Digitalisasi Dasar):** Server Rak Lokal, Portal Layanan Satu Pintu, Helpdesk Tiket Online.
- **Tier 2 (Integrasi & Jaringan):** *Service Bus / Data Hub* (penghubung antar-dinas), Jaringan Fiber Optik Kota, Sistem Genset & UPS Otomatis.
- **Tier 3 (Smart City & AI):** *Auto-Scaling Cloud Cluster*, CCTV AI Pemantau Lalu Lintas & Keamanan, *Zero-Trust Security & SOC*.

## 5. Tata Letak Layar Utama (Command Center)
- **Top Bar:** Saldo APBD, Arus Kas Harian, Skor IKM (%), Tanggal & Kontrol Kecepatan (`Pause`, `1x`, `2x`, `4x`).
- **Center Area (70% lebar):** Peta skematik kota & diagram topologi jaringan interaktif (menampilkan aliran paket data antar-gedung instansi dan ruang server).
- **Right Sidebar (30% lebar):** Feed tiket masuk, peringatan insiden aktif dengan tombol aksi cepat, dan status beban server.
- **Bottom Dock:** Menu aksi cepat (`Infrastruktur`, `Integrasi Data`, `SDM / Tim`, `Riset Teknologi`, `Laporan Anggaran`).
```
