/* ==========================================================================
   Alpine component "promptApp"
   Composed from the *Part factories defined in the other files of this bundle.
   Never spread the parts into one literal ({...a, ...b}): that would evaluate every getter once
   and lose reactivity. Property descriptors are copied instead, so getters stay getters.
   ========================================================================== */

/** Merge part objects into one, keeping getters and methods intact. */
function composeParts(...parts) {
    const app = {};
    for (const part of parts) {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(part))) {
            if (Object.prototype.hasOwnProperty.call(app, key)) console.warn(`promptApp: "${key}" is defined by more than one part; the later one wins.`);
            Object.defineProperty(app, key, descriptor);
        }
    }
    return app;
}

/** Page start-up: load index.json, open the prompt from the URL, then register the watchers of each part. */
const lifecyclePart = () => ({
    async init() {
        const params = new URLSearchParams(window.location.search);
        this.globalSearchQuery = params.get('search') || '';

        await this.loadIndex();
        this.updateUrlParams(); // rewrites old or invalid links to the clean slug form

        this.watchUrlParams();
        this.watchFormValues();
        this.watchAiSettings();
    },

    /**
     * Escape menutup overlay paling atas saja (yang paling dalam menang),
     * supaya satu tombol tidak menutup modal sekaligus halaman di belakangnya.
     */
    handleEscape() {
        const overlays = [
            [() => this.aiMenuOpen, () => { this.aiMenuOpen = false; }],
            [() => this.choicePicker.open, () => this.closeChoicePicker()],
            [() => this.showBatchModal, () => { this.showBatchModal = false; }],
            [() => this.showSubModal, () => { this.showSubModal = false; }],
            [() => this.resourceModalOpen, () => { this.resourceModalOpen = false; }],
            [() => this.categoryOpen, () => { this.categoryOpen = false; }],
            [() => this.aiHistoryOpen, () => { this.aiHistoryOpen = false; }],
            [() => this.aiShowSettings, () => { this.aiShowSettings = false; }],
            [() => this.modalOpen, () => this.closeModal()],
        ];
        const top = overlays.find(([isOpen]) => isOpen());
        if (top) top[1]();
    },
});

document.addEventListener('alpine:init', () => {
    Alpine.data('promptApp', () => composeParts(
        listPart(),
        detailPart(),
        formPart(),
        choiceDbPart(),
        builderPart(),
        batchPart(),
        subPromptPart(),
        clipboardPart(),
        resourcesPart(),
        paneResizePart(),
        aiConfigPart(),
        aiRunPart(),
        aiHistoryPart(),
        aiGeminiPart(),
        aiOpenAiPart(),
        aiBackupPart(),
        lifecyclePart(),
    ));
});
