---
title: "File Tree Generator"
date: 2026-06-06T10:00:00+07:00
description: "Alat untuk menghasilkan struktur direktori atau file tree secara visual dan rapi secara real-time."
icon: "icon-[ri--node-tree]"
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
            <span>Tulis satu path per baris (mis. <code class="font-mono text-gray-800 dark:text-gray-200">src/index.js</code>), struktur pohonnya langsung terbentuk di panel kanan.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--input-method-line] text-sm text-indigo-500"></span>
                        <span>Daftar file / path</span>
                    </span>
                    <button type="button" id="clearBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
                        <span class="icon-[ri--delete-bin-line]"></span>
                        <span>Bersihkan</span>
                    </button>
                </div>

                <textarea id="input" rows="12" spellcheck="false" aria-label="Daftar file atau path"
                          placeholder="src/components/Button.jsx&#10;src/index.js&#10;package.json&#10;README.md"
                          class="block w-full resize-y border-0 bg-transparent p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-t border-gray-200 dark:border-gray-800">
                    <label class="flex items-center gap-2 cursor-pointer text-[11px] text-gray-600 dark:text-gray-400 select-none">
                        <input type="checkbox" id="wrapPreCode" class="w-4 h-4 accent-indigo-500 rounded cursor-pointer">
                        <span>Bungkus dengan <code class="text-indigo-600 dark:text-indigo-400">&lt;pre&gt;&lt;code&gt;</code></span>
                    </label>
                </div>
            </section>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--node-tree] text-sm text-emerald-500"></span>
                        <span>Struktur direktori</span>
                    </span>
                    <button type="button" id="copyBtn"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea id="output" rows="12" readonly spellcheck="false" aria-label="Hasil struktur direktori"
                          placeholder="Struktur tree akan muncul di sini..."
                          class="block w-full resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>
            </section>
        </div>
    </div>
</div>

<script>
    (function () {
        const input = document.getElementById('input');
        const output = document.getElementById('output');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');
        const wrapPreCode = document.getElementById('wrapPreCode');

        function buildTree(paths) {
            const root = {};
            paths.forEach((path) => {
                const parts = path.split('/').filter(Boolean);
                let current = root;
                parts.forEach((part) => {
                    if (!current[part]) current[part] = {};
                    current = current[part];
                });
            });
            return root;
        }

        function renderTree(node, prefix = '') {
            let result = '';
            const keys = Object.keys(node).sort((a, b) => {
                const aIsFolder = Object.keys(node[a]).length > 0;
                const bIsFolder = Object.keys(node[b]).length > 0;
                if (aIsFolder && !bIsFolder) return -1;
                if (!aIsFolder && bIsFolder) return 1;
                return a.localeCompare(b);
            });

            keys.forEach((key, index) => {
                const isLast = index === keys.length - 1;
                result += prefix + (isLast ? '└── ' : '├── ') + key + '\n';
                const children = node[key];
                if (Object.keys(children).length > 0) {
                    result += renderTree(children, prefix + (isLast ? '    ' : '│   '));
                }
            });

            return result;
        }

        function updateTree() {
            const lines = input.value.split('\n').map((l) => l.trim()).filter(Boolean);
            if (lines.length === 0) {
                output.value = '';
                return;
            }

            const treeStr = renderTree(buildTree(lines)).trim();
            output.value = wrapPreCode.checked
                ? '<pre><code class="language-text">\n' + treeStr + '\n</code></pre>'
                : treeStr;
        }

        input.addEventListener('input', updateTree);
        wrapPreCode.addEventListener('change', updateTree);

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
