// Fungsi murni untuk kosakata: tanpa DOM/Alpine (dites di tests/quote-kosakata.test.mjs).

export function totalVocabCount(categories) {
    return (categories || []).reduce((acc, cat) => acc + (cat && cat.vocabularies ? cat.vocabularies.length : 0), 0);
}

/** Judul kategori terpilih; '' = "Semua Kategori"; slug tak dikenal = "Kategori". */
export function categoryTitle(categories, slug) {
    if (slug === '') return 'Semua Kategori';
    const cat = (categories || []).find(c => c.slug === slug);
    return cat ? cat.category_title : 'Kategori';
}

export function categoryDescription(categories, slug) {
    if (slug === '') return 'Menampilkan seluruh daftar kosakata dari semua kategori.';
    const cat = (categories || []).find(c => c.slug === slug);
    return cat ? (cat.description || 'Kumpulan istilah dalam kategori ini.') : '';
}

/** Satu istilah cocok bila `query` (lowercase) ada di istilah, arti, atau contoh. */
export function vocabMatches(item, query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return true;

    const fields = [item?.term, item?.definition, item?.example];
    return fields.some(value => typeof value === 'string' && value.toLowerCase().includes(q));
}

/** Semua kosakata (dengan `categoryTitle`) dari kategori terpilih, difilter oleh `search`. */
export function filterVocabularies(categories, { slug, search }) {
    const allItems = [];

    for (const cat of categories || []) {
        if (!cat) continue;
        if (slug !== '' && cat.slug !== slug) continue;
        if (!cat.vocabularies) continue;

        for (const v of cat.vocabularies) {
            allItems.push({ ...v, categoryTitle: cat.category_title, categorySlug: cat.slug });
        }
    }

    const query = (search || '').trim();
    if (!query) return allItems;
    return allItems.filter(v => vocabMatches(v, query));
}
