---
# _index.md portal prompt (prompt / animasi / musik).
# Pakai: hugo new -k prompt-index content/<section>/_index.md
title: ""
description: ""
outputs:
  - HTML
  - JSON

# Tautan "resource umum" di panel prompt
resources:
  - title: ""
    description: ""
    url: ""
    icon: "icon-[ri--code-box-line]"
    color: "blue"

# ---------------------------------------------------------------------------
# choice_databases — daftar pilihan GLOBAL untuk semua prompt di section ini.
#
# Dipakai dari variables_config lewat `use_db: nama_database`:
#
#   variables_config:
#     GAYA:
#       type: "select"     # select = pilihan tertutup, datalist = boleh ketik sendiri
#       label: "Gaya"
#       use_db: "gaya"     # -> options diambil dari choice_databases.gaya
#
# Nama database dilowerkan otomatis (Hugo melowerkan kunci front matter), jadi
# tulis `use_db: gaya` untuk database bernama `Gaya`.
#
# Prompt boleh punya database sendiri dengan nama sama; milik prompt menang.
# Lihat contoh di archetype prompt.md / prompt-with-database.md / prompt-with-ai.md.
#
# choice_databases:
#   gaya:                        # dipakai dengan `use_db: gaya`
#     title: "Gaya Bahasa"       # judul di modal pemilih
#     description: "Pilihan gaya penulisan"   # subjudul (opsional)
#     items:                     # item boleh string polos atau objek
#       - Formal
#       - { value: Santai, label: "Santai & akrab", group: "Non-formal" }
#       - { value: Teknis, group: "Non-formal", description: "Istilah teknis" }
#
# Bentuk ringkas — daftar polos, tanpa title/description:
# choice_databases:
#   warna: [Merah, Hijau, Biru]
#
# Isi item: value (wajib, unik), label (teks tampil), group (chip filter),
# description (baris kecil di bawah label).
---
