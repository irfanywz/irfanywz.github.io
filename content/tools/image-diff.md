---
title: "Image Diff Viewer"
date: 2026-08-24T03:00:00+07:00
description: "Bandingkan dua versi gambar dengan slider geser atau tampilan berdampingan."
icon: "icon-[ri--exchange-line]"
categories:
  - "Image"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7" x-data="imageDiffApp()">
    <!-- ========== Langkah 1–2: unggah dua gambar ========== -->
    <div x-show="!original || !modified" class="space-y-4">
        <div class="flex items-start gap-2.5 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/70 dark:bg-indigo-950/30 px-4 py-3">
<span class="icon-[ri--information-line] text-base text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0"></span>
            <p class="text-[11px] sm:text-xs leading-relaxed text-indigo-900/80 dark:text-indigo-200/80">
Unggah dua versi gambar yang sama, lalu bandingkan perbedaannya. Tidak ada berkas yang dikirim ke server — semuanya diproses di browser.
            </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <!-- Kartu 1: Original -->
            <div class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors hover:border-indigo-300 dark:hover:border-indigo-800"
                @dragover.prevent @drop.prevent="handleDrop($event, 'original')">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-100 dark:border-gray-800">
<span class="flex items-center gap-2 min-w-0"> <span class="grid place-items-center w-5 h-5 rounded-md bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold shrink-0">1</span> <span class="text-[11px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">Original</span></span>
                    <button type="button" x-show="original" x-cloak @click="clear('original')"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer">
<span class="icon-[ri--delete-bin-line]"></span> <span>Hapus</span>
                    </button>
                </div>
                <div class="relative flex flex-grow items-center justify-center p-4 min-h-[210px] cursor-pointer group"
                    @click="$refs.fileOriginal.click()">
                    <div x-show="!original" class="flex flex-col items-center gap-2 text-center pointer-events-none py-6">
<span class="grid place-items-center w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 dark:text-indigo-400 group-hover:scale-105 transition-transform"> <span class="icon-[ri--image-add-line] text-2xl"></span></span>
                        <p class="text-xs font-semibold text-gray-700 dark:text-gray-300">
Klik atau seret gambar ke sini
                        </p>
                        <p class="text-[10px] text-gray-400">
JPG, PNG, WEBP
                        </p>
                    </div>
                    <div x-show="original" x-cloak class="w-full text-center">
<img :src="original" alt="Pratinjau gambar original" class="mx-auto max-h-56 w-auto rounded-xl object-contain shadow-md ring-1 ring-black/5">
                        <p class="mt-2 truncate text-[10px] text-gray-400" x-text="originalName">
                        </p>
                    </div>
                </div>
                <input type="file" x-ref="fileOriginal" @change="loadImage($event, 'original')" accept="image/*" class="hidden">
            </div>
            <!-- Kartu 2: Modifikasi -->
            <div class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors hover:border-cyan-300 dark:hover:border-cyan-800"
                @dragover.prevent @drop.prevent="handleDrop($event, 'modified')">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-100 dark:border-gray-800">
<span class="flex items-center gap-2 min-w-0"> <span class="grid place-items-center w-5 h-5 rounded-md bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 text-[10px] font-extrabold shrink-0">2</span> <span class="text-[11px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">Modifikasi</span></span>
                    <button type="button" x-show="modified" x-cloak @click="clear('modified')"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer">
<span class="icon-[ri--delete-bin-line]"></span> <span>Hapus</span>
                    </button>
                </div>
                <div class="relative flex flex-grow items-center justify-center p-4 min-h-[210px] cursor-pointer group"
                    @click="$refs.fileModified.click()">
                    <div x-show="!modified" class="flex flex-col items-center gap-2 text-center pointer-events-none py-6">
<span class="grid place-items-center w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/50 text-cyan-500 dark:text-cyan-400 group-hover:scale-105 transition-transform"> <span class="icon-[ri--image-edit-line] text-2xl"></span></span>
                        <p class="text-xs font-semibold text-gray-700 dark:text-gray-300">
Klik atau seret gambar ke sini
                        </p>
                        <p class="text-[10px] text-gray-400">
JPG, PNG, WEBP
                        </p>
                    </div>
                    <div x-show="modified" x-cloak class="w-full text-center">
<img :src="modified" alt="Pratinjau gambar modifikasi" class="mx-auto max-h-56 w-auto rounded-xl object-contain shadow-md ring-1 ring-black/5">
                        <p class="mt-2 truncate text-[10px] text-gray-400" x-text="modifiedName">
                        </p>
                    </div>
                </div>
                <input type="file" x-ref="fileModified" @change="loadImage($event, 'modified')" accept="image/*" class="hidden">
            </div>
        </div>
    </div>
    <!-- ========== Viewer: kedua gambar siap ========== -->
    <div x-show="original && modified" x-cloak class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
        <!-- Toolbar aplikasi -->
        <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
            <div class="inline-flex p-0.5 rounded-xl bg-gray-200/70 dark:bg-gray-800">
                <button type="button" @click="mode = 'slider'"
                        :aria-pressed="mode === 'slider' ? 'true' : 'false'"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        :class="mode === 'slider' ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'">
<span class="icon-[ri--drag-move-line]"></span> <span>Slider</span>
                </button>
                <button type="button" @click="mode = 'side'"
                        :aria-pressed="mode === 'side' ? 'true' : 'false'"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        :class="mode === 'side' ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'">
<span class="icon-[ri--layout-column-line]"></span> <span>Berdampingan</span>
                </button>
            </div>
            <div class="flex items-center gap-1.5 ml-auto">
                <p x-show="mode === 'slider'" class="hidden lg:block mr-1 text-[11px] text-gray-400">
Klik atau seret pada gambar
                </p>
                <button type="button" @click="swap()" title="Tukar posisi kedua gambar"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[11px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
<span class="icon-[ri--arrow-left-right-line]"></span> <span class="hidden sm:inline">Tukar</span>
                </button>
                <button type="button" @click="resetAll()"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[11px] font-bold text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer">
<span class="icon-[ri--refresh-line]"></span> <span class="hidden sm:inline">Reset</span>
                </button>
            </div>
        </div>
        <!-- Area slider: pembungkus mengecil mengikuti gambar, jadi garis bagi selalu tepat di tepi gambar -->
        <div x-show="mode === 'slider'"
            class="relative flex w-full items-center justify-center overflow-hidden bg-gray-950 min-h-[320px] sm:min-h-[440px]">
            <div class="relative w-fit max-w-full cursor-ew-resize touch-none select-none"
                @mousemove="isDragging && updateSlider($event)"
                @touchmove="isDragging && updateSlider($event)"
                @mousedown="isDragging = true; updateSlider($event)"
                @touchstart.prevent="isDragging = true; updateSlider($event)"
                @mouseup.window="isDragging = false"
                @touchend.window="isDragging = false">
{{/* Gambar dasar menentukan ukuran kotak: max-h membatasi tinggi, lebarnya ikut rasio asli */}} <img :src="modified" alt="Gambar modifikasi" class="block h-auto w-auto max-h-[600px] max-w-full object-contain pointer-events-none"> {{/* Lapisan original dipotong selebar posisi slider, gambarnya tetap ukuran penuh */}}
                <div class="pointer-events-none absolute inset-y-0 left-0 overflow-hidden" :style="'width: ' + sliderPos + '%'">
<img :src="original" alt="Gambar original" class="absolute top-0 left-0 h-full w-auto max-w-none object-contain">
                </div>
                <div class="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.9)]" :style="'left: ' + sliderPos + '%'">
                    <div class="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-indigo-600 text-white shadow-lg ring-2 ring-white/30">
<span class="icon-[ri--arrow-left-right-line] text-base"></span>
                    </div>
                </div>
<span class="pointer-events-none absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-300 backdrop-blur">Original</span> <span class="pointer-events-none absolute bottom-3 right-3 rounded-md border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300 backdrop-blur">Modifikasi</span>
            </div>
        </div>
        <!-- Area berdampingan -->
        <div x-show="mode === 'side'" x-cloak class="grid grid-cols-1 gap-3 bg-gray-950 p-3 sm:grid-cols-2 sm:p-4">
            <div class="relative rounded-xl border border-white/10 bg-black/20 p-3 text-center">
<span class="absolute top-2.5 left-2.5 z-10 rounded-md border border-white/15 bg-black/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300">Original</span> <img :src="original" alt="Gambar original" class="mx-auto max-h-[500px] w-auto rounded-lg object-contain">
            </div>
            <div class="relative rounded-xl border border-white/10 bg-black/20 p-3 text-center">
<span class="absolute top-2.5 left-2.5 z-10 rounded-md border border-white/15 bg-black/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">Modifikasi</span> <img :src="modified" alt="Gambar modifikasi" class="mx-auto max-h-[500px] w-auto rounded-lg object-contain">
            </div>
        </div>
    </div>
</div>
<script>
function imageDiffApp() {
    return {
        original: null,
        modified: null,
        originalName: '',
        modifiedName: '',
        mode: 'slider',
        sliderPos: 50,
        isDragging: false,

        loadImage(event, type) {
            const file = event.target.files && event.target.files[0];
            if (file) this.processFile(file, type);
        },

        handleDrop(event, type) {
            const file = event.dataTransfer.files && event.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) this.processFile(file, type);
        },

        processFile(file, type) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this[type] = e.target.result;
                this[type + 'Name'] = file.name;
                if (this.original && this.modified) this.sliderPos = 50;
            };
            reader.readAsDataURL(file);
        },

        clear(type) {
            this[type] = null;
            this[type + 'Name'] = '';
        },

        swap() {
            const image = this.original;
            const name = this.originalName;
            this.original = this.modified;
            this.originalName = this.modifiedName;
            this.modified = image;
            this.modifiedName = name;
        },

        updateSlider(event) {
            const rect = event.currentTarget.getBoundingClientRect();
            const clientX = event.touches && event.touches[0] ? event.touches[0].clientX : event.clientX;
            let x = clientX - rect.left;
            if (x < 0) x = 0;
            if (x > rect.width) x = rect.width;
            this.sliderPos = rect.width ? Math.round((x / rect.width) * 100) : 50;
        },

        resetAll() {
            this.original = null;
            this.modified = null;
            this.originalName = '';
            this.modifiedName = '';
            this.sliderPos = 50;
            this.isDragging = false;
            this.mode = 'slider';
        }
    };
}
</script>

{{< /rawhtml >}}
