---
title: "HTML Encoder"
date: 2026-01-15T10:00:00+07:00
description: "Alat untuk menguji dan melihat pratinjau kode HTML, CSS, dan JavaScript secara real-time."
icon: "icon-[ri--html5-line]"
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
            <span><strong class="text-gray-800 dark:text-gray-200">Encode</strong> mengubah karakter khusus HTML jadi entitas, <strong class="text-gray-800 dark:text-gray-200">Decode</strong> mengembalikannya.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--input-method-line] text-sm text-indigo-500"></span>
                        <span>Teks / kode asli</span>
                    </span>
                    <button type="button" id="clearBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <textarea id="input" rows="12" spellcheck="false" aria-label="Teks atau kode asli"
                          placeholder="Tulis atau paste kode di sini..."
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800">
                    <label class="flex items-center gap-2 cursor-pointer text-[11px] text-gray-600 dark:text-gray-400 select-none">
                        <input type="checkbox" id="wrapPreCode" class="w-4 h-4 accent-indigo-500 rounded cursor-pointer">
                        <span>Bungkus <code class="text-indigo-600 dark:text-indigo-400">&lt;pre&gt;&lt;code&gt;</code></span>
                    </label>
                    <div class="flex items-center gap-1.5">
                        <label for="langSelect" class="text-[11px] text-gray-500 dark:text-gray-400">Bahasa</label>
                        <select id="langSelect" class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-[11px] rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer">
                            <option value="html">HTML</option>
                            <option value="js">JavaScript</option>
                            <option value="css">CSS</option>
                            <option value="plaintext">Plain Text</option>
                        </select>
                    </div>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--terminal-box-line] text-sm text-emerald-500"></span>
                        <span>Hasil</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="output" rows="12" readonly spellcheck="false" aria-label="Hasil"
                          placeholder="Hasil akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>

        <!-- Aksi utama -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button type="button" id="encodeBtn"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--lock-line] text-base"></span>
                <span>Encode HTML</span>
            </button>
            <button type="button" id="decodeBtn"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-emerald-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--lock-unlock-line] text-base"></span>
                <span>Decode HTML</span>
            </button>
        </div>
    </div>
</div>

<script>
    (function () {
        const input = document.getElementById('input');
        const output = document.getElementById('output');
        const encodeBtn = document.getElementById('encodeBtn');
        const decodeBtn = document.getElementById('decodeBtn');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');
        const wrapPreCode = document.getElementById('wrapPreCode');
        const langSelect = document.getElementById('langSelect');

        function escapeHtml(text) {
            return text
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

        function unescapeHtml(text) {
            const doc = new DOMParser().parseFromString(text, 'text/html');
            return doc.documentElement.textContent;
        }

        function formatOutput(resultText) {
            if (!wrapPreCode.checked) return resultText;
            return '<pre><code class="language-' + langSelect.value + '">\n' + resultText + '\n</code></pre>';
        }

        encodeBtn.addEventListener('click', () => {
            if (!input.value) return;
            output.value = formatOutput(escapeHtml(input.value));
        });

        decodeBtn.addEventListener('click', () => {
            if (!input.value) return;
            output.value = formatOutput(unescapeHtml(input.value));
        });

        clearBtn.addEventListener('click', () => {
            input.value = '';
            output.value = '';
            wrapPreCode.checked = false;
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
