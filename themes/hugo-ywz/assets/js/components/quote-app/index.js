// Modal kutipan di halaman jurnal (Alpine component "quotePlayerApp", dipakai x-data="quotePlayerApp()").
// Dibuild lewat layouts/_partials/components/inline-bundle.html; params.dataUrl = URL quote/index.json.
import * as params from '@params';
import { fetchJsonOrNull } from '../../lib/http.js';
import { activeCategoryTitle, countQuotes, groupQuotes, pickRandomQuote } from './quotes.js';

function quotePlayerApp() {
    return {
        quoteCategories: [],
        currentQuote: { text: '', author: '' },
        quoteModalOpen: false,
        mobileCategoryOpen: false,
        quoteSearch: '',
        selectedCategoryQuote: '',
        loadFailed: false,

        init() {
            this.loadQuotes();
        },

        async loadQuotes() {
            try {
                const quoteData = await fetchJsonOrNull(params.dataUrl);
                if (quoteData && Array.isArray(quoteData.categories)) {
                    this.quoteCategories = quoteData.categories;
                    if (this.quoteCategories.length > 0) this.randomizeQuote();
                }
            } catch (error) {
                console.error('Gagal meload data quote:', error);
                this.loadFailed = true;
            }
        },

        randomizeQuote() {
            const quote = pickRandomQuote(this.quoteCategories);
            if (quote) this.currentQuote = quote;
        },

        getActiveCategoryTitle() {
            return activeCategoryTitle(this.quoteCategories, this.selectedCategoryQuote);
        },

        get filteredGroupedQuotes() {
            return groupQuotes(this.quoteCategories, { slug: this.selectedCategoryQuote, search: this.quoteSearch });
        },

        /** Jumlah kutipan yang sedang tampil (mengikuti filter + pencarian). */
        get visibleQuoteCount() {
            return countQuotes(this.filteredGroupedQuotes);
        },

        get totalQuoteCount() {
            return (this.quoteCategories || []).reduce((total, cat) => total + (cat.quotes ? cat.quotes.length : 0), 0);
        },

        /** Tanggal ISO → "13 Des 2026"; kosong bila tidak valid. */
        formatQuoteDate(value) {
            if (!value) return '';
            const date = new Date(String(value).length <= 10 ? value + 'T00:00:00' : value);
            if (Number.isNaN(date.getTime())) return '';
            return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
        },

        selectCategory(slug) {
            this.selectedCategoryQuote = slug;
        },

        resetFilters() {
            this.selectedCategoryQuote = '';
            this.quoteSearch = '';
        },
    };
}

document.addEventListener('alpine:init', () => {
    Alpine.data('quotePlayerApp', quotePlayerApp);
});
