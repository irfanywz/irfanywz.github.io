/* ==========================================================================
   Constants
   Shared by every file of the prompt app bundle (one script, one scope).
   ========================================================================== */

const INDEX_URL = './index.json';
const COPY_FEEDBACK_MS = 2000;
const FORM_STORAGE_PREFIX = 'prompt_form:';
const MARKDOWN_HINT = /^(#{1,6}\s|\s*[-*+]\s|\s*\d+\.\s|>\s)|\*\*|```/m;
const TOKEN_CHARS_RATIO = 4; // rough average; real tokenizers vary by model and language
const HIGHLIGHT_CLASS = 'text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-950 px-1 rounded';
/** `[humanInput]`, `[{humanInput}]`, dan bentuk kurung ganda `[[{humanInput}]]` (yang dipakai beberapa prompt). */
const HUMAN_INPUT_PATTERN = /\[{1,2}(?:\{humanInput\}|humanInput)\]{1,2}/gi;
const PLACEHOLDER_PATTERN = /\[(.*?)\]/g;
const BASE_RESERVED_KEYS = ['character', 'title', 'description', 'input', 'target', 'direction'];
/** Placeholders owned by the master prompt, so the customization form must ignore them. */
const BUILDER_RESERVED_KEYS = ['humaninput', '{humaninput}'];
/** Softer style for the whole input when its [VAR] values are highlighted individually. */
const HUMAN_INPUT_CLASS = 'text-indigo-600 dark:text-indigo-400 font-bold';

/**
 * Sub-prompt datang dari JSON detail prompt (`sub_prompts`, dibentuk Hugo dari front matter).
 * Daftar di bawah hanya cadangan bila JSON belum memuatnya (mis. respons lama/ter-cache):
 * `desc_prompt` dan `image_prompt` lama tetap terbaca sebagai sub-prompt biasa.
 */
const LEGACY_SUB_PROMPTS = [
    { key: 'desc', label: 'Deskripsi Generator', icon: 'icon-[ri--file-text-line]', title: 'Custom Description Generator', prefix: 'desc_', field: 'desc_prompt' },
    { key: 'image', label: 'Referensi Gambar', icon: 'icon-[ri--image-line]', title: 'Custom Image Prompt Generator', prefix: 'img_', field: 'image_prompt' },
];

/** Sub-prompt bertipe gambar juga memakai placeholder [imageprompt] yang diisi otomatis. */
const SUB_IMAGE_KEY = 'image';
const SUB_EXTRA_RESERVED_KEYS = ['imageprompt'];

/** Format pilihan tampilan hasil AI (tombol ikon di header panel hasil). */
const AI_FORMAT_OPTIONS = [
    { id: 'auto', label: 'Auto', icon: 'icon-[ri--magic-line]', hint: 'Pilih otomatis sesuai bentuk respons' },
    { id: 'cards', label: 'Kartu', icon: 'icon-[ri--layout-grid-line]', hint: 'Pecah JSON jadi kartu' },
    { id: 'text', label: 'Teks', icon: 'icon-[ri--text]', hint: 'Teks apa adanya' },
    { id: 'markdown', label: 'Markdown', icon: 'icon-[ri--markdown-line]', hint: 'Render markdown' },
    { id: 'json', label: 'JSON', icon: 'icon-[ri--braces-line]', hint: 'JSON berwarna' },
];

/** How the batch results are joined into one copyable block. */
const BATCH_FORMATS = [
    { id: 'blank', label: 'Dipisah baris kosong', join: (prompts) => prompts.join('\n\n') },
    { id: 'divider', label: 'Dipisah garis (---)', join: (prompts) => prompts.join('\n\n---\n\n') },
    { id: 'oneline', label: 'Satu baris per prompt', join: (prompts) => prompts.map((p) => p.replace(/\s*\n\s*/g, ' ')).join('\n') },
];
