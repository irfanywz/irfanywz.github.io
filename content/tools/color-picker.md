---
title: "Pemilih Warna"
date: 2025-10-07T00:00:00+07:00
description: "Alat kecil untuk memilih warna, melihat pratinjau, dan menyalin nilai hex. Menggunakan variabel CSS tema."
icon: "icon-[ri--palette-line]"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Pilih warna lewat pemilih, ambil dari gambar, atau klik salah satu swatch. Nilai hex langsung bisa disalin.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel 1: pemilih warna -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="icon-[ri--palette-line] text-sm text-indigo-500"></span>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">Warna aktif</span>
                </div>

                <div class="p-4 space-y-4">
                    <div class="flex items-center gap-4">
                        <div id="swatch" class="w-20 h-20 shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 bg-blue-500 shadow-inner" aria-hidden="true"></div>
                        <div class="flex-grow min-w-0">
                            <label for="colorInput" class="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Pilih warna</label>
                            <input id="colorInput" class="w-full h-11 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent cursor-pointer p-1" type="color" value="#3b82f6">
                        </div>
                    </div>

                    <div class="flex gap-2">
                        <input id="hexValue" class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" type="text" value="#3b82f6" aria-label="nilai hex">
                        <button id="copyBtn" class="shrink-0 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer">Salin</button>
                    </div>

                    <p class="text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
                        Variabel tema: <code class="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono text-[10px]">--accent-primary</code> = <span id="varAccent" class="font-mono">var(--accent-primary)</span>
                    </p>
                </div>
            </section>

            <!-- Panel 2: ambil dari gambar -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="icon-[ri--image-line] text-sm text-emerald-500"></span>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">Ambil dari gambar</span>
                </div>

                <div class="p-4 space-y-3">
                    <input type="file" id="imageInput" accept="image/*" class="block w-full text-[11px] text-gray-500 dark:text-gray-400 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-indigo-950/50 dark:file:text-indigo-300 transition-colors cursor-pointer"/>

                    <div class="relative flex min-h-[220px] w-full items-center justify-center overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
                        <p id="placeholderText" class="pointer-events-none text-xs text-gray-400">Pratinjau gambar akan muncul di sini</p>
                        <canvas id="imageCanvas" class="hidden max-w-full cursor-none"></canvas>
                        <div id="magnifier" class="pointer-events-none absolute z-20 hidden h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-2xl dark:border-gray-600 dark:bg-gray-800">
                            <canvas id="magnifierCanvas" width="128" height="128" class="h-full w-full"></canvas>
                        </div>
                    </div>

                    <p class="text-[11px] leading-relaxed text-gray-400">Klik pada gambar untuk mengambil warna piksel di titik itu.</p>
                </div>
            </section>

            <!-- Panel 3: swatch + pratinjau -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm lg:col-span-2">
                <div class="flex items-center gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="icon-[ri--layout-grid-line] text-sm text-violet-500"></span>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">Swatch &amp; pratinjau</span>
                </div>

                <div class="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
                    <div class="space-y-3">
                        <h3 class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Warna cepat</h3>
                        <div class="flex gap-2.5 flex-wrap">
                            <button class="swatch-btn w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:scale-110 transition-transform focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800" data-color="#3b82f6" aria-label="swatch 1" style="background-color: #3b82f6;"></button>
                            <button class="swatch-btn w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:scale-110 transition-transform focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800" data-color="#10b981" aria-label="swatch 2" style="background-color: #10b981;"></button>
                            <button class="swatch-btn w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:scale-110 transition-transform focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800" data-color="#f59e0b" aria-label="swatch 3" style="background-color: #f59e0b;"></button>
                            <button class="swatch-btn w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:scale-110 transition-transform focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800" data-color="#d96d65" aria-label="swatch 4" style="background-color: #d96d65;"></button>
                            <button class="swatch-btn w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:scale-110 transition-transform focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800" data-color="#2563eb" aria-label="swatch 5" style="background-color: #2563eb;"></button>
                        </div>
                        <p class="text-[11px] leading-relaxed text-gray-400">Gunakan input warna atau swatch, lalu tekan Salin untuk menyalin nilai hex.</p>
                    </div>

                    <div class="space-y-3">
                        <h3 class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Pratinjau</h3>
                        <div class="space-y-3">
                            <div class="rounded-xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/60 dark:to-gray-900/60 p-4">
                                <div class="text-base font-bold text-gray-900 dark:text-white" id="previewText">Contoh judul pratinjau</div>
                                <div class="mt-1 text-xs text-gray-500 dark:text-gray-400" id="previewSub">Contoh subteks untuk menilai kontras</div>
                            </div>
                            <div class="flex gap-2.5">
                                <div id="btnPreview" class="flex-1 rounded-lg px-4 py-2.5 text-center text-xs font-bold shadow-sm transition-all" style="background-color: #3b82f6; color: white;">Tombol utama</div>
                                <div id="btnPreview2" class="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2.5 text-center text-xs font-bold text-gray-700 dark:text-gray-200">Sekunder</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
</div>

<script>
(() => {
  const colorInput = document.getElementById('colorInput');
  const swatch = document.getElementById('swatch');
  const hexValue = document.getElementById('hexValue');
  const copyBtn = document.getElementById('copyBtn');
  const varAccent = document.getElementById('varAccent');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const imageInput = document.getElementById('imageInput');
  const imageCanvas = document.getElementById('imageCanvas');
  const magnifier = document.getElementById('magnifier');
  const magnifierCanvas = document.getElementById('magnifierCanvas');
  const placeholderText = document.getElementById('placeholderText');

  function setColor(hex) {
    swatch.style.background = hex;
    hexValue.value = hex;
    document.getElementById('btnPreview').style.background = hex;
    const c = hex.substring(1);
    const rgb = parseInt(c,16);
    const r = (rgb>>16)&255, g = (rgb>>8)&255, b = (rgb)&255;
    const luminance = 0.2126*r + 0.7152*g + 0.0722*b;
    document.getElementById('btnPreview').style.color = luminance > 140 ? '#0f172a' : '#fff';
  }

  colorInput.addEventListener('input', e => setColor(e.target.value));
  hexValue.addEventListener('change', e => {
    const v = e.target.value.trim();
    if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) setColor(v);
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(hexValue.value);
      copyBtn.textContent = 'Tersalin';
      setTimeout(() => (copyBtn.textContent = 'Salin'), 1500);
    } catch (err) {
      copyBtn.textContent = 'Gagal menyalin';
      setTimeout(() => (copyBtn.textContent = 'Salin'), 1500);
    }
  });

  swatchBtns.forEach(b => {
    const c = b.dataset.color;
    if(c) b.style.background = c;
    b.addEventListener('click', e => setColor(e.currentTarget.dataset.color));
  });

  // Image Picker Logic
  if(imageInput && imageCanvas) {
    const ctx = imageCanvas.getContext('2d');
    const magCtx = magnifierCanvas ? magnifierCanvas.getContext('2d') : null;

    imageInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = event => {
        const img = new Image();
        img.onload = () => {
          imageCanvas.width = img.width;
          imageCanvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          imageCanvas.classList.remove('hidden');
          placeholderText.classList.add('hidden');
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

    if (magCtx) {
        imageCanvas.addEventListener('mousemove', e => {
            magnifier.classList.remove('hidden');
            const rect = imageCanvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Posisi magnifier (tengah kursor)
            magnifier.style.left = `${x - magnifier.offsetWidth / 2}px`;
            magnifier.style.top = `${y - magnifier.offsetHeight / 2}px`;

            // Hitung koordinat source pada gambar asli
            const scaleX = imageCanvas.width / rect.width;
            const scaleY = imageCanvas.height / rect.height;
            const srcX = x * scaleX;
            const srcY = y * scaleY;

            // Gambar area zoom
            const zoom = 4;
            const magW = magnifierCanvas.width;
            const magH = magnifierCanvas.height;
            const srcW = magW / zoom;
            const srcH = magH / zoom;

            magCtx.imageSmoothingEnabled = false; // Pixelated agar jelas
            magCtx.clearRect(0, 0, magW, magH);
            magCtx.drawImage(imageCanvas, srcX - srcW/2, srcY - srcH/2, srcW, srcH, 0, 0, magW, magH);

            // Gambar Crosshair (Bidikan)
            magCtx.strokeStyle = '#ef4444'; // red-500
            magCtx.lineWidth = 1;
            magCtx.strokeRect((magW - zoom)/2, (magH - zoom)/2, zoom, zoom);
        });

        imageCanvas.addEventListener('mouseleave', () => {
            magnifier.classList.add('hidden');
        });
    }

    imageCanvas.addEventListener('click', e => {
        const rect = imageCanvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (imageCanvas.width / rect.width);
        const y = (e.clientY - rect.top) * (imageCanvas.height / rect.height);
        const p = ctx.getImageData(x, y, 1, 1).data;
        const hex = "#" + ((1 << 24) + (p[0] << 16) + (p[1] << 8) + p[2]).toString(16).slice(1);
        setColor(hex);
    });
  }

  try {
    const cs = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
    if(varAccent) varAccent.textContent = cs || 'n/a';
  } catch (e) {}
})();
</script>

{{< /rawhtml >}}
