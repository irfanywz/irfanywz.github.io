// Daftar alat (halaman /tools/ dan drawer "alat lainnya" di halaman detail).
// Dibuild lewat layouts/_partials/components/inline-bundle.html; params.dataUrl = URL tools/index.json.
import * as params from '@params';
import { fetchJsonOrNull } from '../../lib/http.js';
import { categoryCounts, excludeCurrent, filterTools, normalizeTools } from './registry.js';

/** Data alat yang ditanam server (halaman daftar) supaya kartu langsung ada tanpa fetch. */
function readEmbeddedTools() {
    const el = document.getElementById('tools-data');
    if (!el) return null;
    try {
        const parsed = JSON.parse(el.textContent);
        return Array.isArray(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

/** Halaman /tools/: pakai data tertanam, tanpa permintaan jaringan. */
function toolsApp() {
    return {
        tools: [],
        loading: true,
        loadFailed: false,
        search: '',
        category: 'all',
        mobileCategoryOpen: false,

        init() {
            const embedded = readEmbeddedTools();
            if (embedded) {
                this.tools = normalizeTools(embedded);
                this.loading = false;
                return;
            }
            this.loadTools();
        },

        async loadTools() {
            this.loading = true;
            this.loadFailed = false;
            try {
                const data = await fetchJsonOrNull(params.dataUrl);
                if (!data) {
                    this.loadFailed = true;
                    return;
                }
                this.tools = normalizeTools(data);
            } catch {
                this.loadFailed = true;
            } finally {
                this.loading = false;
            }
        },

        get categories() {
            return categoryCounts(this.tools);
        },

        get totalCount() {
            return this.tools.length;
        },

        get activeCategoryTitle() {
            return this.category === 'all' ? 'Semua Alat' : this.category;
        },

        get filteredTools() {
            return filterTools(this.tools, { search: this.search, category: this.category });
        },

        get resultCount() {
            return this.filteredTools.length;
        },

        get isFiltered() {
            return this.search.trim() !== '' || this.category !== 'all';
        },

        selectCategory(name) {
            this.category = name || 'all';
            this.mobileCategoryOpen = false;
        },

        resetFilters() {
            this.search = '';
            this.category = 'all';
        },

        retry() {
            this.loadTools();
        },
    };
}

/** Drawer "alat lainnya" di halaman detail: muat sekali saat pertama dibuka. */
function toolsDrawerApp() {
    return {
        drawerOpen: false,
        loading: false,
        loadFailed: false,
        tools: [],
        search: '',
        category: 'all',

        openDrawer() {
            this.drawerOpen = true;
            if (this.tools.length === 0 && !this.loading) this.loadTools();
        },

        async loadTools() {
            this.loading = true;
            this.loadFailed = false;
            try {
                const data = await fetchJsonOrNull(params.dataUrl);
                if (!data) {
                    this.loadFailed = true;
                    return;
                }
                this.tools = normalizeTools(data);
            } catch {
                this.loadFailed = true;
            } finally {
                this.loading = false;
            }
        },

        get others() {
            return excludeCurrent(this.tools, params.currentPath || '');
        },

        get categories() {
            return categoryCounts(this.others);
        },

        get totalCount() {
            return this.others.length;
        },

        get filteredTools() {
            return filterTools(this.others, { search: this.search, category: this.category });
        },

        get activeCategoryTitle() {
            return this.category === 'all' ? 'Semua Alat' : this.category;
        },

        get isFiltered() {
            return this.search.trim() !== '' || this.category !== 'all';
        },

        selectCategory(name) {
            this.category = name || 'all';
        },

        resetFilters() {
            this.search = '';
            this.category = 'all';
        },

        retry() {
            this.loadTools();
        },
    };
}

document.addEventListener('alpine:init', () => {
    Alpine.data('toolsApp', toolsApp);
    Alpine.data('toolsDrawerApp', toolsDrawerApp);
});
