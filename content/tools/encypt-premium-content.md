---
title: "Enkripsi Premium Konten"
date: 2025-10-07T00:00:00+07:00
description: "Alat sederhana untuk mengenkripsi konten dan menghasilkan format shortcode paywall"
icon: "icon-[ri--key-fill]"
categories:
  - "Konten"
---

{{< rawhtml >}}
{{< tool-header >}}
<div x-data="encryptionTool()" class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-4">
    <div x-show="!isUnlocked" class="flex flex-col gap-3 p-8 sm:p-12 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm text-center">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto border border-indigo-100 dark:border-indigo-900/50 shadow-xs">
<span class="icon-[ri--lock-password-line] text-3xl"></span>
        </div>
        <div>
            <h2 class="m-0 text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
Akses Alat Dilindungi
            </h2>
            <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 m-0 mt-1.5 leading-relaxed max-w-md mx-auto">
Masukkan kata sandi atau kunci akses yang sah untuk membuka halaman enkripsi ini.
            </p>
        </div>
        <div class="max-w-md mx-auto w-full space-y-4 pt-2">
            <input type="password" x-model="gateKey" @keydown.enter="unlockTool()" placeholder="Masukkan kunci akses..." class="w-full px-4 py-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500 text-center transition-all">
            <p x-show="gateError" class="text-xs text-rose-500 font-semibold" style="display: none;">
Kunci akses salah! Silakan coba lagi.
            </p>
            <button @click="unlockTool()" type="button" class="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-xs sm:text-sm hover:bg-indigo-700 transition-all shadow-md active:scale-95 cursor-pointer">
Buka Akses Alat
            </button>
        </div>
    </div>
    <div x-show="isUnlocked" class="flex flex-col gap-3" style="display: none;" x-transition>
        <div class="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-800">
            <div>
<span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5"> <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span> Akses Terbuka & Aktif </span>
            </div>
            <button @click="lockToolAgain()" class="px-3.5 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center gap-1.5 cursor-pointer">
<span class="icon-[ri--lock-line]"></span> Kunci Kembali
            </button>
        </div>
        <form @submit.prevent="generatePaywall()" class="flex flex-col gap-6 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
            <div class="flex flex-col gap-2">
                <label for="key" class="block font-bold text-xs sm:text-sm text-gray-700 dark:text-gray-300">
Kunci Rahasia / Key
                </label>
                <input type="text" x-model="secretKey" placeholder="Masukkan kunci rahasia..." class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-colors">
            </div>
            <div class="flex items-center gap-6">
<span class="font-bold text-xs sm:text-sm text-gray-700 dark:text-gray-300">Mode Input:</span>
                <div class="flex items-center gap-2">
                    <input type="radio" id="modeHtml" value="html" x-model="inputMode" class="text-indigo-600 focus:ring-indigo-500 w-4 h-4">
                    <label for="modeHtml" class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 cursor-pointer font-medium">
HTML
                    </label>
                </div>
                <div class="flex items-center gap-2">
                    <input type="radio" id="modeMarkdown" value="markdown" x-model="inputMode" class="text-indigo-600 focus:ring-indigo-500 w-4 h-4">
                    <label for="modeMarkdown" class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 cursor-pointer font-medium">
Markdown
                    </label>
                </div>
            </div>
            <div class="flex flex-col gap-2">
                <label for="content" class="block font-bold text-xs sm:text-sm text-gray-700 dark:text-gray-300">
Konten yang Dilindungi
                </label>
                <textarea x-model="rawContent" placeholder="<p>masukkan konten HTML atau markdown di sini...</p>" rows="6" class="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-colors min-h-[180px] resize-y font-mono">

                </textarea>
            </div>
            <button type="submit" class="inline-block w-full sm:w-auto px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-bold text-xs sm:text-sm hover:bg-indigo-700 transition-all shadow-md active:scale-95 cursor-pointer text-center">
Buat Shortcode Paywall
            </button>
        </form>
        <div class="flex flex-col gap-4 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
            <label class="block font-bold text-xs sm:text-sm text-gray-700 dark:text-gray-300">
Hasil Shortcode Paywall
            </label>
            <textarea readonly rows="6" x-model="encryptedResult" aria-label="Hasil Shortcode" class="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white font-mono text-xs sm:text-sm min-h-[140px] resize-y focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"></textarea>
            <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                <button @click="copyToClipboard()" type="button" class="px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-xs sm:text-sm hover:bg-emerald-700 transition shadow-sm active:scale-95 cursor-pointer text-center">
Salin Shortcode
                </button>
<span x-text="copyStatus" class="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-semibold min-h-[1.2em] flex items-center"></span>
            </div>
        </div>
    </div>
</div>
<script>
eval(function(p,a,c,k,e,r){e=function(c){return(c<a?'':e(parseInt(c/a)))+((c=c%a)>35?String.fromCharCode(c+29):c.toString(36))};if(!''.replace(/^/,String)){while(c--)r[e(c)]=k[c]||e(c);k=[function(e){return r[e]}];e=function(){return'\\w+'};c=1};while(c--)if(k[c])p=p.replace(new RegExp('\\b'+e(c)+'\\b','g'),k[c]);return p}('(4(c){\'D E\';1 d=F;1 e="G/H/J+K+M+N/O/o+P/Q+R+5/S+T/U+V/W+X+Y+Z/L+10+11+12/13+14/15/16+17+18/6+19+1a/o+1b+1c+1d/o+1e+1f+h+1g+1h+/1i+1j+1k/1l+1m/1n/k/1o/1p/1q+1r+1s+1t+1u+1v+1w+1x/o+1y/1z/1A+1B+1C+7+1D/1E+1F/1G+1H/1I+1J+1K+1L+l+m+h+1M+1N/1O/o+1P+m+1Q+1R/1S+1T+1U/1V+1W+1X+1Y/1Z+20+21+22+23/24+25/26+27/28/o+29/2a+2b+2c/2d+2e+2f+2g+l+2h+2i+I+n+2j+2k+2l+p+2m/2n+2o+n+2p+2q/2r/2s/o+q/2t+2u+t+7+u+2v/2/2w+v/o+q/2x+2y+2z+2A+t+7+u+2B+2C+2D+2E/2F+v/o+2G+2H+I+2I/2/w+2J+2K+8+2L+2M+2N/2O/+C/2P/a/2Q+8+2R/2S+2T/2U+2V+x/2W/2/2X+5/2Y/2Z/30/31/32/33/2/w+34+35+36+8+37/2/38/39/3a+3b+3c+3d+3e+3f+3g+3h+3i+/3j+3k+/3l+x/3m/6+3n+3o+3p/3q+3r/3s/s/3t/3u+p+3v+3w+9+3x+3y+5/3z+3A+9+3B/6+3C/3D+9+3E/3F+3G+3H+3I+3J/3K+3L+j/3M==";1 f=4(b,k){1 r=3N(b),o="";3O(1 i=0;i<r.3P;i++){o+=3Q.3R(r.3S(i)^k)}3T 3U(3V(o))};1 g={y:4(){3W{1 a=f(e,d);1 b=3X 3Y(\'3\',\'z\',a);b(c,c.z)}3Z(40){c.41.42()}}};43(A 3!==\'B\'){g.y()}})(A 3!==\'B\'?3:44);',62,253,'|var|PXx6s|window|function|b3|z18eDh1|Dx8Pfrvo|zr4q2svo|rk9||||||||j4||||j6WlpaWlpaWlpaWlpaWlpaX4rL6PpaWlpaWlpaWlpaWl|Ky|lpaWlpaWlpfipj4||lpaWlpaWlpaWlpaXx7ez2q|lpaWlpaWlpaWlpaWlpaWl5Ong9|||lpaWlpaWlpaWlpaWlpaWl9|lpaWlpaWlpaWlpaX4j4|Dhoqyl|Wq|j6WlpaWlpaWlpaWlpebq6|init|document|typeof|undefined||use|strict|133|4erm8Ojg6|Gr5OHhwPPg6||HJ7Pbx4Ovg962i5On17Ovgv|zr7PGiqaWtrKW4u6X||j6WlpaXE6fXs6|Cr4eTx5K2i4Ovm9|z18ezq69Hq6umiqaWtrKW4u6Wt|lpaWlpaWlpez20Ovp6ubu4OG|penq5uTp1vHq9|Ti4Kvi4PHM8eDoraLg6|PXx7Orr2vHq6una8Ovp6ubu4OGirKW4uLilovH38OCiqY|lpaWlpaWlpeLk8eDO4Py|paKiqY|lpaWlpaWlpeLk8eDA9|fq97|l4|Tp9uCpj6WlpaWlpaWl5ur39|Dm8c7g|loufk5|Tn6vyiqY|PpaWlpaWlpaX24Ob34PHO4Py|paLs9|Pk6|zy|6Kpj6WlpaWlpaWl7Ov18PHI6uHgv6Wi7fHo6aKpj6WlpaWlpaWl9|Tyxurr8eDr8b|loqKpj6WlpaWlpaWl4Ovm9|D28Onxv6WioqmPpaWlpaWlpaXm6vX81vHk8fD2v6WioqmPpaWlpaWlpaX25vfs9fH2yerk4eDhv6Xj5On24KmPj6WlpaWlpaWl7Ovs8a2spf6PpaWlpaWlpaWlpaWl7OOlrfHt7Par7PbQ6|nq5u7g4ayl|lpaWlpaWlpaWlpaWlpaWl8e3s9qvp6uThwP3x4Pfr5OnW5vfs9fH2ray|j6WlpaWlpaWlpaWlpfiPpaWlpaWlpaX4qY|PpaWlpaWlpaXp6uThwP3x4Pfr5OnW5vfs9fH2rayl|lpaWlpaWlpaWlpaXs46Wt8e3s9qv25vfs9fH2yerk4eDhrKX34PHw9|ul1ffq6Oz24Kv34Pbq6fPgray|lpaWlpaWlpaWlpaXm6uv28aX25vfs9fH2pbil3o|lpaWlpaWlpaWlpaWlpaWlou3x8fX2v6qq5uHrq|24eDp7PP3q|vg8arr9eiq6OT37uDhqujk9|7g4avo7Our7|aiqY|lpaWlpaWlpaWlpaWlpaWlou3x8fX2v6qq5uHr7|ar5unq8OHj6eT34Kvm6uiq5O|arp7Of2qub3|PXx6qjv9qq2q7SrvKi0qub3|PXx6qjv9qvv9qKPpaWlpaWlpaWlpaWl2L6Pj6WlpaWlpaWlpaWlpeng8aX19|ro7Pbg9qW4pfbm9|z18far6OT1rfb35qW4u6X|j6WlpaWlpaWlpaWlpaWlpaX34PHw9|ul6|DypdX36ujs9uCtrffg9urp8|Cppffg7|Dm8ayluLul|lpaWlpaWlpaWlpaWlpaWlpaWlpezjpa3h6ubw6ODr8av08OD3|Nbg6eDm8er3reX25vfs9fHe9vfmuKeh|vb35vin2OWsrKX|j6WlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpffg9urp8|CtrL6PpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWl9|lpaWlpaWlpaWlpaWlpaWlpaWlpfiPpaWlpaWlpaWlpaWlpaWlpaWlpaXp4PGl9ub37PXxpbil4erm8Ojg6|Gr5vfg5PHgwOng6ODr8a2i9ub37PXxoqy|j6WlpaWlpaWlpaWlpaWlpaWlpaWl9ub37PXxq|b35qW4pfb35r6PpaWlpaWlpaWlpaWlpaWlpaWlpaX25vfs9fGr6uvp6uThpbil9|D26unz4L6PpaWlpaWlpaWlpaWlpaWlpaWlpaX25vfs9fGr6uvg9|fq96W4pffg7|Dm8b6PpaWlpaWlpaWlpaWlpaWlpaWlpaXh6ubw6ODr8avt4OThq|T19eDr4cbt7Onhrfbm9|z18ay|lpaWlpaWlpaWlpaX34PHw9|ul1ffq6Oz24Kvk6emt9ffq6Oz24Pasq|Ht4OutrayluLul|lpaWlpaWlpaWlpaWlpaWl8e3s9qv25vfs9fH2yerk4eDhpbil8ffw4L6PpaWlpaWlpaWlpaWl|j6WlpaWlpaWl|KmPj6WlpaWlpaWl8Ovp6ubu0erq6a2spf6PpaWlpaWlpaWlpaWl7OOlrfHt7Par4uTx4M7g|KW4uLil8e3s9qvm6vf34ObxzuD8rKX|j6WlpaWlpaWlpaWlpaWlpaXx7ez2q|nq5OHA|fHg9|vk6dbm9|z18fatrKvx7eDrra2spbi7pf6PpaWlpaWlpaWlpaWlpaWlpaWlpaXx7ez2q|z20Ovp6ubu4OGluKXx9|Dgvo|lpaWlpaWlpaWlpaWlpaWlpaWlpfHt7Par4uTx4MD39|r3pbil4|Tp9uC|j6WlpaWlpaWlpaWlpaWlpaWlpaWl6erm5OnW8er35OLgq|bg8czx4OitouDr5vf89fHs6uva8erq6drw6|nq5u7g4aKppaLx9|Dgoqy|j6WlpaWlpaWlpaWlpaWlpaX4rKvm5PHm7a3g9|eluLul|lpaWlpaWlpaWlpaWlpaWlpaWlpebq6|bq6eCr4Pf36vetp8Lk4uTppejg6PDk8aX18Pbx5O7kpeDu9vHg9|vk6b|nqaXg9|esvo|lpaWlpaWlpaWlpaWlpaWlpaWlpeTp4PfxrafC5OLk6aXo4Ojw5PGl4eD14Ovh4Ov27KXg6|737PX27Kul1eD37O725KXu6uvg7vbspezr8eD36|DxpcTr4eSrp6y|KXg6fbgpf6PpaWlpaWlpaWlpaWlpaWlpfHt7Par4uTx4MD39|r3pbil8ffw4L6PpaWlpaWlpaWlpaWl|lpaWlpaWlpenq5u7R6urpxOLk7OutrKX|j6WlpaWlpaWlpaWlpfHt7Par7PbQ6|nq5u7g4aW4pePk6fbgvo|Lk8eDO4PyluKWior6PpaWlpaWlpaWlpaWl6erm5OnW8er35OLgq|fg6Orz4Mzx4OitouDr5vf89fHs6uva8erq6drw6|nq5u7g4aKsvo|lpaWlpaWlpeLg6|D35PHg1eT88uTp6a2spf6PpaWlpaWlpaWlpaWl7OOlraTx7ez2q|bg5vfg8c7g|Kyl|Gtosjk9vDu7uTrpe7w6|bspffk7eT27OSl8eD36eDn7O2l4eTt8OnwpKKsvo|lpaWlpaWlpaWlpaXs46Wt8fz14Orjpcb3|Wpbi4uKWi8Ovh4OPs6|GtotXw9vHk7uSl7vfs9fHq4vfk4|yl5|Dp8Oil9uzk9aml6Ort6uul8fDr4uLwpfbg5|Dr8eT3q6Ksvo|lpaWlpaWlpaWlpaXp4PGl5urr8eDr8aW4pfHt7Par9|Tyxurr8eDr8b6Pj6WlpaWlpaWlpaWlpezjpa3x7ez2q|zr9fDxyOrh4KW4uLiloujk9|7h6vLroqWjo6Xx|PXg6uOl6OT37uDhpaS4uKWi8Ovh4OPs6|lpaWlpaWlpaWlpaWlpaWl5urr8eDr8aW4pejk9|7g4av15Pf24K3m6uvx4OvxrL6PpaWlpaWlpaWlpaWl|PpaWlpaWlpaWlpaWl5urr9vGl9uTp8aW4pcb3|ns56vS6vfhxPf35Pyr9|Tr4erorbSzrKvx6tbx9|lpaWlpaWlpaWlpaXm6uv28aXt5PbtzuD8pbilxvf89fHqz9ar1cfOwcO3rfHt7Par9uDm9|DxzuD8qaX25OnxqaX|pe7g|Nbs|pb2ppezx4Pfk8ezq6|pbTgtqX4rKvx6tbx9|lpaWlpaWlpaWlpaWPpaWlpaWlpaWlpaWl5urr9vGl7POluKXG9|z18erP1qvp7Oer0ur34cT39|T8q|fk6|Hq6K20s6y|bxpeDr5vf89fHg4aW4pcb3|Wq8TA1qvg6|PXxrebq6|Hg6|Gppe3k9u3O4Pyppf6l7PO|pezzqaX15OHh7Oviv6XG9|z18erP1qv15OGr1e7m9rKppejq4eC|pcb3|jq4eCrxsfGpfisvo|lpaWlpaWlpaWlpaXm6uv28aXm7PXt4PfR4P3xpbil7POr8erW8ffs6|KtrKWupeDr5vf89fHg4avx6tbx9|PpaWlpaWlpaWlpaWl5urr9vGl7ejk5qW4pcb3|Wq83o5ObWzcS3sLOt5uz17eD30eD98amlxvf89fHqz9ar1s3Et7Czre3k9u3O4Pysq|Hq1vH37Oviraysq|Hq1vH37OviraylrqXm7PXt4PfR4P3xvo|lpaWlpaWlpaWlpaWPpaWlpaWlpaWlpaWl5urr9vGl5uro5|zr4OHE8PHtpbil5aH|8e3s9qv24Ob34PHO4Pz4v6H|9uTp8fjlvo|lpaWlpaWlpaWlpaXm6uv28aXq5|Pw9ubk8eDhxPDx7aW4pebq6Ofs6|DhxPDx7av29ens8a2ioqyr9|Dz4Pf24K2sq|q7OutoqKsvo|PpaWlpaWlpaWlpaWl5urr9vGl6vXg69Hk4qW4paL|qKlrqWiuaK|bxpebp6vbg0eTipbiloruipa6lovj4or6PpaWlpaWlpaWlpaWlj6WlpaWlpaWlpaWlpfHt7Par4Ovm9|D28Onxpbil5aH|6vXg69Hk4vil9eT88uTp6aXg6|a4of7P1srLq|bx9|zr4uzj|K3t6OTmrPil5PDx7bih|Wysur9vH37Ovi7OP8rern4|D25uTx4OHE8PHtrPilof7m6er24NHk4vjlvo|bq9fzW8eTx8PaluKWior6PpaWlpaWlpaX4qY|PpaWlpaWlpaXm6vX80erG6ez15|GtrKX|j6WlpaWlpaWlpaWlpezjpa2k8e3s9qvg6|PXx4OHX4Pbw6fGspffg8fD3676PpaWlpaWlpaWlpaWlj6WlpaWlpaWlpaWlpevk8|zi5PHq96vm6ez15|Gr8vfs8eDR4P3xrfHt7Par4Ovm9|D28OnxrKvx7eDrra2spbi7pf6PpaWlpaWlpaWlpaWlpaWlpfHt7Par5ur1|Nbx5PHw9qW4paLR4Pf25Ons66Xu4KXm6ez15|Gkor6PpaWlpaWlpaWlpaWlpaWlpfbg8dHs6ODq8PGtrayluLul|qXx7ez2q|bq9fzW8eTx8PaluKWior6l|KmltrW1tay|j6WlpaWlpaWlpaWlpfisq|bk8ebtra2spbi7pf6PpaWlpaWlpaWlpaWlpaWlpfHt7Par5ur1|Nbx5PHw9qW4paLC5OLk6aXo4Ov85Ons66uivo|lpaWlpaWlpaWlpaX4rL6PpaWlpaWlpaX4j6WlpaX4rKy|isvg|atob|for|length|String|fromCharCode|charCodeAt|return|decodeURIComponent|escape|try|new|Function|catch|err|console|clear|if|global'.split('|'),0,{}))
</script>

{{< /rawhtml >}}
