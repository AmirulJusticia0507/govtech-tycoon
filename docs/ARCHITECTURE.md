# Arsitektur Sistem — GovTech Tycoon

## 1. Tujuan dan Batas Sistem

GovTech Tycoon adalah aplikasi web client-first berbentuk SPA. Antarmuka Vue menampilkan kondisi kota dan menerima aksi pemain. Pinia menyimpan state permainan. Engine TypeScript di `src/engine/` menghitung perubahan state tanpa bergantung pada Vue, DOM, waktu sistem, atau sumber acak global.

```text
Vue UI (input dan tampilan)
        │ aksi / state reaktif
        ▼
Pinia stores (state sesi dan orkestrasi)
        │ snapshot + aksi pemain
        ▼
src/engine (kalkulasi simulasi deterministik)
        │ state hasil tick
        └──────────────► Pinia stores
```

Backend untuk cloud save atau leaderboard berada di luar MVP dan baru dipertimbangkan setelah loop permainan client-side stabil.

## 2. Modul dan Tanggung Jawab

- `src/types/`: kontrak TypeScript eksplisit untuk state dan entitas permainan.
- `src/engine/`: kalkulasi trafik, kapasitas, integrasi, keuangan, kepuasan, serta pemilihan dan resolusi event. Fungsi menerima input eksplisit dan menghasilkan hasil baru.
- Pinia stores: menyimpan state sesi, menerima aksi pemain, memanggil engine, dan mengelola lifecycle timer.
- Komponen Vue: menampilkan state dan mengirim aksi. Komponen tidak menghitung rumus simulasi.
- Persistensi: adapter save/load memvalidasi versi dan bentuk data sebelum state dipulihkan.

Timer hanya dimiliki satu tempat (store atau composable loop). Perubahan kecepatan dan pause harus membersihkan timer sebelumnya sebelum membuat timer baru; timer tidak disimpan dalam save game.

## 3. Entitas Inti

Semua tipe berikut didefinisikan eksplisit di `src/types/`, tanpa `any`.

- `ServerNode`: aset komputasi aktif, kapasitas dalam request per detik, beban, kesehatan, konsumsi daya, biaya, dan tingkat keamanan.
- `AgencyService`: layanan publik, demand dasar, status digitalisasi, skor kepuasan, serta referensi koneksi integrasi.
- `IncidentEvent`: insiden yang sedang berlangsung, tingkat keparahan, sisa durasi tick, dan dampak yang masih berlaku.
- `BudgetState`: saldo APBD, biaya operasional, pemasukan, serta informasi periode anggaran.
- Tipe tambahan seperti staf, jaringan, riwayat metrik, dan status simulasi boleh ditambahkan di berkas tipe yang sama saat kebutuhan implementasi muncul.

### Hierarki wilayah dan kewenangan

`GovernmentRegion` memodelkan pusat dan profil skenario 38 provinsi. `AdministrativeArea` memuat seluruh 91.599 entitas administratif: 38 provinsi, 514 kabupaten/kota, 7.285 kecamatan, dan 83.762 desa/kelurahan. Setiap entitas punya kode, `parentCode`, level, pemimpin simulasi, mandat, APBD/IKM skenario, dan `priorityWeight: 1`. Nama pemimpin, anggaran, dan skor di bawah provinsi adalah data fiktif, bukan klaim pejabat atau angka resmi.

Data kode dan nama diambil saat runtime dari CSV `region-id` v1.0.2 yang merujuk kode wilayah Kemendagri 2025. Dataset divalidasi terhadap jumlah entitas sebelum dipasang ke store. Empat CSV dimuat satu kali, lalu dibangun indeks kode dan daftar anak wilayah. Hal ini membuat penjelajahan hirarki dan routing NPC tetap ringan; aplikasi memerlukan koneksi internet saat data dimuat.

Aturan tindakan ditempatkan di `src/engine/authorityRules.ts`, bukan di komponen peta. Kebijakan nasional dan jaringan antarprovinsi berada di level pusat; koordinasi serta alokasi provinsi berada di provinsi; eksekusi layanan lokal berada di pemerintah daerah. Layanan awal disebar ke semua provinsi dan demand dibagi merata agar beban awal seimbang. Semua wilayah mempunyai bobot prioritas sama.

`NpcAgent` memulai dan memilih tujuan dari seluruh desa/kelurahan dengan bobot seragam. `src/engine/npcMovement.ts` mencari leluhur bersama dan membuat rute melalui hirarki kecamatan, kabupaten/kota, provinsi, dan pusat. NPC bergerak satu simpul administratif per tick dengan RNG ber-seed. Koordinat untuk tingkat di bawah provinsi adalah posisi simulasi yang diturunkan deterministik dari kode wilayah; visual peta tidak menyatakan batas geospasial resmi.

Istilah konseptual lama dipetakan sebagai berikut: `AgencyNode` menjadi `AgencyService`, `InfraNode` untuk aset server menjadi `ServerNode` (aset non-server memakai tipe tersendiri), dan `Incident` menjadi `IncidentEvent`. `StaffMember` tetap tipe tambahan jika sistem SDM masuk ke implementasi.

## 4. Waktu dan Siklus Tick

- Satu tick mewakili satu jam simulasi.
- Kecepatan `1x`, `2x`, dan `4x` mengubah jeda nyata antar-tick; tidak mengubah hasil satu tick.
- `Pause` menghentikan timer. Engine tidak membaca jam sistem.
- Satu hari terdiri dari 24 tick. Pengeluaran dan pendapatan harian diproses tepat sekali pada batas hari, bukan di setiap tick.
- Satu kuartal MVP terdiri dari 90 hari simulasi (2.160 tick). Evaluasi dan pencairan APBD dilakukan tepat sekali pada batas kuartal.

Urutan konseptual `processTick`:

1. Hitung demand layanan dari demand dasar dan faktor jam sibuk yang diturunkan dari jam simulasi.
2. Terapkan overhead integrasi 35% pada layanan yang belum terhubung ke Data Hub.
3. Distribusikan request ke server aktif dan hitung utilisasi, error, serta perubahan kesehatan.
4. Perbarui kepuasan layanan dan dampak insiden yang aktif.
5. Perbarui durasi insiden dan tentukan event baru melalui sumber acak ber-seed yang diberikan sebagai input.
6. Pada batas hari, catat biaya/pendapatan harian; pada batas kuartal, evaluasi IKM dan proses anggaran.

Fungsi engine menerima seluruh input yang memengaruhi hasil, termasuk seed/keadaan RNG, dan mengembalikan state berikutnya serta data keluaran yang diperlukan UI. Hal ini menjaga simulasi dapat direproduksi dan diuji.

## 5. Kepuasan dan Keuangan

Rumus awal di GDD adalah baseline desain, bukan implementasi yang sudah tervalidasi. Implementasi harus membatasi nilai IKM ke rentang 0–100 dan menetapkan satuan error rate serta tiket sebelum balancing.

```text
Skor layanan = clamp(100 - (errorRate × 1,5)
                     - (unresolvedTickets × 3)
                     + integrationBonus, 0, 100)
APBD kuartal berikutnya = baseBudget × (0,5 + IKM / 100)
```

Ambang peringatan IKM di bawah 40 dan kondisi game over di bawah 20 pada penutupan kuartal mengikuti GDD. Biaya operasional dipotong pada penutupan hari; transfer APBD hanya pada penutupan kuartal. Semua nominal menggunakan Rupiah dan format tampilan konsisten.

## 6. Persistensi

Save lokal menyimpan state permainan, bukan state UI sementara atau timer. Berkas save memiliki nomor versi skema (mulai dari `save_v1`). Impor memvalidasi versi dan struktur sebelum mengganti state aktif; save yang tidak valid ditolak dengan pesan yang dapat dipahami pemain. Migrasi antarversi ditambahkan ketika format save berubah.

## 7. Kriteria Implementasi

- Tidak ada logika simulasi atau RNG global di komponen UI.
- Fungsi kalkulasi tick menerima input eksplisit dan tidak mengubah input.
- Semua entitas inti memiliki tipe eksplisit; tipe `any` dilarang.
- Timer tidak berlipat ketika speed berubah atau simulasi dijeda.
- Batas hari dan kuartal menghasilkan tepat satu pemrosesan biaya atau anggaran.
