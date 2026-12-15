{{- $title := .File.ContentBaseName | replaceRE `^\d+\s*-\s*` "" | replaceRE `[-_]+` " " | title -}}
---
# Prompt biasa (tanpa database, tanpa AI). Pakai: hugo new -k prompt content/prompt-animasi/<folder>/<nama>.md
title: "{{ $title }}"
slug: "{{ $title | urlize }}"
description: ""
outputs: ["JSON"]   # pengaturan Hugo, jangan diubah

# Setiap kunci di sini jadi satu isian di modal, dan [NAMA] di body diganti nilainya.
# type: text | textarea | select | datalist | number
# select/datalist/textarea juga bisa: multiple: true, use_db: "nama_database"
variables_config:
  TOPIK:
    type: "text"
    label: "Topik Utama"
    placeholder: ""
    default: ""
  # CATATAN:
  #   type: "textarea"
  #   label: "Catatan"
  #   rows: 4
  # GAYA:
  #   type: "datalist"
  #   label: "Gaya"
  #   options: ["Formal", "Santai"]
  # JUMLAH:
  #   type: "number"
  #   label: "Jumlah"
  #   default: 5

# --- opsional ---
# image: ""
# resources:
#   - title: ""
#     description: ""
#     url: ""
#     icon: "icon-[ri--link-m]"
# sub_prompt:            # generator tambahan (bebas, tanpa ubah kode)
#   Caption:
#     title: "Caption Instagram"
#     prompt: |
#       Tulis caption untuk [TOPIK] ...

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
#       - { value: Teknis, group: "Non-formal", description: "Istilah teknis" }
#   warna: [Merah, Hijau, Biru]             # bentuk ringkas: daftar polos
draft: true
---

Tulis prompt di sini. Pakai [TOPIK] untuk memasukkan nilai variabel — nama harus persis sama dengan kunci di `variables_config`.
