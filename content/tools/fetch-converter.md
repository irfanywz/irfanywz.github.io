---
title: "Fetch Converter"
date: 2026-01-16T11:00:00+07:00
description: "Alat untuk mengubah perintah fetch (Copy as fetch) dari browser menjadi kode Python Requests."
icon: "icon-[ri--translate-2]"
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
            <span>Di DevTools buka tab <strong class="text-gray-800 dark:text-gray-200">Network</strong>, klik kanan sebuah request, pilih <strong class="text-gray-800 dark:text-gray-200">Copy &rarr; Copy as fetch</strong>, lalu tempel di panel kiri.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-box-line] text-sm text-indigo-500"></span>
                        <span>Kode fetch</span>
                    </span>
                    <button type="button" id="pasteBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--clipboard-line]"></span>
                        <span>Tempel</span>
                    </button>
                </div>

                <textarea id="inputCode" rows="16" spellcheck="false" aria-label="Kode fetch"
                          placeholder="Tempel kode fetch di sini (Klik kanan di Network tab browser > Copy > Copy as fetch)..."
                          class="block min-h-[320px] w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>

            <!-- Panel output -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--terminal-box-line] text-sm text-emerald-500"></span>
                        <span>Python requests</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="outputCode" rows="16" readonly spellcheck="false" aria-label="Hasil Python"
                          placeholder="Hasil konversi akan muncul di sini..."
                          class="block min-h-[320px] w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>
    </div>
</div>

<script>
    (function () {
        const inputCode = document.getElementById('inputCode');
        const outputCode = document.getElementById('outputCode');
        const pasteBtn = document.getElementById('pasteBtn');
        const copyBtn = document.getElementById('copyBtn');

        function convertFetchToPython(fetchCode) {
            if (!fetchCode.trim()) return '';

            try {
                let capturedUrl = '';
                let capturedOptions = {};

                const mockFetch = (url, options) => {
                    capturedUrl = url;
                    capturedOptions = options || {};
                    return {
                        then: function () { return this; },
                        catch: function () { return this; },
                        finally: function () { return this; },
                    };
                };

                const run = new Function('fetch', fetchCode);
                run(mockFetch);

                if (!capturedUrl) return 'Error: Tidak dapat membaca URL dari kode fetch.';

                let pythonCode = 'import requests\nimport json\n\n';
                pythonCode += `url = "${capturedUrl}"\n\n`;

                if (capturedOptions.headers && Object.keys(capturedOptions.headers).length > 0) {
                    pythonCode += 'headers = {\n';
                    for (const [key, value] of Object.entries(capturedOptions.headers)) {
                        pythonCode += `    "${key}": "${value}",\n`;
                    }
                    pythonCode += '}\n\n';
                } else {
                    pythonCode += 'headers = {}\n\n';
                }

                let dataParam = '';
                if (capturedOptions.body) {
                    try {
                        const jsonBody = JSON.parse(capturedOptions.body);
                        const prettyJson = JSON.stringify(jsonBody, null, 4);
                        pythonCode += `payload = json.loads('''${prettyJson}''')\n\n`;
                        dataParam = 'json=payload';
                    } catch (e) {
                        pythonCode += `payload = ${JSON.stringify(capturedOptions.body)}\n\n`;
                        dataParam = 'data=payload';
                    }
                }

                const method = (capturedOptions.method || 'GET').toUpperCase();
                pythonCode += `response = requests.request("${method}", url, headers=headers`;
                if (dataParam) pythonCode += `, ${dataParam}`;
                pythonCode += ')\n\n';
                pythonCode += 'print(response.text)';

                return pythonCode;
            } catch (e) {
                return `Error: ${e.message}\n\nPastikan Anda menyalin kode "Copy as fetch" yang valid dari browser.`;
            }
        }

        inputCode.addEventListener('input', () => {
            outputCode.value = convertFetchToPython(inputCode.value);
        });

        pasteBtn.addEventListener('click', async () => {
            try {
                const text = await navigator.clipboard.readText();
                inputCode.value = text;
                outputCode.value = convertFetchToPython(text);
            } catch (err) {
                alert('Gagal membaca clipboard. Pastikan izin diberikan.');
            }
        });

        copyBtn.addEventListener('click', () => {
            if (!outputCode.value) return;
            navigator.clipboard.writeText(outputCode.value).then(() => {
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
