// Fungsi murni untuk halaman jurnal: tidak menyentuh DOM/Alpine, jadi bisa dites dengan Node
// (lihat tests/journal-filters.test.mjs).

/**
 * One entry per filter. Adding a new filter (e.g. "tag") means adding an
 * entry here, a `filters` key, and a case in `matchesFilters` / `buildOptions`.
 */
export const FILTER_TABS = [
    {
        id: 'year',
        label: 'Tahun',
        allLabel: 'Semua Tahun',
        sheetTitle: 'Pilih Tahun',
        icon: 'icon-[ri--calendar-line]',
        itemIcon: 'icon-[ri--calendar-line]',
        summary: (value) => 'Tahun ' + value,
    },
    {
        id: 'category',
        label: 'Kategori',
        allLabel: 'Semua Kategori',
        sheetTitle: 'Pilih Kategori',
        icon: 'icon-[ri--folder-line]',
        itemIcon: 'icon-[ri--folder-line]',
        summary: (value) => 'Kategori [' + value + ']',
    },
];

export const ALL_ICON = 'icon-[ri--archive-drawer-line]';

/** Rapikan teks dari JSON: buang newline berlebih dan spasi ganda. */
function cleanText(value) {
    return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

/** Normalise a raw journal entry once, so filtering code can stay simple. */
export function normalizeJournal(raw) {
    return {
        ...raw,
        year: raw.year == null ? '' : String(raw.year),
        date: typeof raw.date === 'string' ? raw.date : '',
        excerpt: cleanText(raw.excerpt),
        weather: cleanText(raw.weather),
        weatherIcon: raw.weatherIcon || '',
        weatherColor: raw.weatherColor || '',
        location: cleanText(raw.location),
        categories: (raw.categories || [])
            .map(c => String(c).trim())
            .filter(Boolean),
        titleLower: (raw.title || '').toLowerCase(),
    };
}

/** Count journals per value. `getValues` returns the values a journal contributes to. */
export function countBy(journals, getValues) {
    const counts = new Map();
    for (const journal of journals) {
        for (const value of new Set(getValues(journal))) {
            counts.set(value, (counts.get(value) || 0) + 1);
        }
    }
    return counts;
}

/** Turn counts into option objects, with an "all" option first. */
export function toOptions(tab, counts, total, compareValues) {
    const options = [...counts.keys()].sort(compareValues).map(value => ({
        value,
        label: value,
        count: counts.get(value),
        icon: tab.itemIcon,
    }));
    return [{ value: '', label: tab.allLabel, count: total, icon: ALL_ICON }, ...options];
}

export function buildOptions(journals) {
    const [yearTab, categoryTab] = FILTER_TABS;
    return {
        year: toOptions(
            yearTab,
            countBy(journals, j => [j.year]),
            journals.length,
            (a, b) => Number(b) - Number(a)          // newest first
        ),
        category: toOptions(
            categoryTab,
            countBy(journals, j => j.categories),
            journals.length,
            (a, b) => a.localeCompare(b)
        ),
    };
}

/**
 * Group journals by year + month. Grouping by month name alone would merge
 * e.g. "Januari 2024" and "Januari 2025" into one block when no year is selected.
 *
 * Groups and their items are sorted explicitly by date (newest first) so the
 * result does not depend on the order the data file happens to be in.
 */
export function groupByMonth(journals, { showYear }) {
    const groups = new Map();
    for (const journal of journals) {
        const key = journal.year + '|' + journal.month;
        if (!groups.has(key)) {
            const needsYear = showYear && journal.year && !String(journal.month).includes(journal.year);
            groups.set(key, {
                key,
                label: needsYear ? journal.month + ' ' + journal.year : journal.month,
                items: [],
                latest: '',
            });
        }
        const group = groups.get(key);
        group.items.push(journal);
        if (journal.date > group.latest) group.latest = journal.date;
    }

    return [...groups.values()]
        .sort((a, b) => b.latest.localeCompare(a.latest))
        .map(group => ({
            ...group,
            items: group.items.sort((a, b) => b.date.localeCompare(a.date)),
        }));
}

/** `query` harus sudah lowercase + trim. Nilai kosong berarti "tidak difilter". */
export function matchesFilters(journal, { year, category, query }) {
    return (!year || journal.year === year) &&
        (!category || journal.categories.includes(category)) &&
        (!query || journal.titleLower.includes(query));
}

/** Jumlah grup bulan yang ditampilkan sekali muat (lihat tombol "Muat lagi"). */
export const GROUPS_PER_PAGE = 12;

/** Potong daftar grup untuk tampilan bertahap tanpa mengubah daftar aslinya. */
export function paginateGroups(groups, limit) {
    return groups.slice(0, Math.max(0, limit));
}

/**
 * Label relatif ("Hari ini", "Kemarin", "3 hari lalu") untuk tanggal ISO.
 * Kosong bila tanggal tidak valid, di masa depan, atau lebih dari seminggu.
 */
export function relativeDayLabel(dateString, now = new Date()) {
    const day = new Date(String(dateString) + 'T00:00:00');
    if (!dateString || Number.isNaN(day.getTime())) return '';

    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const days = Math.round((today - day) / 86400000);

    if (days < 0) return '';
    if (days === 0) return 'Hari ini';
    if (days === 1) return 'Kemarin';
    if (days <= 7) return days + ' hari lalu';
    return '';
}
