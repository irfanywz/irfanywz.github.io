---
title: "Enkripsi Konten"
date: 2025-10-07T00:00:00+07:00
description: "Alat sederhana untuk mengenkripsi konten dan hanya bisa dilihat dengan kunci yang benar"
icon: "icon-[ri--key-fill]"
categories:
  - "Konten"
---

{{< rawhtml >}}
{{< tool-header >}}
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>

<div class="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
    <div class="mx-auto max-w-6xl space-y-4">

        <!-- Petunjuk singkat -->
        <p class="flex items-start gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 px-3.5 py-2.5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="icon-[ri--information-line] text-sm text-indigo-500 shrink-0 mt-px"></span>
            <span>Tulis konten, tentukan kata sandi, lalu salin snippet HTML yang dihasilkan. Pembaca hanya bisa membuka konten dengan sandi tersebut.</span>
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">

            <!-- Panel input -->
            <form id="form_hash" class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--lock-2-line] text-sm text-indigo-500"></span>
                        <span>Konten &amp; sandi</span>
                    </span>
                </div>

                <div class="p-4 space-y-3">
                    <div class="space-y-1.5">
                        <label for="key" class="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Kunci rahasia</label>
                        <input type="text" id="key" placeholder="Masukkan kunci rahasia"
                               class="w-full px-3 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-colors">
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <span class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Mode input</span>
                        <div class="inline-flex p-0.5 rounded-lg bg-gray-200/70 dark:bg-gray-800">
                            <label for="modeHtml" class="px-2.5 py-1 rounded-md text-[10px] font-bold text-gray-700 dark:text-gray-200 cursor-pointer">
                                <input type="radio" id="modeHtml" name="inputMode" value="html" checked class="sr-only">
                                HTML
                            </label>
                            <label for="modeMarkdown" class="px-2.5 py-1 rounded-md text-[10px] font-bold text-gray-500 dark:text-gray-400 cursor-pointer">
                                <input type="radio" id="modeMarkdown" name="inputMode" value="markdown" class="sr-only">
                                Markdown
                            </label>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="content" class="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Konten yang dilindungi</label>
                        <textarea id="content" rows="10" spellcheck="false" placeholder="<p>masukkan konten HTML di sini</p>"
                                  class="block w-full min-h-[220px] resize-y bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg p-3 font-mono text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-colors"></textarea>
                    </div>

                    <button type="submit"
                            class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-600/25 transition-colors cursor-pointer">
                        <span class="icon-[ri--lock-password-line] text-base"></span>
                        <span>Buat snippet terenkripsi</span>
                    </button>
                </div>
            </form>

            <!-- Panel hasil -->
            <section class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/40">
                    <span class="flex items-center gap-2 min-w-0 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                        <span class="icon-[ri--code-s-slash-line] text-sm text-emerald-500"></span>
                        <span>Snippet HTML</span>
                    </span>
                    <button id="copyResult" type="button"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
                        <span class="icon-[ri--file-copy-line]"></span>
                        <span>Salin</span>
                    </button>
                </div>

                <textarea readonly rows="12" id="resultEncrypt" aria-label="Hasil enkripsi" spellcheck="false"
                          placeholder="Snippet terenkripsi akan muncul di sini..."
                          class="block w-full min-h-[280px] resize-y border-0 bg-gray-50/60 dark:bg-gray-950/30 p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-0"></textarea>

                <div class="px-3.5 py-2 border-t border-gray-200 dark:border-gray-800 text-[10px] text-gray-400 min-h-[2.25rem] flex items-center">
                    <span id="copyStatus"></span>
                </div>
            </section>
        </div>
    </div>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/3.1.9-1/crypto-js.js"></script>
<script>
    /**
     * Credit
     * https://github.com/robinmoisson/staticrypt
     */
    function hashFormatEncrypt(key) {
        var salt = CryptoJS.lib.WordArray.random(128 / 8).toString();

        var hashKey = CryptoJS.PBKDF2(key, salt, {
            keySize: 256 / 32,
            iterations: 1000
        });

        return {
            salt: salt,
            hashKey: hashKey.toString(),
        };
    }

    function encrypt(msg, key) {
        var iv = CryptoJS.lib.WordArray.random(128 / 8);

        var encrypted = CryptoJS.AES.encrypt(msg, key, {
            iv: iv,
            padding: CryptoJS.pad.Pkcs7,
            mode: CryptoJS.mode.CBC
        });
        return iv.toString() + encrypted.toString();
    }

    function updateModeUI() {
        var mode = document.querySelector('input[name="inputMode"]:checked').value;
        document.querySelectorAll('input[name="inputMode"]').forEach(function (input) {
            var label = input.closest('label');
            if (!label) return;
            var active = input.value === mode;
            label.className = active
                ? 'px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer text-gray-500 dark:text-gray-400';
        });
    }

    document.querySelectorAll('input[name="inputMode"]').forEach(function (radio) {
        radio.addEventListener('change', updateModeUI);
    });
    updateModeUI();

    document.getElementById('form_hash').addEventListener('submit', function (e) {

        e.preventDefault();

        let content = document.getElementById('content').value;
        const key = document.getElementById('key').value;

        // Check for Markdown mode
        const mode = document.querySelector('input[name="inputMode"]:checked').value;
        if (mode === 'markdown' && typeof marked !== 'undefined') {
            content = marked.parse(content);
        }

        var goHash = hashFormatEncrypt(key),
            hashKey = goHash.hashKey,
            salt = goHash.salt;

        var encrypted = encrypt(content, hashKey),
            hmac = CryptoJS.HmacSHA256(encrypted, CryptoJS.SHA256(hashKey).toString()).toString(),
            encryptedMsg = hmac + encrypted;

// generate html (form unlock)
var formUnlock = `<style>#form_hash{display:flex;flex-direction:column;gap:20px}#key{padding:15px;border:2px solid #e0e0e0;border-radius:8px;font-size:16px;width:100%;box-sizing:border-box;transition:border-color .3s,box-shadow .3s}#key:focus{border-color:#007bff;outline:0;box-shadow:0 0 0 3px rgba(0,123,255,.2)}input[type=submit]{background-color:#007bff;color:#fff;padding:15px;border:none;border-radius:8px;cursor:pointer;font-size:18px;font-weight:700;letter-spacing:1px;transition:background-color .3s,transform .1s;box-shadow:0 5px 15px rgba(0,123,255,.3)}input[type=submit]:hover{background-color:#0056b3}input[type=submit]:active{transform:scale(.98)}</style>
<div id=resultDecrypt><form id=form_hash><input autofocus id=key name=password placeholder="Masukan Kunci"> <input type=submit value=Buka></form></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/3.1.9-1/crypto-js.js"></scr${'i'}pt>
<script>
function hashFormatDecrypt(t,e){return CryptoJS.PBKDF2(t,e,{keySize:8,iterations:1e3}).toString()}function decrypt(t,e){var r=e.substring(0,64),n=e.substring(64);return CryptoJS.HmacSHA256(n,CryptoJS.SHA256(t).toString()).toString()===r&&decryptMsg(n,t)}function decryptMsg(t,e){var r=CryptoJS.enc.Hex.parse(t.substr(0,32)),n=t.substring(32);return CryptoJS.AES.decrypt(n,e,{iv:r,padding:CryptoJS.pad.Pkcs7,mode:CryptoJS.mode.CBC}).toString(CryptoJS.enc.Utf8)}document.getElementById("form_hash").addEventListener("submit",function(t){t.preventDefault();var e,r=hashFormatDecrypt(document.getElementById("key").value,"${salt}"),n=decrypt(r,"${encryptedMsg}");n?document.getElementById("resultDecrypt").innerHTML=n:alert("password salah!")});
</scr${'i'}pt>
`;
document.getElementById('resultEncrypt').textContent = formUnlock;
// reset copy status
var copyStatus = document.getElementById('copyStatus');
if(copyStatus) copyStatus.textContent = '';
    });
</script>
<script>
// copy button handler
document.getElementById('copyResult').addEventListener('click', function (){
    var txt = document.getElementById('resultEncrypt');
    var status = document.getElementById('copyStatus');
    if (!txt) return;
    try{
        txt.select();
        var successful = document.execCommand('copy');
        if(successful){
            if(status) status.textContent = 'Tersalin ke clipboard';
        }else{
            if(status) status.textContent = 'Gagal menyalin';
        }
    }catch(err){
        // Fallback: modern async clipboard API
        if(navigator.clipboard){
            navigator.clipboard.writeText(txt.value).then(function(){
                if(status) status.textContent = 'Tersalin ke clipboard';
            }, function(){
                if(status) status.textContent = 'Gagal menyalin';
            });
        }else{
            if(status) status.textContent = 'Gagal menyalin';
        }
    }
    // clear status after 3s
    if(status){
        setTimeout(function(){status.textContent='';},3000);
    }
});
</script>

{{< /rawhtml >}}
