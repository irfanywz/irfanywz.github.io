// Modal kosakata di halaman jurnal (Alpine component "kosakataPlayerApp", dipakai x-data="kosakataPlayerApp()").
// Dibuild lewat layouts/_partials/components/inline-bundle.html; params.dataUrl = URL kosa-kata/index.json.
import * as params from '@params';
import { fetchJsonOrNull } from '../../lib/http.js';
import { categoryDescription, categoryTitle, filterVocabularies, totalVocabCount } from './vocab.js';

/** Tanggal ISO → "13 Des 2026"; kosong bila tidak valid/kosong. */
function formatDate(value) {
    if (!value) return '';
    const iso = String(value);
    const date = new Date(iso.length <= 10 ? iso + 'T00:00:00' : iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function kosakataPlayerApp() {
    return {
        kosakataCategories: [],
        kosakataModalOpen: false,
        categoryDropdownOpen: false,
        kosakataSearch: '',
        selectedCategorySlug: '',
        sourceFailed: false,

        init() {
            this.loadVocabularies();
        },

        async loadVocabularies() {
            try {
                const data = await fetchJsonOrNull(params.dataUrl);
                if (data && Array.isArray(data.categories)) {
                    this.kosakataCategories = data.categories;
                    return;
                }
                this.sourceFailed = true;
            } catch (error) {
                console.error('Gagal meload data kosakata:', error);
                this.sourceFailed = true;
            }
        },

        get totalVocabCount() {
            return totalVocabCount(this.kosakataCategories);
        },

        get activeCategoryTitle() {
            return categoryTitle(this.kosakataCategories, this.selectedCategorySlug);
        },

        get activeCategoryDescription() {
            return categoryDescription(this.kosakataCategories, this.selectedCategorySlug);
        },

        get filteredVocabularies() {
            return filterVocabularies(this.kosakataCategories, { slug: this.selectedCategorySlug, search: this.kosakataSearch });
        },

        /** Jumlah istilah yang sedang tampil (mengikuti kategori + pencarian). */
        get visibleVocabCount() {
            return this.filteredVocabularies.length;
        },

        formatVocabDate(value) {
            return formatDate(value);
        },

        selectCategory(slug) {
            this.selectedCategorySlug = slug;
        },

        resetFilters() {
            this.selectedCategorySlug = '';
            this.kosakataSearch = '';
        },
    };
}

document.addEventListener('alpine:init', () => {
    Alpine.data('kosakataPlayerApp', kosakataPlayerApp);
});
