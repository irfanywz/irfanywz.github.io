---
title: "HTML Preview"
date: 2026-01-15T10:00:00+07:00
description: "Alat untuk menguji dan melihat pratinjau kode HTML, CSS, dan JavaScript secara real-time."
icon: "icon-[ri--html5-line]"
categories:
  - "Web"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">

    <div id="mainGrid" class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:h-[calc(100vh-200px)] lg:min-h-[520px] items-stretch">

        <!-- Panel editor -->
        <div id="editorCol" class="flex flex-col gap-3 h-full min-h-[420px]">
            <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    <span class="icon-[ri--code-s-slash-line] text-sm text-indigo-500"></span>
                    <span>Editor HTML</span>
                </span>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" id="clearBtn"
                            class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                    <button type="button" id="runBtn"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold transition-colors cursor-pointer">
                        <span class="icon-[ri--play-fill]"></span>
                        <span>Jalankan</span>
                    </button>
                </div>
            </div>

            <textarea id="htmlEditor" spellcheck="false" aria-label="Kode HTML"
                      placeholder="<!-- Tempel kode HTML anda disini -->"
                      class="flex-grow w-full min-h-[320px] rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none shadow-sm transition-colors"></textarea>

            <p class="text-[10px] text-gray-400 text-right hidden sm:block">
                Tekan <kbd class="font-sans bg-gray-100 dark:bg-gray-800 px-1 rounded border border-gray-200 dark:border-gray-700">Ctrl</kbd> + <kbd class="font-sans bg-gray-100 dark:bg-gray-800 px-1 rounded border border-gray-200 dark:border-gray-700">Enter</kbd> untuk menjalankan
            </p>
        </div>

        <!-- Panel pratinjau -->
        <div class="flex flex-col gap-3 h-full min-h-[420px]">
            <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    <span class="icon-[ri--eye-line] text-sm text-emerald-500"></span>
                    <span>Pratinjau</span>
                </span>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" id="saveTxtBtn" title="Simpan sebagai TXT"
                            class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--save-line]"></span>
                        <span class="hidden sm:inline">TXT</span>
                    </button>
                    <button type="button" id="newTabBtn" title="Buka di Tab Baru"
                            class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--external-link-line]"></span>
                        <span class="hidden sm:inline">Tab baru</span>
                    </button>
                </div>
            </div>

            <div id="previewContainer" class="flex-grow relative w-full min-h-[320px] rounded-xl border border-gray-200 dark:border-gray-700 bg-white overflow-hidden shadow-sm">
                <button type="button" id="fullscreenBtn" title="Layar Penuh"
                        class="flex absolute top-3 right-3 p-2 bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10 border border-gray-200 dark:border-gray-600 shadow-sm">
                    <span class="icon-[ri--fullscreen-line]"></span>
                </button>
                <iframe id="previewFrame" title="Preview"
                        sandbox="allow-scripts allow-same-origin allow-modals allow-forms allow-popups"
                        class="w-full h-full border-none bg-white"></iframe>
            </div>
        </div>
    </div>
</div>

<script>
(function() {
    const editor = document.getElementById('htmlEditor');
    const preview = document.getElementById('previewFrame');
    const previewContainer = document.getElementById('previewContainer');
    const mainGrid = document.getElementById('mainGrid');
    const editorCol = document.getElementById('editorCol');
    const runBtn = document.getElementById('runBtn');
    const clearBtn = document.getElementById('clearBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const newTabBtn = document.getElementById('newTabBtn');
    const saveTxtBtn = document.getElementById('saveTxtBtn');
    const storageKey = 'html_preview_content_v2';

    const defaultCode = ``;

    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    function updatePreview() {
        const code = editor.value;
        const doc = preview.contentDocument || preview.contentWindow.document;

        // Reset iframe content
        doc.open();
        doc.write(code);
        doc.close();

        // Save to localStorage
        localStorage.setItem(storageKey, code);
    }

    // Event Listeners
    runBtn.addEventListener('click', updatePreview);

    clearBtn.addEventListener('click', () => {
        if(confirm('Hapus semua kode?')) {
            editor.value = '';
            updatePreview();
        }
    });

    editor.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            updatePreview();
        }
    });

    // Auto update with debounce (delay)
    editor.addEventListener('input', debounce(updatePreview, 300));

    // Save as TXT Logic
    saveTxtBtn.addEventListener('click', () => {
        const code = editor.value;
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'snippet-code.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // Fullscreen Logic
    function toggleFullscreen() {
        const isFullscreen = previewContainer.classList.contains('fixed');

        if (!isFullscreen) {
            previewContainer.classList.add('fixed', 'inset-0', 'z-[100]', 'w-screen', 'h-screen', 'rounded-none');
            previewContainer.classList.remove('rounded-xl', 'border', 'flex-grow', 'relative');
            document.body.style.overflow = 'hidden';
            fullscreenBtn.innerHTML = '<i class="icon-[ri--fullscreen-exit-line]"></i>';
            fullscreenBtn.title = "Keluar Layar Penuh";
        } else {
            previewContainer.classList.remove('fixed', 'inset-0', 'z-[100]', 'w-screen', 'h-screen', 'rounded-none');
            previewContainer.classList.add('rounded-xl', 'border', 'flex-grow', 'relative');
            document.body.style.overflow = '';
            fullscreenBtn.innerHTML = '<i class="icon-[ri--fullscreen-line]"></i>';
            fullscreenBtn.title = "Layar Penuh";
        }
    }

    fullscreenBtn.addEventListener('click', toggleFullscreen);

    newTabBtn.addEventListener('click', () => {
        const code = editor.value;
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.open();
            newWindow.document.write(code);
            newWindow.document.close();
        } else {
            alert('Pop-up diblokir. Izinkan pop-up untuk membuka pratinjau di tab baru.');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && previewContainer.classList.contains('fixed')) {
            toggleFullscreen();
        }
    });

    // Initialize
    const savedCode = localStorage.getItem(storageKey);
    editor.value = savedCode ? savedCode : defaultCode;

    // Run once on load
    updatePreview();
})();
</script>

{{< /rawhtml >}}
