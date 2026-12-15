{{- $title := .File.ContentBaseName | replaceRE `^\d+\s*-\s*` "" | replaceRE `[-_]+` " " | title -}}
---
# Prompt dengan database (builder dua panel). Pakai: hugo new -k prompt-with-database content/prompt-animasi/<folder>/<nama>.md
# Alur: pilih item dari database (atau tulis manual) -> deskripsi mengisi [{humanInput}]
# di master prompt -> sisa [PARAMETER] diisi dari variables_config / deteksi otomatis.
title: "{{ $title }}"
slug: "{{ $title | urlize }}"
description: ""
outputs: ["JSON"]   # pengaturan Hugo, jangan diubah

has_database: true
default_input: ""   # deskripsi awal di panel kiri (boleh kosong)

# Item yang bisa dipilih di tab "Dari Database".
# Tiap kategori berisi daftar item { title, description, image }.
database:
  Kategori:
    - title: "Contoh Item"
      description: "Deskripsi yang akan mengisi [{humanInput}] di master prompt."
      # image: "https://..."

# Parameter master prompt selain [{humanInput}]. Kalau dikosongkan, parameter
# dideteksi otomatis dari [NAMA] di body. type: text | textarea | select | datalist | number
variables_config:
  JUMLAH_VARIANT:
    type: "number"
    label: "Jumlah Variant"
    default: 3
  # GAYA:
  #   type: "datalist"
  #   label: "Gaya"
  #   options: ["Formal", "Santai"]

# --- opsional ---
# image: ""
# sub_prompt:            # generator tambahan, hasilnya disalin ke deskripsi target
#   Deskripsi:
#     title: "Prompt Deskripsi"
#     prompt: |
#       Buat [JUMLAH_VARIANT] deskripsi untuk [{humanInput}] ...
#   Referensi Gambar:
#     title: "Referensi Gambar"
#     prompt: |
#       Tulis prompt gambar untuk [{humanInput}] ...

# --- choice_databases (opsional) ---
# Daftar pilihan untuk field variables_config yang memakai `use_db`
# (field master prompt, bukan isi `database:` di atas). Bisa ditaruh di sini
# (khusus prompt ini) atau di _index.md section (berlaku semua prompt); kalau
# namanya sama, milik prompt ini yang menang. Nama ditulis huruf kecil.
# choice_databases:
#   gaya:
#     title: "Gaya Bahasa"                  # judul di modal pemilih
#     description: "Pilihan gaya penulisan" # subjudul (opsional)
#     items:                                # item: string polos atau objek
#       - Formal
#       - { value: Santai, label: "Santai & akrab", group: "Non-formal" }
#   warna: [Merah, Hijau, Biru]             # bentuk ringkas: daftar polos
#
# Contoh pemakaian di variables_config di atas:
#   GAYA:
#     type: "select"      # select = pilihan tertutup, datalist = boleh ketik sendiri
#     label: "Gaya"
#     use_db: "gaya"      # -> options diambil dari choice_databases.gaya
draft: true
---

Tulis master prompt di sini. Pakai [{humanInput}] untuk deskripsi target, dan [JUMLAH_VARIANT] untuk parameter tambahan.
