{{- $title := .File.ContentBaseName | replaceRE `^\d+\s*-\s*` "" | replaceRE `[-_]+` " " | title -}}
---
# Prompt yang dijalankan lewat AI (dua panel: isian di kiri, hasil AI di kanan).
# Pakai: hugo new -k prompt-with-ai content/prompt-musik/<folder>/<nama>.md
# API key TIDAK disimpan di repo: pengunjung mengisinya sendiri di panel Pengaturan AI
# (localStorage browser). Front matter hanya mengatur perilaku prompt.
title: "{{ $title }}"
slug: "{{ $title | urlize }}"
description: ""
outputs: ["JSON"]   # pengaturan Hugo, jangan diubah

use_ai: true
ai_output: "auto"      # auto | cards | text | markdown | json
# ai_provider: ""      # kosong = ikut pilihan pengunjung (gemini/openai/...)
# ai_model: ""
# ai_temperature: 0.7
# ai_system: |         # instruksi sistem tambahan untuk prompt ini
#   Jawab dalam bahasa Indonesia.

# Parameter yang diisi pengunjung; [NAMA] di body diganti nilainya.
# type: text | textarea | select | datalist | number
variables_config:
  TOPIK:
    type: "text"
    label: "Topik Utama"
    placeholder: ""
    default: ""
  # GAYA:
  #   type: "datalist"
  #   label: "Gaya"
  #   options: ["Formal", "Santai"]

# --- opsional ---
# image: ""
# resources:
#   - title: ""
#     description: ""
#     url: ""
#     icon: "icon-[ri--link-m]"
# sub_prompt:
#   Ringkas:
#     title: "Ringkasan Singkat"
#     prompt: |
#       Ringkas [TOPIK] dalam 3 kalimat.

# --- choice_databases (opsional) ---
# Daftar pilihan untuk field variables_config yang memakai `use_db`.
# Bisa ditaruh di sini (khusus prompt ini) atau di _index.md section
# (berlaku semua prompt). Kalau namanya sama, milik prompt ini yang menang.
# Hubungkan lewat variables_config: GAYA: { type: "select", use_db: "gaya" }.
# Nama database ditulis huruf kecil (Hugo melowerkan kunci front matter).
# choice_databases:
#   gaya:
#     title: "Gaya Bahasa"                  # judul di modal pemilih
#     description: "Pilihan gaya penulisan" # subjudul (opsional)
#     items:                                # item: string polos atau objek
#       - Formal
#       - { value: Santai, label: "Santai & akrab", group: "Non-formal" }
#   warna: [Merah, Hijau, Biru]             # bentuk ringkas: daftar polos
draft: true
---

Tulis instruksi untuk AI di sini. Pakai [TOPIK] untuk nilai variabel dari variables_config.
