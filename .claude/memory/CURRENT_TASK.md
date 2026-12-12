# CURRENT_TASK — status terbaru

Tanggal: 2026-12-12.

## Sesi 2026-12-12 — perombakan tampilan & konsistensi lintas halaman

**Yang dikerjakan:**
- Seragamkan tipografi: judul H1 halaman (`text-2xl sm:text-3xl md:text-4xl font-bold`) hampir di semua layout; header sidebar (jurnal/tools/prompt) jadi `text-lg sm:text-xl font-bold`; ukuran font sidebar list disamakan (item `text-xs`, label `text-[10px]`).
- `topics/list`: grid 4 kolom desktop; kartu solid + media block 4:3 (gambar `object-contain`, fallback gradasi+ikon); header rata kiri + badge jumlah topik; breadcrumb dihapus.
- `topics/term`: hapus kartu hero post pertama → seragam dengan kartu biasa.
- Avatar author jadi square (`rounded-2xl`) di `nosidebar-author.html` & `sidebar-author.html`.
- `services/list`: hapus chip varian & kategori; harga tidak di-truncate.
- `services/single`/`purchase-card.html`: gating `available` (sembunyikan aksi beli saat tidak tersedia → pesan "Item Tidak Tersedia" + CTA tanya ketersediaan `askAvailability`); produk gratis sembunyikan Total & blok kontak; heading adaptif (Produk/Jasa di `details.html`); hapus paramet `support_info` per-item; tambah support global dari `content/services/_index.md` (`support.telegram_group`).
- Modal donasi diekstrak ke partial **`_partials/services/donate-widget.html`** (dipakai shortcode `donate-download` & tombol unduh produk gratis). Wajib `x-teleport` ke body + `z-[200]` karena `aside` sticky menciptakan stacking context.
- Halaman `contact` didesain ulang: satu kartu besar flat; header rata kiri (ikon + judul + deskripsi) selaras dengan services/list & topics/list.
- Perbaikan bug `web3form.js`: form hanya di-reset saat sukses (isian tidak hilang saat galat); tes `tests/web3form.test.mjs` disesuaikan.
- Data dummy produk baru dibuat (dondoen, nosunkit, tubyu-live-app, tubyu-live-panel, tubyu-tracer, tubyu-aplod, tubyu-sentral, maz-auto, sixmufactory).

**Diverifikasi:** `npm run check` lolos (tes JS 104/104, build Hugo tanpa peringatan); `npm run build` menghasilkan `output.css`.

**Belum:** belum ada commit; perubahan masih mengumpul di working tree (59 modifikasi + 9 konten produk baru + partial baru `donate-widget.html`).

## Pekerjaan tertunda
- Commit seluruh perubahan sesi ini bila disetujui user (jalankan `npm run check` sebelum publish).
- Ganti isi data dummy produk dengan produk asli bila perlu.
- Item Todo lain di `README.md` bila relevan.

## Bug / kendala aktif
- Tidak ada yang diketahui. Catatan: paywall SWG (`swg.js`, `lic.html`) ter-obfuscate, jangan diubah.

## Sesi sebelumnya
- 2026-12-01: relokasi dokumentasi ke `.claude/memory/` (ARCHITECTURE & CHANGELOG), hapus `.claude-reff`, update referensi path.
- 2026-12-01: inisialisasi CLAUDE.md & struktur memori.
