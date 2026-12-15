// Fungsi murni untuk daftar alat: tanpa DOM/Alpine (dites di tests/tools-registry.test.mjs).

/** Rapikan teks: spasi/newline berlebih jadi satu spasi (aman untuk non-string). */
export function cleanText(value) {
    if (typeof value !== 'string') return '';
    return value.replace(/\s+/g, ' ').trim();
}

/** Path tanpa query/hash & tanpa garis miring akhir, untuk membandingkan dua URL. */
export function normalizePath(value) {
    if (typeof value !== 'string' || value.trim() === '') return '';
    try {
        const pathname = new URL(value.trim(), 'http://local.invalid').pathname;
        return pathname.replace(/\/index\.html?$/, '/').replace(/\/+$/, '') || '/';
    } catch {
        return '';
    }
}

/** Satu item JSON / front matter → bentuk seragam yang dipakai UI. */
export function normalizeTool(item) {
    const title = cleanText(item?.title);
    const description = cleanText(item?.description);
    const categories = Array.isArray(item?.categories)
        ? item.categories.map(cleanText).filter(Boolean)
        : [];

    return {
        title,
        description,
        permalink: typeof item?.permalink === 'string' ? item.permalink : '',
        isExternal: Boolean(item?.isExternal),
        icon: cleanText(item?.icon) || 'icon-[ri--wrench-line]',
        categories: categories.length > 0 ? categories : ['General'],
        searchText: (title + ' ' + description).toLowerCase(),
    };
}

/** Daftar mentah → daftar alat valid (judul & tautan wajib ada). */
export function normalizeTools(items) {
    if (!Array.isArray(items)) return [];
    return items.map(normalizeTool).filter(tool => tool.title !== '' && tool.permalink !== '');
}

/** Jumlah alat per kategori, urut dari terbanyak lalu alfabetis. */
export function categoryCounts(tools) {
    const counts = new Map();
    for (const tool of tools || []) {
        for (const category of tool.categories || []) {
            counts.set(category, (counts.get(category) || 0) + 1);
        }
    }

    return [...counts.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Filter pencarian (judul + deskripsi) dan kategori. `category` kosong/'all' = semua. */
export function filterTools(tools, { search = '', category = 'all' } = {}) {
    const query = cleanText(search).toLowerCase();
    const selected = category || 'all';

    return (tools || []).filter(tool => {
        const matchesSearch = query === '' || tool.searchText.includes(query);
        const matchesCategory = selected === 'all' || (tool.categories || []).includes(selected);
        return matchesSearch && matchesCategory;
    });
}

/**
 * Tandai alat yang sedang dibuka dengan `current: true`, tanpa membuangnya dari daftar.
 * Daftar alat harus tetap lengkap; alat aktif cukup ditandai supaya pengunjung tahu posisinya.
 */
export function markCurrent(tools, currentPath) {
    const current = normalizePath(currentPath);
    return (tools || []).map(tool => ({
        ...tool,
        current: current !== '' && normalizePath(tool.permalink) === current,
    }));
}
