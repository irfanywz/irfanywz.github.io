// Loader YouTube IFrame API. Satu-satunya tempat yang menyentuh window.YT / onYouTubeIframeAPIReady.

/**
 * Panggil `onReady` begitu YT.Player tersedia.
 * - API sudah ada: langsung panggil.
 * - Script sudah ditambahkan (sedang loading): tidak melakukan apa-apa.
 * - Selain itu: pasang callback (callback lain di halaman tetap dipanggil) dan tambahkan <script>.
 *
 * `onError` dipanggil bila script gagal dimuat (offline, diblokir pemblokir iklan)
 * atau melewati `timeoutMs`, supaya UI tidak menggantung di status "memuat".
 */
export function ensureYouTubeApi({ scriptId, src, onReady, onError, timeoutMs = 12000 }) {
    if (window.YT && window.YT.Player) {
        onReady();
        return;
    }
    if (document.getElementById(scriptId)) return; // already loading

    let settled = false;
    const fail = (reason) => {
        if (settled) return;
        settled = true;
        if (typeof onError === 'function') onError(reason);
    };
    const succeed = () => {
        if (settled) return;
        settled = true;
        onReady();
    };

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
        if (typeof previousCallback === 'function') previousCallback();
        succeed();
    };

    const tag = document.createElement('script');
    tag.id = scriptId;
    tag.src = src;
    tag.onerror = () => fail(new Error('Gagal memuat YouTube IFrame API'));
    document.head.appendChild(tag);

    if (timeoutMs > 0) setTimeout(() => fail(new Error('YouTube IFrame API timeout')), timeoutMs);
}
