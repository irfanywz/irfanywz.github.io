---
title: "HTML Minifier"
date: 2026-01-26T14:00:00+07:00
description: "Alat untuk meminimalkan kode HTML dengan menghapus spasi, komentar, dan karakter yang tidak perlu."
icon: "icon-[ri--code-s-line]"
categories:
  - "Web"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tempel HTML di kiri, lalu tekan <strong class="text-gray-800 dark:text-gray-200">Minifikasi</strong>. Komentar dan spasi berlebih dihapus, hasilnya muncul di panel kanan.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--input-method-line] text-sm text-indigo-500"></span>
                        <span>Input HTML</span>
                    </span>
                    <button type="button" id="clearBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <textarea id="input" rows="12" spellcheck="false" aria-label="Input HTML"
                          placeholder="Tempel kode HTML yang ingin diminifikasi di sini..."
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--terminal-box-line] text-sm text-emerald-500"></span>
                        <span>Hasil minified</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="output" rows="12" readonly spellcheck="false" aria-label="Hasil minifikasi"
                          placeholder="Hasil minifikasi akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>

        <!-- Aksi utama -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button type="button" id="minifyBtn"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--code-s-line] text-base"></span>
                <span>Minifikasi</span>
            </button>
        </div>
    </div>
</div>

<script>
    (function () {
        const input = document.getElementById('input');
        const output = document.getElementById('output');
        const minifyBtn = document.getElementById('minifyBtn');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');

        function minify() {
            try {
                let html = input.value;
                html = html.replace(/<!--[\s\S]*?-->/g, '');
                html = html.replace(/\s+/g, ' ');
                output.value = html.trim();
            } catch (e) {
                output.value = 'Error: ' + e.message;
            }
        }

        minifyBtn.addEventListener('click', minify);

        clearBtn.addEventListener('click', () => {
            input.value = '';
            output.value = '';
            input.focus();
        });

        copyBtn.addEventListener('click', () => {
            if (!output.value) return;
            navigator.clipboard.writeText(output.value).then(() => {
                const original = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="icon-[ri--check-line]"></i> Tersalin';
                copyBtn.classList.add('text-emerald-600', 'dark:text-emerald-400');
                setTimeout(() => {
                    copyBtn.innerHTML = original;
                    copyBtn.classList.remove('text-emerald-600', 'dark:text-emerald-400');
                }, 2000);
            });
        });
    })();
</script>

{{< /rawhtml >}}
