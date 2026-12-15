---
title: "CSV to Markdown Converter"
date: 2026-03-31T00:00:00+07:00
description: "Alat praktis untuk mengubah data tabel CSV menjadi format tabel Markdown secara instan"
icon: "icon-[ri--table-line]"
categories:
  - "Konten"
---

{{< rawhtml >}}
{{< tool-header >}}
<div x-data="csvMarkdownTool()" class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tempel data CSV di kiri — baris pertama dibaca sebagai judul kolom. Tabel Markdown langsung terbentuk di kanan.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--file-text-line] text-sm text-indigo-500"></span>
                        <span>Data CSV</span>
                    </span>
                    <button type="button" @click="loadSample()"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--magic-line]"></span>
                        <span>Contoh</span>
                    </button>
                </div>

                <textarea x-model="csvInput" @input="convert()" spellcheck="false" rows="12"
                          aria-label="Data CSV"
                          placeholder="Nama, Usia, Kota&#10;Andi, 25, Jakarta&#10;Budi, 30, Bandung"
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Penyelarasan kolom</span>
                    <div class="flex items-center gap-1">
                        <template x-for="opt in [{ id: 'left', label: 'Kiri' }, { id: 'center', label: 'Tengah' }, { id: 'right', label: 'Kanan' }]" :key="opt.id">
                            <button type="button" @click="alignment = opt.id; convert()"
                                    :aria-pressed="alignment === opt.id ? 'true' : 'false'"
                                    class="px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer"
                                    :class="alignment === opt.id
                                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400'
                                        : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'"
                                    x-text="opt.label"></button>
                        </template>
                    </div>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--markdown-line] text-sm text-emerald-500"></span>
                        <span>Tabel Markdown</span>
                    </span>
                    <button type="button" @click="copyToClipboard()" :disabled="!markdownOutput"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea readonly x-model="markdownOutput" spellcheck="false" rows="12"
                          aria-label="Hasil tabel Markdown"
                          placeholder="| Nama | Usia | Kota |&#10;| --- | --- | --- |"
                          class="block w-full flex-grow resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800 text-[10px]">
                    <span x-show="copyStatus" x-cloak class="font-semibold text-emerald-600 dark:text-emerald-400" x-text="copyStatus"></span>
                    <span x-show="!copyStatus" class="text-gray-400" x-text="markdownOutput ? markdownOutput.split('\n').length + ' baris' : 'Belum ada hasil'"></span>
                </div>
            </section>
        </div>
    </div>
</div>

<script>
document.addEventListener('alpine:init', () => {
    Alpine.data('csvMarkdownTool', () => ({
        csvInput: '',
        markdownOutput: '',
        alignment: 'left',
        copyStatus: '',

        loadSample() {
            this.csvInput = "Nama,Pekerjaan,Kota\nBudi Santoso,Frontend Developer,Jakarta\nSiti Rahma,UI/UX Designer,Bandung\nAhmad Fauzi,Backend Engineer,Surabaya";
            this.convert();
        },

        // Parser CSV sederhana yang menangani tanda kutip (quotes)
        parseCSV(text) {
            const lines = text.split(/\r\n|\n/);
            const result = [];

            for (let i = 0; i < lines.length; i++) {
                if (!lines[i].trim()) continue;
                const row = [];
                let insideQuote = false;
                let entry = '';

                for (let j = 0; j < lines[i].length; j++) {
                    const char = lines[i][j];
                    if (char === '"') {
                        insideQuote = !insideQuote;
                    } else if (char === ',' && !insideQuote) {
                        row.push(entry.trim());
                        entry = '';
                    } else {
                        entry += char;
                    }
                }
                row.push(entry.trim());
                result.push(row);
            }
            return result;
        },

        convert() {
            if (!this.csvInput.trim()) {
                this.markdownOutput = '';
                return;
            }

            const rows = this.parseCSV(this.csvInput);
            if (rows.length === 0) {
                this.markdownOutput = '';
                return;
            }

            const headers = rows[0];
            const dataRows = rows.slice(1);

            // Buat baris pemisah berdasarkan alignment
            const delimiter = headers.map(() => {
                if (this.alignment === 'center') return ':---:';
                if (this.alignment === 'right') return '---:';
                return '---';
            });

            const mdLines = [];
            mdLines.push('| ' + headers.join(' | ') + ' |');
            mdLines.push('| ' + delimiter.join(' | ') + ' |');

            dataRows.forEach((row) => {
                while (row.length < headers.length) row.push('');
                mdLines.push('| ' + row.slice(0, headers.length).join(' | ') + ' |');
            });

            this.markdownOutput = mdLines.join('\n');
            this.copyStatus = '';
        },

        copyToClipboard() {
            if (!this.markdownOutput) return;

            navigator.clipboard.writeText(this.markdownOutput).then(() => {
                this.copyStatus = 'Tersalin ke clipboard!';
                setTimeout(() => { this.copyStatus = ''; }, 3000);
            }).catch(() => {
                this.copyStatus = 'Gagal menyalin.';
            });
        }
    }));
});
</script>

{{< /rawhtml >}}
