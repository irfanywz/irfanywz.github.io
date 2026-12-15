---
title: "Image to Base64"
date: 2026-09-06T10:00:00+07:00
description: "Alat untuk mengonversi gambar lokal menjadi format Base64 dalam bentuk tag HTML img yang siap disalin."
icon: "icon-[ri--file-code-line]"
categories:
  - "Image"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Jatuhkan beberapa gambar sekaligus atau klik area unggah. Konversi berjalan di browser — gambar tidak dikirim ke server.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel unggah -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--image-add-line] text-sm text-indigo-500"></span>
                        <span>Gambar sumber</span>
                    </span>
                    <button type="button" id="clearBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <div class="p-3.5 sm:p-4 flex-grow">
                    <div id="dropZone"
                         class="flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-950/30 px-4 py-8 text-center transition-colors hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20">
                        <span class="grid place-items-center w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 dark:text-indigo-400">
                            <span class="icon-[ri--upload-cloud-2-line] text-2xl"></span>
                        </span>
                        <p class="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Seret gambar ke sini atau <span class="text-indigo-600 dark:text-indigo-400 underline">klik untuk memilih</span>
                        </p>
                        <p class="text-[10px] text-gray-400">PNG, JPG, GIF, WebP, SVG — bisa lebih dari satu</p>
                        <input type="file" id="imageInput" accept="image/*" multiple class="hidden">
                    </div>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-s-slash-line] text-sm text-emerald-500"></span>
                        <span>Tag &lt;img&gt; Base64</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="outputBase64" rows="12" readonly spellcheck="false" aria-label="Hasil tag img base64"
                          placeholder="Tag HTML img base64 akan muncul di sini..."
                          class="block w-full flex-grow resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>
    </div>
</div>

<script>
    (function () {
        const dropZone = document.getElementById('dropZone');
        const imageInput = document.getElementById('imageInput');
        const outputBase64 = document.getElementById('outputBase64');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');
        const DRAG_CLASSES = ['border-indigo-500', 'bg-indigo-50/50', 'dark:bg-gray-700/50'];

        function processFiles(files) {
            if (!files || files.length === 0) return;
            const results = [];
            let processed = 0;

            Array.from(files).forEach((file, index) => {
                if (!file.type.startsWith('image/')) {
                    processed++;
                    return;
                }

                const reader = new FileReader();
                reader.onload = function (e) {
                    const fileName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
                    results[index] = `<img src="${e.target.result}" alt="${fileName}" />`;
                    processed++;
                    if (processed === files.length) {
                        outputBase64.value = results.filter(Boolean).join('\n\n');
                    }
                };
                reader.readAsDataURL(file);
            });
        }

        dropZone.addEventListener('click', () => imageInput.click());
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add(...DRAG_CLASSES);
        });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove(...DRAG_CLASSES));
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove(...DRAG_CLASSES);
            processFiles(e.dataTransfer.files);
        });

        imageInput.addEventListener('change', (e) => processFiles(e.target.files));

        clearBtn.addEventListener('click', function () {
            imageInput.value = '';
            outputBase64.value = '';
        });

        copyBtn.addEventListener('click', function () {
            if (!outputBase64.value) return;
            navigator.clipboard.writeText(outputBase64.value).then(function () {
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
