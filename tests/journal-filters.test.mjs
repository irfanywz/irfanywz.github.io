import test from 'node:test';
import assert from 'node:assert/strict';
import { FILTER_TABS, GROUPS_PER_PAGE, buildOptions, groupByMonth, matchesFilters, normalizeJournal, paginateGroups, relativeDayLabel } from '../themes/hugo-ywz/assets/js/pages/journal/filters.js';

const raw = (over = {}) => ({ title: 'Rapat Besar', year: 2025, month: 'Desember', categories: ['Kerja'], ...over });

test('normalizeJournal: tahun jadi string, kategori dirapikan, judul lowercase', () => {
    const j = normalizeJournal(raw({ year: 2025, categories: [' Kerja ', '', 'Rutin'] }));
    assert.equal(j.year, '2025');
    assert.deepEqual(j.categories, ['Kerja', 'Rutin']);
    assert.equal(j.titleLower, 'rapat besar');
});

test('normalizeJournal: tahun kosong dan kategori hilang tidak error', () => {
    const j = normalizeJournal({ title: 'X', year: null });
    assert.equal(j.year, '');
    assert.deepEqual(j.categories, []);
});

test('normalizeJournal: ringkasan, cuaca, lokasi dirapikan; field baru punya default aman', () => {
    const j = normalizeJournal(raw({
        excerpt: '  baris satu\nbaris  dua  ',
        weather: ' Hujan ',
        weatherIcon: 'icon-[ri--rainy-line]',
        weatherColor: 'text-blue-500',
        location: 'Bogor,\nIndonesia',
    }));
    assert.equal(j.excerpt, 'baris satu baris dua');
    assert.equal(j.weather, 'Hujan');
    assert.equal(j.location, 'Bogor, Indonesia');
    assert.equal(j.weatherIcon, 'icon-[ri--rainy-line]');

    const kosong = normalizeJournal({ title: 'X' });
    assert.equal(kosong.excerpt, '');
    assert.equal(kosong.weather, '');
    assert.equal(kosong.weatherIcon, '');
    assert.equal(kosong.location, '');
});

test('relativeDayLabel: hari ini, kemarin, beberapa hari lalu, dan batas seminggu', () => {
    const now = new Date('2026-12-14T10:00:00');
    assert.equal(relativeDayLabel('2026-12-14', now), 'Hari ini');
    assert.equal(relativeDayLabel('2026-12-13', now), 'Kemarin');
    assert.equal(relativeDayLabel('2026-12-11', now), '3 hari lalu');
    assert.equal(relativeDayLabel('2026-12-07', now), '7 hari lalu');
    assert.equal(relativeDayLabel('2026-12-06', now), '');
    assert.equal(relativeDayLabel('2026-12-20', now), '');
    assert.equal(relativeDayLabel('', now), '');
    assert.equal(relativeDayLabel('bukan-tanggal', now), '');
});

test('buildOptions: opsi "semua" di depan, tahun terbaru dulu, kategori alfabetis, ada hitungan', () => {
    const js = [raw({ year: 2024 }), raw({ year: 2026, categories: ['Kerja', 'Rutin'] }), raw({ year: 2026, categories: ['Rutin'] })].map(normalizeJournal);
    const { year, category } = buildOptions(js);
    assert.deepEqual(year.map(o => [o.value, o.count]), [['', 3], ['2026', 2], ['2024', 1]]);
    assert.deepEqual(category.map(o => [o.value, o.count]), [['', 3], ['Kerja', 2], ['Rutin', 2]]);
    assert.equal(year[0].label, FILTER_TABS[0].allLabel);
});

test('groupByMonth: bulan sama beda tahun tidak digabung', () => {
    const js = [raw({ year: 2024, month: 'Januari' }), raw({ year: 2025, month: 'Januari' }), raw({ year: 2025, month: 'Januari' })].map(normalizeJournal);
    const groups = groupByMonth(js, { showYear: true });
    assert.equal(groups.length, 2);
    assert.deepEqual(groups.map(g => [g.label, g.items.length]), [['Januari 2024', 1], ['Januari 2025', 2]]);
});

test('groupByMonth: tahun tidak ditambahkan bila sudah ada di nama bulan atau showYear=false', () => {
    const a = groupByMonth([normalizeJournal(raw({ year: 2026, month: 'November 2026' }))], { showYear: true });
    assert.equal(a[0].label, 'November 2026');
    const b = groupByMonth([normalizeJournal(raw({ year: 2026, month: 'November' }))], { showYear: false });
    assert.equal(b[0].label, 'November');
});

test('groupByMonth: grup dan isi diurutkan tanggal terbaru walau data acak', () => {
    const js = [
        raw({ day: '03', date: '2025-01-03', month: 'Januari', year: 2025 }),
        raw({ day: '20', date: '2025-03-20', month: 'Maret', year: 2025 }),
        raw({ day: '09', date: '2025-03-09', month: 'Maret', year: 2025 }),
        raw({ day: '31', date: '2024-12-31', month: 'Desember', year: 2024 }),
    ].map(normalizeJournal);

    const groups = groupByMonth(js, { showYear: true });
    assert.deepEqual(groups.map(g => g.label), ['Maret 2025', 'Januari 2025', 'Desember 2024']);
    assert.deepEqual(groups[0].items.map(j => j.day), ['20', '09']);
    assert.equal(groups[0].latest, '2025-03-20');
});

test('groupByMonth: entri tanpa tanggal tidak merusak urutan', () => {
    const js = [
        raw({ day: '05', date: '2025-05-05', month: 'Mei', year: 2025 }),
        normalizeJournal({ title: 'Tanpa tanggal', year: 2025, month: 'Mei' }),
    ];
    const groups = groupByMonth(js, { showYear: true });
    assert.equal(groups.length, 1);
    assert.equal(groups[0].items[0].day, '05');
});

test('matchesFilters: tiap filter opsional, query dicocokkan ke judul lowercase', () => {
    const j = normalizeJournal(raw());
    assert.equal(matchesFilters(j, { year: '', category: '', query: '' }), true);
    assert.equal(matchesFilters(j, { year: '2025', category: 'Kerja', query: 'rapat' }), true);
    assert.equal(matchesFilters(j, { year: '2024', category: '', query: '' }), false);
    assert.equal(matchesFilters(j, { year: '', category: 'Liburan', query: '' }), false);
    assert.equal(matchesFilters(j, { year: '', category: '', query: 'xyz' }), false);
});

test('paginateGroups: memotong daftar tanpa mengubah daftar asli', () => {
    const groups = ['a', 'b', 'c', 'd', 'e'];
    const page = paginateGroups(groups, 2);
    assert.deepEqual(page, ['a', 'b']);
    assert.equal(groups.length, 5);
    assert.deepEqual(paginateGroups(groups, GROUPS_PER_PAGE), groups);
    assert.deepEqual(paginateGroups(groups, 0), []);
    assert.deepEqual(paginateGroups(groups, -3), []);
});
