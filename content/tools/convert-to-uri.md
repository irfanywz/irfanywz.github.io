---
title: "Penukar Text ke URI Data"
date: 2025-10-13T00:00:00+07:00
description: "Tukar Markdown atau HTML mentah menjadi URI `data:text/html` yang disandikan"
icon: "icon-[ri--file-transfer-line]"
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
            <span>Tulis HTML atau Markdown, lalu tekan <strong class="text-gray-800 dark:text-gray-200">Tukar</strong>. Hasilnya URI <code class="font-mono text-gray-800 dark:text-gray-200">data:text/html</code> yang bisa dibuka langsung di address bar.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel sumber -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--input-method-line] text-sm text-indigo-500"></span>
                        <span>Konten sumber</span>
                    </span>
                    <div id="modeSelector" class="inline-flex p-0.5 rounded-lg bg-gray-200/70 dark:bg-gray-800 shrink-0">
                        <label for="modeHtml" class="px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer text-gray-700 dark:text-gray-200">
                            <input type="radio" id="modeHtml" name="inputMode" value="html" checked class="sr-only">
                            HTML
                        </label>
                        <label for="modeMarkdown" class="px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer text-gray-500 dark:text-gray-400">
                            <input type="radio" id="modeMarkdown" name="inputMode" value="markdown" class="sr-only">
                            Markdown
                        </label>
                    </div>
                </div>

                <label id="inputLabel" for="inputContent" class="sr-only">Konten masukan</label>
                <textarea id="inputContent" rows="12" spellcheck="false" aria-label="Konten masukan"
                          placeholder="Masukkan kod HTML yang lengkap di sini (termasuk <html> dan <body>)..."
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800 text-[10px] text-gray-400">
                    <span>Markdown diubah lewat marked.js</span>
                    <span class="hidden sm:inline">Semua proses di browser</span>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--file-code-line] text-sm text-amber-500"></span>
                        <span>URI data</span>
                    </span>
                    <button type="button" id="copyButton"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="uriOutput" rows="8" readonly spellcheck="false" aria-label="URI data hasil"
                          placeholder="URI Data akan muncul di sini selepas penukaran..."
                          class="block w-full resize-y border-0 bg-amber-50/40 dark:bg-amber-950/10 p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-amber-700 dark:text-amber-300 break-all placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="border-t border-gray-200 dark:border-gray-800 p-3">
                    <div class="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--eye-line] text-sm text-emerald-500"></span>
                        <span>Pratonton</span>
                    </div>
                    <div class="h-56 sm:h-64 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white">
                        <iframe id="previewIframe" srcdoc="" title="Pratonton HTML yang dijana" class="h-full w-full border-none bg-white"></iframe>
                    </div>
                </div>
            </section>
        </div>

        <!-- Aksi utama -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button type="button" id="convertButton"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--exchange-line] text-base"></span>
                <span>Tukar &amp; jana URI data</span>
            </button>
        </div>
    </div>
</div>

<!-- Kotak pesan (notifikasi salin) -->
<div id="messageBox" class="fixed bottom-4 right-4 px-4 py-3 rounded-lg shadow-xl text-white opacity-0 transition-opacity duration-300 pointer-events-none z-50">
    <!-- Pesan dimasukkan oleh JavaScript -->
</div>

<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<script>
    (function () {
        const placeholders = {
            html: 'Masukkan kod HTML yang lengkap di sini (termasuk <html> dan <body>). Contoh:\n<html><body style="background: navy; color: white; padding: 20px;"><h1>Hello URI Data!</h1></body></html>',
            markdown: 'Masukkan sintaks Markdown di sini. Contoh:\n\n# Laporan Kemajuan\n\nTeks **tebal** dan _condong_.\n\n* Senarai Item 1\n* Senarai Item 2\n\n[Pautan ke Google](https://www.google.com)'
        };

        const labels = {
            html: 'Konten HTML',
            markdown: 'Konten Markdown'
        };

        const $ = (id) => document.getElementById(id);

        function showMessage(message, type) {
            const messageBox = $('messageBox');
            if (!messageBox) return;
            messageBox.textContent = message;
            messageBox.className = 'fixed bottom-4 right-4 px-4 py-3 rounded-lg shadow-xl text-white transition-opacity duration-300 pointer-events-none z-50 ' + (type === 'success' ? 'bg-emerald-600' : 'bg-rose-600');
            messageBox.style.opacity = '1';
            setTimeout(() => { messageBox.style.opacity = '0'; }, 3000);
        }

        function selectedMode() {
            const checked = document.querySelector('input[name="inputMode"]:checked');
            return checked ? checked.value : 'html';
        }

        function updateInputArea() {
            const mode = selectedMode();
            $('inputLabel').textContent = labels[mode];
            $('inputContent').placeholder = placeholders[mode];
            document.querySelectorAll('#modeSelector label').forEach((el) => {
                const input = el.querySelector('input');
                const active = input && input.value === mode;
                el.className = active
                    ? 'px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer text-gray-500 dark:text-gray-400';
            });
        }

        function convertContentToDataUri() {
            const uriOutput = $('uriOutput');
            const previewIframe = $('previewIframe');
            const mode = selectedMode();
            const content = $('inputContent').value.trim();
            let finalHtmlContent;

            if (!content) {
                uriOutput.value = 'Sila masukkan kod ' + mode.toUpperCase() + '.';
                previewIframe.srcdoc = '';
                showMessage('Konten masih kosong.', 'error');
                return;
            }

            try {
                if (mode === 'markdown') {
                    finalHtmlContent = '<style> body { font-family: sans-serif; padding: 15px; color: #333; background: #fff; } h1, h2, h3 { color: #2563eb; } pre, code { background: #eee; padding: 2px 4px; border-radius: 4px; }</style>';
                    finalHtmlContent += marked.parse(content);
                } else {
                    finalHtmlContent = content;
                }

                uriOutput.value = 'data:text/html,' + encodeURIComponent(finalHtmlContent);
                previewIframe.srcdoc = finalHtmlContent;
            } catch (error) {
                uriOutput.value = 'Ralat dalam penukaran: ' + error.message;
                previewIframe.srcdoc = '';
                showMessage('Gagal menukar: ' + error.message, 'error');
            }
        }

        function copyToClipboard() {
            const uriOutput = $('uriOutput');
            if (!uriOutput.value || uriOutput.value.startsWith('Sila masukkan')) {
                showMessage('Tiada URI untuk disalin.', 'error');
                return;
            }

            uriOutput.select();
            uriOutput.setSelectionRange(0, 99999);
            try {
                document.execCommand('copy');
                showMessage('URI data berjaya disalin!', 'success');
            } catch (err) {
                console.error('Gagal menyalin:', err);
                showMessage('Gagal menyalin. Sila salin secara manual.', 'error');
            }
        }

        window.addEventListener('load', function () {
            $('convertButton').addEventListener('click', convertContentToDataUri);
            $('copyButton').addEventListener('click', copyToClipboard);
            document.querySelectorAll('input[name="inputMode"]').forEach((radio) => {
                radio.addEventListener('change', updateInputArea);
            });
            updateInputArea();
        });
    })();
</script>

{{< /rawhtml >}}
