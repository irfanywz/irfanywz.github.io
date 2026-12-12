# DECISIONS — keputusan teknis dan alasannya

1. **`output.css` di-commit.** GitHub Actions tidak menjalankan Tailwind; tidak commit berarti perubahan class tidak muncul live. Setiap perubahan tampilan → `npm run build` + commit.
2. **Butuh Hugo extended 0.164.0** (sama dengan Actions). `hugo version` harus jalan.
3. **Tailwind class ditulis utuh** di sumber; deteksi otomatis memindai seluruh repo. Merakit class dinamis (`bg-${x}-100`) membuat class hilang.
4. **ID/URL layanan eksternal di `hugo.toml` `[params]`**, dibaca `config/site-ids.html`, dikirim ke JS lewat `params`. Tidak di-hardcode di layout/JS. Ada nilai cadangan + peringatan `WARN config/site-ids` saat kosong.
5. **Tiga cara inisialisasi script**: `main.js` (defer) vs `inline-bundle` (inline) vs `inline-js`. Komponen Alpine harus terdaftar sebelum `Alpine.start()` → inline-bundle untuk komponen.
6. **`outputs: ["JSON"]` di prompt/animasi/musik jangan diubah** — aplikasi prompt membaca data dari JSON.
7. **SWG/paywall** (`swg.js`, `lic.html`) ter-obfuscate; jangan diubah. Paywall dekripsi sisi klien tidak aman secara kriptografi (kunci di klien).
8. **Hitungan view/reaksi Firebase tidak atomik** (get lalu update). Risiko undercount; `increment()` menyentuh aturan DB. Periksa Realtime Database rules agar klien tidak bisa menulis bebas.
9. **`z_publish.bat` memakai `--force`** → menimpa riwayat GitHub. Gunakan `github.bat [1]` (push biasa) kecuali memang perlu.
10. **Dokumentasi arsitektur & changelog disimpan di `.claude/memory/`** (bukan root), mengikuti pola memori proyek. `ARCHITECTURE.md` dan `CHANGELOG.md` dipindah dari root ke `.claude/memory/` (2026-12-01). Referensi path di dokumen memakai `.claude/memory/...`. Folder contoh `.claude-reff` dihapus karena sudah tidak dipakai.
11. **Modal donasi diekstrak ke partial bersama `_partials/services/donate-widget.html`** — dipakai oleh shortcode `donate-download` dan tombol unduh produk gratis di `purchase-card.html`. Satu sumber sehingga perubahan tampilan otomatis berlaku di keduanya.
12. **Modal fixed di-`x-teleport` ke `<body>` + `z-[200]`** — karena dirender di dalam `aside` yang `sticky` (menciptakan stacking context), z-index saja tidak cukup untuk mengatasi elemen lain menembus (mis. header). Teleport melepaskan modal dari stacking context.
13. **Support layanan dibuat global dari `content/services/_index.md`** (`support.*`, termasuk `telegram_group`), dibaca via `CurrentSection.Params.support`. Param per-item `support_info` dihapus dari konten & archetype.
14. **Form Web3Forms hanya di-reset saat sukses** (bukan `form.reset()` unconditional di `finally`) supaya isian pengguna tidak hilang saat terjadi galat.
