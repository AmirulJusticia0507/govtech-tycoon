
# Arsitektur Sistem — GovTech Tycoon

## 1. Gambaran Umum

Aplikasi berjalan secara *client-first* menggunakan arsitektur **Single Page Application (SPA)** dengan pemisahan tegas antara **Simulation Engine** (lapisan logika murni) dan **Presentation Layer** (Vue 3 + Pinia).

```text
+-------------------------------------------------------+
|                 UI Layer (Vue 3 + Tailwind)           |
|  [Top HUD: APBD, IKM, Waktu]  [Command Center Map]    |
|  [Panel Infrastruktur]        [Log Tiket & Insiden]   |
+---------------------------+---------------------------+
                            | Reactive State & Actions
                            v
+-------------------------------------------------------+
|              State Management (Pinia Stores)          |
|  - useGameStore (waktu, speed, skor IKM, status)      |
|  - useFinanceStore (saldo APBD, pemasukan, beban)     |
|  - useInfraStore (server, jaringan, instansi, staf)   |
+---------------------------+---------------------------+
                            | Tick Execution (1000ms / speed)
                            v
+-------------------------------------------------------+
|            Core Simulation Engine (Pure TS)           |
|  - TrafficGenerator -> LoadBalancer -> HealthMonitor  |
|  - IntegrationResolver -> EventDirector               |
+-------------------------------------------------------+
```



2. Model Data Inti (src/types/game.ts)
   AgencyNode: Merepresentasikan layanan publik (Kependudukan, Kesehatan, Perizinan, Sosial, Transportasi). Memiliki atribut demandRate, isDigitized, isIntegrated, dan satisfactionScore.

InfraNode: Merepresentasikan aset teknis (Server Lokal, Cloud Instance, Data Hub / ESB, CCTV AI). Memiliki atribut capacityRps, currentLoad, powerUsageKw, securityLevel, dan health (0–100).

StaffMember: SDM teknis (BackendDev, NetEng, SecOps, Helpdesk) yang mempercepat penyelesaian tiket dan mengurangi tingkat kerusakan perangkat.

Incident: Tiket gangguan aktif dengan severity (low | medium | critical), timeRemaining, dan dampak penalti terhadap IKM per tick.

3. Siklus Eksekusi Per-Tick (processTick)
   Generate Traffic: Hitung total request warga berdasarkan populasi kota + pengali jam sibuk.

Route & Integrate: Cek apakah instansi sudah terhubung ke Data Hub. Jika belum, tambahkan overhead beban +35% (simulasi proses verifikasi manual).

Calculate Server Load: Bandingkan total beban vs kapasitas server aktif. Jika load > 100%, turunkan health server dan naikkan error rate.

Update IKM & Finance: Konversi error rate dan kecepatan layanan menjadi perubahan skor IKM. Potong biaya operasional harian dari saldo APBD.

Evaluate Events: Jalankan probabilitas munculnya insiden baru dan perbarui durasi insiden yang sedang berlangsung.

4. Persistensi Data
   Local Save: Serialisasi seluruh Pinia state ke localStorage dengan versi skema (save_v1) + fitur ekspor/impor file .json.
