// Fungsi murni untuk music player: tanpa DOM/Alpine/YouTube, jadi bisa dites dengan Node
// (lihat tests/music-player.test.mjs).

export const LOOP = Object.freeze({ OFF: 0, ALL: 1, ONE: 2 });

/**
 * Flatten categories into one track list, with precomputed search text.
 * Entri tanpa youtubeId/title dibuang, field dirapikan, dan ID duplikat hanya
 * diambil sekali — ID ganda akan merusak key daftar dan pemilihan lagu.
 */
export function flattenCategories(categories) {
    const seenIds = new Set();
    const tracks = [];

    for (const category of categories || []) {
        const categoryTitle = String(category?.category_title ?? '').trim();

        for (const track of category?.playlist || []) {
            const youtubeId = String(track?.youtubeId ?? '').trim();
            const title = String(track?.title ?? '').trim();
            if (!youtubeId || !title || seenIds.has(youtubeId)) continue;

            seenIds.add(youtubeId);
            const artist = String(track?.artist ?? '').trim();

            tracks.push({
                ...track,
                title,
                artist,
                youtubeId,
                categoryTitle,
                searchText: [title, artist, categoryTitle]
                    .filter(Boolean).join(' ').toLowerCase(),
            });
        }
    }

    return tracks;
}

/** Daftar kategori unik beserta jumlah lagunya, urut sesuai kemunculan. */
export function uniqueCategories(tracks) {
    const counts = new Map();
    for (const track of tracks) {
        if (!track.categoryTitle) continue;
        counts.set(track.categoryTitle, (counts.get(track.categoryTitle) || 0) + 1);
    }
    return [...counts.entries()].map(([title, count]) => ({ title, count }));
}

/** Fisher–Yates shuffle; returns a new array. `random` bisa diganti untuk tes. */
export function shuffled(items, random = Math.random) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

/** m:ss, atau h:mm:ss bila satu jam ke atas. Nilai tidak valid jadi 0:00. */
export function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';

    const total = Math.floor(seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;

    const pad = (n) => String(n).padStart(2, '0');
    return hours > 0 ? `${hours}:${pad(minutes)}:${pad(secs)}` : `${minutes}:${pad(secs)}`;
}

/** Filter by search text; tanpa query mengembalikan array yang sama (bukan salinan). */
export function filterTracks(playlist, query) {
    const q = query.trim().toLowerCase();
    if (!q) return playlist;
    return playlist.filter(track => track.searchText.includes(q));
}

/** Filter by category title; kategori kosong berarti semua lagu. */
export function filterByCategory(playlist, category) {
    if (!category) return playlist;
    return playlist.filter(track => track.categoryTitle === category);
}

/** Index lagu yang sedang diputar setelah playlist diacak/dikembalikan; 0 bila tidak ketemu. */
export function indexAfterReorder(playlist, currentId) {
    const index = playlist.findIndex(t => t.youtubeId === currentId);
    return index !== -1 ? index : 0;
}

/**
 * ID lagu berikutnya/sebelumnya di dalam daftar (step 1 atau -1).
 * Berputar di ujung daftar; bila lagu sekarang tidak ada di daftar, mulai dari awal.
 */
export function stepTrackId(list, currentId, step) {
    if (!list.length) return null;

    const index = list.findIndex(t => t.youtubeId === currentId);
    if (index === -1) return list[0].youtubeId;

    const next = (index + step + list.length) % list.length;
    return list[next].youtubeId;
}

export function volumeIconClass({ isMuted, volume }) {
    if (isMuted || volume === 0) return 'icon-[ri--volume-mute-fill]';
    return volume < 50 ? 'icon-[ri--volume-down-fill]' : 'icon-[ri--volume-up-fill]';
}

export function loopIconClass(loopMode) {
    if (loopMode === LOOP.ONE) return 'icon-[ri--repeat-one-fill]';
    return loopMode === LOOP.ALL ? 'icon-[ri--repeat-2-fill]' : 'icon-[ri--repeat-2-line]';
}
