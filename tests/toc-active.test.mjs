import test from 'node:test';
import assert from 'node:assert/strict';
import { idFromHref, isNearBottom, pickActiveHeading } from '../themes/hugo-ywz/assets/js/components/toc/track.js';

const ITEMS = [
    { id: 'satu', top: -400 },
    { id: 'dua', top: -40 },
    { id: 'tiga', top: 120 },
    { id: 'empat', top: 500 },
];

test('pickActiveHeading: heading terakhir yang sudah melewati batas atas', () => {
    assert.equal(pickActiveHeading(ITEMS, { offset: 96 }), 'dua');
    assert.equal(pickActiveHeading(ITEMS, { offset: 0 }), 'dua');
    assert.equal(pickActiveHeading(ITEMS, { offset: -500 }), '');
    assert.equal(pickActiveHeading(ITEMS, { offset: 600 }), 'empat');
});

test('pickActiveHeading: belum ada heading yang lewat = kosong, bukan heading pertama', () => {
    assert.equal(pickActiveHeading([{ id: 'a', top: 300 }, { id: 'b', top: 600 }], { offset: 96 }), '');
});

test('pickActiveHeading: halaman mentok bawah menyorot bagian terakhir', () => {
    assert.equal(pickActiveHeading(ITEMS, { offset: 96, atBottom: true }), 'empat');
    assert.equal(pickActiveHeading([], { atBottom: true }), '');
});

test('pickActiveHeading: daftar kosong atau tidak valid tidak error', () => {
    assert.equal(pickActiveHeading([]), '');
    assert.equal(pickActiveHeading(null), '');
    assert.equal(pickActiveHeading([{ id: 'a' }, { id: 'b', top: 10 }], { offset: 96 }), 'b');
});

test('isNearBottom: konten lebih pendek dari layar dianggap mentok', () => {
    assert.equal(isNearBottom({ scrollY: 0, innerHeight: 900, scrollHeight: 800 }), true);
    assert.equal(isNearBottom({ scrollY: 0, innerHeight: 600, scrollHeight: 2000 }), false);
    assert.equal(isNearBottom({ scrollY: 1399, innerHeight: 600, scrollHeight: 2000 }), true);
    assert.equal(isNearBottom({ scrollY: 1300, innerHeight: 600, scrollHeight: 2000 }), false);
    assert.equal(isNearBottom({ scrollY: 1396, innerHeight: 600, scrollHeight: 2000 }), true); // dalam toleransi 4px
});

test('idFromHref: ambil id dari href, aman untuk kosong/rusak', () => {
    assert.equal(idFromHref('#bagian-satu'), 'bagian-satu');
    assert.equal(idFromHref('/artikel/#judul'), 'judul');
    assert.equal(idFromHref('#judul%20dua'), 'judul dua');
    assert.equal(idFromHref('#100%'), '100%'); // decode gagal -> pakai teks asli
    assert.equal(idFromHref('#'), '');
    assert.equal(idFromHref(''), '');
    assert.equal(idFromHref(null), '');
});
