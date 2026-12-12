# AI_HANDOFF — titik masuk utama

**Proyek:** situs personal irfanywz.web.id (Hugo). Situs statis + theme in-repo `themes/hugo-ywz`. Detail lengkap: `README.md`, `PROJECT.md`, serta `ARCHITECTURE.md` dan `CHANGELOG.md` di `.claude/memory/`.

**Status:** situs aktif & live via GitHub Pages. Sesi 2026-12-12: perombakan tampilan & konsistensi lintas halaman (tipografi, topics/list, services, contact, modal donasi, bug web3form). Semua lolos `npm run check`; perubahan **belum di-commit** (working tree mengumpulkan 59 modifikasi + produk dummy baru + partial `donate-widget.html`).

**File relevan untuk lanjut:**
- Pembuatan konten: `README.md` (tabel archetype `hugo new`).
- Layout & desain: `themes/hugo-ywz/layouts/` (partial, shortcode, render hook).
- JS: `themes/hugo-ywz/assets/js/` (`pages/`, `components/`, `stores/`, `features/`, `lib/`).
- Config: `hugo.toml`; arsitektur & changelog di `.claude/memory/`.

**Langkah berikutnya (spesifik):**
1. Commit seluruh perubahan sesi ini bila disetujui user (jalankan `npm run check` sebelum publish; `npm run build` + commit `output.css` sudah dilakukan).
2. Ganti data dummy produk dengan produk asli bila perlu.
3. Finalisasi hal lain di `README.md` bila relevan.

**Bug / kendala aktif:** tidak ada yang diketahui. Ingat: SWG/paywall (`swg.js`, `lic.html`) ter-obfuscate, jangan diubah.

**Keputusan yang tidak boleh dilanggar** (lihat `DECISIONS.md`):
- Commit `output.css` setiap ada perubahan tampilan.
- Jangan hardcode ID eksternal; pakai `hugo.toml` + `site-ids.html`.
- Jangan mengubah `outputs: ["JSON"]` pada prompt/animasi/musik (data dibaca aplikasi dari JSON).
- Modal donasi harus `x-teleport` ke body (lihat `DECISIONS.md` #12). `