
# SKILLS.md — Kapabilitas & Modul Domain

Daftar modul keahlian teknis yang digunakan untuk membangun dan menyeimbangkan *GovTech Tycoon*.

## Skill 1: Game Loop & Tick Engine (`engine-simulation`)

- **Tujuan:** Mengatur detak waktu permainan (1 *tick* = 1 jam simulasi; 24 *tick* = 1 hari).
- **Tanggung Jawab:**
  - Mengakumulasi permintaan layanan (*requests per second*) dari berbagai sektor warga.
  - Mendistribusikan beban ke node server yang aktif.
  - Menghitung degradasi kesehatan perangkat dan konsumsi daya listrik.

## Skill 2: Economy & APBD Balancing (`economy-balancing`)

- **Tujuan:** Menjaga kurva kesulitan finansial tetap menantang namun adil.
- **Tanggung Jawab:**
  - Menghitung pencairan anggaran kuartalan berdasarkan skor **IKM (Indeks Kepuasan Masyarakat)**.
  - Mengatur perbandingan biaya CAPEX (*on-premise* server) vs OPEX (sewa *cloud*, gaji staf IT, tagihan listrik).

## Skill 3: Network & Data Hub Topology (`topology-graph`)

- **Tujuan:** Memvisualisasikan hubungan antar-instansi dan jalur integrasi data.
- **Tanggung Jawab:**
  - Validasi koneksi node (misal: Layanan Bansos membutuhkan koneksi aktif ke Database Kependudukan agar tidak terjadi penalti *data ganda*).
  - Menghitung latensi jaringan dan *bottleneck bandwidth*.

## Skill 4: Incident & Chaos Generator (`event-director`)

- **Tujuan:** Menciptakan dinamika permainan melalui kejadian acak berbasis kondisi kota.
- **Tanggung Jawab:**
  - Memicu *event* berdasarkan ambang batas risiko (contoh: risiko *cyber attack* naik jika skor *Security Patch* di bawah 40%).
  - Menyediakan pilihan respons bagi pemain (*Mitigasi Cepat* vs *Investigasi Menyeluruh*).
