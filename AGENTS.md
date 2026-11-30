
---

### 2. `AGENTS.md`

*(Panduan aturan kerja dan batasan teknis agar AI coding agent tetap konsisten saat menulis kode)*

```markdown
# AGENTS.md — Pedoman Pengembangan AI Agent

Dokumen ini menjadi acuan utama bagi seluruh AI coding agents yang berkontribusi pada repositori **GovTech Tycoon**.

## 1. Prinsip Arsitektur & Kode
- **Separation of Concerns:** Logika simulasi matematika (rumus trafik, kalkulasi beban CPU/RAM, keuangan, RNG *event*) **wajib** dipisahkan dari komponen UI Vue. Simpan seluruh logika inti di `src/engine/`.
- **Deterministic & Testable:** Fungsi kalkulasi per-*tick* harus berupa *pure functions* sebisa mungkin agar mudah diuji dengan unit test dan tidak menimbulkan *side-effect* tak terduga pada UI.
- **Strict TypeScript:** Dilarang menggunakan tipe `any`. Semua entitas game (`ServerNode`, `AgencyService`, `IncidentEvent`, `BudgetState`) wajib memiliki *interface* eksplisit di `src/types/`.

## 2. Konvensi Penamaan
- **File Komponen Vue:** `PascalCase.vue` (contoh: `CommandMap.vue`, `ServerRackModal.vue`).
- **Engine & Utilities:** `camelCase.ts` (contoh: `tickProcessor.ts`, `economyCalculator.ts`).
- **Pinia Stores:** `use[Domain]Store.ts` (contoh: `useGameStore.ts`, `useInfraStore.ts`).

## 3. Aturan UI/UX
- Gunakan tema gelap (*Command Center / NOC aesthetic*) dengan palet warna berbasis `slate-950`, aksen status `emerald-500` (normal), `amber-500` (waspada), dan `rose-500` (kritis).
- Hindari angka mengambang tanpa format; gunakan helper format mata uang (`Rp` / satuan anggaran `M` & `Jt`) dan persentase yang konsisten.
- Jangan memblokir layar utama dengan *modal* berlapis; notifikasi tiket/insiden berjalan secara non-intrusif di panel samping.

## 4. Alur Kerja Sebelum Commit
1. Pastikan tidak ada *error* TypeScript (`npm run type-check`).
2. Pastikan kecepatan simulasi (`1x`, `2x`, `4x`, `Pause`) tidak menyebabkan *memory leak* pada `setInterval` / `requestAnimationFrame`.
```
