// Logika pencarian artikel: murni, tanpa DOM (dites di tests/search.test.mjs).
import { escapeHtml, escapeRegExp } from '../../lib/html.js';

const HIGHLIGHT_CLASS = 'bg-yellow-200 dark:bg-yellow-900/50 text-gray-900 dark:text-white px-0.5 rounded';

const joinIfArray = (value) => Array.isArray(value) ? value.join(' ') : (value || '');

/** Hanya artikel (`section === 'posts'`) yang bisa dicari. */
export function onlyPosts(data) {
    return data.filter(item => item.section === 'posts');
}

/** Teks gabungan yang dicocokkan dengan query (lowercase). */
export function searchableText(item) {
    const contentStr = item.content || item.summary || '';
    return `${item.title || ''} ${joinIfArray(item.topics)} ${joinIfArray(item.tags)} ${contentStr}`.toLowerCase();
}

/** Cari `query` (sudah di-trim, tidak kosong) di `posts`; hasil unik per permalink. */
export function searchPosts(posts, query) {
    const needle = query.toLowerCase();
    const results = posts.filter(item => searchableText(item).includes(needle));
    return Array.from(new Map(results.map(item => [item.permalink, item])).values());
}

/** Bungkus kemunculan `query` dengan <span> sorot; seluruh teks di-escape. */
export function highlightText(text, query) {
    const source = String(text);
    if (!query) return escapeHtml(source);

    let html = '';
    let last = 0;
    for (const match of source.matchAll(new RegExp(escapeRegExp(query), 'gi'))) {
        html += escapeHtml(source.slice(last, match.index))
            + `<span class="${HIGHLIGHT_CLASS}">${escapeHtml(match[0])}</span>`;
        last = match.index + match[0].length;
    }
    return html + escapeHtml(source.slice(last));
}

function renderImage(item) {
    if (!item.image) {
        // Tetap beri placeholder kecil agar teks sejajar walau tanpa gambar.
        return `
                    <div class="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 relative flex items-center justify-center text-gray-300 dark:text-gray-600">
                        <span class="icon-[lucide--file-text] w-6 h-6"></span>
                    </div>
                `;
    }

    let crownBadgeHTML = '';
    if (item.premium || item.isPremium) {
        crownBadgeHTML = `
                        <div class="absolute top-1 right-1 bg-amber-500/90 dark:bg-amber-600/90 text-white p-1 rounded-full shadow-md backdrop-blur-sm flex items-center justify-center">
                            <span class="icon-[lucide--crown] w-3 h-3"></span>
                        </div>
                    `;
    }

    return `
                    <div class="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title || '')}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
                        ${crownBadgeHTML}
                    </div>
                `;
}

function renderTags(item, query) {
    const rawTags = item.topics || item.tags;
    if (!rawTags) return '';

    const tagsList = Array.isArray(rawTags) ? rawTags : rawTags.split(',').map(t => t.trim());
    return tagsList.slice(0, 3).map(tag =>
        `<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">${highlightText(tag, query)}</span>`
    ).join('');
}

function renderReadingTime(item) {
    if (!item.readingTime) return '';
    return `
                    <div class="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-2">
                        <span class="icon-[lucide--clock] w-3.5 h-3.5"></span>
                        ${escapeHtml(item.readingTime)} menit baca
                    </div>
                `;
}

/** HTML satu baris hasil pencarian: tetap horizontal di mobile. */
export function renderResult(item, query) {
    return `
                <div class="group relative flex flex-row gap-3 sm:gap-4 items-start py-4">
                    ${renderImage(item)}
                    <div class="flex-grow min-w-0">
                        ${renderReadingTime(item)}
                        <h3 class="text-sm sm:text-base font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug mb-1.5">
                            <a href="${escapeHtml(item.permalink || '')}" class="focus:outline-none">
                                <span class="absolute inset-0" aria-hidden="true"></span>
                                ${highlightText(item.title || '', query)}
                            </a>
                        </h3>
                        <div class="flex flex-wrap gap-1.5 relative z-10">
                            ${renderTags(item, query)}
                        </div>
                    </div>
                    <span class="icon-[lucide--chevron-right] w-5 h-5 flex-shrink-0 self-center text-gray-300 dark:text-gray-600 group-hover:text-indigo-500 transition-colors"></span>
                </div>
            `;
}

export function renderResults(results, query) {
    return results.map(item => renderResult(item, query)).join('');
}
