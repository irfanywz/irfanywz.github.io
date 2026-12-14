// Pengaturan player yang disimpan di localStorage. Semua akses storage ada di dalam try/catch
// (mode privat / storage penuh tidak boleh merusak player). `storage` bisa diganti untuk tes.
import { LOOP } from './playlist.js';

const isFiniteNumber = (value) => typeof value === 'number' && Number.isFinite(value);

/**
 * Ambil nilai tersimpan hanya bila bentuknya masuk akal; selain itu pakai default.
 * Data lama/rusak tidak boleh membuat volume NaN atau loopMode di luar 0-2.
 */
export function sanitizeSettings(saved, defaults) {
    if (!saved || typeof saved !== 'object') return null;

    const volume = isFiniteNumber(saved.volume) ? Math.min(100, Math.max(0, Math.round(saved.volume))) : defaults.volume;
    // LOOP berurutan OFF(0) → ALL(1) → ONE(2), jadi batas atasnya LOOP.ONE.
    const validLoop = Number.isInteger(saved.loopMode) && saved.loopMode >= LOOP.OFF && saved.loopMode <= LOOP.ONE;

    return {
        volume,
        isMuted: typeof saved.isMuted === 'boolean' ? saved.isMuted : defaults.isMuted,
        loopMode: validLoop ? saved.loopMode : defaults.loopMode,
        isShuffled: typeof saved.isShuffled === 'boolean' ? saved.isShuffled : defaults.isShuffled,
        lastTrackId: typeof saved.lastTrackId === 'string' ? saved.lastTrackId : '',
    };
}

/**
 * @returns {{volume:number,isMuted:boolean,loopMode:number,isShuffled:boolean,lastTrackId:string}|null}
 *          null bila belum ada pengaturan tersimpan atau gagal dibaca.
 */
export function readSettings(storageKey, defaults, storage) {
    try {
        const saved = JSON.parse((storage ?? localStorage).getItem(storageKey));
        return sanitizeSettings(saved, defaults);
    } catch (e) {
        console.warn('Gagal membaca pengaturan musik:', e);
        return null;
    }
}

export function writeSettings(storageKey, settings, storage) {
    try {
        (storage ?? localStorage).setItem(storageKey, JSON.stringify(settings));
    } catch (e) {
        console.warn('Gagal menyimpan pengaturan musik:', e);
    }
}
