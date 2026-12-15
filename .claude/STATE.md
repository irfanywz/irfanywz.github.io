# STATE

Diperbarui: 2026-12-15
Status: Berjalan. Terverifikasi di mesin ini: `npm run check` lolos (semua tes JS, build Hugo tanpa peringatan).

## Titik lanjut
Commit `5318b37` sudah memuat seluruh rangkaian prompt-app, naskah, TOC tracking, membership, dan services. Yang belum masuk: `content/change-log.md` (blok 3.2.0, menunggu konfirmasi commit).

## Berikutnya
- [ ] Commit `content/change-log.md` (blok 3.2.0, 15 Desember 2026) — sudah lolos `npm run check`.
- [ ] Push kalau sudah yakin (commit `5318b37` dan sesi sebelumnya belum di-push).
- [ ] Ganti data dummy produk di `content/services/` dengan produk asli.
- [ ] `content/posts/01 - hello.md` punya `premium: true` tapi tanpa keyword `Premium`, jadi arsip `/keywords/premium/` berisi 11 bukan 12.

## Terblokir
kosong

## Uji manual tertunda
TOC: tracking bagian aktif (sorotan latar tanpa garis tepi) di light & dark, mobile & desktop. Prompt app: builder dua panel, tab Input Manual/Dari Database, kartu daftar ringkas. Membership: hero dua kolom, pita statistik, bilah CTA lengket di ponsel. Naskah: panel tampilan.
