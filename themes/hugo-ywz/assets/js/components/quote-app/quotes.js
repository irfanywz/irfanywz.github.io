// Fungsi murni untuk kutipan: tanpa DOM/Alpine (dites di tests/quote-kosakata.test.mjs).

/** Satu kutipan acak dari semua kategori; null bila tidak ada kutipan. `random` bisa diganti untuk tes. */
export function pickRandomQuote(categories, random = Math.random) {
    if (!categories || categories.length === 0) return null;
    const allQuotes = categories.flatMap(cat => cat.quotes || []);
    if (allQuotes.length === 0) return null;
    return allQuotes[Math.floor(random() * allQuotes.length)];
}

/** Judul kategori terpilih, atau "Semua Kutipan" bila slug tidak cocok/kosong. */
export function activeCategoryTitle(categories, slug) {
    const found = categories.find(cat => cat.slug === slug);
    return found ? found.category_title : 'Semua Kutipan';
}

/** Kutipan cocok bila `query` (lowercase) ada di teks atau penulis. */
export function quoteMatches(quote, query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return true;

    const text = typeof quote?.text === 'string' ? quote.text.toLowerCase() : '';
    const author = typeof quote?.author === 'string' ? quote.author.toLowerCase() : '';
    return text.includes(q) || author.includes(q);
}

/**
 * Kutipan terfilter dan dikelompokkan per kategori (kategori tanpa hasil dibuang).
 * @param {string} slug   '' = semua kategori
 * @param {string} search teks pencarian (boleh kosong/undefined)
 */
export function groupQuotes(categories, { slug, search }) {
    const result = [];
    if (!categories) return result;

    for (const cat of categories) {
        if (slug !== '' && cat.slug !== slug) continue;

        const quotes = (cat.quotes || []).filter(q => quoteMatches(q, search));

        if (quotes.length > 0) {
            result.push({
                categoryTitle: cat.category_title,
                categorySlug: cat.slug,
                quotes,
            });
        }
    }

    return result;
}

/** Total kutipan pada hasil groupQuotes, untuk label "N kutipan". */
export function countQuotes(groups) {
    return (groups || []).reduce((total, group) => total + group.quotes.length, 0);
}
