# irfanywz.web.id

Situs personal irfanywz: blog artikel, jurnal harian, toko produk/jasa, serta koleksi prompt, animasi, musik, dan alat. Dibangun dengan Hugo dan diterbitkan ke GitHub Pages. Repo ini memuat situs sekaligus theme-nya (`themes/hugo-ywz`, bukan submodule).

Stack: Hugo extended 0.164.0 (sama dengan GitHub Actions) · Tailwind CSS v4 via `@tailwindcss/cli` (plugin typography + iconify) · Alpine.js 3 + `@alpinejs/collapse` · JavaScript dibundle Hugo (`js.Build`/esbuild), tanpa framework lain · deploy ke GitHub Pages lewat GitHub Actions.
Bahasa UI dan dokumen: Indonesia (menu, teks UI, dan tulisan berbahasa Indonesia; `hugo.toml` memakai `locale` dan `[languages.id]` Indonesia).

@.claude/STATE.md

## Perintah dev

Jalankan dari root repo. Butuh Hugo extended 0.164.0 dan Node 20.6+.

| Perintah | Fungsi |
|---|---|
| `npm install` | Pasang dependency (sekali). |
| `npm start` (`z_start.bat`) | Preview: `hugo server` + Tailwind watch sekaligus (`scripts/dev.mjs`). |
| `npm run dev` | Tailwind watch saja (menulis `output.css`). |
| `npm test` | Tes JS saja. Wajib lewat `npm test`, bukan `node --test` (butuh loader di `tests/_setup`). |
| `npm run check` | Tes JS + build Hugo percobaan (`--renderToMemory`, flag sama seperti Actions). Jalankan sebelum publish. |
| `npm run build` | Build CSS final (minify) ke `themes/hugo-ywz/assets/css/output.css`. |
| `hugo new content ...` | Buat konten baru sesuai archetype (daftar di `README.md`). |

Tidak ada lint/typecheck terpisah; gerbang kualitasnya `npm run check`.

## Aturan kode

- `themes/hugo-ywz/assets/css/output.css` WAJIB ikut ter-commit: GitHub Actions tidak menjalankan Tailwind. Setelah mengubah class Tailwind, jalankan `npm run build` lalu commit `output.css`.
- Tulis class Tailwind utuh di sumber (`bg-rose-100`), jangan dirakit dinamis (`` `bg-${warna}-100` ``) — pemindai tidak menemukannya.
- Jangan hardcode ID/URL layanan eksternal di layout atau JS: taruh di `hugo.toml` `[params]`, baca lewat `_partials/config/site-ids.html`, teruskan ke JS lewat `params`.
- JS panjang jangan ditulis di template: simpan di `themes/hugo-ywz/assets/js/` lalu muat lewat partial `inline-bundle`; fungsi murni dipisah dan dites di `tests/`.
- Template pakai `site.Params` (bukan `.Site.Params`) dan `.Store` (bukan `.Scratch`). Template > ±250 baris dipecah jadi partial per area.
- `outputs: ["JSON"]` di prompt/animasi/musik jangan diubah (aplikasi membaca data dari JSON). Variabel isi prompt ditulis `[NAMA_VARIABEL]`, sama persis dengan `variables_config`.
- `assets/js/swg.js` dan `layouts/_shortcodes/lic.html` ter-obfuscate (paywall SWG) — jangan diubah; sumber terbaca di `themes/hugo-ywz/dev/lic/lic.source.html`.

## Peta (cari X di mana)

- Konfigurasi situs (params, menu, taxonomy, output) → `hugo.toml`
- Isi konten markdown per section → `content/` (`posts`, `journal`, `services`, `tools`, `prompt`/`animasi`/`musik`, `quote`, `kosa-kata`, `topics`)
- Template & pembungkus halaman → `themes/hugo-ywz/layouts/` (`_default/baseof.html`, `_partials/`, `_shortcodes/`)
- Data JSON untuk JS → `themes/hugo-ywz/layouts/index.json` dan `themes/hugo-ywz/layouts/*/*.index.json`
- JS situs (bundle, Alpine store, komponen, fitur) → `themes/hugo-ywz/assets/js/`
- Tailwind sumber & hasil → `themes/hugo-ywz/assets/css/input.css` → `output.css`
- ID layanan eksternal (GA, AdSense, Firebase, verifikasi) → `themes/hugo-ywz/layouts/_partials/config/site-ids.html`
- Template `hugo new` per jenis konten → `themes/hugo-ywz/archetypes/`
- Tes JS (format `node:test`, loader di `tests/_setup`) → `tests/*.test.mjs`
- Skrip dev/check & CI/deploy → `scripts/` dan `.github/workflows/hugo.yaml`, `.github/workflows/test.yml`

## Cara kerja

- Percayai Peta di atas. Jangan scan struktur folder dari awal. Pakai Grep jika Peta tidak cukup, lalu buka hanya file yang relevan.
- Jika ringkasan git tidak muncul di awal sesi, jalankan sendiri `git status -sb` dan `git log --oneline -5`.
- Sebelum mengubah file, buka dan cocokkan dengan source terbaru. Jika Peta salah, perbaiki barisnya.
- Bug: cari penyebab dan buktinya dulu. Jangan ubah kode sebelum disetujui.
- Setelah tiap tahap, jalankan pemeriksaan (typecheck, lint, test, build yang ada). Lanjut hanya jika lulus.
- Jangan pernah menjalankan deploy, migrasi ke data nyata, penghapusan data, atau push tanpa izin eksplisit.

## Wajib rencana tertulis dan persetujuan

Fitur besar, dan tugas apa pun yang menyentuh: skema database atau migrasi, auth dan izin, pembayaran, kontrak API publik, upgrade dependency besar, atau konfigurasi deploy.

## Memori

| File | Isi |
|---|---|
| `.claude/STATE.md` | Titik lanjut kerja. Dimuat otomatis. Ditimpa, bukan ditumpuk. Maksimal 20 baris. |
| `.claude/NOTES.md` | Integrasi, keputusan, pelajaran. Dibaca `/kerjakan`, tidak dimuat otomatis. |

1. Tulis hanya yang tidak bisa diturunkan dari kode atau git. Riwayat ada di `git log`.
2. Tulis hanya yang terverifikasi. Jika belum, tandai `(belum diverifikasi)`. Jangan mengarang.
3. Jangan pernah menulis secret, key, token, password, atau nilai env. Nama variabel saja.

## Perintah

| Perintah | Fungsi |
|---|---|
| `/pasang` | Sekali per proyek: mengenali stack dan mengisi penanda isi. |
| `/kerjakan <tugas>` | Bug, fitur, refactor, atau pertanyaan: rencana, implementasi, verifikasi, simpan. |
| `/selesai` | Tulis titik lanjut, periksa rahasia, commit dengan satu konfirmasi. Tidak push. |
