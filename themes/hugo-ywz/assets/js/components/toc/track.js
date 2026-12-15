// Fungsi murni untuk panel daftar isi (shortcode toc.html). Tanpa DOM, dites di tests/toc-active.test.mjs.

/**
 * Id heading yang sedang dibaca: heading terakhir yang sudah melewati batas atas
 * viewport. `items` harus berurutan sesuai dokumen: [{ id, top }] dengan `top`
 * = jarak atas heading dari tepi atas viewport (px, negatif bila sudah lewat).
 *
 * `atBottom` dipakai agar bagian terakhir tetap tersorot ketika halaman sudah
 * mentok bawah (judul terakhir sering tidak pernah melewati batas atas).
 */
export function pickActiveHeading(items, { offset = 96, atBottom = false } = {}) {
    if (!Array.isArray(items) || items.length === 0) return '';
    if (atBottom) return items[items.length - 1].id;

    let current = '';
    for (const item of items) {
        if (!item || typeof item.top !== 'number') continue;
        if (item.top <= offset) current = item.id;
        else break;
    }
    return current;
}

/** Halaman dianggap mentok bawah bila sisa gulir kurang dari `tolerance` px. */
export function isNearBottom({ scrollY = 0, innerHeight = 0, scrollHeight = 0 } = {}, tolerance = 4) {
    if (scrollHeight <= innerHeight) return true; // konten lebih pendek dari layar: seluruh halaman terbaca
    return scrollY + innerHeight >= scrollHeight - tolerance;
}

/** `#bagian-satu` / `%23` -> `bagian-satu`; aman untuk href kosong atau rusak. */
export function idFromHref(href) {
    if (typeof href !== 'string') return '';
    const hash = href.startsWith('#') ? href.slice(1) : href.split('#')[1] || '';
    if (!hash) return '';
    try {
        return decodeURIComponent(hash);
    } catch {
        return hash;
    }
}
