---
title: "Hugo Parameter Generator"
date: 2026-03-25T23:00:00+07:00
description: "Alat praktis untuk menghasilkan parameter YAML Hugo dari teks secara otomatis dengan tata letak 1 kolom dan random SVG warna."
icon: "icon-[ri--code-box-line]"
categories:
  - "Konten"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7" x-data="hugoGenerator()">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tulis satu item per baris dengan format <code class="font-mono text-gray-800 dark:text-gray-200">JUDUL|Deskripsi</code>. YAML-nya langsung terbentuk di panel kanan, lengkap dengan gambar SVG warna acak.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input & pengaturan -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">

                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--text-snippet] text-sm text-indigo-500"></span>
                        <span>Data masukan</span>
                    </span>
                    <span class="flex items-center gap-1.5 shrink-0">
                        <button type="button" @click="pasteFromClipboard()" title="Tempel dari clipboard"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                            <span class="icon-[ri--clipboard-line]"></span>
                            <span>Tempel</span>
                        </button>
                        <button type="button" @click="clearAll()" x-show="userInput" x-cloak title="Hapus semua"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                            <span class="icon-[ri--delete-bin-line]"></span>
                            <span>Hapus</span>
                        </button>
                    </span>
                </div>

                <textarea id="userInput" x-model="userInput" @input="generateHugo" rows="12" spellcheck="false"
                          aria-label="Data masukan format JUDUL|Deskripsi"
                          placeholder="TAHANAN|A bright orange long-sleeve jumpsuit..."
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800 text-[10px] text-gray-400">
                    <span>Satu baris = satu item</span>
                    <span class="flex items-center gap-2">
                        <button type="button" @click="sortLines(true)"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                            <span class="icon-[ri--sort-asc]"></span>
                            <span>A-Z</span>
                        </button>
                        <button type="button" @click="removeEmptyLines()"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                            <span class="icon-[ri--eraser-line]"></span>
                            <span>Baris kosong</span>
                        </button>
                    </span>
                </div>
            </section>

            <!-- Panel hasil YAML -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">

                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--file-code-line] text-sm text-emerald-500"></span>
                        <span>YAML Hugo</span>
                        <span x-show="itemCount" x-cloak class="rounded bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-px text-[9px] font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums" x-text="itemCount"></span>
                    </span>
                    <button type="button" x-show="outputYaml" x-cloak @click="copyOutput()"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold transition-colors cursor-pointer"
                            :class="copied ? 'text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800' : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700'">
                        <span :class="copied ? 'icon-[ri--check-line]' : 'icon-[ri--file-copy-line]'"></span>
                        <span x-text="copied ? 'Tersalin' : 'Salin YAML'"></span>
                    </button>
                </div>

                <div class="flex-grow p-3.5 sm:p-4">
                    <div x-show="!outputYaml" class="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-800 text-gray-400">
                        <span class="icon-[ri--database-2-line] text-3xl"></span>
                        <p class="max-w-[16rem] text-center text-[11px] italic leading-relaxed">Masukkan teks di kiri untuk melihat YAML-nya di sini.</p>
                    </div>

                    <div x-show="outputYaml" x-cloak class="overflow-hidden rounded-xl border border-gray-800 bg-gray-950 shadow-inner">
                        <div class="flex items-center justify-between gap-2 border-b border-gray-800 px-3.5 py-1.5 font-mono text-[10px] text-gray-400">
                            <span>YAML Output</span>
                            <span x-text="itemCount + ' item'"></span>
                        </div>
                        <pre class="max-h-[420px] overflow-auto p-3.5 font-mono text-[11px] leading-relaxed text-emerald-400 whitespace-pre" x-text="outputYaml"></pre>
                    </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 dark:border-gray-800 px-3.5 py-2.5">
                    <div class="inline-flex rounded-lg bg-gray-100 p-0.5 dark:bg-gray-800">
                        <button type="button" @click="outputMode = 'db'"
                                :aria-pressed="outputMode === 'db' ? 'true' : 'false'"
                                class="rounded-md px-2.5 py-1 text-[10px] font-bold transition-colors cursor-pointer"
                                :class="outputMode === 'db' ? 'bg-white text-indigo-600 shadow-xs dark:bg-gray-900 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'">
                            Dengan DB
                        </button>
                        <button type="button" @click="outputMode = 'direct'"
                                :aria-pressed="outputMode === 'direct' ? 'true' : 'false'"
                                class="rounded-md px-2.5 py-1 text-[10px] font-bold transition-colors cursor-pointer"
                                :class="outputMode === 'direct' ? 'bg-white text-indigo-600 shadow-xs dark:bg-gray-900 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'">
                            Langsung
                        </button>
                    </div>
                    <label x-show="outputMode === 'db'" x-cloak class="flex min-w-0 flex-grow items-center gap-1.5 sm:max-w-[15rem]">
                        <span class="shrink-0 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Key</span>
                        <input type="text" x-model="dbName" @input="generateHugo" aria-label="Nama database key"
                               placeholder="Seragam"
                               class="w-full min-w-0 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 font-mono text-[11px] text-gray-900 outline-none focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-950 dark:text-white">
                    </label>
                </div>
            </section>
        </div>
    </div>
</div>

<script>
function hugoGenerator() {
    return {
        outputMode: localStorage.getItem('hugo_outputMode') || 'db',
        dbName: localStorage.getItem('hugo_dbName') || '',
        userInput: localStorage.getItem('hugo_userInput') || '',
        outputYaml: '',
        itemCount: 0,
        copied: false,

        init() {
            this.generateHugo();

            this.$watch('outputMode', (val) => {
                localStorage.setItem('hugo_outputMode', val);
                this.generateHugo();
            });
            this.$watch('dbName', (val) => {
                localStorage.setItem('hugo_dbName', val);
                this.generateHugo();
            });
            this.$watch('userInput', (val) => {
                localStorage.setItem('hugo_userInput', val);
                this.generateHugo();
            });
        },

        getRandomColor() {
            const letters = '0123456789ABCDEF';
            let color = '#';
            for (let i = 0; i < 6; i++) {
                color += letters[Math.floor(Math.random() * 16)];
            }
            return color;
        },

        generateHugo() {
            if (!this.userInput.trim()) {
                this.outputYaml = '';
                this.itemCount = 0;
                return;
            }

            const lines = this.userInput.split('\n');
            let yamlResult = '';

            if (this.outputMode === 'db') {
                yamlResult += 'database:\n  "' + this.dbName + '":\n\n';
            }

            let count = 0;
            const validLines = [];

            lines.forEach(line => {
                if (!line.trim()) return;

                const separatorIndex = line.indexOf('|');
                let title = '';
                let description = '';

                if (separatorIndex !== -1) {
                    title = line.substring(0, separatorIndex).trim();
                    description = line.substring(separatorIndex + 1).trim();
                } else {
                    title = line.trim();
                    description = title;
                }

                const safeDesc = description.replace(/"/g, '\\"');
                const randomHex = this.getRandomColor();
                const encodedBg = randomHex.replace('#', '%23');

                const svgString = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="' + encodedBg + '"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-size="12" font-family="sans-serif">' + title + '</text></svg>';

                const itemBlock = '    - title: "' + title + '"\n      description: "' + safeDesc + '"\n      image: \'' + svgString + '\'';

                validLines.push(itemBlock);
                count++;
            });

            yamlResult += validLines.join('\n\n');
            this.outputYaml = yamlResult;
            this.itemCount = count;
        },

        async pasteFromClipboard() {
            try {
                const text = await navigator.clipboard.readText();
                this.userInput = this.userInput.trim() ? this.userInput + '\n' + text : text;
                this.generateHugo();
            } catch (err) {
                alert('Gagal membaca clipboard. Pastikan browser memberikan izin akses.');
            }
        },

        sortLines(ascending = true) {
            if (!this.userInput.trim()) return;
            const lines = this.userInput.split('\n').filter(l => l.trim() !== '');
            lines.sort((a, b) => ascending ? a.localeCompare(b) : b.localeCompare(a));
            this.userInput = lines.join('\n');
            this.generateHugo();
        },

        removeEmptyLines() {
            if (!this.userInput.trim()) return;
            this.userInput = this.userInput.split('\n').filter(l => l.trim() !== '').join('\n');
            this.generateHugo();
        },

        copyOutput() {
            navigator.clipboard.writeText(this.outputYaml).then(() => {
                this.copied = true;
                setTimeout(() => { this.copied = false; }, 2000);
            });
        },

        clearAll() {
            this.userInput = '';
            this.outputYaml = '';
            this.itemCount = 0;
            localStorage.removeItem('hugo_userInput');
            localStorage.removeItem('hugo_dbName');
        }
    }
}
</script>

{{< /rawhtml >}}
