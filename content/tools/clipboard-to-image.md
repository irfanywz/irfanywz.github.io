---
title: "Clipboard to Image"
date: 2026-01-26T10:00:00+07:00
description: "Alat praktis untuk menempelkan tangkapan layar dari clipboard dan menyimpannya sebagai file gambar secara instan."
icon: "icon-[ri--clipboard-line]"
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
            <span>Salin tangkapan layar (Ctrl+C), lalu tempel di sini. Gambar diproses di browser dan bisa langsung diunduh.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel tempel -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--clipboard-line] text-sm text-indigo-500"></span>
                        <span>Sumber clipboard</span>
                    </span>
                    <button type="button" id="clearBtn" disabled
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <div class="p-3.5 sm:p-4">
                    <div id="pasteArea"
                         class="relative flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-950/30 px-4 py-8 text-center transition-colors select-none hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20">
                        <span class="grid place-items-center w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 dark:text-indigo-400">
                            <span class="icon-[ri--clipboard-line] text-2xl"></span>
                        </span>
                        <p class="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Klik di sini lalu tekan
                            <kbd class="mx-0.5 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-1.5 py-0.5 font-sans text-[10px] font-bold shadow-sm">Ctrl</kbd>
                            +
                            <kbd class="mx-0.5 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-1.5 py-0.5 font-sans text-[10px] font-bold shadow-sm">V</kbd>
                        </p>
                        <p class="text-[10px] text-gray-400">Atau tempel langsung lewat tombol di bawah</p>
                        <input type="text" id="hiddenInput" autocomplete="off" aria-hidden="true" tabindex="-1"
                               class="absolute inset-0 cursor-pointer opacity-0">
                    </div>
                </div>

                <div class="flex flex-wrap gap-2 px-3.5 sm:px-4 py-3 border-t border-gray-200 dark:border-gray-800">
                    <button type="button" id="pasteBtn"
                            class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                        <span class="icon-[ri--clipboard-fill]"></span>
                        <span>Tempel dari clipboard</span>
                    </button>
                    <button type="button" id="downloadBtn" disabled
                            class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm shadow-emerald-600/25 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none transition-colors cursor-pointer">
                        <span class="icon-[ri--download-2-line]"></span>
                        <span>Unduh gambar</span>
                    </button>
                </div>
            </section>

            <!-- Panel pratinjau -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--image-line] text-sm text-emerald-500"></span>
                        <span>Pratinjau</span>
                    </span>
                    <span id="imageInfo" class="shrink-0 rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-0.5 font-mono text-[10px] text-gray-500 dark:text-gray-400"></span>
                </div>

                <div class="p-3.5 sm:p-4">
                    <div class="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0ib3BhY2l0eSIgZmlsbC1vcGFjaXR5PSIwLjA1Ij48cmVjdCB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHg9IjAiIHk9IjAiIC8+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiB4PSIxMCIgeT0iMTAiIC8+PC9zdmc+')] bg-white p-3 dark:bg-gray-950">
                        <p id="previewPlaceholder" class="pointer-events-none text-xs text-gray-400">Belum ada gambar</p>
                        <img id="previewImage" alt="Pratinjau gambar yang ditempel" class="hidden max-h-[420px] w-auto rounded-lg object-contain shadow-lg">
                    </div>
                    <div id="previewContainer" class="hidden"></div>
                </div>
            </section>
        </div>
    </div>
</div>

<script>
    (function () {
        const pasteArea = document.getElementById('pasteArea');
        const hiddenInput = document.getElementById('hiddenInput');
        const pasteBtn = document.getElementById('pasteBtn');
        const downloadBtn = document.getElementById('downloadBtn');
        const clearBtn = document.getElementById('clearBtn');
        const previewContainer = document.getElementById('previewContainer');
        const previewImage = document.getElementById('previewImage');
        const previewPlaceholder = document.getElementById('previewPlaceholder');
        const imageInfo = document.getElementById('imageInfo');

        let currentBlob = null;

        pasteArea.addEventListener('click', () => hiddenInput.focus());

        pasteBtn.addEventListener('click', async () => {
            try {
                const items = await navigator.clipboard.read();
                for (const item of items) {
                    const imageType = item.types.find((type) => type.startsWith('image/'));
                    if (imageType) {
                        displayImage(await item.getType(imageType));
                        return;
                    }
                }
                alert('Tidak ada gambar di clipboard.');
            } catch (err) {
                hiddenInput.focus();
                alert('Gagal membaca clipboard secara otomatis. Silakan klik area kotak di atas dan tekan Ctrl+V.');
            }
        });

        function handlePaste(e) {
            const items = (e.clipboardData || e.originalEvent.clipboardData).items;
            for (const item of items) {
                if (item.type.indexOf('image') !== -1) {
                    displayImage(item.getAsFile());
                    e.preventDefault();
                    return;
                }
            }
        }

        function displayImage(blob) {
            if (!blob) return;
            currentBlob = blob;
            const url = URL.createObjectURL(blob);

            previewImage.src = url;
            previewImage.classList.remove('hidden');
            previewPlaceholder.classList.add('hidden');

            const size = (blob.size / 1024).toFixed(2) + ' KB';
            const type = blob.type.split('/')[1].toUpperCase();

            const img = new Image();
            img.onload = function () {
                imageInfo.textContent = `${this.width}x${this.height}px • ${type} • ${size}`;
            };
            img.src = url;

            downloadBtn.disabled = false;
            clearBtn.disabled = false;
        }

        downloadBtn.addEventListener('click', () => {
            if (!currentBlob) return;
            const url = URL.createObjectURL(currentBlob);
            const a = document.createElement('a');
            const timestamp = new Date().toISOString().replace(/[-:.]/g, '').slice(0, 15);
            a.href = url;
            a.download = `screenshot-${timestamp}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });

        clearBtn.addEventListener('click', () => {
            currentBlob = null;
            previewImage.src = '';
            previewImage.classList.add('hidden');
            previewPlaceholder.classList.remove('hidden');
            downloadBtn.disabled = true;
            clearBtn.disabled = true;
            imageInfo.textContent = '';
            hiddenInput.value = '';
            pasteArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });

        window.addEventListener('paste', handlePaste);
    })();
</script>

{{< /rawhtml >}}
