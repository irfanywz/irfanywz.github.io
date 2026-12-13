---
description: Tambah entri perubahan ke content/change-log.md dari pekerjaan sesi ini
argument-hint: [versi] [catatan perubahan]
allowed-tools: Read, Edit, Bash(npm run check:*), Bash(npm run build:*), Bash(git diff:*), Bash(git status:*), Bash(git log:*)
---

Tulis entri `content/change-log.md`. Jangan mengarang perubahan: hanya catat yang benar-benar ada di sesi ini atau di diff yang kamu baca.

1. **Kumpulkan bahan.** Sumber berurutan:
   - Catatan dari user: `$ARGUMENTS` (kalau berisi versi seperti `3.2.0`, itu versi yang dipakai; sisanya adalah inti perubahan).
   - Perubahan git: `git status --short`, `git diff --stat`, `git diff` pada file kode yang berubah (`themes/`, `content/` selain change-log, `hugo.toml`, `scripts/`).
   - Perubahan yang kamu lakukan sendiri di sesi ini.
   Jika tidak ada bukti perubahan apa pun, berhenti dan beri tahu user — jangan menulis entri kosong.

2. **Baca file dulu.** Buka `content/change-log.md` dan cocokkan dengan sumber terbaru. Strukturnya: front matter dengan array `changelog`, versi terbaru di paling atas, tiap item berisi `version`, `date`, dan `changes` (`tag` + `description`).

3. **Tentukan blok tujuan.**
   - Kalau blok teratas bertanggal **hari ini** dan belum di-commit/dirilis, **tambahkan entri ke blok itu** — jangan membuat versi baru untuk pekerjaan di hari yang sama.
   - Kalau tidak, buat blok baru di paling atas. Versi diambil dari argumen; kalau tidak ada, **tanya user** versi berapa yang dipakai (jangan menebak aturan semver sendiri).
   - Tanggal pakai bahasa Indonesia: `13 Desember 2026`.

4. **Tulis entri.** Aturan yang harus diikuti:
   - `tag` hanya salah satu dari: `Fitur Baru`, `Peningkatan`, `Perbaikan`, `Pembaruan` — tag lain dirender abu-abu oleh `themes/hugo-ywz/layouts/change-log/single.html`.
   - `description` **satu kalimat bahasa Indonesia**, tanpa titik di akhir, ditulis dalam tanda kutip ganda, dan menjelaskan **efek yang dirasakan pengunjung** — bukan detail kode, nama file, nama partial, atau nama class.
   - Satu perubahan nyata = satu entri. Gabungkan perubahan sejenis jadi satu kalimat; jangan pecah jadi beberapa entri teknis.
   - Hindari karakter `:` di dalam `description` tanpa alasan kuat — kalau perlu, tetap di dalam kutip ganda.
   - Jangan menyalin pesan commit mentah; tulis ulang untuk pembaca situs.

5. **Periksa hasil.** Pastikan indentasi YAML konsisten (2 spasi per level, `changes` sejajar dengan `version`/`date`), urutan versi tetap menurun, dan tidak ada entri duplikat dengan blok sebelumnya. Lalu jalankan `npm run check` dan lanjut hanya jika lolos.

6. **Tampilkan ringkasan**: blok versi yang disentuh, daftar entri baru (tag + kalimatnya), dan diff singkat file tersebut. Jangan commit dan jangan push — itu tugas `/selesai`.

Catatan dari user (jika ada): $ARGUMENTS
