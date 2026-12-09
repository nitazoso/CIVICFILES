(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function n(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=n(t);fetch(t.href,s)}})();const Z="civic-files-v3";function $a(){try{return localStorage.getItem(Z)}catch{return null}}function Aa(a){try{localStorage.setItem(Z,a)}catch{return}}function Sa(){try{localStorage.removeItem(Z)}catch{return}}function sa(){return{introViewed:!1,crossword:{answers:{},checked:!1,results:[],hintsUsed:0,revealed:[],wrongEntries:[],codeAttempts:0,codeUnlocked:!1,completedAt:null},evidence:{found:[],classification:{},submitted:!1,correctCount:0,wrongCount:0},verdict:{answers:{},submitted:!1,correctCount:0,wrongCount:0},score:null,completedAt:null}}function Ea(){return{nickname:"",settings:{showHints:!0,reducedMotion:!1},progress:{"case-001":sa()},leaderboard:[],history:[]}}function j(){var e;const a=Ea();try{const n=$a();if(!n)return a;const i=JSON.parse(n);return{...a,...i,settings:{...a.settings,...i.settings??{}},progress:{...a.progress,...i.progress??{},"case-001":{...a.progress["case-001"],...((e=i.progress)==null?void 0:e["case-001"])??{}}},leaderboard:Array.isArray(i.leaderboard)?i.leaderboard:[],history:Array.isArray(i.history)?i.history:[]}}catch{return a}}function Ta(a){return Aa(JSON.stringify(a)),a}function T(a){const e=j(),n=a(e)??e;return Ta(n)}function ja(){return Sa(),j()}function Ca(a){return T(e=>(e.progress[a]=sa(),e))}const _=new Set;function Y(){const a=window.location.hash.replace(/^#\/?/,""),[e,n]=a.split("?");return{path:e||"home",params:new URLSearchParams(n??"")}}function y(a){const e=`#/${a.replace(/^\//,"")}`;if(window.location.hash===e){_.forEach(n=>n(Y()));return}window.location.hash=e}function Pa(a){return _.add(a),window.location.hash||(window.location.hash="#/home"),()=>_.delete(a)}function La(){window.addEventListener("hashchange",()=>{_.forEach(a=>a(Y()))}),_.forEach(a=>a(Y()))}function l(a){return String(a??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function b(a,e=document){return e.querySelector(a)}function R(a,e=document){return Array.from(e.querySelectorAll(a))}function M(a,e,n,i){a.addEventListener(n,t=>{const s=t.target.closest(e);s&&a.contains(s)&&i(t,s)})}function Ia(a){R("[data-nav]").forEach(e=>{e.classList.toggle("is-active",e.dataset.nav===a)})}function C({kicker:a="",title:e,subtitle:n="",active:i="",body:t="",wide:s=!1}){return`
    <div class="page ${s?"is-wide":""}">
      <header class="page-head">
        <div>
          ${a?`<span class="eyebrow">${l(a)}</span>`:""}
          <h1>${l(e)}</h1>
          ${n?`<p class="subtitle">${l(n)}</p>`:""}
        </div>
        ${i?`<span class="stamp">${l(i)}</span>`:""}
      </header>
      ${t}
    </div>`}function V(a,e=""){return`<span class="stamp ${e}">${l(a)}</span>`}function Ka(a){const e=a.nickname?`, ${l(a.nickname)}`:"",n=a.progress["case-001"].introViewed;return C({kicker:"ARSIP KASUS CIVIC // PPKn SMA",title:"CIVIC FILES: THE LAST EVIDENCE",subtitle:"Baca berkas, pecahkan kode, dan tetapkan vonis atas dasar bukti.",active:"PROTOKOL v1.0",body:`
      <section class="hero panel">
        <div>
          <span class="eyebrow">SELAMAT DATANG${e?` ${e}`:""}</span>
          <h2>Satu suara dibungkam. Satu berkas menunggu.</h2>
          <p>Setiap kasus menguji kemampuanmu membedakan fakta, opini, dugaan, dan informasi yang tidak relevan—lalu mengaitkannya dengan hak dan kewajiban warga negara.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-action="start" type="button">${n?"Lanjutkan penyelidikan":"Mulai penyelidikan"}</button>
            <button class="btn" data-action="leaderboard" type="button">Papan peringkat</button>
            <button class="btn btn-ghost" data-action="settings" type="button">Pengaturan</button>
          </div>
        </div>
        <div class="file-stack" aria-hidden="true">
          <div class="file-sheet"><span>CASE 001</span><strong>THE SILENCED VOICE</strong><i></i><i></i><i></i></div>
          <div class="file-sheet file-sheet-2"><span>LAMPIRAN</span><strong>KODE: ••••</strong></div>
        </div>
      </section>
      <section class="feature-grid">
        <article class="panel feature"><span class="feature-no">01</span><h3>Selidiki</h3><p>Telusuri kronologi dan bukti yang tersedia di ruang penyelidikan.</p></article>
        <article class="panel feature"><span class="feature-no">02</span><h3>Pecahkan</h3><p>Isi teka-teki silang untuk membuka kode rahasia dan dokumen tersita.</p></article>
        <article class="panel feature"><span class="feature-no">03</span><h3>Vonis</h3><p>Klasifikasikan bukti, jawab pertanyaan PPKn, dan baca pembahasannya.</p></article>
      </section>`})}function Ra(a,e){var n,i,t;(n=a.querySelector('[data-action="start"]'))==null||n.addEventListener("click",()=>{y(e.nickname?"cases":"name")}),(i=a.querySelector('[data-action="leaderboard"]'))==null||i.addEventListener("click",()=>y("leaderboard")),(t=a.querySelector('[data-action="settings"]'))==null||t.addEventListener("click",()=>y("settings"))}const Da=Object.freeze(Object.defineProperty({__proto__:null,bind:Ra,render:Ka},Symbol.toStringTag,{value:"Module"}));function Na(a){return C({kicker:"PENDAFTARAN PENYELIDIK",title:"Identitas penyelidik",subtitle:"Nickname disimpan hanya di perangkat ini. Tidak ada akun atau server.",active:"FORM 01",body:`
      <section class="panel form-panel">
        <label class="field-label" for="nickname">Nama panggilan</label>
        <input id="nickname" class="text-input" maxlength="16" placeholder="Mis. Detektif Arka"
          value="${a.nickname?a.nickname.replace(/"/g,"&quot;"):""}" autocomplete="off" />
        <p class="field-help">3–16 karakter. Bisa berisi huruf, angka, spasi, titik, dan garis bawah.</p>
        <p class="feedback is-bad" data-error hidden></p>
        <div class="form-actions">
          <button class="btn btn-primary" data-action="save" type="button">Simpan dan lanjut</button>
          <button class="btn btn-ghost" data-action="back" type="button">Kembali</button>
        </div>
      </section>`})}function Oa(a){var i,t;const e=b("#nickname",a),n=b("[data-error]",a);(i=b('[data-action="save"]',a))==null||i.addEventListener("click",()=>{const s=e.value.trim();if(!/^[\w .]{3,16}$/.test(s)){n.textContent="Gunakan 3–16 karakter: huruf, angka, spasi, titik, atau garis bawah.",n.hidden=!1,e.focus();return}T(c=>(c.nickname=s,c)),y("cases")}),(t=b('[data-action="back"]',a))==null||t.addEventListener("click",()=>y("home")),e==null||e.addEventListener("keydown",s=>{var c;s.key==="Enter"&&((c=b('[data-action="save"]',a))==null||c.click())})}const Ma=Object.freeze(Object.defineProperty({__proto__:null,bind:Oa,render:Na},Symbol.toStringTag,{value:"Module"})),Ha="case-001",Ua="CASE 001",xa="THE SILENCED VOICE",Ba="Suara yang Dibungkam",_a="Dasar",Va="Kebebasan berpendapat, HAM, dan demokrasi di lingkungan sekolah",Fa="Seorang siswa diminta mencabut tulisannya di majalah dinding. Apakah itu penegakan disiplin, atau pembatasan hak berpendapat?",za=["SMA Negeri 7 memasang majalah dinding sebagai ruang aspirasi siswa. Raka, seorang siswa kelas XI, menulis artikel singkat yang mengusulkan musyawarah tentang aturan seragam dan mengkritik cara guru menanggapi keluhan siswa.","Keesokan harinya artikel itu hilang. Raka dipanggil ke ruang bimbingan dan konseling, diminta 'menarik kembali' tulisannya, dan dikatakan bahwa kritiknya dianggap mengganggu ketertiban.","Sebagai penyelidik civic, kamu harus memisahkan fakta, opini, dugaan, dan informasi yang tidak relevan. Dari bukti-bukti itulah kode rahasia dan vonis akhir disusun."],qa=[{time:"07.10",event:"Raka menyerahkan naskah 'Catatan Dinding' untuk dipasang di majalah dinding."},{time:"07.45",event:"Guru BK memanggil Raka dan memintanya mencabut tulisan karena dianggap mengganggu ketertiban."},{time:"08.15",event:"Unggahan foto artikel di akun media sosial kelas dihapus oleh admin sekolah tanpa pemberitahuan."},{time:"09.00",event:"Raka menulis catatan pribadi: 'Aku hanya ingin bertanya, bukan memberontak.'"},{time:"10.30",event:"Wakil kepala sekolah menyatakan pembicaraan itu hanya nasihat dan tidak ada sanksi tertulis."},{time:"11.15",event:"Majalah dinding ditemukan dalam keadaan kosong dengan stempel 'Perlu ditinjau'."}],Ga={rows:13,cols:14,secretCode:"ADIL",secretCodeInstruction:"Empat kotak bertanda khusus berisi huruf kode. Susun hurufnya berdasarkan nomor kecil di sudut kotak untuk membuka dokumen yang disita.",entries:[{number:1,answer:"MASYARAKAT",direction:"down",row:0,col:4,clue:"Kelompok orang yang hidup bersama dalam wilayah dan memiliki aturan serta budaya bersama.",hint:"Akar katanya 'masyarakat'."},{number:2,answer:"ASAS",direction:"across",row:2,col:1,clue:"Dasar atau prinsip yang dipakai sebagai pegangan dalam bertindak.",hint:"Empat huruf, dimulai dari huruf vokal."},{number:3,answer:"BUKTI",direction:"down",row:3,col:8,clue:"Barang, keterangan, atau dokumen yang memperkuat suatu fakta.",hint:"Kata ini juga dipakai di pengadilan."},{number:4,answer:"FAKTA",direction:"down",row:3,col:10,clue:"Informasi yang kebenarannya dapat dibuktikan.",hint:"Lawan katanya adalah opini."},{number:5,answer:"NORMA",direction:"across",row:4,col:0,clue:"Aturan atau ketentuan yang berlaku dalam kehidupan bermasyarakat.",hint:"Lima huruf, berakhir dengan huruf vokal."},{number:6,answer:"OPINI",direction:"down",row:4,col:1,clue:"Pendapat pribadi yang belum tentu benar.",hint:"Berasal dari kata 'opine'."},{number:7,answer:"ADIL",direction:"across",row:4,col:10,clue:"Sesuai dengan hak dan kewajiban yang seimbang.",hint:"Kata ini juga menjadi kode rahasia kasus ini."},{number:8,answer:"SAKSI",direction:"down",row:6,col:6,clue:"Orang yang memberi keterangan tentang suatu peristiwa.",hint:"Dia memberi kesaksian."},{number:9,answer:"KEADILAN",direction:"across",row:7,col:4,clue:"Keadaan ketika hak setiap orang diperlakukan secara sama dan pantas.",hint:"Kata dasarnya 'adil' dengan awalan ke- dan akhiran -an."},{number:10,answer:"NEGARA",direction:"down",row:7,col:11,clue:"Organisasi politik berdaulat yang memiliki wilayah dan rakyat.",hint:"Enam huruf, diakhiri vokal."},{number:11,answer:"SISWA",direction:"across",row:8,col:0,clue:"Orang yang sedang menempuh pendidikan di sekolah.",hint:"Sinonimnya adalah peserta didik."},{number:12,answer:"SIAP",direction:"across",row:10,col:5,clue:"Sudah bersedia untuk melakukan sesuatu.",hint:"Empat huruf, diawali dan diakhiri konsonan."},{number:13,answer:"GURU",direction:"across",row:11,col:9,clue:"Orang yang profesinya mendidik dan mengajar.",hint:"Sinonimnya adalah pendidik."}],specialCells:[{order:1,row:8,col:4},{order:2,row:7,col:7},{order:3,row:6,col:1},{order:4,row:7,col:9}]},Ja=[{id:"EV-01",label:"Bukti A-01",type:"Dokumen",title:"Naskah 'Catatan Dinding'",body:"Naskah tulisan tangan Raka. Isinya mempertanyakan aturan seragam dan mengusulkan musyawarah antara siswa dan guru. Tidak ada kata-kata kasar atau ancaman.",classification:"fact",isRedHerring:!1,note:"Isi naskah dapat diperiksa langsung: berisi usulan dan kritik, bukan ajakan melanggar aturan."},{id:"EV-02",label:"Bukti A-02",type:"Dokumen",title:"Stempel 'Perlu ditinjau'",body:"Stempel pada majalah dinding bertanggal 11.15. Stempel hanya bertuliskan 'Perlu ditinjau', tanpa alasan tertulis dan tanpa tanda tangan.",classification:"fact",isRedHerring:!1,note:"Keberadaan stempel dan ketiadaan alasan tertulis dapat diverifikasi."},{id:"EV-03",label:"Bukti B-01",type:"Pesan",title:"Pesan singkat dari Guru BK",body:'"Tolong tarik tulisanmu. Kalau tidak, nanti sulit kalau ada yang menganggap kamu memberontak." Pesan dikirim pukul 07.52.',classification:"fact",isRedHerring:!1,note:"Pesan ini benar-benar dikirim; kata 'memberontak' adalah penilaian pengirim, bukan fakta tentang Raka."},{id:"EV-04",label:"Bukti B-02",type:"Pesan",title:"Obrolan di grup kelas",body:'Seorang siswa menulis: "Seragamnya memang terlalu panas, sekolah seharusnya langsung mengubah aturannya."',classification:"opinion",isRedHerring:!1,note:"Kalimat 'seharusnya' menunjukkan penilaian pribadi, bukan keadaan yang sudah terjadi."},{id:"EV-05",label:"Bukti C-01",type:"Catatan",title:"Catatan pribadi Raka",body:'"Aku hanya ingin bertanya, bukan memberontak. Aku tidak menyuruh siapa pun untuk menolak aturan."',classification:"fact",isRedHerring:!1,note:"Ini catatan tertulis dari Raka sendiri; isi pernyataannya dapat diperiksa, meski maksud hatinya tetap perlu interpretasi."},{id:"EV-06",label:"Bukti D-01",type:"Pernyataan",title:"Kesaksian Wakil Kepala Sekolah",body:'"Itu hanya nasihat. Tidak ada sanksi tertulis, dan siswa yang bersangkutan tidak dilaporkan."',classification:"fact",isRedHerring:!1,note:"Fakta bahwa pernyataan itu disampaikan dan tidak ada sanksi tertulis dapat dicek; tetap saja, nasihat bisa menekan kebebasan berpendapat."},{id:"EV-07",label:"Bukti D-02",type:"Pernyataan",title:"Kesaksian seorang siswa",body:'"Saya jadi takut ikut bicara di kelas setelah melihat tulisan Raka dicopot."',classification:"opinion",isRedHerring:!1,note:"Perasaan takut itu nyata bagi yang merasakan, tetapi merupakan tanggapan subjektif, bukan data objektif."},{id:"EV-08",label:"Bukti A-03",type:"Dokumen",title:"Tata tertib sekolah, Pasal 12",body:"Kegiatan karya tulis siswa wajib mendapat informasi dari guru pembina. Tata tertib tidak memuat larangan kritik terhadap kebijakan sekolah.",classification:"fact",isRedHerring:!1,note:"Teks peraturan dapat dibaca langsung dan menjadi dasar apakah tindakan sekolah memiliki dasar aturan."},{id:"EV-09",label:"Bukti X-01",type:"Dokumen",title:"Struk kantin",body:"Struk pembelian air mineral dan roti sebesar Rp12.000, bertanggal 07.05.",classification:"irrelevant",isRedHerring:!0,note:"Struk ini tidak menjelaskan mengapa tulisan dicopot."},{id:"EV-10",label:"Bukti X-02",type:"Pesan",title:"Pesan tentang lapangan banjir",body:'"Lapangan basket banjir, pertandingan besok dipindah ke aula ya."',classification:"irrelevant",isRedHerring:!0,note:"Informasi jadwal olahraga tidak berkaitan dengan perkara ini."},{id:"EV-11",label:"Bukti D-03",type:"Pernyataan",title:"Dugaan dari seorang teman",body:'"Pasti ada guru yang tidak suka pada Raka, makanya dia sengaja disuruh diam."',classification:"speculation",isRedHerring:!1,note:"Kata 'pasti' tanpa bukti pendukung menandakan dugaan, bukan fakta."},{id:"EV-12",label:"Bukti A-04",type:"Dokumen",title:"Nota hasil pembicaraan (terkunci)",body:"Nota lisan yang dicatat ulang: Raka diminta 'mempertimbangkan kembali' tulisannya. Di bawahnya ada coretan: kode pembuka berkaitan dengan sikap yang seimbang.",classification:"fact",isRedHerring:!1,lockedByCode:!0,note:"Dokumen ini terbuka setelah kode rahasia dari kotak khusus TTS dimasukkan."}],Ya={instruction:"Pilih satu jawaban paling tepat untuk setiap pertanyaan. Kamu baru bisa melihat pembahasan setelah semua jawaban dikirim.",questions:[{id:"VQ-1",question:"Apa yang sebenarnya terjadi?",options:["Raka diminta mencabut tulisannya karena kritiknya dianggap mengganggu ketertiban, tanpa alasan tertulis yang jelas.","Raka melanggar tata tertib karena menulis artikel tanpa izin guru pembina.","Sekolah memberikan sanksi tertulis berupa pemindahan kelas.","Tidak terjadi apa pun; artikel memang sudah selesai dipasang."],correct:0,explanation:"Naskah dan kesaksian menunjukkan permintaan pencabutan karena kritik, bukan karena pelanggaran tata tertib yang diatur tertulis."},{id:"VQ-2",question:"Prinsip PPKn apa yang berkaitan?",options:["Kebebasan berpendapat, hak dan kewajiban warga negara, serta demokrasi yang mengutamakan musyawarah.","Kedaulatan rakyat hanya diwujudkan melalui pemilihan umum.","Persatuan sehingga perbedaan pendapat harus ditiadakan.","Checks and balances antarlembaga negara."],correct:0,explanation:"Kasus ini menyentuh hak berpendapat, kewajiban menghormati hak orang lain, dan cara demokratis menyikapi kritik."},{id:"VQ-3",question:"Apa dasar hukum atau konstitusionalnya?",options:["UUD 1945 Pasal 28E ayat (3) dan Pasal 28F","UUD 1945 Pasal 31 ayat (1) saja","UUD 1945 Pasal 33 ayat (3)","UUD 1945 Pasal 34 ayat (1)"],correct:0,explanation:"Pasal 28E ayat (3) menjamin kebebasan menyampaikan pendapat, sedangkan Pasal 28F menjamin kebebasan memperoleh dan menyampaikan informasi."},{id:"VQ-4",question:"Bagaimana penyelesaian yang tepat?",options:["Menggelar musyawarah, menjelaskan alasan aturan secara terbuka, dan mencantumkan dasar tertulis jika membatasi pendapat.","Melarang semua kritik tanpa penjelasan.","Menghapus tulisan tanpa catatan dan tanpa pemberitahuan.","Memindahkan siswa yang mengkritik ke kelas lain."],correct:0,explanation:"Demokrasi mengutamakan musyawarah, keterbukaan, dan perlakuan adil. Pembatasan pendapat memerlukan dasar yang jelas dan proporsional."}],material:{title:"Catatan materi: hak berpendapat dalam demokrasi",paragraphs:["Hak Asasi Manusia (HAM) adalah hak yang melekat pada setiap orang sejak lahir, bukan pemberian sekolah atau pemerintah. Kebebasan menyampaikan pendapat termasuk salah satu HAM yang dijamin dalam UUD 1945, antara lain Pasal 28E ayat (3) tentang kebebasan berserikat, berkumpul, dan mengeluarkan pendapat, serta Pasal 28F tentang kebebasan memperoleh, mencari, mengolah, dan menyampaikan informasi.","Demokrasi tidak hanya berarti pemilihan umum. Di sekolah, demokrasi terlihat ketika siswa diberi ruang menyampaikan aspirasi, guru mendengarkan, dan perbedaan pendapat diselesaikan dengan musyawarah. Mengkritik aturan bukan berarti membangkang; kritik adalah bagian dari partisipasi warga negara yang belajar.","Pembatasan pendapat memang dimungkinkan demi ketertiban, keamanan, dan hak orang lain, tetapi harus berdasar aturan yang jelas, proporsional, dan tidak diskriminatif. Tata tertib sekolah dalam berkas ini justru tidak melarang kritik, sehingga tindakan mencopot tulisan tanpa alasan tertulis perlu dipertanyakan.","Setiap hak memiliki kewajiban yang menyertainya. Siswa bebas berpendapat, tetapi wajib menghormati hak teman, menggunakan bahasa yang tidak menghina atau memfitnah, dan menjaga ketertiban belajar. Sebaliknya, sekolah wajib mengelola keberagaman pendapat dengan adil dan transparan."],points:["Fakta: naskah dapat dibaca, stempel ada, dan tidak ada sanksi tertulis.","Opini: 'seharusnya diubah' dan rasa takut adalah tanggapan pribadi yang sah, tetapi bukan pembuktian.","Dugaan: 'pasti ada yang tidak suka' tidak bisa dijadikan dasar keputusan tanpa bukti.","Tidak relevan: struk kantin dan jadwal lapangan banjir hanya pengganggu penyelidikan."]}},o={id:Ha,code:Ua,title:xa,titleId:Ba,difficulty:_a,topic:Va,summary:Fa,brief:za,chronology:qa,crossword:Ga,evidence:Ja,verdict:Ya},Wa=[{code:"CASE 002",title:"THE MISSING MANDATE",topic:"Demokrasi, pemilu, kedaulatan rakyat, partisipasi masyarakat"},{code:"CASE 003",title:"THE DIVIDED NATION",topic:"Bhinneka Tunggal Ika, toleransi, persatuan, keberagaman"},{code:"CASE 004",title:"THE BROKEN AUTHORITY",topic:"Lembaga negara, konstitusi, pembagian kekuasaan, checks and balances"},{code:"CASE 005",title:"THE FINAL VERDICT",topic:"Gabungan seluruh materi PPKn SMA"}];function Qa(){return C({kicker:"DAFTAR BERKAS",title:"Pilih kasus",subtitle:"Irisan vertikal v1.0 hanya menyediakan Case 001.",active:"1 / 5 TERSEDIA",body:`
      <section class="case-grid">
        <article class="case-card is-open">
          <div class="case-card-head">${V("DAPAT DIBUKA","is-ok")}</div>
          <span class="eyebrow">${l(o.code)}</span>
          <h2>${l(o.title)}</h2>
          <p class="case-title-id">${l(o.titleId)}</p>
          <p>${l(o.summary)}</p>
          <div class="case-meta"><span>${l(o.difficulty)}</span><span>${l(o.topic)}</span></div>
          <button class="btn btn-primary" data-action="open" type="button">Buka berkas</button>
        </article>
        ${Wa.map(a=>`
          <article class="case-card is-locked">
            <div class="case-card-head">${V("SEGERA HADIR")}</div>
            <span class="eyebrow">${l(a.code)}</span>
            <h2>${l(a.title)}</h2>
            <p>${l(a.topic)}</p>
            <button class="btn btn-ghost" type="button" disabled>Terkunci</button>
          </article>`).join("")}
      </section>
      <div class="page-actions"><button class="btn btn-ghost" data-action="back" type="button">Kembali ke beranda</button></div>`})}function Xa(a){var e,n;(e=a.querySelector('[data-action="open"]'))==null||e.addEventListener("click",()=>y("investigation")),(n=a.querySelector('[data-action="back"]'))==null||n.addEventListener("click",()=>y("home"))}const Za=Object.freeze(Object.defineProperty({__proto__:null,bind:Xa,render:Qa},Symbol.toStringTag,{value:"Module"})),aa=Object.freeze([{id:"fact",label:"Fakta",description:"Dapat dibuktikan kebenarannya"},{id:"opinion",label:"Opini",description:"Penilaian atau perasaan pribadi"},{id:"speculation",label:"Dugaan",description:"Tebakan tanpa bukti kuat"},{id:"irrelevant",label:"Tidak relevan",description:"Tidak berkaitan dengan perkara"}]);function ra(a){var e;return new Set(((e=a.evidence)==null?void 0:e.found)??[])}function F(a,e){const n=ra(e);return a.evidence.every(i=>n.has(i.id))}function ae(a,e){return a.evidence.found=[...new Set([...a.evidence.found??[],e])],a}function ee(a,e){return!!e.crossword.codeUnlocked&&F(a,e)}function ne(a,e,n){return`
    <div class="modal" data-modal="${a}" hidden>
      <div class="modal-backdrop" data-modal-close="${a}"></div>
      <section class="modal-card" role="dialog" aria-modal="true" aria-label="${l(e)}">
        <div class="modal-head">
          <h2>${l(e)}</h2>
          <button class="btn btn-small" data-modal-close="${a}" type="button">Tutup</button>
        </div>
        <div class="modal-body">${n}</div>
      </section>
    </div>`}function te(a,e){const n=a.querySelector(`[data-modal="${e}"]`);n&&(n.hidden=!1)}function ie(a,e){const n=a.querySelector(`[data-modal="${e}"]`);n&&(n.hidden=!0)}function se(a){const e=a.progress[o.id],n=e.crossword.codeUnlocked;return C({kicker:`${o.code} // TAHAP 1 // INVESTIGATION + EVIDENCE COLLECTION`,title:o.title,subtitle:o.titleId,active:"TAHAP 1",wide:!0,body:`
      <section class="panel dossier">
        <div class="dossier-head">
          <div>
            <span class="eyebrow">RINGKASAN BERKAS</span>
            <h2>Latar perkara</h2>
          </div>
          ${V("RAHASIA")}
        </div>
        ${o.brief.map(i=>`<p>${l(i)}</p>`).join("")}
      </section>
      <div class="two-col">
        <section class="panel">
          <span class="eyebrow">KRONOLOGI</span>
          <h2>Urutan kejadian</h2>
          <ol class="timeline">
            ${o.chronology.map(i=>`
              <li><time>${l(i.time)}</time><span>${l(i.event)}</span></li>`).join("")}
          </ol>
        </section>
        <section class="panel">
          <span class="eyebrow">INVENTARIS BUKTI</span>
          <h2>Kumpulkan berkas</h2>
          <p class="field-help" data-found-count>${oa(a)} berkas terkumpul dari ${o.evidence.length} berkas.</p>
          <ul class="inventory">
            ${o.evidence.map(i=>{const t=!!i.lockedByCode&&!n,s=e.evidence.found.includes(i.id);return`
              <li>
                <span class="inv-label">${l(i.label)}</span>
                <span>${l(i.title)}</span>
                ${t?'<span class="inv-lock">TERKUNCI</span>':""}
                <button class="btn btn-small btn-ghost" data-read="${i.id}" type="button" ${t?"disabled":""}>Baca</button>
                <button class="btn btn-small" data-collect="${i.id}" type="button" ${t||s?"disabled":""}>
                  ${s?"Terkumpul":t?"Terkunci":"Kumpulkan"}
                </button>
              </li>`}).join("")}
          </ul>
          <p class="field-help">Satu dokumen terbuka setelah kode rahasia TTS dimasukkan. Kumpulkan semua berkas sebelum menganalisisnya.</p>
        </section>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" data-action="back" type="button">Daftar kasus</button>
        <button class="btn btn-primary" data-action="next" type="button">Lanjut ke ruang TTS</button>
      </div>
      ${ne("evidence-read","Isi berkas",'<p class="modal-text" data-modal-body></p>')}`})}function oa(a){return ra(a.progress[o.id]).size}function re(a){var e,n;M(a,"[data-read]","click",(i,t)=>{const s=o.evidence.find(k=>k.id===t.dataset.read),c=b("[data-modal-body]",a);c&&(c.textContent=(s==null?void 0:s.body)??""),te(a,"evidence-read")}),M(a,"[data-modal-close]","click",()=>ie(a,"evidence-read")),M(a,"[data-collect]","click",(i,t)=>{T(c=>(ae(c.progress[o.id],t.dataset.collect),c)),t.textContent="Terkumpul",t.disabled=!0;const s=b("[data-found-count]",a);s&&(s.textContent=`${oa(j())} berkas terkumpul dari ${o.evidence.length} berkas.`)}),(e=b('[data-action="next"]',a))==null||e.addEventListener("click",()=>{T(i=>(i.progress[o.id].introViewed=!0,i)),y("crossword")}),(n=b('[data-action="back"]',a))==null||n.addEventListener("click",()=>y("cases"))}const oe=Object.freeze(Object.defineProperty({__proto__:null,bind:re,render:se},Symbol.toStringTag,{value:"Module"})),de=Object.freeze({across:[0,1],down:[1,0]});function K(a,e){return`${a},${e}`}function I(a){const[e,n]=de[a.direction];return Array.from({length:a.answer.length},(i,t)=>({row:a.row+t*e,col:a.col+t*n,letter:a.answer[t]}))}function ce(a){const e=Array.from({length:a.rows},()=>Array.from({length:a.cols},()=>null));for(const n of a.entries)for(const i of I(n))!e[i.row]||e[i.row][i.col]===void 0||(e[i.row][i.col]===null&&(e[i.row][i.col]={entries:[]}),e[i.row][i.col].entries.push({number:n.number,letter:i.letter}));return e}function le(a,e){return I(a).every(n=>(e[K(n.row,n.col)]??"").toUpperCase()===n.letter)}function da(a,e){return a.entries.map(n=>({number:n.number,direction:n.direction,correct:le(n,e)}))}function ue(a,e){return(a.specialCells??[]).slice().sort((n,i)=>n.order-i.order).map(n=>e[K(n.row,n.col)]??"")}function ke(a,e,n){const i=ue(a,e).join("");return n===a.secretCode&&i===a.secretCode}const B=Object.freeze({hintLimit:3,scoring:Object.freeze({crosswordCorrect:100,evidenceFound:50,codeSolved:150,analysisCorrect:200,verdictCorrect:300,hintPenalty:50,wrongAnswerPenalty:20})});function pe(a,e,n){const i=a.entries.map(t=>{const s=e.find(k=>k.number===t.number);return`
      <button class="clue-row ${n?s!=null&&s.correct?"ok":"bad":""}" data-clue="${t.number}" type="button">
        <span class="clue-number">${t.number}.</span>
        <span class="clue-text">${l(t.clue)} <em>(${t.answer.length})</em></span>
      </button>`});return`
    <aside class="panel clue-panel">
      <span class="eyebrow">ARSIP PETUNJUK</span>
      <h2>Daftar soal</h2>
      <div class="clue-group"><h3>Mendatar</h3>${i.filter((t,s)=>a.entries[s].direction==="across").join("")}</div>
      <div class="clue-group"><h3>Menurun</h3>${i.filter((t,s)=>a.entries[s].direction==="down").join("")}</div>
    </aside>`}const be=/^[a-zA-Z]$/;function me(a,e,n,i){const t=e.crossword,s=ce(t),c=n.progress[e.id].crossword,k={...c.answers},g=new Set(c.revealed??[]);let w=c.hintsUsed??0,$=new Set(c.wrongEntries??[]),E=c.checked??!1,A=c.results??[],D=c.codeUnlocked??!1,H=c.codeAttempts??0,p={row:t.entries[0].row,col:t.entries[0].col,direction:t.entries[0].direction},P="";const N=(d={})=>{i({answers:{...k},revealed:[...g],hintsUsed:w,wrongEntries:[...$],checked:E,results:A,codeUnlocked:D,codeAttempts:H,...d})},z=d=>t.entries.find(r=>r.number===d),O=()=>t.entries.find(d=>I(d).some(u=>u.row===p.row&&u.col===p.col)&&d.direction===p.direction)??t.entries.find(d=>I(d).some(r=>r.row===p.row&&r.col===p.col)),ka=()=>{a.innerHTML=`
      <div class="crossword-layout">
        <section class="panel puzzle-panel">
          <div class="puzzle-toolbar">
            <div>
              <span class="eyebrow">MEJA TEKA-TEKI</span>
              <h2>Teka-teki Silang</h2>
            </div>
            <div class="toolbar-actions">
              <button class="btn btn-small" data-action="check" type="button">Cek jawaban</button>
              ${n.settings.showHints?`<button class="btn btn-small btn-ghost" data-action="hint" type="button" ${w>=B.hintLimit?"disabled":""}>
                Petunjuk (${B.hintLimit-w})
              </button>`:""}
            </div>
          </div>
          <p class="hint-line">Klik nomor petunjuk untuk memilih arah. Gunakan panah, Tab, dan Backspace untuk mengetik.</p>
          <div class="grid-scroll">
            <div class="xw-grid" style="--cols:${t.cols};--rows:${t.rows}" data-grid>
              ${pa()}
            </div>
          </div>
          <div class="code-panel" data-code-panel>
            <span class="eyebrow">KOTAK KHUSUS / KODE RAHASIA</span>
            <p>${l(t.secretCodeInstruction)}</p>
            <div class="code-slots">
              ${t.specialCells.slice().sort((d,r)=>d.order-r.order).map((d,r)=>`
                  <input class="code-slot" data-code-index="${r}" maxlength="1" inputmode="latin"
                    aria-label="Huruf kode ${d.order}" autocomplete="off" />`).join("")}
              <button class="btn" data-action="unlock" type="button">Buka dokumen</button>
            </div>
            <p class="feedback ${D?"is-ok":"is-bad"}" data-code-feedback>
              ${D?"Akses diberikan. Dokumen tersita telah dibuka.":l(P)}
            </p>
          </div>
        </section>
        ${pe(t,A,E)}
      </div>`,va(),L()},pa=()=>{const d=[];for(let r=0;r<t.rows;r+=1)for(let u=0;u<t.cols;u+=1){const m=s[r][u];if(!m){d.push('<div class="xw-cell is-blocked" aria-hidden="true"></div>');continue}const v=m.entries.filter(h=>{const x=z(h.number);return x.row===r&&x.col===u}).map(h=>h.number),f=t.specialCells.find(h=>h.row===r&&h.col===u);d.push(`
          <button class="xw-cell ${f?"is-special":""}" type="button"
            data-row="${r}" data-col="${u}" tabindex="-1" aria-label="Sel baris ${r+1} kolom ${u+1}">
            ${v.map(h=>`<span class="cell-number" data-number="${h}">${h}</span>`).join("")}
            ${f?`<span class="cell-order">${f.order}</span>`:""}
            <span class="cell-letter"></span>
          </button>`)}return d.join("")},ba=(d,r)=>b(`[data-row="${d}"][data-col="${r}"]`,a),L=()=>{R(".xw-cell:not(.is-blocked)",a).forEach(d=>{const r=Number(d.dataset.row),u=Number(d.dataset.col),m=K(r,u),v=k[m]??"";b(".cell-letter",d).textContent=v,d.classList.toggle("is-active",r===p.row&&u===p.col),d.classList.toggle("is-filled",!!v),d.classList.toggle("is-revealed",g.has(m)),d.tabIndex=r===p.row&&u===p.col?0:-1;const f=s[r][u].entries.map(h=>h.letter);d.classList.remove("is-correct","is-wrong"),E&&d.classList.add(f.every(h=>v===h)?"is-correct":"is-wrong")}),R("[data-clue]",a).forEach(d=>{var r;d.classList.toggle("is-selected",d.dataset.clue===String((r=O())==null?void 0:r.number))})},ea=()=>{var d;(d=ba(p.row,p.col))==null||d.focus({preventScroll:!0})},U=(d,r)=>{var u;return(u=s[d])!=null&&u[r]?(p.row=d,p.col=r,L(),ea(),!0):!1},q=(d,r)=>{let u=p.row+d,m=p.col+r;for(;u>=0&&u<t.rows&&m>=0&&m<t.cols;){if(s[u][m])return U(u,m);u+=d,m+=r}return!1},ma=d=>{const r=K(p.row,p.col);k[r]=d.toUpperCase(),E&&(E=!1,A=[]),L(),N();const u=O();if(u){const m=I(u),v=m.findIndex(h=>h.row===p.row&&h.col===p.col),f=m[v+1];f&&U(f.row,f.col)}},ga=()=>{const d=K(p.row,p.col);delete k[d],E=!1,A=[],L(),N();const r=O();if(r){const u=I(r),m=u.findIndex(f=>f.row===p.row&&f.col===p.col),v=u[m-1];v&&U(v.row,v.col)}},G=d=>{p={row:d.row,col:d.col,direction:d.direction},L(),ea()},ha=()=>{A=da(t,k),A.filter(d=>!d.correct).forEach(d=>$.add(d.number)),E=!0,P=A.every(d=>d.correct)?"Semua jawaban benar. Kotak khusus siap dibaca.":"Sebagian jawaban masih salah. Periksa sel yang ditandai.",L(),N(),b("[data-code-feedback]",a).textContent=P},fa=()=>{if(!n.settings.showHints||w>=B.hintLimit)return;const d=t.entries.find(m=>{var v;return(v=A.find(f=>f.number===m.number))!=null&&v.correct?!1:I(m).some(f=>k[K(f.row,f.col)]!==f.letter)});if(!d)return;const r=I(d).find(m=>k[K(m.row,m.col)]!==m.letter),u=K(r.row,r.col);k[u]=r.letter,g.add(u),w+=1,E=!1,A=[],G(d),L(),N()},ya=()=>{const d=R(".code-slot",a).map(r=>r.value.toUpperCase()).join("");ke(t,k,d)?(D=!0,P="Akses diberikan. Dokumen tersita telah dibuka.",N({codeUnlocked:!0,completedAt:new Date().toISOString()}),L(),b("[data-code-feedback]",a).textContent=P,b("[data-code-feedback]",a).classList.add("is-ok")):(H+=1,P="Kode tidak cocok. Pastikan kotak khusus sudah terisi benar.",N(),b("[data-code-feedback]",a).textContent=P,b("[data-code-feedback]",a).classList.remove("is-ok"))},va=()=>{const d=b("[data-grid]",a);d.addEventListener("click",r=>{const u=r.target.closest("[data-number]");if(u){const h=z(Number(u.dataset.number));h&&G(h);return}const m=r.target.closest(".xw-cell:not(.is-blocked)");if(!m)return;const v=Number(m.dataset.row),f=Number(m.dataset.col);if(v===p.row&&f===p.col){const h=O(),x=s[v][f].entries.find(wa=>wa.number!==(h==null?void 0:h.number));x&&G(z(x.number))}else{U(v,f);const h=O();h&&h.direction!==p.direction&&(p.direction=h.direction,L())}}),d.addEventListener("keydown",r=>{be.test(r.key)?(r.preventDefault(),ma(r.key)):r.key==="Backspace"||r.key==="Delete"?(r.preventDefault(),ga()):r.key==="ArrowRight"?(r.preventDefault(),p.direction="across",q(0,1)):r.key==="ArrowLeft"?(r.preventDefault(),p.direction="across",q(0,-1)):r.key==="ArrowDown"?(r.preventDefault(),p.direction="down",q(1,0)):r.key==="ArrowUp"?(r.preventDefault(),p.direction="down",q(-1,0)):r.key==="Tab"&&(r.preventDefault(),r.shiftKey?na(-1):na(1))}),R("[data-clue]",a).forEach(r=>{r.addEventListener("click",()=>G(z(Number(r.dataset.clue))))}),R("[data-action]",a).forEach(r=>{r.addEventListener("click",()=>{r.dataset.action==="check"&&ha(),r.dataset.action==="hint"&&fa(),r.dataset.action==="unlock"&&ya()})}),R(".code-slot",a).forEach((r,u,m)=>{r.addEventListener("input",()=>{r.value=r.value.replace(/[^a-zA-Z]/g,"").toUpperCase().slice(0,1),r.value&&u<m.length-1&&m[u+1].focus()}),r.addEventListener("keydown",v=>{v.key==="Backspace"&&!r.value&&u>0&&m[u-1].focus()})})},na=d=>{const r=O();if(!r)return;const u=I(r),m=u.findIndex(f=>f.row===p.row&&f.col===p.col),v=u[m+d];v&&U(v.row,v.col)};ka()}function ge(a){const e=a.progress[o.id],n=e.crossword.codeUnlocked,i=F(o,e);return C({kicker:`${o.code} // TAHAP 2 // CROSSWORD + SECRET CODE`,title:"Ruang teka-teki",subtitle:"Jawaban yang benar mengisi kotak khusus dan membuka dokumen tersita.",active:"TAHAP 2",wide:!0,body:`
      <div data-crossword-root></div>
      <div class="page-actions">
        <button class="btn btn-ghost" data-action="back" type="button">Kembali ke penyelidikan</button>
        <span class="status-note" data-code-status>${ca(n,i)}</span>
        <button class="btn btn-primary" data-action="next" type="button" ${n?"":"disabled"}>${i?"Lanjut ke papan bukti":"Kumpulkan berkas"}</button>
      </div>`})}function ca(a,e){return a?e?"Semua berkas sudah terkumpul.":"Dokumen tersita sudah dibuka. Kumpulkan berkasnya di ruang penyelidikan.":"Kode rahasia belum dibuka."}function he(a,e){var i;const n=b('[data-action="next"]',a);return(i=b('[data-action="back"]',a))==null||i.addEventListener("click",()=>y("investigation")),n==null||n.addEventListener("click",()=>{const t=j().progress[o.id],s=F(o,t);y(s?"board":"investigation")}),me(b("[data-crossword-root]",a),o,e,t=>{T(c=>(Object.assign(c.progress[o.id].crossword,t),c));const s=b("[data-code-status]",a);if(t.codeUnlocked!==void 0){const c=j().progress[o.id],k=F(o,c);s.textContent=ca(t.codeUnlocked,k),n.disabled=!t.codeUnlocked,n.textContent=k?"Lanjut ke papan bukti":"Kumpulkan berkas"}})}const fe=Object.freeze(Object.defineProperty({__proto__:null,bind:he,render:ge},Symbol.toStringTag,{value:"Module"}));function ye(a,e,n,i){const t=i&&e===a.classification,s=i&&e!==a.classification;return`
    <article class="evidence-card ${n?"is-locked":""} ${t?"is-correct":""} ${s?"is-wrong":""}"
      data-evidence="${a.id}">
      <div class="evidence-head">
        <span class="evidence-label">${l(a.label)}</span>
        <span class="evidence-type">${l(a.type)}</span>
      </div>
      <h3>${l(a.title)}</h3>
      ${n?'<p class="locked-note">Terkunci. Masukkan kode rahasia dari kotak khusus TTS untuk membuka dokumen ini.</p>':`<p class="evidence-body">${l(a.body)}</p>`}
      ${i?`<div class="evidence-note"><strong>${t?"Tepat":`Seharusnya: ${ve(a.classification)}`}</strong> — ${l(a.note)}</div>`:n?"":`<div class="classify-row" role="group" aria-label="Klasifikasi ${l(a.title)}">
                ${aa.map(c=>`
                  <button class="chip ${e===c.id?"is-selected":""}" type="button"
                    data-classify="${a.id}" data-value="${c.id}" title="${l(c.description)}">
                    ${l(c.label)}
                  </button>`).join("")}
              </div>`}
    </article>`}function ve(a){var e;return((e=aa.find(n=>n.id===a))==null?void 0:e.label)??a}function we(a){const e=a.progress[o.id];return C({kicker:`${o.code} // TAHAP 4 // EVIDENCE ANALYSIS`,title:"Papan bukti",subtitle:"Analisis bukti: hubungkan berkas yang terkumpul dan bedakan fakta, opini, dugaan, serta informasi yang tidak relevan.",active:"TAHAP 4",wide:!0,body:`
      <section class="panel analysis-intro">
        <span class="eyebrow">FASE EVIDENCE ANALYSIS</span>
        <h2>Analisis kasus</h2>
        <p>Setiap berkas yang dikumpulkan harus diklasifikasikan. Klasifikasi yang tepat membuka jalan menuju vonis akhir.</p>
      </section>
      <section class="panel legend">
        <span class="eyebrow">PETUNJUK KLASIFIKASI</span>
        <div class="legend-grid">
          ${aa.map(n=>`
            <div><strong>${l(n.label)}</strong><span>${l(n.description)}</span></div>`).join("")}
        </div>
      </section>
      <div class="evidence-grid" data-evidence-grid>${X(a)}</div>
      <div class="submit-bar">
        <span data-board-status>${Q(e)}</span>
        <div class="page-actions">
          <button class="btn btn-ghost" data-action="back" type="button">Kembali ke TTS</button>
          <button class="btn btn-primary" data-action="submit" type="button">Kirim klasifikasi</button>
          <button class="btn btn-primary" data-action="next" type="button" ${e.evidence.submitted?"":"disabled"}>Berikan vonis akhir</button>
        </div>
      </div>`})}function Q(a){if(a.evidence.submitted)return`Analisis selesai: ${a.evidence.correctCount}/${o.evidence.length} tepat.`;const e=Object.keys(a.evidence.classification).length,n=new Set(a.evidence.found??[]).size;return`${e}/${o.evidence.length} berkas dianalisis · ${n}/${o.evidence.length} berkas terkumpul.`}function X(a){const e=a.progress[o.id];return o.evidence.map(n=>{const i=!!n.lockedByCode&&!e.crossword.codeUnlocked;return ye(n,e.evidence.classification[n.id],i,e.evidence.submitted)}).join("")}function $e(a){var t,s;const e=b("[data-evidence-grid]",a),n=b("[data-board-status]",a),i=b('[data-action="next"]',a);M(e,"[data-classify]","click",(c,k)=>{T(w=>{const $=w.progress[o.id];return $.evidence.submitted||($.evidence.classification[k.dataset.classify]=k.dataset.value),w});const g={progress:{[o.id]:ta()}};e.innerHTML=X(g),n.textContent=Q(g.progress[o.id])}),(t=b('[data-action="submit"]',a))==null||t.addEventListener("click",()=>{T(k=>{const g=k.progress[o.id],w=F(o,g)&&o.evidence.every($=>!!g.evidence.classification[$.id]);return g.evidence.correctCount=o.evidence.filter($=>g.evidence.classification[$.id]===$.classification).length,g.evidence.wrongCount=o.evidence.length-g.evidence.correctCount,g.evidence.submitted=w,k});const c=ta();e.innerHTML=X({progress:{[o.id]:c}}),n.textContent=c.evidence.submitted?Q(c):"Kumpulkan semua berkas dan lengkapi klasifikasi sebelum mengirim.",i.disabled=!c.evidence.submitted}),(s=b('[data-action="back"]',a))==null||s.addEventListener("click",()=>y("crossword")),i==null||i.addEventListener("click",()=>y("verdict"))}function ta(){return j().progress[o.id]}const Ae=Object.freeze(Object.defineProperty({__proto__:null,bind:$e,render:we},Symbol.toStringTag,{value:"Module"}));function Se(a){const e=a.progress[o.id],n=e.verdict.submitted,{verdict:i}=o,t=i.material;return C({kicker:`${o.code} // TAHAP 5 // FINAL VERDICT`,title:"Vonis akhir",subtitle:i.instruction,active:"TAHAP 5",wide:!0,body:`
      <div class="verdict-layout">
        <section class="panel verdict-questions">
          ${i.questions.map((s,c)=>`
            <article class="question" data-question="${s.id}">
              <span class="eyebrow">PERTANYAAN ${c+1}</span>
              <h2>${l(s.question)}</h2>
              <div class="options" role="group" aria-label="${l(s.question)}">
                ${s.options.map((k,g)=>`
                    <button class="option ${e.verdict.answers[s.id]===g?"is-selected":""} ${n&&g===s.correct?"is-correct":""} ${n&&e.verdict.answers[s.id]===g&&g!==s.correct?"is-wrong":""}" type="button" data-answer="${s.id}" data-index="${g}" ${n?"disabled":""}>
                      <span class="option-key">${String.fromCharCode(65+g)}</span>
                      <span>${l(k)}</span>
                    </button>`).join("")}
              </div>
              ${n?`<p class="answer-note">${l(s.explanation)}</p>`:""}
            </article>`).join("")}
          <div class="page-actions">
            <button class="btn btn-ghost" data-action="back" type="button">Kembali ke papan bukti</button>
            ${n?"":'<button class="btn btn-primary" data-action="submit" type="button">Kirim vonis</button>'}
            ${n?'<button class="btn btn-primary" data-action="next" type="button">Lihat hasil</button>':""}
          </div>
          <p class="feedback is-bad" data-error hidden></p>
        </section>
        <aside class="panel material-panel ${n?"is-visible":""}">
          <span class="eyebrow">PEMBAHASAN MATERI PPKn</span>
          <h2>${l(t.title)}</h2>
          ${n?`${t.paragraphs.map(s=>`<p>${l(s)}</p>`).join("")}
                 <h3>Catatan pembuktian</h3>
                 <ul>${t.points.map(s=>`<li>${l(s)}</li>`).join("")}</ul>`:'<p class="locked-note">Pembahasan terbuka setelah vonis dikirim.</p>'}
        </aside>
      </div>`})}function Ee(a){var e,n,i;M(a,"[data-answer]","click",(t,s)=>{T(c=>{const k=c.progress[o.id];return k.verdict.submitted||(k.verdict.answers[s.dataset.answer]=Number(s.dataset.index)),c}),Te(a,s)}),(e=b('[data-action="submit"]',a))==null||e.addEventListener("click",()=>{const s=j().progress[o.id];if(!o.verdict.questions.every(k=>s.verdict.answers[k.id]!==void 0)){const k=b("[data-error]",a);k.textContent="Jawab keempat pertanyaan terlebih dahulu.",k.hidden=!1;return}T(k=>{const g=k.progress[o.id];return g.verdict.correctCount=o.verdict.questions.filter(w=>g.verdict.answers[w.id]===w.correct).length,g.verdict.wrongCount=o.verdict.questions.length-g.verdict.correctCount,g.verdict.submitted=!0,k}),y("verdict")}),(n=b('[data-action="next"]',a))==null||n.addEventListener("click",()=>y("result")),(i=b('[data-action="back"]',a))==null||i.addEventListener("click",()=>y("board"))}function Te(a,e){e.closest(".options").querySelectorAll(".option").forEach(i=>i.classList.remove("is-selected")),e.classList.add("is-selected")}const je=Object.freeze(Object.defineProperty({__proto__:null,bind:Ee,render:Se},Symbol.toStringTag,{value:"Module"})),S=B.scoring;function Ce(a){return a.crossword.entries.length*S.crosswordCorrect+a.evidence.length*S.evidenceFound+S.codeSolved+S.analysisCorrect+a.verdict.questions.length*S.verdictCorrect}function Pe(a,e){var H;const n=e.crossword,i=e.evidence,t=e.verdict,c=((H=n.results)!=null&&H.length?n.results:da(a.crossword,n.answers??{})).filter(p=>p.correct).length,k=new Set(i.found??[]).size,g=i.submitted&&i.correctCount===a.evidence.length,w=t.correctCount??0,$=(n.wrongEntries??[]).length+(i.wrongCount??0)+(t.wrongCount??0)+(n.codeAttempts??0),E=n.hintsUsed??0,A=[{label:"Jawaban TTS benar",detail:`${c}/${a.crossword.entries.length} jawaban benar`,value:c*S.crosswordCorrect},{label:"Menemukan bukti",detail:`${k}/${a.evidence.length} berkas ditemukan`,value:k*S.evidenceFound},{label:"Memecahkan kode rahasia",detail:n.codeUnlocked?"berhasil dibuka":"belum dibuka",value:n.codeUnlocked?S.codeSolved:0},{label:"Analisis kasus benar",detail:g?"semua klasifikasi tepat":"analisis belum tepat",value:g?S.analysisCorrect:0},{label:"Final verdict benar",detail:`${w}/${a.verdict.questions.length} pertanyaan benar`,value:w*S.verdictCorrect},{label:"Menggunakan petunjuk",detail:`${E} petunjuk`,value:-E*S.hintPenalty},{label:"Jawaban salah",detail:`${$} jawaban salah`,value:-$*S.wrongAnswerPenalty}],D=Math.max(0,A.reduce((p,P)=>p+P.value,0));return{breakdown:A,total:D,maxScore:Ce(a)}}function la(a,e){const n=a/e;return n>=.85?"Penyelidik Teladan":n>=.65?"Penyelidik Andal":n>=.4?"Penyelidik Pemula":"Perlu Meninjau Kembali Berkas"}function Le(a){return`
    <table class="score-table">
      <thead><tr><th>Komponen</th><th>Keterangan</th><th>Nilai</th></tr></thead>
      <tbody>
        ${a.breakdown.map(e=>`
          <tr><td>${l(e.label)}</td><td>${l(e.detail)}</td><td class="${e.value<0?"is-negative":""}">${e.value>0?"+":""}${e.value}</td></tr>`).join("")}
      </tbody>
      <tfoot><tr><td colspan="2">Total</td><td>${a.total}</td></tr></tfoot>
    </table>`}function ua(a){const e=new Date(a);return Number.isNaN(e.getTime())?"-":new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(e)}function Ie(a){const n=a.progress[o.id].score??Re(a);return C({kicker:`${o.code} // LAPORAN HASIL`,title:"Hasil penyelidikan",subtitle:`Penyelidik: ${a.nickname||"Tanpa nama"}`,active:Ke(n.total,n.maxScore),body:`
      <section class="panel result-hero">
        <div>
          <span class="eyebrow">SKOR AKHIR</span>
          <p class="score-number">${n.total}<span> / ${n.maxScore}</span></p>
          <p>${l(la(n.total,n.maxScore))}</p>
        </div>
        ${V("KASUS DITUTUP",n.total/n.maxScore>=.65?"is-ok":"")}
      </section>
      <section class="panel">
        <span class="eyebrow">RINCIAN PENILAIAN</span>
        <h2>Perhitungan skor</h2>
        ${Le(n)}
      </section>
      <div class="page-actions">
        <button class="btn btn-primary" data-action="leaderboard" type="button">Lihat papan peringkat</button>
        <button class="btn" data-action="replay" type="button">Ulangi kasus ini</button>
        <button class="btn btn-ghost" data-action="home" type="button">Kembali ke beranda</button>
      </div>`})}function Ke(a,e){return a/e>=.65?"BERKAS SELESAI":"DITINJAU ULANG"}function Re(a){const e=a.progress[o.id],n=Pe(o,e),i={id:`${o.id}-${Date.now()}`,caseId:o.id,caseTitle:o.title,nickname:a.nickname||"Tanpa nama",score:n.total,maxScore:n.maxScore,grade:la(n.total,n.maxScore),date:new Date().toISOString()};return T(t=>(t.progress[o.id].score=n,t.progress[o.id].completedAt=i.date,t.leaderboard.push(i),t.leaderboard.sort((s,c)=>c.score-s.score||new Date(s.date)-new Date(c.date)),t.leaderboard=t.leaderboard.slice(0,20),t.history.push(i),t)),n}function De(){var a,e,n;(a=b('[data-action="leaderboard"]'))==null||a.addEventListener("click",()=>y("leaderboard")),(e=b('[data-action="home"]'))==null||e.addEventListener("click",()=>y("home")),(n=b('[data-action="replay"]'))==null||n.addEventListener("click",()=>{Ca(o.id),y("investigation")})}function Ne(){return j().history.at(-1)}function Oe(a){return ua(a)}const Me=Object.freeze(Object.defineProperty({__proto__:null,bind:De,formatEntryDate:Oe,lastEntry:Ne,render:Ie},Symbol.toStringTag,{value:"Module"}));function He(a){const e=a.leaderboard;return C({kicker:"ARSIP LOKAL // DISIMPAN DI PERANGKAT",title:"Papan peringkat",subtitle:"Hanya 10 skor terbaik yang ditampilkan. Tidak ada sinkronisasi akun atau server.",active:"LOCAL ONLY",body:`
      <section class="panel">
        <div class="dossier-head">
          <h2>Rekaman penyelidik</h2>
          ${V(`${e.length} ENTRI`)}
        </div>
        ${e.length===0?'<p class="empty-state">Belum ada skor. Selesaikan Case 001 untuk mengisi papan ini.</p>':`<div class="table-scroll"><table class="score-table leaderboard-table">
                <thead><tr><th>#</th><th>Penyelidik</th><th>Kasus</th><th>Nilai</th><th>Tanggal</th></tr></thead>
                <tbody>
                  ${e.slice(0,10).map((n,i)=>`
                    <tr>
                      <td>${i+1}</td>
                      <td>${l(n.nickname)}</td>
                      <td>${l(n.caseTitle)}</td>
                      <td><strong>${n.score}</strong> / ${n.maxScore}</td>
                      <td>${l(ua(n.date))}</td>
                    </tr>`).join("")}
                </tbody>
              </table></div>`}
      </section>
      <div class="page-actions">
        <button class="btn btn-primary" data-action="play" type="button">Mainkan Case 001</button>
        <button class="btn btn-ghost" data-action="home" type="button">Kembali</button>
      </div>`})}function Ue(){var a,e;(a=b('[data-action="play"]'))==null||a.addEventListener("click",()=>y("cases")),(e=b('[data-action="home"]'))==null||e.addEventListener("click",()=>y("home"))}const xe=Object.freeze(Object.defineProperty({__proto__:null,bind:Ue,render:He},Symbol.toStringTag,{value:"Module"}));function Be(a){const e=a.settings;return C({kicker:"PENGATURAN LOKAL",title:"Pengaturan",subtitle:"Semua pilihan disimpan pada browser ini.",active:"PREFERENCES",body:`
      <section class="panel settings-panel">
        <label class="setting-row">
          <span><strong>Tampilkan petunjuk</strong><small>Menampilkan ${B.hintLimit} petunjuk terbatas di ruang TTS.</small></span>
          <input type="checkbox" data-setting="showHints" ${e.showHints?"checked":""} />
        </label>
        <label class="setting-row">
          <span><strong>Kurangi animasi</strong><small>Mematikan efek visual berlebih.</small></span>
          <input type="checkbox" data-setting="reducedMotion" ${e.reducedMotion?"checked":""} />
        </label>
        <div class="danger-zone">
          <div><strong>Hapus seluruh data lokal</strong><small>Nickname, progres, riwayat, skor, dan pengaturan akan dihapus.</small></div>
          <button class="btn btn-danger" data-action="reset" type="button">Hapus data</button>
        </div>
        <p class="feedback is-ok" data-status hidden></p>
      </section>
      <div class="page-actions"><button class="btn btn-ghost" data-action="back" type="button">Kembali</button></div>`})}function _e(a){var e,n;a.querySelectorAll("[data-setting]").forEach(i=>{i.addEventListener("change",()=>{T(t=>(t.settings[i.dataset.setting]=i.checked,t)),document.body.classList.toggle("reduced-motion",j().settings.reducedMotion),ia(a,"Pengaturan tersimpan.")})}),(e=b('[data-action="reset"]',a))==null||e.addEventListener("click",()=>{ja(),ia(a,"Data lokal dihapus. Nickname perlu diisi ulang.")}),(n=b('[data-action="back"]',a))==null||n.addEventListener("click",()=>y("home"))}function ia(a,e){const n=b("[data-status]",a);n.textContent=e,n.hidden=!1}const Ve=Object.freeze(Object.defineProperty({__proto__:null,bind:_e,render:Be},Symbol.toStringTag,{value:"Module"}));function Fe(a,e){return`
    <nav class="topbar">
      <button class="brand" data-route="home" type="button">
        <span class="brand-mark">CF</span>
        <span><strong>CIVIC FILES</strong><small>THE LAST EVIDENCE</small></span>
      </button>
      <div class="topnav">
        ${e.map(n=>`<button class="nav-link" data-nav="${n.path}" data-route="${n.path}" type="button">${n.label}</button>`).join("")}
      </div>
      <div class="topbar-user">
        <span>${a.nickname?`Penyelidik: <strong>${l(a.nickname)}</strong>`:"Penyelidik tamu"}</span>
      </div>
    </nav>`}const W={home:Da,name:Ma,cases:Za,investigation:oe,crossword:fe,board:Ae,verdict:je,result:Me,leaderboard:xe,settings:Ve},ze=[{path:"home",label:"Beranda"},{path:"cases",label:"Kasus"},{path:"leaderboard",label:"Peringkat"},{path:"settings",label:"Pengaturan"}];let J=null;function qe(a,e){if(a==="home"||a==="name"||a==="leaderboard"||a==="settings")return!0;if(!e.nickname)return!1;const n=e.progress["case-001"];return a==="cases"||a==="investigation"?!0:a==="crossword"?n.introViewed:a==="board"?ee(o,n):a==="verdict"?n.evidence.submitted:a==="result"?n.verdict.submitted:!1}function Ge(a){return`
    <div class="app-shell">
      ${Fe(a,ze)}
      <main id="page-root"></main>
      <footer class="footer">Civic Files v1.0 · Data tersimpan lokal · Konten PPKn SMA</footer>
    </div>`}function Je(){var s,c;const{path:a}=Y();if(!W[a]){y("home");return}const e=j();if(!qe(a,e)){const k=a==="result"||a==="verdict"?"board":a==="board"&&e.progress[o.id].crossword.codeUnlocked?"investigation":"cases";y(k);return}J&&J(),J=null;const n=document.getElementById("app");n.innerHTML=Ge(e);const i=document.getElementById("page-root");i.innerHTML=W[a].render(e);const t=(c=(s=W[a]).bind)==null?void 0:c.call(s,i,e);typeof t=="function"&&(J=t),document.body.classList.toggle("reduced-motion",e.settings.reducedMotion),Ia(a),window.scrollTo({top:0,behavior:"auto"})}M(document,"[data-route]","click",(a,e)=>y(e.dataset.route));Pa(Je);La();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/civic-files/sw.js").catch(()=>{})});
