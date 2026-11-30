# AI_HANDOFF — titik masuk utama

**Proyek:** situs personal irfanywz.web.id (Hugo). Situs statis + theme in-repo `themes/hugo-ywz`. Detail lengkap: `README.md`, `PROJECT.md`, serta `ARCHITECTURE.md` dan `CHANGELOG.md` di `.claude/memory/`.

**Status:** situs aktif & sudah live via GitHub Pages. Sistem memori proyek baru disiapkan: `.claude/memory/` (7 file) + `.claude/commands/` (`/lanjut`, `/memory-update`); `ARCHITECTURE.md` & `CHANGELOG.md` dipindah dari root ke memori; folder contoh `.claude-reff` dihapus. Working tree mengumpulkan perubahan belum di-commit (dokumentasi + memori + WIP membership).

**File relevan untuk lanjut:**
- Pembuatan konten: `README.md` (tabel archetype `hugo new`).
- Layout & desain: `themes/hugo-ywz/layouts/` (partial, shortcode, render hook).
- JS: `themes/hugo-ywz/assets/js/` (`pages/`, `components/`, `stores/`, `features/`, `lib/`).
- Config: `hugo.toml`; arsitektur & changelog di `.claude/memory/`.

**Langkah berikutnya (spesifik):**
1. Lanjutkan/finalisasi perubahan membership (`content/membership.md` dan `layouts/services/list.html`).
2. Jalankan `npm run check` sebelum publish (jika ada perubahan class Tailwind, `npm run build` + commit `output.css`).
3. Commit perubahan sesi ini bila disetujui user.

**Bug / kendala aktif:** tidak ada yang diketahui selain WIP di working tree. Ingat: SWG/paywall (`swg.js`, `lic.html`) ter-obfuscate, jangan diubah.

**Keputusan yang tidak boleh dilanggar** (lihat `DECISIONS.md`):
- Commit `output.css` setiap ada perubahan tampilan.
- Jangan hardcode ID eksternal; pakai `hugo.toml` + `site-ids.html`.
- Jangan mengubah `outputs: ["JSON"]` pada prompt/animasi/musik (data dibaca aplikasi dari JSON).
