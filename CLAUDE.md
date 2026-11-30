# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Apa ini

Situs personal (`irfanywz.web.id`) dibangun dengan Hugo. Repo ini adalah situs SEKALIGUS theme-nya: `themes/hugo-ywz` bagian dari repo ini (bukan submodule).

- **Generator:** Hugo extended 0.164.0 (harus sama dengan GitHub Actions)
- **CSS:** Tailwind v4 via `@tailwindcss/cli` (plugin typography + iconify)
- **JS:** Alpine.js 3 + plugin collapse, dibuild Hugo (`js.Build`/esbuild). Tanpa framework lain.
- **Hosting:** GitHub Pages via GitHub Actions

**Baca `README.md` (workflow harian, pembuatan konten, param config) dan `.claude/memory/ARCHITECTURE.md` (layout teknis lengkap) dulu — keduanya otoritatif dan detail. File ini ringkasan kerja.**

## Perintah

Jalankan dari root repo. Butuh Hugo extended 0.164.0 dan Node 20.6+ (`npm install` sekali).

| Perintah | Tujuan |
|---|---|
| `npm start` | Preview situs + rebuild Tailwind live (memakai `scripts/dev.mjs`) |
| `npm run check` | Jalankan tes + build Hugo percobaan (tanpa menulis file, flag sama seperti GitHub Actions). Jalankan sebelum publish. |
| `npm test` | Tes saja (hanya Node; pakai `npm test`, jangan `node --test` langsung — butuh loader di `tests/_setup`) |
| `npm run build` | Build CSS final (minify): `themes/hugo-ywz/assets/css/output.css` |

### Penting: Tailwind / output.css

GitHub Actions TIDAK menjalankan Tailwind. `themes/hugo-ywz/assets/css/output.css` harus ikut ter-commit, atau perubahan class Tailwind apa pun (di layout, JS, atau konten) tidak muncul di situs live.

- Setelah mengubah class Tailwind, jalankan `npm run build` dan commit `output.css` yang dibuat ulang.
- Tailwind memindai seluruh repo; class harus ditulis **utuh** di sumber (jangan dirakit seperti `` `bg-${warna}-100` ``) atau tidak akan ditemukan.
- Konten baru: gunakan `hugo new content ...` sesuai tabel archetype di `README.md` (mis. `hugo new content posts/judul.md`, `hugo new -k services-free content services/nama.md`).

## Ringkasan arsitektur

- `hugo.toml` — konfigurasi situs (`[params]`, menu, markup, output). `hugo_backup.toml` cadangan lama, diabaikan Hugo.
- `content/` — isi situs (markdown). Section: `posts`, `journal`, `services`, `tools`, `prompt`/`animasi`/`musik`, `quote`, `kosa-kata`, `topics`, plus halaman (about/contact/membership/terms...).
- `themes/hugo-ywz/layouts/` — template Hugo.
  - `_default/baseof.html` membungkus semua halaman; halaman mengisi block `config`, `head`, `main`, `footer`.
  - Tiap section punya `list.html`/`single.html`; ada output `*.index.json` untuk section yang datanya dibaca JS (prompt, animasi, musik, quote, kosa-kata, journal, tools, go). `index.json` di root adalah indeks pencarian.
  - `_partials/` (~90 partial): `baseof/` (16), `components/` (35), `posts/` (30), `services/`, `about/`, `home/`, `config/site-ids.html`.
  - `_shortcodes/` (34) dan `_markup/` (3 render hook: image, link, table).
- `themes/hugo-ywz/assets/js/` — JS: `main.js` (bundle Alpine global), `footer.js`, `alpine-store.js`, `code.js`, `pages/<page>/`, `components/<name>/`, `stores/` (store Alpine: nav, theme, lightbox, cookie-consent, translate, page-loader, share), `features/` (opt-in), `lib/` (http, html, format, cycle, web3form, defer), `prompt-app/NN-*.js` (concat bernomor).
- `themes/hugo-ywz/assets/css/` — `input.css` (sumber), `output.css` (hasil build di-commit), `code.css`, `syntax.css`.
- `data/` — data pendukung (mis. `aff.yml`). `static/` — file apa adanya.
- `tests/` — tes JS (via `npm test`). Tambah tes sebagai `tests/nama.test.mjs` (format `node:test`).
- `scripts/` — `dev.mjs`, `test.mjs`, `check.mjs`.
- `.github/workflows/` — `hugo.yaml` (deploy ke Pages), `test.yml` (tes JS; bisa gagal tanpa menghalangi deploy).

### Cara script sampai ke halaman (penting)

1. **Bundle global** (`js.Build`, `defer`): `main.js`, `footer.js`, `view-count.js`, dst. — hampir semua halaman.
2. **`inline-bundle`** partial: komponen Alpine & script khusus halaman (journal, music player, quote, search, services, contact...). Dibuild `js.Build` dan disisipkan **inline** — komponen Alpine harus terdaftar sebelum `Alpine.start()` di `main.js`, jadi inline menjamin urutan. `import * as params from '@params'` membaca data Hugo.
3. **`inline-js`** partial: redirect kecil langsung (`go-redirect.js`, `404-redirect.js`).

## Konvensi

- Template: pakai `site.Params` (bukan `.Site.Params`) dan `.Store` (bukan `.Scratch`). Param opsional: `{{ if .Params.x }}` atau `| default`.
- Jangan hardcode ID/URL layanan eksternal di layout atau JS — taruh di `hugo.toml` `[params]`, baca lewat `config/site-ids.html`, kirim ke JS lewat `params`.
- JS panjang jangan ditulis di template: taruh di `assets/js/` lalu pakai `inline-bundle`. Fungsi murni dipisah ke file sendiri dan dites.
- Template > ±250 baris → pecah jadi partial per area visual; nilai turunan bersama ditaruh di partial yang `return` (contoh: `services/vars.html`).

## Hal yang perlu diperhatikan

- `content/membership.md` dan `themes/hugo-ywz/layouts/services/list.html` sedang dimodifikasi (WIP) di working tree.
- `assets/js/swg.js` dan `layouts/_shortcodes/lic.html` **ter-obfuscate** (paywall Google/SWG untuk post premium) — jangan diubah. Referensi sumber terbaca: `themes/hugo-ywz/dev/lic/lic.source.html`. Catatan: paywall dekripsi sisi klien tidak aman secara kriptografi.
- Hitungan view/reaksi (Firebase) memakai get-lalu-update, bukan `increment()` atomik; pengunjung bersamaan bisa menghitung kurang. Cek juga aturan Realtime Database — kalau klien boleh menulis bebas, siapa pun bisa mengisi angka sembarang.
- `z_publish.bat` memakai `git push --force` (menimpa riwayat). `github.bat` pilihan `[1]` melakukan push biasa. Utamakan push biasa.
- Peringatan build `WARN config/site-ids` berarti ada param `[params]` kosong dan theme memakai nilai cadangan lama.
- ID eksternal di `hugo.toml` asli (AdSense/GA/Firebase) — jangan commit nilai test/placeholder di atasnya.

## Memori proyek & perintah

- Status berjalan ada di `.claude/memory/AI_HANDOFF.md` dan `CURRENT_TASK.md`; peta file di `CODE_MAP.md`; keputusan di `DECISIONS.md`; arsitektur dan changelog lengkap di `.claude/memory/ARCHITECTURE.md` dan `.claude/memory/CHANGELOG.md`.
- Slash command: `/lanjut` untuk melanjutkan pekerjaan dari langkah tercatat; `/memory-update` untuk memperbarui memori akhir sesi.
