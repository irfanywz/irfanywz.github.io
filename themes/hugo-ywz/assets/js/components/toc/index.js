// Panel daftar isi (shortcode toc.html): buka/tutup + sorot bagian yang sedang dibaca.
// Logika murni ada di ./track.js (dites di tests/toc-active.test.mjs).
import { idFromHref, isNearBottom, pickActiveHeading } from './track.js';

/** Jarak aman dari tepi atas viewport (di bawah header situs yang sticky). */
const HEADING_OFFSET = 96;
/** Atribut penanda tautan aktif; gayanya diatur di assets/css/input.css. */
const ACTIVE_ATTR = 'data-toc-active';
/** Ruang napas saat menggulir tautan aktif ke dalam panel (px). */
const REVEAL_PADDING = 8;

function tocPanel() {
    return {
        open: false,
        activeId: '',
        items: [], // [{ id, el }] berurutan sesuai dokumen

        init() {
            this.collectLinks();

            // Throttle lewat requestAnimationFrame: satu pembacaan layout per frame.
            let ticking = false;
            const onScroll = () => {
                if (ticking) return;
                ticking = true;
                requestAnimationFrame(() => {
                    ticking = false;
                    this.refresh();
                });
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onScroll, { passive: true });

            this.$watch('open', (isOpen) => {
                if (!isOpen) return;
                this.$nextTick(() => {
                    this.refresh();
                    this.revealActive();
                });
            });

            // Halaman bisa dibuka dalam posisi sudah tergulir (refresh browser / tautan #id).
            this.$nextTick(() => this.refresh());
        },

        /** Kumpulkan tautan TOC sekali; id heading diambil dari href-nya. */
        collectLinks() {
            const root = this.$refs.toc;
            const links = root ? [...root.querySelectorAll('a[href^="#"]')] : [];
            this.items = links
                .map((el) => ({ id: idFromHref(el.getAttribute('href')), el }))
                .filter((item) => item.id !== '');
        },

        /** Ukur posisi tiap heading sekarang. Heading yang tidak ada di dokumen dilewati. */
        measure() {
            const measured = [];
            for (const { id } of this.items) {
                const el = document.getElementById(id);
                if (!el) continue;
                measured.push({ id, top: el.getBoundingClientRect().top });
            }
            return measured;
        },

        refresh() {
            const measured = this.measure();
            if (measured.length === 0) return;

            const next = pickActiveHeading(measured, {
                offset: HEADING_OFFSET,
                atBottom: isNearBottom({
                    scrollY: window.scrollY,
                    innerHeight: window.innerHeight,
                    scrollHeight: document.documentElement.scrollHeight,
                }),
            });
            if (!next || next === this.activeId) return;

            this.activeId = next;
            this.mark(next);
            if (this.open) this.revealActive();
        },

        /** Tandai satu tautan aktif, lepas tanda lainnya. */
        mark(id) {
            for (const item of this.items) {
                if (item.id === id) item.el.setAttribute(ACTIVE_ATTR, '');
                else item.el.removeAttribute(ACTIVE_ATTR);
            }
        },

        /** Gulir panel secukupnya supaya tautan aktif terlihat (tidak menyentuh scroll halaman). */
        revealActive() {
            const box = this.$refs.panel;
            const link = this.items.find((item) => item.id === this.activeId)?.el;
            if (!box || !link) return;

            const boxRect = box.getBoundingClientRect();
            const linkRect = link.getBoundingClientRect();

            if (linkRect.top < boxRect.top + REVEAL_PADDING) {
                box.scrollTop += linkRect.top - boxRect.top - REVEAL_PADDING;
            } else if (linkRect.bottom > boxRect.bottom - REVEAL_PADDING) {
                box.scrollTop += linkRect.bottom - boxRect.bottom + REVEAL_PADDING;
            }
        },
    };
}

document.addEventListener('alpine:init', () => {
    Alpine.data('tocPanel', tocPanel);
});
