---
title: "JS Obfuscator 2"
date: 2026-09-06T10:00:00+07:00
description: "Alat untuk mengonversi dan memproteksi kode JavaScript langsung di browser dengan enkripsi XOR & Base64 tanpa backend."
icon: "icon-[ri--lock-password-line]"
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
            <span>Tempel kode JavaScript di kiri, lalu tekan <strong class="text-gray-800 dark:text-gray-200">Obfuskasi</strong>. Kunci XOR dibuat acak setiap kali, dan seluruh proses berjalan di browser.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-box-line] text-sm text-indigo-500"></span>
                        <span>Kode asli</span>
                    </span>
                    <button type="button" id="clearBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <textarea id="inputJs" rows="12" spellcheck="false" aria-label="Kode JavaScript asli"
                          placeholder="console.log('Halo Dunia!');"
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center gap-2 px-3.5 py-2.5 border-t border-gray-200 dark:border-gray-800">
                    <button type="button" id="obfuscateBtn"
                            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                        <span class="icon-[ri--shield-keyhole-line] text-base"></span>
                        <span>Obfuskasi kode</span>
                    </button>
                    <span class="text-[10px] text-gray-400">Hasil muncul di panel kanan</span>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-s-slash-line] text-sm text-emerald-500"></span>
                        <span>Kode terproteksi</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="outputJs" rows="12" readonly spellcheck="false" aria-label="Kode hasil obfuskasi"
                          placeholder="Hasil kode terobfuskasi akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>
    </div>
</div>

<script>
    (function () {
        const inputJs = document.getElementById('inputJs');
        const outputJs = document.getElementById('outputJs');
        const obfuscateBtn = document.getElementById('obfuscateBtn');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');

        // Enkripsi XOR + Base64
        function xorEncrypt(input, key) {
            const rawBytes = new TextEncoder().encode(input);
            const xored = new Uint8Array(rawBytes.length);
            for (let i = 0; i < rawBytes.length; i++) {
                xored[i] = rawBytes[i] ^ key;
            }
            let binaryString = '';
            for (let i = 0; i < xored.length; i++) {
                binaryString += String.fromCharCode(xored[i]);
            }
            return btoa(binaryString);
        }

        function generateVMScript(payload, xorKey) {
            return `(function(_global) {
    'use strict';
    var _K = ${xorKey};
    var _PAYLOAD = "${payload}";
    var _d = function(b, k) {
        var r = atob(b), o = "";
        for (var i = 0; i < r.length; i++) {
            o += String.fromCharCode(r.charCodeAt(i) ^ k);
        }
        return decodeURIComponent(escape(o));
    };
    var VMRunner = {
        init: function() {
            try {
                var decodedCode = _d(_PAYLOAD, _K);
                var isolatedFunc = new Function('window', 'document', decodedCode);
                isolatedFunc(_global, _global.document);
            } catch (err) {
                _global.console.clear();
            }
        }
    };
    if (typeof window !== 'undefined') {
        VMRunner.init();
    }
})(typeof window !== 'undefined' ? window : global);`;
        }

        obfuscateBtn.addEventListener('click', function () {
            const code = inputJs.value.trim();
            if (!code) {
                alert('Masukkan kode JavaScript terlebih dahulu!');
                return;
            }
            const xorKey = Math.floor(Math.random() * 200) + 15;
            outputJs.value = generateVMScript(xorEncrypt(code, xorKey), xorKey);
        });

        clearBtn.addEventListener('click', function () {
            inputJs.value = '';
            outputJs.value = '';
            inputJs.focus();
        });

        copyBtn.addEventListener('click', function () {
            if (!outputJs.value) return;
            navigator.clipboard.writeText(outputJs.value).then(function () {
                const original = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="icon-[ri--check-line]"></i> Tersalin';
                copyBtn.classList.add('text-emerald-600', 'dark:text-emerald-400');
                setTimeout(function () {
                    copyBtn.innerHTML = original;
                    copyBtn.classList.remove('text-emerald-600', 'dark:text-emerald-400');
                }, 2000);
            });
        });
    })();
</script>

{{< /rawhtml >}}
