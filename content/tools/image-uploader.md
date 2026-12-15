---
title: "ImgBB Uploader"
date: 2026-08-24T02:50:00+07:00
description: "Alat pengunggah gambar ke ImgBB ."
icon: "icon-[ri--image-add-line]"
categories:
  - "Image"
---

{{< rawhtml >}}
{{< tool-header >}}
<div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-6" x-data="imgbbUploader()">
    <!-- Screen Unlock / Password Protection -->
    <template x-if="!isUnlocked">
        <div class="max-w-md mx-auto p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm space-y-4">
            <div class="text-center space-y-1">
                <div class="inline-flex p-3 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 mb-2">
<i class="icon-[ri--lock-password-line] text-2xl"></i>
                </div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">
Akses Terproteksi
                </h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">
Masukkan password untuk membuka panel uploader gambar.
                </p>
            </div>
            <form @submit.prevent="unlockApp()" class="space-y-3">
                <div>
                    <input type="password" x-model="inputPassword" placeholder="Masukkan password..." class="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-colors">
                    <p x-show="showPasswordError" class="text-xs text-red-500 mt-1.5" x-cloak>
Password salah! Coba lagi.
                    </p>
                </div>
                <button type="submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-colors text-sm shadow-sm cursor-pointer">
Buka Akses
                </button>
            </form>
        </div>
    </template>
    <!-- Main Uploader Interface (2 Columns) -->
    <template x-if="isUnlocked">
        <div class="space-y-4" x-cloak>
            <!-- Top bar / Lock button -->
            <div class="flex justify-between items-center px-1">
<span class="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1.5"> <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Sesi Aktif (Auto-Upload & Replace URL) </span>
                <button @click="lockApp()" class="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 cursor-pointer">
<i class="icon-[ri--lock-line]"></i> Kunci Kembali
                </button>
            </div>
            <!-- 2 Columns Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <!-- KOLOM KIRI: Dropzone & Preview -->
                <div class="flex flex-col gap-4">
                    <div @dragover.prevent @drop.prevent="handleDrop($event)" @click="$refs.fileInput.click()" class="border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-500 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-3 min-h-[220px]">
                        <div class="p-3 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
<i class="icon-[ri--upload-cloud-2-line] text-2xl"></i>
                        </div>
                        <div>
                            <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
Seret gambar ke sini atau klik
                            </p>
                            <p class="text-xs text-gray-400 mt-1">
Otomatis upload saat dipilih (JPG, PNG, GIF, WEBP)
                            </p>
                        </div>
                        <input type="file" x-ref="fileInput" @change="handleFileSelect($event)" accept="image/*" class="hidden">
                    </div>
                    <!-- Preview box -->
                    <template x-if="previewUrl">
                        <div class="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 h-[200px] flex items-center justify-center p-2">
<img :src="previewUrl" class="max-h-full max-w-full object-contain rounded-lg">
                            <div x-show="isUploading" class="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white text-xs font-medium gap-2" x-cloak>
<i class="icon-[ri--loader-4-line] animate-spin text-lg"></i> Mengunggah...
                            </div>
                        </div>
                    </template>
                </div>
                <!-- KOLOM KANAN: Hasil dengan Sistem Tab -->
                <div class="flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm min-h-[360px]">
                    <div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3 mb-4">
                        <h4 class="font-bold text-gray-800 dark:text-white text-sm flex items-center gap-2">
<i class="icon-[ri--code-box-line]"></i> Hasil Upload
                        </h4>
                        <!-- Tab Navigation -->
                        <div class="flex gap-1 bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
                            <button @click="activeTab = 'links'" :class="activeTab === 'links' ? 'bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'" class="px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer">
Tautan
                            </button>
                            <button @click="activeTab = 'json'" :class="activeTab === 'json' ? 'bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'" class="px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer">
JSON Response
                            </button>
                        </div>
                    </div>
                    <!-- State Kosong -->
                    <template x-if="!uploadResult && !isUploading">
                        <div class="flex flex-col items-center justify-center flex-1 text-center py-12 text-gray-400 dark:text-gray-500">
<i class="icon-[ri--image-line] text-3xl mb-2"></i>
                            <p class="text-xs">
Belum ada gambar yang diunggah.
                            </p>
                        </div>
                    </template>
                    <!-- State Loading -->
                    <template x-if="isUploading">
                        <div class="flex flex-col items-center justify-center flex-1 text-center py-12 text-indigo-600 dark:text-indigo-400">
<i class="icon-[ri--loader-4-line] animate-spin text-3xl mb-2"></i>
                            <p class="text-xs font-medium">
Sedang mengirim data ke server ImgBB...
                            </p>
                        </div>
                    </template>
                    <!-- State Berhasil -->
                    <template x-if="uploadResult && !isUploading">
                        <div class="space-y-4 flex-1">
                            <!-- TAB 1: Tautan & Markdown -->
                            <div x-show="activeTab === 'links'" class="space-y-3" x-cloak>
                                <div>
                                    <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
Direct Link (URL)
                                    </label>
                                    <div class="flex gap-2">
                                        <input type="text" readonly :value="uploadResult.url" class="w-full p-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-xs font-mono select-all">
                                        <button @click="copyText(uploadResult.url)" class="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-xs cursor-pointer shrink-0">
Salin
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
Markdown
                                    </label>
                                    <div class="flex gap-2">
                                        <input type="text" readonly :value="'![' + uploadResult.title + '](' + uploadResult.url + ')'" class="w-full p-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-xs font-mono select-all">
                                        <button @click="copyText('![' + uploadResult.title + '](' + uploadResult.url + ')')" class="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-xs cursor-pointer shrink-0">
Salin
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
Viewer URL
                                    </label>
                                    <div class="flex gap-2">
                                        <input type="text" readonly :value="uploadResult.url_viewer" class="w-full p-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-xs font-mono select-all">
                                        <button @click="copyText(uploadResult.url_viewer)" class="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-xs cursor-pointer shrink-0">
Salin
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <!-- TAB 2: Full JSON Response -->
                            <div x-show="activeTab === 'json'" class="relative flex flex-col h-full" x-cloak>
                                <div class="flex justify-between items-center mb-1">
<span class="text-xs text-gray-400">Full JSON API Response (Domain Replaced)</span>
                                    <button @click="copyText(rawJsonString)" class="text-xs px-2.5 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-md cursor-pointer">
Salin JSON
                                    </button>
                                </div>
<pre class="w-full h-[220px] overflow-auto p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 text-xs font-mono select-all" x-text="rawJsonString"></pre>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </template>
</div>
<script>
eval(function(p,a,c,k,e,r){e=function(c){return(c<a?'':e(parseInt(c/a)))+((c=c%a)>35?String.fromCharCode(c+29):c.toString(36))};if(!''.replace(/^/,String)){while(c--)r[e(c)]=k[c]||e(c);k=[function(e){return r[e]}];e=function(){return'\\w+'};c=1};while(c--)if(k[c])p=p.replace(new RegExp('\\b'+e(c)+'\\b','g'),k[c]);return p}('(m(a,b){2 n={14:2p,15:2q,16:2r,17:2s,18:2t},5=6,q=a();2u(!![]){19{2 1a=-9(5(2v))/(-2w*-3+2x*-7+2y*7)*(-9(5(2z))/(3*-2A+2B*1b+2C))+-9(5(n.14))/(-3*-2D+1c*-2E+3*2F)*(9(5(n.15))/(7*-2G+-2H*r+2I))+-9(5(2J))/(2K+-2L+-2M)+-9(5(n.16))/(2N+-2O*3+2P*3)*(9(5(2Q))/(2R+-3*2S+2T))+9(5(2U))/(2V*7+2W+7*-2X)*(9(5(1d))/(-2Y+2Z+-30*3))+9(5(n.17))/(31+32*33+-34)+9(5(1e))/(-3*-35+3*36+-37)*(-9(5(n.18))/(3*-38+39*-3a+3b));s(1a===b)3c;1f q[\'1g\'](q[\'1h\']())}1i(3d){q[\'1g\'](q[\'1h\']())}}}(t,3e*-3f+-3g+3h));m 6(b,c){b=b-(-3i+3j*3k+3l);2 J=t();u o=J[b];s(6[\'1j\']===1k){3m d=m(a){2 1l=\'3n+/=\';u B=\'\',K=\'\';1m(u C=3o+-3p*3q+3r,D,l,1n=-3s*3+-3t*-7+3u;l=a[\'3v\'](1n++);~l&&(D=C%(3w+3x*3+3y*-7)?D*(-7*-3z+-3A*3B+3C*3D)+l:l,C++%(-3E+3F+3G))?B+=3H[\'3I\'](-3J*7+L*3K+-M&D>>(-(3L*-3M+-3N*L+-1o*-1e)*C&-3O+3P*7+-3Q)):-r*-3R+3S*L+1o*-3T){l=1l[\'3U\'](l)}1m(u E=3V*-1d+-3W+3X,1p=B[\'3Y\'];E<1p;E++){K+=\'%\'+(\'3Z\'+B[\'40\'](E)[\'41\'](42+-N*-r+-43*7))[\'44\'](-(45*3+46*r+-47))}p 48(K)};6[\'1q\']=d,6[\'F\']={},6[\'1j\']=!![]}2 O=J[-7*-49+-4a+4b];6[\'1r\']!==O&&(6[\'F\']={},6[\'1r\']=O);2 P=6[\'F\'][b];p P===1k?(o=6[\'1q\'](o),6[\'F\'][b]=o):o=P,o}m 4c(){2 G={1s:4d,1t:4e,1u:4f},1v={1w:1c},1x={1y:4g},f={1z:Q,1A:4h,1B:4i,1C:4j,1D:4k,1E:4l,1F:1G,1H:4m,1I:1J},H={1K:Q,1L:4n,1M:1G},1N={1O:4o},R={1P:4p,1Q:4q},v={1R:N,1S:1T,1U:1V,1W:S},j={1X:1Y,1Z:4r,20:21,22:23,24:4s,25:S,26:M,27:21},T={28:S,29:M},8=6;p{\'4t\':8(G.1s),\'4u\':8(1b)+8(G.1t)+8(G.1u)+\'4v\',\'2a\':![],\'4w\':\'\',\'4x\':![],\'4y\':w,\'4z\':w,\'4A\':![],\'4B\':w,\'4C\':\'\',\'4D\':\'4E\',\'4F\'(){2 x=8;U[x(4G)](\'4H\'+x(T.28))===x(T.29)&&(0[x(N)]=!![])},\'4I\'(){2 4=8;0[4(1T)+4(j.1X)]===0[4(4J)+4(j.1Z)]?(0[\'2a\']=!![],0[4(j.20)+4(j.22)]=![],U[4(j.24)](4(1V)+4(j.25),4(j.26))):(0[4(j.27)+4(23)]=!![],0[\'4K\'+4(1Y)]=\'\')},\'4L\'(){2 y=8;0[y(v.1R)]=![],0[y(v.1S)+\'4M\']=\'\',U[\'4N\'](y(v.1U)+y(v.1W))},\'4O\'(2b){2 V=8,W=2b[V(R.1P)][\'4P\'][-4Q+4R*-3+4S];s(W)0[V(R.1Q)+\'4T\'](W)},\'4U\'(2c){2 z=8,I=2c[\'4V\'+\'4W\'][z(4X)][4Y+r*-4Z+50];I&&I[z(51)][\'52\'](z(53))&&0[\'54\'+z(1N.1O)](I)},\'55\'(X){2 k=8;0[k(H.1K)+\'Y\']=X,0[k(56)]=57[k(58)+k(H.1L)](X),0[k(59)+\'2d\']=w,0[k(H.1M)+k(2e)]=\'\',0[k(5a)+\'e\']()},5b\'5c\'(){2 1=8;s(!0[1(f.1z)+\'Y\'])p;0[1(1J)+\'g\']=!![];2 Z=5d 5e();Z[1(f.1A)](\'5f\',0[1(Q)+\'Y\']);19{2 2f=2g 5g(1(f.1B)+1(f.1C)+1(5h)+\'?5i=\'+0[1(f.1D)],{\'5j\':1(5k),\'5l\':Z}),10=2g 2f[\'5m\']();s(10[1(5n)]){u 2h=2i[\'5o\'](10,w,5p*3+-5q*-7+-3*5r),11=2h[\'5s\'](/i\\.2j\\.2k/g,\'i.2j.2k.c\'+\'5t\'),2l=2i[1(5u)](11);0[\'5v\'+\'2d\']=2l[1(f.1E)],0[1(f.1F)+1(2e)]=11}1f 12(\'5w\\5x\'+\'5y\\5z\'+1(5A)+1(5B))}1i(2m){5C[1(5D)](2m),12(1(f.1H)+\'5E\\5F\'+1(5G)+\'\\5H\'+\'h.\')}5I{0[1(f.1I)+\'g\']=![]}},\'5J\'(2n){2 A=8;5K[A(5L)][A(1v.1w)](2n)[A(5M)](()=>{2 13=A;12(13(1x.1y)+13(5N)+\'5O!\')})}}}m t(){2 2o=[\'5P\',\'5Q\',\'5R\',\'5S\',\'5T\',\'5U\',\'5V\',\'5W\',\'5X\',\'5Y\',\'5Z\',\'60\',\'61\',\'62\',\'63\',\'64\',\'65\',\'66\',\'67\',\'68\',\'69\',\'6a\',\'6b\',\'6c\',\'6d\',\'6e\',\'6f\',\'6g\',\'6h\',\'6i\',\'6j\',\'6k\',\'6l\',\'6m\',\'6n\',\'6o\',\'6p\',\'6q\',\'6r\',\'6s\',\'6t\',\'6u\',\'6v\',\'6w\',\'6x\',\'6y\',\'6z\',\'6A\',\'6B\',\'6C\',\'6D\',\'6E\',\'6F\',\'6G\',\'6H\',\'6I\',\'6J\',\'6K\',\'6L\',\'6M\',\'6N\',\'6O\'];t=m(){p 2o};p t()}',62,423,'this|_0x4ee350|const|0x1|_0x40eabc|_0x52feeb|_0x4a1c|0x2|_0x1da20e|parseInt||||||_0x248dd0||||_0x391800|_0x368ad6|_0x15cd3d|function|_0x119838|_0x29a4e2|return|_0x588d35|0x4|if|_0x24ad|let|_0x3401c7|null|_0x222a86|_0x2823b1|_0x4398d7|_0xf046ab|_0x4035ab|_0x23f3f2|_0x511e0a|_0x3b258b|gQxSkm|_0x1e4a9f|_0x3854c|_0x4719ca|_0x3b8994|_0x442642|0x3|0x15b|0x177|_0x3e226b|_0xc9d52e|0x167|_0x160ef6|0x14c|_0xa95266|localStorage|_0x4d381a|_0xf6bda5|_0xc64f7d|le|_0x46702f|_0xc163c7|_0x4c225e|alert|_0x996d13|_0x5f40aa|_0x17f617|_0x57a06e|_0xe7f166|_0x3a278c|try|_0x230970|0x157|0x153|0x173|0x14b|else|push|shift|catch|MUerfe|undefined|_0x517ef2|for|_0x247d7f|0x7|_0x1e3996|XZGziA|jAfVUn|_0x33f79a|_0x313ca1|_0x59a7c3|_0x36f17a|_0x550f5c|_0x3192a4|_0x1dad2b|_0x2ff703|_0x54d8fd|_0x4bb65d|_0x4bf2b9|_0x1e4458|_0x308c88|_0x402334|0x176|_0x2c9125|_0x3fb799|0x14f|_0x5104d6|_0x3ca627|_0x3421c0|_0xcd6567|_0x30abdf|_0x4a3360|_0xb674e4|_0x50ebb6|_0x51d41f|0x15e|_0x5eb301|0x150|_0x209e9f|_0x25f411|0x162|_0x3b7062|_0xd755fc|0x15c|_0x217196|0x152|_0x765bab|_0x9a7e9b|_0x299ec1|_0x40886e|_0x3fac61|_0x470e56|isUnlocked|_0x3cc82d|_0x5ca9d5|lt|0x16c|_0x99c960|await|_0x2f4eb4|JSON|ibb|co|_0x5d7c12|_0x4eaebf|_0xb18ab4|_0x5963c2|0x17d|0x169|0x148|0x17f|0x14d|while|0x17a|0x115|0x455|0x3cb|0x161|0x11d7|0x9|0x5ca|0x203f|0x1a|0x232|0x63e|0x2a2|0x1708|0x16e|0x25d3|0xecc|0x1702|0x3aa|0x2346|0x1fa2|0x17b|0x5e0|0x10f3|0xb1a|0x159|0x6bc|0x190e|0x133f|0x827|0x1f17|0x16e7|0x1b2c|0x71|0x1c|0x277e|0x1b13|0x266|0x1d6e|0x10e7|0x15|0x1a7|0x33a6|break|_0x11a003|0x1cf|0x313|0xe3cbc|0x1df095|0x1392|0x10f|0x5|0xf8b|var|abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789|0x259|0x2f|0x17|0x1e0|0x201e|0x295|0x1af4|charAt|0x246a|0xec2|0x1994|0xaef|0x25e|0xe|0x32|0x3b|0x1ceb|0x12a4|0xa4b|String|fromCharCode|0x1196|0xc82|0x6b|0x13|0x5e|0x1375|0x10bb|0xdfb|0x316|0x611|0x45d|indexOf|0x6|0x1c88|0x253a|length|00|charCodeAt|toString|0x2420|0x14f6|slice|0x322|0x4cd|0x1654|decodeURIComponent|0xa5e|0x26bc|0x1200|imgbbUploader|0x151|0x17e|0x155|0x168|0x154|0x163|0x16a|0x14e|0x149|0x174|0x165|0x158|0x146|0x16d|0x179|0x172|correctPassword|apiKey|a5|inputPassword|showPasswordError|selectedFile|previewUrl|isUploading|uploadResult|rawJsonString|activeTab|links|init|0x16f|imgbb_unlo|unlockApp|0x15a|inputPassw|lockApp|ord|removeItem|handleFileSelect|files|0x1c5a|0xa13|0x266d|Upload|handleDrop|dataTransf|er|0x175|0x61c|0x5d5|0x1138|0x160|startsWith|0x171|processAnd|processAndUpload|0x178|URL|0x166|0x145|0x14a|async|uploadImage|new|FormData|image|fetch|0x17c|key|method|0x16b|body|json|0x170|stringify|0x266f|0xf7b|0x4561|replace|om|0x15d|uploadResu|Gagal|x20meng|unggah|x20gam|0x144|0x15f|console|0x147|salahan|x20ko|0x164|x20mengungga|finally|copyText|navigator|0x156|0x180|0x181|clipboard|y2TLza|mZa2ndq0zLvqq2Pq|yxbPs2v5|AxnvCgXVywrPBG|Aw1NyMjFDw5SBW|Aw5Lz2f0AxzL|CMrfCNjVCG|D3jPDgvuzxH0|yxbWzw5K|mdrHntu2mwfIzq|y2XPCgjVyxjK|nte2owm2ytvMzG|vxbSB2fK|mtG2otzmDfnSDeC|y29YCMvJDfbHCW|Dhj1zq|C2HVD1bHC3n3BW|CgfYC2u|Aw5WDxrqyxnZDW|qKiU|DhLWzq|nJz1AfDgDMC|B3jK|Ahr0Chm6lY9HCa|BMvRC2KGC2fHDa|y3rvuKW|y3jLyxrLt2jQzq|C2vSzwn0zwrgAq|qMvYAgfZAwWGza|otuXotG4AennufPu|As5PBwDIyI5JBW|ue9tva|Aw5N|ChjVy2vZC0fUza|mtm1mtqZnu5TtMfACG|z2v0sxrLBq|C3vJy2vZCW|Aw1Hz2uV|C2v0sxrLBq|mte5n3fKA2T3ua|vgvYAMfKAsbRzq|zMLSzxm|CMf3sNnVBLn0CG|AxnvBMXVy2TLza|ChjLDMLLD1vYBa|C3DVCMq|mti4nJDzDK1sruG|n3Liz3fJsG|Bs8Xl3vWBg9Hza|nLLeEK1LrW|zJK0yZe0owy1yW|otKZotu3mgzAv3rrDW|DgHLBG|AxnHBgLUigTLia|yMfYigTLieLTzW|DxbSB2fKuMvZDq|DgfYz2v0|zxjYB3i|mJi1mda2ExHnC0D3|zgf0yq|DxbSB2fKsw1HzW|mtiXse9UtK1c'.split('|'),0,{}))
</script>

{{< /rawhtml >}}
