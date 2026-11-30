# PROJECT — situs irfanywz.web.id

## Tujuan
Situs personal (blog) `irfanywz.web.id` yang dibangun dengan Hugo. Isi: artikel (`posts`), jurnal (`journal`), produk/jasa berbayar (`services`), tools, prompt/animasi/musik, kutipan, kosakata, topik, membership. Bahasa isi: Indonesia.

Repo ini sekaligus memuat theme-nya: `themes/hugo-ywz` (bagian repo, bukan submodule).

## Teknologi
Hugo extended 0.164.0 · Tailwind v4 (`@tailwindcss/cli`) + typography + iconify · Alpine.js 3 + collapse · GitHub Pages via GitHub Actions (deploy + Test JS). Tanpa framework JS lain.

## Aturan pengembangan
- `assets/css/output.css` (hasil build Tailwind) WAJIB di-commit — CI tidak menjalankan Tailwind.
- Class Tailwind ditulis utuh di sumber; jangan dirakit dinamis.
- ID/URL layanan eksternal (AdSense/GA/verifikasi/Firebase) di `hugo.toml` `[params]`, dibaca lewat `config/site-ids.html`, bukan di-hardcode di layout/JS.
- Template pakai `site.Params` dan `.Store` (jangan `.Site.Params`/`.Scratch`).
- JS panjang di `assets/js/`, masuk halaman lewat `inline-bundle`. Fungsi murni dipisah & dites.
- Dokumen utama: `README.md` (workflow harian); `ARCHITECTURE.md` dan `CHANGELOG.md` sekarang berada di `.claude/memory/`. Memori mulai dari `AI_HANDOFF.md`.
