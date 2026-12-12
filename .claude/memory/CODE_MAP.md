# CODE_MAP — peta file penting

## Root
| File | Tanggung jawab |
|---|---|
| `hugo.toml` | Konfigurasi situs: `[params]`, menu (main/footer/social/bottom), markup, taxonomies, permalinks, output formats, bahasa |
| `package.json` | Skrip npm: `start`, `build`, `dev`, `test`, `check`. Bertipe `commonjs` |
| `README.md` | Workflow harian, pembuatan konten, param, troubleshooting |
| `.claude/memory/ARCHITECTURE.md` | Arsitektur lengkap (dipindah dari root): layout, JS, Tailwind, tes |
| `.claude/memory/CHANGELOG.md` | Daftar perubahan (dipindah dari root) |
| `scripts/` | `dev.mjs`, `test.mjs`, `check.mjs` |
| `tests/` | Tes JS (Node `node:test` + loader di `tests/_setup`) |

## Content (`content/`)
Section: `posts`, `journal` (folder bundle tahun/Bulan/nama/index.md), `services`, `tools`, `prompt`/`animasi`/`musik` (item: `outputs: ["JSON"]`), `quote`, `kosa-kata` (satu file = satu kategori, `build: render: never`), `topics`, plus halaman (about/contact/membership/terms/dll).

## Theme (`themes/hugo-ywz/`)

### Layouts
| Folder | Isi |
|---|---|
| `_default/baseof.html` | Kerangka semua halaman (block config/head/main/footer) |
| `_partials/baseof/` (16) | head, css, js, js-bottom, header/footer, cookie consent, popup, loader, lightbox, terjemahan |
| `_partials/components/` (35) | music player, aplikasi quote/kosakata/prompt, kartu, paginasi muat lagi, SWG, view-count, `inline-js`, `inline-bundle` |
| `_partials/posts/` (30) | sidebar, daftar, kartu, `layout/<nama>.html` (dipilih dari front matter `layout`) |
| `_partials/services/` | `details`, `purchase-card`, `vars`, `donate-widget` (modal donasi bersama) |
| `_partials/config/site-ids.html` | Baca ID AdSense/GA/verifikasi/Firebase dari `[params]` |
| `_shortcodes/` (34) | kuis, spoiler, steps, youtube-lite, paywall, toc, dst. |
| `_markup/` (3) | render hook: image, link, table |

Per section: `list.html`/`single.html` + `*.index.json` untuk section yang datanya dibaca JS (prompt, animasi, musik, playlist-music, quote, kosa-kata, journal, tools, go). `index.json` root = indeks pencarian.

### assets/js
| Folder | Isi |
|---|---|
| `main.js` | Bundle global (Alpine, plugin, alpine-store.js, code.js) — `js.Build` defer |
| `footer.js` | nav-widget, third-party, cursor.js, favicon-dot.js |
| `pages/<halaman>/index.js` | Entry per halaman: `Alpine.data(...)` dalam 'alpine:init' |
| `pages/<halaman>/*.js` | Fungsi murni (tanpa DOM/Alpine), bisa dites |
| `components/<nama>/` | Komponen lintas halaman |
| `stores/<nama>.js` | Store Alpine global (nav, theme, lightbox, cookie-consent, translate, page-loader, share) |
| `features/<nama>.js` | Fitur opt-in (dimuat partial fiturnya) |
| `lib/` | http (fetchJson), html (escape), format (formatRupiah), cycle, web3form, defer |
| `prompt-app/NN-*.js` | Aplikasi prompt (file bernomor di-concat) |

### assets/css
`input.css` (sumber, `@import "tailwindcss"` + `@source`), `output.css` (hasil build, di-commit), `code.css`, `syntax.css`.

### archetypes
Template front matter untuk `hugo new` (dipakai perintah di README). Bukan dokumentasi.

## CI (.github/workflows/)
- `hugo.yaml`: deploy ke GitHub Pages (install Hugo 0.164.0, `npm ci`, `hugo --gc --minify` env production, deploy `public`).
- `test.yml`: jalankan `npm test`; gagal tidak menghentikan deploy.
