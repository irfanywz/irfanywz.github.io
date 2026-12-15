/* ==========================================================================
   Component part: database prompt builder
   Prompts with a database: item picker, [VAR] customization and the master prompt.
   ========================================================================== */
const builderPart = () => ({
    // --- Database builder state ---
    builderInput: '',
    builderValues: {}, // values for [VAR] placeholders in builderInput
    builderImage: '',
    selectedItem: null,
    dbSource: 'database', // 'manual' | 'database': tab sumber deskripsi di panel database
    dbSearchQuery: '',
    selectedDbCategory: 'all',

    /* ------------------------------------------------------------------
       Database prompt builder
       ------------------------------------------------------------------ */
    /**
     * Parameter builder: `variables_config` bila prompt mendeklarasikannya (opsi C), selain itu
     * dideteksi otomatis dari master prompt + deskripsi. `[humanInput]` selalu dikecualikan
     * karena diisi oleh deskripsi, bukan oleh isian parameter.
     */
    get builderFields() {
        const config = this.activePrompt.variables_config;
        if (config && typeof config === 'object' && !Array.isArray(config)) {
            return Object.entries(config)
                .filter(([name]) => !BUILDER_RESERVED_KEYS.includes(String(name).toLowerCase()))
                .map(([name, cfg]) => this.normalizeBuilderField(name, cfg || {}));
        }

        const source = `${this.activePrompt.raw_content || ''}\n${this.builderInput || ''}`;
        return extractPlaceholders(source, BUILDER_RESERVED_KEYS).map((name) => this.normalizeBuilderField(name, {}));
    },

    /** Satu entri parameter → bentuk seragam yang dipakai template (sama seperti promptFields). */
    normalizeBuilderField(name, cfg = {}) {
        const type = String(cfg.type || 'text').toLowerCase();
        const useDb = String(cfg.use_db ?? cfg.usedb ?? '').trim().toLowerCase();
        const db = this.activeChoiceDbs[useDb];
        return {
            name,
            type,
            label: cfg.label || name,
            placeholder: cfg.placeholder || `Masukkan ${name}...`,
            options: cfg.options || (db && ['select', 'datalist'].includes(type) ? db.items.map((i) => i.value) : []),
            rows: cfg.rows || 3,
            default: cfg.default !== undefined ? String(cfg.default) : '',
            useDb,
            multiple: cfg.multiple === true || cfg.multiple === 'true',
            separator: cfg.separator !== undefined ? String(cfg.separator) : ', ',
        };
    },

    get builderParams() { return this.builderFields.map((field) => field.name); },

    get builderDefaults() { return Object.fromEntries(this.builderFields.map((field) => [field.name, field.default])); },

    resetBuilderFields() { this.builderValues = this.builderDefaults; },

    get builderFilledCount() { return this.builderParams.filter((name) => this.builderValues[name]).length; },

    /** Fill [VAR] placeholders in any text with the customization form values. */
    fillBuilderVars(text, styled = false) {
        const params = extractPlaceholders(text, BUILDER_RESERVED_KEYS);
        return fillTemplate(text || '', { params, values: this.builderValues, styled });
    },

    get builderInputResolved() { return this.fillBuilderVars(this.builderInput); },

    /** Master prompt with [humanInput] and every parameter filled in, for the HTML preview. */
    get dbPromptRendered() {
        const inputClass = this.builderParams.length ? HUMAN_INPUT_CLASS : HIGHLIGHT_CLASS;
        const inputHtml = `<span class="${inputClass}">${this.fillBuilderVars(this.builderInput, true) || '[humanInput]'}</span>`;
        const base = escapeHtml(this.activePrompt.raw_content || '').replace(HUMAN_INPUT_PATTERN, () => inputHtml);
        return this.fillPromptParams(base, true);
    },

    /** Master prompt with [humanInput] replaced by the given (already resolved) description. */
    buildMasterPrompt(input) {
        return this.fillPromptParams((this.activePrompt.raw_content || '').replace(HUMAN_INPUT_PATTERN, () => input), false);
    },

    get dbPromptRaw() { return this.buildMasterPrompt(this.builderInputResolved); },

    /**
     * Isi sisa placeholder master prompt ([JUMLAH_VARIANT], [GAYA], ...) dari `builderValues`.
     * Placeholder yang belum diisi dibiarkan apa adanya. `styled` = teks sudah di-escape,
     * nilai diberi sorotan (untuk x-html).
     */
    fillPromptParams(text, styled) {
        let out = text;
        for (const name of this.builderParams) {
            const raw = this.builderValues[name];
            const empty = raw === undefined || raw === null || String(raw) === '';
            out = out.replace(new RegExp(`\\[${escapeRegExp(name)}\\]`, 'gi'), (match) => {
                if (empty) return match;
                return styled ? highlight(String(raw)) : String(raw);
            });
        }
        return out;
    },

    /** True when the prompt ships a non-empty database. `database: false` (or none) hides the picker button. */
    get hasDatabase() {
        const db = this.activePrompt.database;
        return !!db && typeof db === 'object' && Object.keys(db).length > 0;
    },

    get dbCategories() {
        return ['all', ...Object.keys(this.activePrompt.database || {})];
    },

    get flattenedDatabase() {
        const database = this.activePrompt.database || {};
        const query = this.dbSearchQuery.toLowerCase().trim();

        return Object.entries(database)
            .filter(([category]) => this.selectedDbCategory === 'all' || category === this.selectedDbCategory)
            .flatMap(([, items]) => (Array.isArray(items) ? items : []))
            .filter((item) => !query || includesQuery(query, item.title, item.description));
    },

    /** True when `item` is the entry currently chosen from the database (picker highlight). */
    isSelectedDbItem(item) {
        const sel = this.selectedItem;
        return !!sel && sel.title === item.title && sel.description === item.description;
    },

    /** The description was edited after picking an item from the database. */
    get dbItemEdited() { return !!this.selectedItem && this.builderInput !== this.selectedItem.description; },

    /** Unlink the chosen database item; the description text stays as it is. */
    clearDbItem() {
        this.selectedItem = null;
        this.builderImage = this.activePrompt.image || '';
    },

    selectDbItem(item) {
        // JSON round-trip: structuredClone throws on Alpine's reactive Proxy objects.
        this.selectedItem = JSON.parse(JSON.stringify(item));
        this.builderInput = item.description;
        this.builderImage = item.image;
        this.builderValues = { ...this.builderDefaults };
        this.dynamicInputs = {};
    },
});
