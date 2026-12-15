---
title: "Bulk Search"
date: 2026-08-23T15:30:00+07:00
description: "Alat untuk menghasilkan daftar tautan pencarian dari banyak kata kunci dengan tambahan kustom teks di belakang secara instan menggunakan Alpine.js."
icon: "icon-[ri--list-check]"
categories:
  - "Web"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7" x-data="searchOpener()">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tulis satu kata kunci per baris. Setiap baris diubah menjadi tautan pencarian sesuai mesin yang dipilih.</span>
        </p>

        <!-- Panel masukan -->
        <section class="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
            <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    <span class="icon-[ri--list-unordered] text-sm text-indigo-500"></span>
                    <span>Kata kunci</span>
                </span>
                <span class="shrink-0 text-[10px] font-semibold text-gray-400" x-text="keywords.length + ' baris'"></span>
            </div>

            <div class="grid grid-cols-1 gap-4 p-3.5 sm:grid-cols-2 sm:p-4">
                <div class="flex flex-col gap-1.5">
                    <label for="searchInput" class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Satu per baris
                    </label>
                    <textarea id="searchInput" x-model="rawInput" @input="saveData()" rows="7" spellcheck="false"
                              placeholder="Contoh:&#10;resep nasi goreng&#10;cara membuat website&#10;belajar alpine js"
                              class="block w-full resize-y rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 p-3 font-mono text-xs leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"></textarea>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="customSuffix" class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Tambahan di belakang <span class="font-medium normal-case text-gray-400">(opsional)</span>
                    </label>
                    <input type="text" id="customSuffix" x-model="customSuffix" @input="saveData()"
                           placeholder="Contoh: blog"
                           class="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 px-3 py-2.5 font-mono text-xs text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition">
                    <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        Teks ini ditempel di belakang setiap kata kunci sebelum dicari, mis. <span class="font-mono text-gray-700 dark:text-gray-300">resep nasi goreng blog</span>.
                    </p>
                </div>
            </div>
        </section>

        <!-- Pengaturan mesin -->
        <section class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="flex flex-col gap-1.5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3.5 sm:p-4">
                <label for="searchEngine" class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Mesin pencari
                </label>
                <select id="searchEngine" x-model="selectedEngine" @change="saveData()"
                        class="w-full cursor-pointer rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 px-3 py-2.5 text-xs text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition">
                    <option value="https://www.google.com/search?q=">Google</option>
                    <option value="https://duckduckgo.com/?q=">DuckDuckGo</option>
                    <option value="https://yandex.com/search/?text=">Yandex</option>
                    <option value="https://www.bing.com/search?q=">Bing</option>
                    <option value="https://search.yahoo.com/search?p=">Yahoo</option>
                    <option value="https://search.brave.com/search?q=">Brave Search</option>
                </select>
            </div>

            <div class="flex flex-col gap-1.5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3.5 sm:p-4">
                <span class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Cara membuka
                </span>
                <div class="flex flex-col gap-2 pt-0.5 sm:flex-row sm:gap-4">
                    <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 dark:text-gray-300 select-none">
                        <input type="radio" name="openMode" value="manual" x-model="openMode" class="w-4 h-4 accent-indigo-500 cursor-pointer">
                        <span>Manual (klik per baris)</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 dark:text-gray-300 select-none">
                        <input type="radio" name="openMode" value="auto" x-model="openMode" class="w-4 h-4 accent-indigo-500 cursor-pointer">
                        <span>Otomatis (buka bertahap)</span>
                    </label>
                </div>
                <p x-show="openMode === 'auto'" x-cloak class="text-[10px] leading-relaxed text-amber-700 dark:text-amber-400">
                    Tab baru dibuka satu per satu tiap 300&nbsp;ms — browser bisa memblokir jika terlalu banyak.
                </p>
            </div>
        </section>

        <!-- Aksi -->
        <div class="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <button type="button" @click="processLinks()"
                    class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                <span class="icon-[ri--play-line] text-base"></span>
                <span>Proses tautan</span>
                <span class="tabular-nums opacity-80" x-text="'(' + keywords.length + ')'"></span>
            </button>
            <button type="button" @click="clearInput()"
                    class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 text-xs sm:text-sm font-bold hover:border-red-300 dark:hover:border-red-800 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer">
                <span class="icon-[ri--delete-bin-line] text-base"></span>
                <span>Bersihkan</span>
            </button>
        </div>

        <!-- Panel hasil -->
        <section class="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
            <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    <span class="icon-[ri--links-line] text-sm text-emerald-500"></span>
                    <span>Daftar tautan</span>
                    <span class="shrink-0 rounded bg-emerald-50 dark:bg-emerald-950/50 px-1.5 py-px text-[9px] font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400" x-text="links.length"></span>
                </span>
                <button type="button" @click="copyAllLinks()" x-show="links.length" x-cloak
                        class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                    <span x-html="copyBtnText"></span>
                </button>
            </div>

            <div class="max-h-[380px] min-h-[160px] space-y-1.5 overflow-y-auto overscroll-contain p-3 sm:p-3.5">
                <template x-if="links.length === 0">
                    <div class="flex flex-col items-center justify-center gap-2 py-10 text-center">
                        <span class="grid place-items-center w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400">
                            <span class="icon-[ri--links-line] text-lg"></span>
                        </span>
                        <p class="text-xs font-semibold text-gray-600 dark:text-gray-300">Belum ada tautan</p>
                        <p class="text-[11px] text-gray-400">Tekan <span class="font-semibold">Proses tautan</span> untuk membuatnya.</p>
                    </div>
                </template>

                <template x-for="(item, index) in links" :key="index">
                    <div class="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-950/30 px-3 py-2 hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors">
                        <span class="w-5 shrink-0 text-right text-[10px] font-bold tabular-nums text-gray-400" x-text="index + 1"></span>
                        <div class="min-w-0 flex-1">
                            <p class="truncate text-xs font-bold text-gray-800 dark:text-gray-200" x-text="item.keyword"></p>
                            <p class="truncate text-[10px] text-gray-400" x-text="item.url"></p>
                        </div>
                        <a :href="item.url" target="_blank" rel="noopener noreferrer"
                           class="shrink-0 inline-flex items-center gap-1 rounded-lg border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-1 text-[10px] font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors">
                            <span class="hidden sm:inline">Buka</span>
                            <span class="icon-[ri--external-link-line]"></span>
                        </a>
                    </div>
                </template>
            </div>
        </section>
    </div>
</div>
<script>
function searchOpener() {
    return {
        rawInput: "",
        customSuffix: "",
        selectedEngine: "https://www.google.com/search?q=",
        openMode: "manual",
        links: [],
        copyBtnText: '<span class="icon-[ri--file-copy-line]"></span> Salin semua',

        get keywords() {
            return this.rawInput.split('\n').map(l => l.trim()).filter(Boolean);
        },

        init() {
            const savedInput = localStorage.getItem('bulk_search_input');
            const savedSuffix = localStorage.getItem('bulk_search_suffix');
            const savedEngine = localStorage.getItem('bulk_search_engine');

            this.rawInput = savedInput !== null ? savedInput : "ardisitompul";
            if (savedSuffix !== null) this.customSuffix = savedSuffix;
            if (savedEngine) this.selectedEngine = savedEngine;

            this.processLinks();
        },

        saveData() {
            localStorage.setItem('bulk_search_input', this.rawInput);
            localStorage.setItem('bulk_search_suffix', this.customSuffix);
            localStorage.setItem('bulk_search_engine', this.selectedEngine);
        },

        processLinks() {
            this.saveData();
            const currentKeywords = this.keywords;
            if (currentKeywords.length === 0) {
                this.links = [];
                return;
            }

            const suffix = this.customSuffix.trim();

            this.links = currentKeywords.map(kw => {
                const fullKeyword = suffix ? `${kw} ${suffix}` : kw;
                return {
                    keyword: fullKeyword,
                    url: this.selectedEngine + encodeURIComponent(fullKeyword)
                };
            });

            if (this.openMode === 'auto') {
                this.links.forEach((item, index) => {
                    setTimeout(() => {
                        window.open(item.url, '_blank');
                    }, index * 300);
                });
            }
        },

        clearInput() {
            this.rawInput = '';
            this.customSuffix = '';
            this.links = [];
            localStorage.removeItem('bulk_search_input');
            localStorage.removeItem('bulk_search_suffix');
        },

        copyAllLinks() {
            if (this.links.length === 0) return;
            const allUrls = this.links.map(l => l.url).join('\n');
            navigator.clipboard.writeText(allUrls).then(() => {
                this.copyBtnText = '<span class="icon-[ri--check-line]"></span> Tersalin';
                setTimeout(() => {
                    this.copyBtnText = '<span class="icon-[ri--file-copy-line]"></span> Salin semua';
                }, 2000);
            });
        }
    }
}
</script>

{{< /rawhtml >}}
