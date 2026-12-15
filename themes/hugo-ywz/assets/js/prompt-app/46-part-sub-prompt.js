/* ==========================================================================
   Component part: sub-prompts
   Generators driven by data: every entry of the prompt's `sub_prompts` (built by Hugo
   from front matter `sub_prompt`, plus the legacy `desc_prompt` / `image_prompt`)
   becomes a button and a sub-modal. Adding a generator needs no code change.
   ========================================================================== */
const subPromptPart = () => ({
    // --- Sub-modal state ---
    showSubModal: false,
    subModalType: '', // key of the open sub-prompt ('' = pick the first available)
    dynamicInputs: {},

    /* ------------------------------------------------------------------
       Sub-prompts (data driven)
       ------------------------------------------------------------------ */

    /**
     * Available sub-prompts, normalised to { key, label, icon, title, prefix, prompt }.
     * Preferred source: activePrompt.sub_prompts from the detail JSON. Fallback: legacy
     * `desc_prompt` / `image_prompt` fields, so an old cached JSON keeps working.
     */
    get subPrompts() {
        const list = this.activePrompt.sub_prompts;
        if (Array.isArray(list) && list.length) {
            return list
                .filter((s) => s && typeof s.prompt === 'string' && s.prompt.trim() !== '')
                .map((s) => ({
                    key: String(s.key),
                    label: String(s.label || s.title || s.key),
                    icon: String(s.icon || 'icon-[ri--file-text-line]'),
                    title: String(s.title || s.label || s.key),
                    prefix: String(s.prefix || `${String(s.key).replace(/[^a-z0-9]+/gi, '_').toLowerCase()}_`),
                    prompt: s.prompt,
                }));
        }

        return LEGACY_SUB_PROMPTS
            .filter(({ field }) => typeof this.activePrompt[field] === 'string' && this.activePrompt[field].trim() !== '')
            .map(({ key, label, icon, title, prefix, field }) => ({
                key, label, icon, title, prefix, prompt: this.activePrompt[field],
            }));
    },

    /** Buttons that open a generator: { type, label, icon }. */
    get subModalButtons() {
        return this.subPrompts.map(({ key, label, icon }) => ({ type: key, label, icon }));
    },

    /** Active generator config; falls back to the first one so the modal never renders empty. */
    get subConfig() {
        const list = this.subPrompts;
        return list.find((s) => s.key === this.subModalType) || list[0] || null;
    },

    get subTemplate() { return this.subConfig?.prompt || ''; },

    get subParams() {
        const reserved = this.subConfig?.key === SUB_IMAGE_KEY
            ? [...BASE_RESERVED_KEYS, ...SUB_EXTRA_RESERVED_KEYS]
            : BASE_RESERVED_KEYS;
        return extractPlaceholders(this.subTemplate, reserved);
    },

    /** Values for reserved placeholders such as [character] or [description]. */
    get subReplacements() {
        const input = this.builderInputResolved;
        const item = this.selectedItem;
        const isImage = this.subConfig?.key === SUB_IMAGE_KEY;
        const itemText = isImage ? item?.imagePrompt || item?.image_prompt || item?.description : item?.description;
        const description = itemText ? this.fillBuilderVars(itemText) : input;

        return {
            character: item?.title || input,
            target: input,
            direction: input,
            title: item?.title || '',
            description,
            input,
            ...(isImage && { imageprompt: description }),
        };
    },

    renderSubPrompt(styled) {
        return fillTemplate(this.subTemplate, {
            replacements: this.subReplacements,
            params: this.subParams,
            values: this.dynamicInputs,
            prefix: this.subConfig?.prefix || '',
            styled,
        });
    },

    get subRendered() {
        if (!this.subTemplate) return 'Template sub-prompt belum diatur.';
        return this.renderSubPrompt(true);
    },

    get subRaw() { return this.subTemplate ? this.renderSubPrompt(false) : ''; },

    openSubModal(type) {
        this.subModalType = type;
        this.showSubModal = true;
        this.copiedSub = false;
    },
});
