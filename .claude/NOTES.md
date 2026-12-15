# NOTES

Hanya yang tidak bisa diturunkan dari kode atau git. Setiap entri maksimal 3 baris. Hapus yang sudah usang.

## Integrasi dan env
Tidak ada `.env`/`.env.example`; ID layanan ditaruh di `hugo.toml` `[params]` dan dibaca lewat `_partials/config/site-ids.html`.
- `adsensePublisherId`, `googleAnalyticsId` (juga `[services.googleAnalytics].id`), `googleSiteVerification`, `firebaseDatabaseUrl` — GA, AdSense, verifikasi Search Console, Firefox Realtime DB untuk view & reaksi.
- Web3Forms (form kontak & support): `access_key` di input hidden HTML. Disqus: shortname disebut di `assets/js/disqus-count.js`.
- Open-Meteo (cuaca navigasi) tanpa key, koordinat dari `weatherLatitude`/`weatherLongitude`. SWG membership pakai `params.swg.productId`.

## Keputusan
D-001 (2026-12-12) ID eksternal dipusatkan di `hugo.toml [params]` — `site-ids.html` memakai nilai lama sebagai fallback + `WARN` bila param kosong. Konsekuensi: isi param di `hugo.toml`, jangan hardcode di layout.
D-002 (2026-12-15) Sub-prompt prompt-app dibaca dari `sub_prompt:` di front matter (map key → `title`/`prompt`/`weight`), digabung dengan `desc_prompt`/`image_prompt` lama oleh `components/prompt-app/sub-prompts.html`. Menambah sub-prompt = edit markdown saja.
D-003 (2026-12-15) Halaman alat (`layouts/tools/single.html`) hanya `{{ .Content }}`; seluruh tampilan milik markdown. Header = shortcode `tool-header` (title/icon/description dari front matter), isi dibungkus `rawhtml`, nilai teks lewat `param`. Drawer butuh scope `toolsDrawerApp()`, jadi scope Alpine membungkus `.Content` di `single.html`, bukan di markdown.

## Pelajaran
L-001 Paywall SWG memakai dekripsi di sisi klien sehingga tidak aman secara kriptografi (catatan lama) — jangan andalkan untuk melindungi konten sensitif.
L-002 `tests/archetypes.test.mjs` menolak action template (`{{ ... }}`) di file archetype, termasuk di luar front matter. Dokumentasi archetype harus berupa komentar `#` di dalam front matter.
L-003 Formatter de-minify yang menambah newline di antara tag juga mengisi `<textarea>` kosong dengan whitespace, sehingga nilai awalnya bukan string kosong. Setelah merapikan HTML, selalu cek isi textarea/pre.
