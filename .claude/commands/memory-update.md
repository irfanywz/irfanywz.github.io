---
description: Perbarui memori proyek (.claude/memory) sesuai pekerjaan sesi ini
---

Perbarui memori proyek di `.claude/memory/` berdasarkan pekerjaan yang baru saja dilakukan di sesi ini. Ikuti langkah berikut.

1. **Kumpulkan perubahan.** Jika folder ini repo git, jalankan `git status` dan `git diff --stat`. Jika tidak, gunakan daftar file yang kamu ubah di sesi ini. Tandai juga keputusan teknis yang disepakati dengan user.

2. **Perbarui `CURRENT_TASK.md`** (wajib):
   - Tambahkan entri tanggal hari ini di bagian atas untuk pekerjaan sesi ini: apa yang dikerjakan, apa yang sudah diverifikasi, dan apa yang belum.
   - Pindahkan item yang selesai dari "Pekerjaan tertunda" dan tandai selesai.
   - Tambahkan langkah berikutnya yang muncul dari pekerjaan ini.

3. **Perbarui `AI_HANDOFF.md`** (wajib): ringkas ulang bagian Status, Langkah berikutnya, dan Bug/kendala aktif agar sesuai kondisi terbaru. Buat singkat; detail ada di `CURRENT_TASK.md`.

4. **Dokumen lain, hanya jika terdampak:**
   - `CODE_MAP.md`: file baru, dipindah, atau dihapus.
   - `ARCHITECTURE.md`: hubungan modul berubah.
   - `CHANGELOG.md`: tambahkan entri baru di atas (format tanggal bulan-tahun).
   - `DECISIONS.md`: tambahkan keputusan teknis baru dengan nomor berikutnya dan alasannya.

5. **Aturan:**
   - Tulis hanya yang benar-benar terjadi dan terverifikasi. Jangan mengarang file, fungsi, atau hasil test. Tandai yang belum diuji.
   - Jangan menyalin source code penuh ke memori.
   - Jangan menulis secret, API key, token, atau password (termasuk ID AdSense/GA/Firebase).
   - Jangan menduplikasi informasi yang sudah ada. Perbarui, jangan menumpuk.
   - Pertahankan Bahasa Indonesia.

6. **Akhiri dengan ringkasan singkat** berisi file memori apa saja yang diubah dan apa isinya dalam satu-dua kalimat per file. Jangan tampilkan ulang isi file.

Catatan tambahan dari user (jika ada): $ARGUMENTS
