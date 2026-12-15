---
title: "URL Encoder & Decoder"
date: 2026-01-16T10:30:00+07:00
description: "Alat praktis untuk melakukan encoding dan decoding URL atau teks secara instan."
icon: "icon-[ri--link-m]"
categories:
  - "Web"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7" x-data="urlCodec()">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tulis atau tempel teks di kiri, lalu pilih <strong class="text-gray-800 dark:text-gray-200">Encode</strong> untuk mengubahnya jadi format URL, atau <strong class="text-gray-800 dark:text-gray-200">Decode</strong> untuk mengembalikannya.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--input-method-line] text-sm text-indigo-500"></span>
                        <span>Teks asli</span>
                    </span>
                    <span class="flex items-center gap-1.5 shrink-0">
                        <button type="button" @click="paste()"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                            <span class="icon-[ri--clipboard-line]"></span>
                            <span>Tempel</span>
                        </button>
                        <button type="button" x-show="input" x-cloak @click="input = ''"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                            <span class="icon-[ri--delete-bin-line]"></span>
                            <span>Bersihkan</span>
                        </button>
                    </span>
                </div>

                <textarea x-model="input" rows="10" spellcheck="false" aria-label="Teks asli"
                          placeholder="https://contoh.com/halaman?q=halo dunia"
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800 text-[10px] text-gray-400">
                    <span x-text="input.length + ' karakter'"></span>
                    <span class="hidden sm:inline">Baris baru ikut dikodekan</span>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--terminal-box-line] text-sm text-emerald-500"></span>
                        <span x-text="mode === 'decoded' ? 'Hasil decode' : 'Hasil encode'"></span>
                    </span>
                    <span class="flex items-center gap-1.5 shrink-0">
                        <button type="button" x-show="output" x-cloak @click="copy()"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold transition-colors cursor-pointer"
                                :class="copied ? 'text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800' : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700'">
                            <span :class="copied ? 'icon-[ri--check-line]' : 'icon-[ri--file-copy-line]'"></span>
                            <span x-text="copied ? 'Tersalin' : 'Salin'"></span>
                        </button>
                    </span>
                </div>

                <textarea :value="output" readonly rows="10" spellcheck="false" aria-label="Hasil"
                          placeholder="Hasil akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800 text-[10px] text-gray-400">
                    <span x-text="output ? output.length + ' karakter' : 'Belum ada hasil'"></span>
                    <span x-show="error" x-cloak class="font-semibold text-rose-600 dark:text-rose-400" x-text="error"></span>
                </div>
            </section>
        </div>

        <!-- Aksi utama -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button type="button" @click="run('encode')"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--link-m] text-base"></span>
                <span>Encode</span>
            </button>
            <button type="button" @click="run('decode')"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-emerald-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--link-unlink-m] text-base"></span>
                <span>Decode</span>
            </button>
            <button type="button" @click="swap()" :disabled="!output"
                    class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 text-xs sm:text-sm font-bold hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
                <span class="icon-[ri--arrow-up-down-line] text-base"></span>
                <span>Pakai hasil</span>
            </button>
        </div>
    </div>
</div>

<script>
function urlCodec() {
    return {
        input: '',
        output: '',
        mode: 'encoded',
        error: '',
        copied: false,

        run(kind) {
            this.error = '';
            this.mode = kind === 'decode' ? 'decoded' : 'encoded';
            try {
                this.output = kind === 'decode'
                    ? decodeURIComponent(this.input)
                    : encodeURIComponent(this.input);
            } catch (e) {
                this.output = '';
                this.error = kind === 'decode'
                    ? 'Format URI tidak valid (Malformed URI sequence)'
                    : 'Teks tidak bisa dikodekan: ' + e.message;
            }
        },

        swap() {
            if (!this.output) return;
            this.input = this.output;
            this.output = '';
            this.error = '';
        },

        async paste() {
            try {
                this.input = (await navigator.clipboard.readText()).trim();
            } catch (e) {
                alert('Tidak dapat mengakses clipboard. Pastikan browser mengizinkan akses clipboard atau gunakan Ctrl+V.');
            }
        },

        async copy() {
            if (!this.output) return;
            try {
                await navigator.clipboard.writeText(this.output);
                this.copied = true;
                setTimeout(() => { this.copied = false; }, 2000);
            } catch (e) {
                alert('Gagal menyalin. Blok teks hasil lalu tekan Ctrl+C.');
            }
        },
    };
}
</script>

{{< /rawhtml >}}
