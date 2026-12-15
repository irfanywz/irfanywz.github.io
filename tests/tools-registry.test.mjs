import test from 'node:test';
import assert from 'node:assert/strict';
import {
    categoryCounts, cleanText, filterTools, markCurrent, normalizePath, normalizeTool, normalizeTools,
} from '../themes/hugo-ywz/assets/js/components/tools/registry.js';

const RAW = [
    { title: '  Pencari   Warna ', description: 'Ambil warna dari gambar', permalink: '/tools/color-picker/', isExternal: false, icon: 'icon-[ri--palette-line]', categories: ['Desain', 'Umum'] },
    { title: 'Enkripsi CSV', permalink: '/tools/csv-encrypted/', categories: ['Data'] },
    { title: 'Alat Luar', description: 'Situs lain', permalink: 'https://example.com/app', isExternal: true },
    { title: '', permalink: '/tools/kosong/' },
    { title: 'Tanpa Tautan' },
];

test('cleanText: rapikan spasi/newline, non-string jadi string kosong', () => {
    assert.equal(cleanText('  a \n  b  '), 'a b');
    assert.equal(cleanText(null), '');
    assert.equal(cleanText(42), '');
});

test('normalizePath: abaikan query/hash, samakan index.html dan garis miring akhir', () => {
    assert.equal(normalizePath('/tools/a/'), '/tools/a');
    assert.equal(normalizePath('/tools/a/index.html'), '/tools/a');
    assert.equal(normalizePath('/tools/a/?x=1#y'), '/tools/a');
    assert.equal(normalizePath('https://situs.test/tools/b/'), '/tools/b');
    assert.equal(normalizePath(''), '');
});

test('normalizeTool: default ikon & kategori, searchText lowercase', () => {
    const tool = normalizeTool(RAW[1]);
    assert.equal(tool.title, 'Enkripsi CSV');
    assert.equal(tool.description, '');
    assert.equal(tool.icon, 'icon-[ri--wrench-line]');
    assert.deepEqual(tool.categories, ['Data']);
    assert.equal(tool.searchText, 'enkripsi csv ');
});

test('normalizeTools: buang entri tanpa judul atau tautan, kategori kosong jadi General', () => {
    const tools = normalizeTools(RAW);
    assert.equal(tools.length, 3);
    assert.deepEqual(tools.map(t => t.title), ['Pencari Warna', 'Enkripsi CSV', 'Alat Luar']);
    assert.deepEqual(tools[2].categories, ['General']);
    assert.deepEqual(normalizeTools(null), []);
    assert.deepEqual(normalizeTools({}), []);
});

test('categoryCounts: hitung per kategori, urut terbanyak lalu alfabetis', () => {
    const counts = categoryCounts(normalizeTools(RAW));
    assert.deepEqual(counts.map(c => [c.name, c.count]), [['Data', 1], ['Desain', 1], ['General', 1], ['Umum', 1]]);
});

test('filterTools: pencarian di judul/deskripsi, kategori, "all" = semua', () => {
    const tools = normalizeTools(RAW);
    assert.equal(filterTools(tools, {}).length, 3);
    assert.deepEqual(filterTools(tools, { search: 'WARNA' }).map(t => t.title), ['Pencari Warna']);
    assert.deepEqual(filterTools(tools, { search: '  situs  ' }).map(t => t.title), ['Alat Luar']);
    assert.deepEqual(filterTools(tools, { category: 'Data' }).map(t => t.title), ['Enkripsi CSV']);
    assert.deepEqual(filterTools(tools, { category: 'all' }).length, 3);
    assert.deepEqual(filterTools(tools, { category: 'nope' }), []);
    assert.deepEqual(filterTools(null, {}), []);
});

test('markCurrent: alat yang sedang dibuka ditandai, daftar tetap lengkap', () => {
    const tools = normalizeTools(RAW);
    const marked = markCurrent(tools, '/tools/csv-encrypted/');
    assert.equal(marked.length, 3);
    assert.deepEqual(marked.filter(t => t.current).map(t => t.title), ['Enkripsi CSV']);
    assert.equal(markCurrent(tools, '/tools/csv-encrypted/index.html').filter(t => t.current).length, 1);
    assert.equal(markCurrent(tools, '').some(t => t.current), false);
    assert.deepEqual(markCurrent(null, '/x'), []);
    assert.equal(tools[1].current, undefined);
});
