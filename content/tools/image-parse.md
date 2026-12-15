---
title: "Image Parse"
date: 2026-08-22T10:00:00+07:00
description: "Alat untuk mengonversi kode HTML Blogger (tag a & img) menjadi format markdown gambar atau Hugo shortcode secara instan."
icon: "icon-[ri--image-line]"
categories:
  - "Konten"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tempel kode HTML dari Blogger di kiri. Semua gambar di dalamnya diubah jadi Markdown atau shortcode Hugo, langsung saat kamu mengetik.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-line] text-sm text-indigo-500"></span>
                        <span>Kode HTML Blogger</span>
                    </span>
                    <button type="button" id="clearBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <textarea id="inputHtml" rows="12" spellcheck="false" aria-label="Kode HTML Blogger"
                          placeholder="Tempel kode HTML Blogger di sini..."
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Format</span>
                    <div class="inline-flex p-0.5 rounded-lg bg-gray-100 dark:bg-gray-800">
                        <button type="button" id="btnMarkdown"
                                class="px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-xs">
                            Markdown
                        </button>
                        <button type="button" id="btnShortcode"
                                class="px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer text-gray-500 dark:text-gray-400">
                            Hugo Shortcode
                        </button>
                    </div>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--file-code-line] text-sm text-emerald-500"></span>
                        <span>Hasil konversi</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="outputResult" rows="12" readonly spellcheck="false" aria-label="Hasil konversi"
                          placeholder="Hasil konversi akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>
    </div>
</div>

<script>
    (function () {
        const inputHtml = document.getElementById('inputHtml');
        const outputResult = document.getElementById('outputResult');
        const btnMarkdown = document.getElementById('btnMarkdown');
        const btnShortcode = document.getElementById('btnShortcode');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');

        const ACTIVE = 'px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-xs';
        const IDLE = 'px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer text-gray-500 dark:text-gray-400';

        let currentFormat = 'markdown';

        function updateToggleUI() {
            const markdownActive = currentFormat === 'markdown';
            btnMarkdown.className = markdownActive ? ACTIVE : IDLE;
            btnShortcode.className = markdownActive ? IDLE : ACTIVE;
        }

        function parseBloggerHtml() {
            const htmlCode = inputHtml.value.trim();
            if (!htmlCode) {
                outputResult.value = '';
                return;
            }

            const doc = new DOMParser().parseFromString(htmlCode, 'text/html');
            const images = doc.querySelectorAll('img');
            const parsedItems = [];

            images.forEach((img) => {
                const src = img.getAttribute('src');
                if (!src) return;

                let filenameOnly = src;
                try {
                    const segments = new URL(src).pathname.split('/');
                    filenameOnly = decodeURIComponent(segments[segments.length - 1]);
                } catch (e) { /* URL relatif: pakai src apa adanya */ }

                let alt = img.getAttribute('alt');
                if (!alt) {
                    alt = filenameOnly.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ').trim() || 'Image';
                }

                parsedItems.push({ src, alt, filenameOnly });
            });

            if (currentFormat === 'shortcode') {
                const group = Math.random().toString(36).substring(2, 6);
                const lines = ['{{' + '< image-grid >' + '}}'];
                parsedItems.forEach((item) => {
                    lines.push('{{' + `< image-link "${item.src}" "${item.filenameOnly}" "${group}" >` + '}}');
                });
                lines.push('{{' + '< /image-grid >' + '}}');
                outputResult.value = lines.join('\n');
            } else {
                outputResult.value = parsedItems.map((item) => '![' + item.alt + '](' + item.src + ')').join('\n\n');
            }
        }

        btnMarkdown.addEventListener('click', function () {
            currentFormat = 'markdown';
            updateToggleUI();
            parseBloggerHtml();
        });

        btnShortcode.addEventListener('click', function () {
            currentFormat = 'shortcode';
            updateToggleUI();
            parseBloggerHtml();
        });

        inputHtml.addEventListener('input', parseBloggerHtml);

        clearBtn.addEventListener('click', function () {
            inputHtml.value = '';
            outputResult.value = '';
            inputHtml.focus();
        });

        copyBtn.addEventListener('click', function () {
            if (!outputResult.value) return;
            navigator.clipboard.writeText(outputResult.value).then(function () {
                const original = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="icon-[ri--check-line]"></i> Tersalin';
                copyBtn.classList.add('text-emerald-600', 'dark:text-emerald-400');
                setTimeout(function () {
                    copyBtn.innerHTML = original;
                    copyBtn.classList.remove('text-emerald-600', 'dark:text-emerald-400');
                }, 2000);
            });
        });

        updateToggleUI();
    })();
</script>

{{< /rawhtml >}}
