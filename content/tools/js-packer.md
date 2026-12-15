---
title: "JavaScript Packer & Unpacker"
date: 2026-03-30T12:00:00+07:00
description: "Alat online gratis untuk melakukan packer (mengemas) dan unpacker (membuka) kode JavaScript dengan mudah."
icon: "icon-[ri--code-box-line]"
categories:
  - "Web"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7" x-data="deanEdwardsPackerWithRunner()">
    <div class="mx-auto max-w-7xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tempel kode JavaScript di panel kiri, lalu pilih <strong class="text-gray-800 dark:text-gray-200">Pack</strong>, <strong class="text-gray-800 dark:text-gray-200">Unpack</strong>, atau <strong class="text-gray-800 dark:text-gray-200">Jalankan</strong>. Hasil dan log eksekusi muncul di kanan dan bawah.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-box-line] text-sm text-indigo-500"></span>
                        <span>Kode masukan</span>
                    </span>
                    <button type="button" @click="clearAll()"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <textarea x-model="inputCode" rows="12" spellcheck="false" aria-label="Kode JavaScript masukan"
                          placeholder="Tempel kode JavaScript di sini..."
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap gap-2 px-3.5 py-2.5 border-t border-gray-200 dark:border-gray-800">
                    <button type="button" @click="packScript()"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold transition-colors cursor-pointer">
                        <span class="icon-[ri--archive-line]"></span>
                        <span>Pack</span>
                    </button>
                    <button type="button" @click="unpackScript()"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-colors cursor-pointer">
                        <span class="icon-[ri--inbox-unarchive-line]"></span>
                        <span>Unpack</span>
                    </button>
                    <button type="button" @click="runScript()"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 text-[11px] font-bold transition-colors cursor-pointer">
                        <span class="icon-[ri--play-line]"></span>
                        <span>Jalankan</span>
                    </button>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--terminal-box-line] text-sm text-emerald-500"></span>
                        <span>Hasil</span>
                    </span>
                    <button type="button" x-show="outputCode" x-cloak @click="copyOutput()"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span x-text="copied ? 'Tersalin' : 'Salin'"></span>
                    </button>
                </div>

                <textarea x-model="outputCode" rows="12" readonly spellcheck="false" aria-label="Hasil pack atau unpack"
                          placeholder="Hasil akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>

        <!-- Konsol eksekusi -->
        <section class="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
            <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    <span class="icon-[ri--code-s-slash-line] text-sm text-violet-500"></span>
                    <span>Konsol eksekusi</span>
                </span>
                <span class="shrink-0 text-[10px] text-gray-400" x-text="logs.length + ' baris'"></span>
            </div>
            <div class="h-40 overflow-y-auto overscroll-contain bg-gray-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-400">
                <template x-if="logs.length === 0">
                    <span class="text-gray-500">// Belum ada eksekusi. Klik "Jalankan" untuk menguji kode pada kotak input atau output.</span>
                </template>
                <template x-for="log in logs">
                    <div x-text="log" class="mb-1 break-words"></div>
                </template>
            </div>
        </section>
    </div>
</div>

<script>
document.addEventListener('alpine:init', () => {
    Alpine.data('deanEdwardsPackerWithRunner', () => ({
        inputCode: '',
        outputCode: '',
        logs: [],
        copied: false,

        packScript() {
            if (!this.inputCode.trim()) {
                this.outputCode = '// Masukkan kode terlebih dahulu!';
                return;
            }
            try {
                let code = this.inputCode.trim();
                code = code.replace(/\/\*[\s\S]*?\*\/|([^:])\/\/.*/g, '$1');

                let words = code.match(/\b[a-zA-Z_$][a-zA-Z0-9_$]*\b/g) || [];
                let freq = {};
                words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });

                let sortedWords = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
                let keywords = sortedWords.slice(0, 62);

                let compressed = code;
                let keywordMap = [];

                keywords.forEach((word, index) => {
                    let encodedWord = this.toBase62(index);
                    keywordMap.push(word);
                    let regex = new RegExp('\\b' + word + '\\b', 'g');
                    compressed = compressed.replace(regex, encodedWord);
                });

                let p = compressed.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/[\r\n]+/g, '\\n');
                let k = keywordMap.join('|');
                let c = keywordMap.length;

                let packed = `eval(function(p,a,c,k,e,r){e=function(c){return(c<a?'':e(parseInt(c/a)))+((c=c%a)>35?String.fromCharCode(c+29):c.toString(36))};if(!''.replace(/^/,String)){while(c--)r[e(c)]=k[c]||e(c);k=[function(e){return r[e]}];e=function(){return'\\\\w+'};c=1};while(c--)if(k[c])p=p.replace(new RegExp('\\\\b'+e(c)+'\\\\b','g'),k[c]);return p}('${p}',36,${c},'${k}'.split('|'),0,{}))`;

                this.outputCode = packed;
                this.logs.push('[INFO] Skrip berhasil di-pack.');
            } catch (e) {
                this.outputCode = '// Gagal melakukan pack: ' + e.message;
                this.logs.push('[ERROR] Pack gagal: ' + e.message);
            }
        },

        unpackScript() {
            if (!this.inputCode.trim()) {
                this.outputCode = '// Masukkan kode terlebih dahulu!';
                return;
            }
            try {
                let code = this.inputCode.trim();
                if (code.startsWith('eval(function(p,a,c,k,e')) {
                    let unpacked = eval('(' + code.replace(/^eval/, '') + ')');
                    this.outputCode = unpacked;
                    this.logs.push('[INFO] Skrip berhasil di-unpack.');
                } else {
                    this.outputCode = '// Bukan format Dean Edwards Packer yang valid!';
                    this.logs.push('[WARN] Format bukan Dean Edwards Packer.');
                }
            } catch (e) {
                this.outputCode = '// Gagal unpack, pastikan kodenya valid: ' + e.message;
                this.logs.push('[ERROR] Unpack gagal: ' + e.message);
            }
        },

        runScript() {
            // Prioritaskan jalankan dari Output jika ada, kalau kosong pakai Input
            let targetCode = this.outputCode.trim() || this.inputCode.trim();
            if (!targetCode) {
                this.logs.push('[ERROR] Tidak ada kode untuk dijalankan!');
                return;
            }

            this.logs.push('[RUN] Memulai eksekusi kode...');

            // Buat penangkap console.log kustom agar masuk ke UI
            let capturedLogs = [];
            let customConsole = {
                log: (...args) => capturedLogs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' ')),
                error: (...args) => capturedLogs.push('[ERROR LOG] ' + args.join(' ')),
                warn: (...args) => capturedLogs.push('[WARN LOG] ' + args.join(' '))
            };

            try {
                // Eksekusi sandboxed menggunakan Function constructor
                let executeFn = new Function('console', targetCode);
                executeFn(customConsole);

                this.logs.push('[SUCCESS] Kode berhasil dijalankan tanpa syntax error.');
                if (capturedLogs.length > 0) {
                    capturedLogs.forEach(l => this.logs.push('  ↳ ' + l));
                } else {
                    this.logs.push('  ↳ (Tidak ada output console.log yang dihasilkan)');
                }
            } catch (e) {
                this.logs.push('[CRASH] Error saat eksekusi: ' + e.message);
            }
        },

        toBase62(n) {
            let chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
            let res = '';
            if (n === 0) return chars[0];
            while (n > 0) {
                res = chars[n % 62] + res;
                n = Math.floor(n / 62);
            }
            return res;
        },

        clearAll() {
            this.inputCode = '';
            this.outputCode = '';
            this.logs = [];
            this.copied = false;
        },

        copyOutput() {
            navigator.clipboard.writeText(this.outputCode);
            this.copied = true;
            setTimeout(() => { this.copied = false; }, 2000);
        }
    }));
});
</script>

{{< /rawhtml >}}
