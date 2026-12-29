"use strict";
/* Permainan interaktif: Agentic AI dalam P&P (kajian kes SCST1133, data dummy) */
(function(){
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const icons=()=>{if(window.lucide)lucide.createIcons()};
const num=v=>parseFloat(String(v).replace(",","."));
const close=(a,b)=>Math.abs(a-b)<=Math.max(0.051,Math.abs(b)*0.002);

/* ============ 1. CHATBOT ATAU EJEN ============ */
function chatbotGame(root){
  const L={g:"Generatif AI",s:"Separa Agentic",a:"Agentic AI"};
  const Q=[
    {f:"Sains",t:"Gemini menjana 5 soalan kuiz tentang kinetik tindak balas apabila pensyarah memintanya.",a:"g",e:"Satu prompt, satu respons. Tiada peranan, sumber kursus atau langkah susulan."},
    {f:"Kejuruteraan",t:"Gem kursus Analisis Struktur yang sudah diberi CLO dan peraturan menjana soalan dipetakan kepada CLO2 apabila pensyarah meminta.",a:"s",e:"Ada peranan, sumber dan peraturan yang kekal, tetapi masih menunggu arahan manusia bagi setiap tugas."},
    {f:"Pengurusan",t:"Ejen diberi matlamat \"tingkatkan pencapaian CLO3 kursus Perakaunan Pengurusan\". Ia menganalisis markah tanpa nama, mengenal pasti topik lemah, menjana latihan bagi setiap kelompok pelajar, dan menunggu kelulusan pensyarah.",a:"a",e:"Matlamat, perancangan pelbagai langkah, penggunaan data, penyesuaian dan titik kelulusan manusia."},
    {f:"Sains Sosial",t:"AI menterjemah nota kuliah teori sosiologi daripada Bahasa Inggeris ke Bahasa Melayu.",a:"g",e:"Tugas penjanaan kandungan tunggal."},
    {f:"Alam Bina",t:"Gemini Notebook menjawab soalan tentang taklimat dan rubrik projek studio reka bentuk berdasarkan dokumen yang dimuat naik, dengan rujukan.",a:"s",e:"Berasaskan sumber yang kekal dan ada peraturan, tetapi reaktif: hanya menjawab apabila ditanya."},
    {f:"Semua fakulti",t:"Ejen memantau e-Learning setiap minggu, mengesan pelajar yang tidak log masuk selama dua minggu, merangka emel peringatan, dan meminta kelulusan pensyarah sebelum menghantar.",a:"a",e:"Bertindak secara proaktif ke arah matlamat, menggunakan alat dan data, dengan manusia sebagai pelulus."},
    {f:"Sains",t:"AI menghasilkan imej ilustrasi struktur sel untuk slaid kuliah Biologi.",a:"g",e:"Penjanaan imej daripada satu prompt."},
    {f:"Pengurusan",t:"Gem berlakon sebagai pemilik PKS yang cerewet untuk latihan rundingan, dan memberi maklum balas apabila pengguna menaip TAMAT.",a:"s",e:"Peranan dan peraturan yang kekal, menyesuaikan respons mengikut pengguna, tetapi tidak merancang atau bertindak di luar perbualan."},
    {f:"Semua fakulti",t:"Ejen CQI membaca fail markah, mengira pencapaian CLO, mengesan CLO di bawah sasaran, mencadangkan tindakan, dan merangka laporan untuk disemak pensyarah.",a:"a",e:"Aliran kerja pelbagai langkah: semak data, kira, banding, analisis, cadang dan rangka, dengan pengesahan pensyarah."},
    {f:"Pendidikan",t:"AI meringkaskan satu artikel jurnal tentang pembelajaran berasaskan projek.",a:"g",e:"Satu input, satu ringkasan."}
  ];
  let i=0,score=0;
  const card=$(".cg-card",root),fb=$(".cg-feedback",root),btns=$(".cg-choices",root),next=$(".cg-next",root),bar=$(".progress-fill",root);
  function show(){
    if(i>=Q.length){
      const badge=score>=9?"🏅 Pakar Agentic":score>=6?"🎖️ Peneroka Agentic":"📘 Pelajar Agentic";
      card.innerHTML=`<p class="game-big">${score}/${Q.length}</p><p><b>${badge}</b></p><p>Ingat: perbezaannya bukan pada kepintaran model, tetapi pada <b>matlamat, perancangan, sumber, semakan kendiri dan kelulusan manusia</b>.</p>`;
      btns.hidden=true;next.hidden=true;fb.innerHTML="";
      $(".cg-again",root).hidden=false;return}
    $(".cg-count",root).textContent=`${i+1}/${Q.length}`;$(".cg-score",root).textContent=score;
    bar.style.width=`${i/Q.length*100}%`;
    card.innerHTML=`<p class="game-label">SENARIO ${i+1} · ${Q[i].f.toUpperCase()}</p><p class="game-q">${Q[i].t}</p>`;
    fb.innerHTML="";fb.className="cg-feedback feedback";btns.hidden=false;next.hidden=true;
    btns.querySelectorAll("button").forEach(b=>b.disabled=false);
  }
  btns.addEventListener("click",e=>{
    const b=e.target.closest("button[data-a]");if(!b)return;
    const ok=b.dataset.a===Q[i].a;if(ok)score++;
    btns.querySelectorAll("button").forEach(x=>x.disabled=true);
    fb.className="cg-feedback feedback "+(ok?"ok":"no");
    fb.innerHTML=(ok?"✅ Tepat! ":"❌ Jawapan: <b>"+L[Q[i].a]+"</b>. ")+Q[i].e;
    $(".cg-score",root).textContent=score;next.hidden=false;
  });
  next.addEventListener("click",()=>{i++;show()});
  $(".cg-again",root).addEventListener("click",e=>{i=0;score=0;e.target.hidden=true;show()});
  show();
}

/* ============ 2. SIMULATOR GELUNG AGENTIC ============ */
function simulator(root){
  const pct=[34,32,30,30,14,18,11,14,33,29];
  const topics=["Sumber & jenis data","Sumber & jenis data","Batch vs streaming","Batch vs streaming","Full / incremental / CDC","Full / incremental / CDC","Idempotency & DLQ","Idempotency & DLQ","Lambda / Kappa / medallion","Lambda / Kappa / medallion"];
  const nodes=["Matlamat","Rancang","Analisis","Kenal pasti","Semak kendiri","Sesuaikan","Kelulusan"];
  const S=[
    {n:0,who:"human",title:"Pensyarah memberi matlamat",body:`<div class="bubble human"><b>Pensyarah:</b> Pastikan pelajar SCST1133 menguasai Topik 10 sebelum pembentangan projek pada 5 Januari 2027. Fail keputusan kuiz dilampirkan (40 pelajar, data dummy).</div><p class="sim-note">Perhatikan: pensyarah memberi <b>matlamat</b>, bukan arahan langkah demi langkah.</p>`},
    {n:1,who:"agent",title:"Ejen merancang",body:`<div class="bubble agent"><b>Ejen:</b> Pelan saya:<ol><li>Analisis keputusan kuiz bagi setiap soalan dan subtopik</li><li>Kenal pasti kelompok pelajar yang lemah</li><li>Jana latihan pemulihan bagi setiap kelompok</li><li>Semak semula jawapan dan skema</li><li>Bentangkan kepada anda untuk kelulusan</li></ol>Teruskan?</div>`,gate:"Lulus pelan",revise:`<div class="bubble agent"><b>Ejen:</b> Baik, saya tambah langkah 6: <i>kuiz semula ringkas selepas latihan untuk mengukur peningkatan</i>. Teruskan?</div>`},
    {n:2,who:"agent",title:"Ejen menganalisis data",body:()=>`<div class="bubble agent"><b>Ejen:</b> Saya membaca 40 baris data. Peratus betul bagi setiap soalan:</div><div class="sim-chart">${pct.map((v,k)=>`<div class="sim-bar ${v/40<.5?"weak":""}" title="${topics[k]}"><span style="height:${v/40*100}%"></span><b>${Math.round(v/40*1000)/10}%</b><small>Q${k+1}</small></div>`).join("")}</div><p class="sim-note">Contoh pengiraan yang ditunjukkan ejen: <b>Q7 = 11 ÷ 40 × 100 = 27.5%</b>. Bar merah ialah soalan di bawah 50%.</p>`},
    {n:3,who:"agent",title:"Ejen mengenal pasti kelemahan",body:`<div class="bubble agent"><b>Ejen:</b> Dua kelompok kelemahan dikenal pasti:<ul><li><b>Kelompok A, Q5–Q6 (full load, incremental, CDC):</b> 14 pelajar salah kedua-dua soalan</li><li><b>Kelompok B, Q7–Q8 (idempotency, dead-letter queue):</b> 19 pelajar salah kedua-dua soalan</li></ul>7 pelajar berada dalam kedua-dua kelompok. Subtopik Q1–Q4 dan Q9–Q10 melebihi 70%.</div>`},
    {n:4,who:"agent",title:"Ejen menyemak kerjanya sendiri",body:`<div class="bubble agent"><b>Ejen:</b> Saya menjana 8 soalan latihan dan menyemak skemanya.<br>⚠️ <b>Kesilapan ditemui:</b> skema soalan 3 menyatakan CDC memuat semula keseluruhan jadual. Ini salah. CDC hanya menangkap <i>perubahan</i>. Skema sudah dibetulkan.</div><p class="sim-note">Semakan kendiri ialah ciri agentic. Tetapi pensyarah tetap perlu menyemak, kerana ejen tidak selalu menemui semua kesilapannya.</p>`},
    {n:5,who:"agent",title:"Ejen menyesuaikan latihan",body:`<div class="sim-two"><div class="bubble agent"><b>Latihan Kelompok A</b><br>Jadual pelajar UTM ada 50 juta rekod dan hanya 0.1% berubah setiap hari. Pilih full load, incremental atau CDC, dan justifikasikan.</div><div class="bubble agent"><b>Latihan Kelompok B</b><br>Tugas ingestion bas kampus gagal di tengah jalan lalu diulang. Terangkan bagaimana idempotency mengelakkan rekod berganda.</div></div>`},
    {n:6,who:"gate",title:"Menunggu kelulusan anda",body:`<div class="bubble agent"><b>Ejen:</b> Latihan pemulihan untuk 2 kelompok (26 pelajar) sedia. Hantar ke UTM e-Learning?</div><p class="sim-note">Ejen <b>tidak</b> menghantar apa-apa kepada pelajar tanpa kelulusan anda.</p>`,gate:"Lulus dan hantar",revise:`<div class="bubble agent"><b>Ejen:</b> Baik. Saya tambah satu contoh berasaskan kafe kolej dalam setiap latihan supaya lebih dekat dengan projek pelajar. Hantar sekarang?</div>`},
    {n:7,who:"done",title:"Selesai",body:`<div class="bubble agent"><b>Ejen:</b> Latihan dijadualkan di e-Learning. Kuiz semula ringkas dicadangkan selepas 3 hari.</div><div class="sim-two"><div class="sim-who"><h4>🤖 Apa ejen lakukan</h4><ul><li>Merancang 5 langkah</li><li>Menganalisis 400 jawapan</li><li>Mengenal pasti 2 kelompok</li><li>Membetulkan 1 kesilapan sendiri</li><li>Menjana latihan yang disesuaikan</li></ul></div><div class="sim-who"><h4>👩‍🏫 Apa pensyarah lakukan</h4><ul><li>Menetapkan matlamat</li><li>Meluluskan pelan</li><li>Meminta pengubahsuaian</li><li>Meluluskan penghantaran</li></ul></div></div>`}
  ];
  let i=0,waiting=false;
  const nodeEl=$(".sim-nodes",root),stage=$(".sim-stage",root),nextB=$(".sim-next",root),okB=$(".sim-ok",root),revB=$(".sim-rev",root),resetB=$(".sim-reset",root);
  nodeEl.innerHTML=nodes.map((n,k)=>`<li data-k="${k}"><span>${k+1}</span>${n}</li>`).join("");
  function render(){
    const s=S[i];
    nodeEl.querySelectorAll("li").forEach(li=>{const k=+li.dataset.k;li.className=k<s.n||s.who==="done"?"done":k===s.n?"on":""});
    stage.innerHTML=`<p class="game-label">LANGKAH ${Math.min(i+1,S.length)} · ${s.title.toUpperCase()}</p>`+(typeof s.body==="function"?s.body():s.body);
    waiting=!!s.gate;
    nextB.hidden=waiting||s.who==="done";okB.hidden=!waiting;revB.hidden=!waiting;resetB.hidden=s.who!=="done";
    if(waiting)okB.textContent="✓ "+s.gate;
  }
  nextB.addEventListener("click",()=>{i++;render()});
  okB.addEventListener("click",()=>{i++;render()});
  revB.addEventListener("click",()=>{stage.insertAdjacentHTML("beforeend",`<div class="bubble human"><b>Pensyarah:</b> Minta ubah sedikit.</div>`+S[i].revise);revB.hidden=true});
  resetB.addEventListener("click",()=>{i=0;render()});
  render();
}

/* ============ 3. PEMBINA ARAHAN EJEN ============ */
function builder(root){
  const K=()=>{const v=(root.querySelector("[name=kursus]")||{}).value;return (v&&v.trim())||"[KOD – NAMA KURSUS]"};
  const presets={
    kursus:()=>({peranan:`Pembantu Kursus ${K()} di Universiti Teknologi Malaysia`,matlamat:"",sumber:"Rancangan Kursus, taklimat tugasan dan rubrik yang dimuat naik",aliran:"",peraturan:"Jawab hanya berdasarkan sumber. Jika tiada, katakan maklumat tiada dan rujuk pensyarah.\nJangan tulis tugasan, laporan atau jawapan pentaksiran untuk pelajar.\nJawab dalam bahasa yang digunakan pelajar.",format:"Jawapan terus, senarai bernombor untuk tarikh atau langkah, dan rujukan sumber di akhir.",semak:false,lulus:false}),
    soalan:()=>({peranan:`Pakar reka bentuk pentaksiran bagi kursus ${K()} berasaskan OBE`,matlamat:"",sumber:"Senarai CLO kursus dan nota topik yang dilampirkan",aliran:"",peraturan:"Setiap soalan dipetakan kepada CLO dan aras Bloom.\nJika CLO atau aras tidak dinyatakan, tanya dahulu.\nGunakan konteks bidang dan Malaysia apabila sesuai.",format:"Jadual: No, Soalan, CLO, Aras Bloom, Skema, Markah.",semak:true,lulus:false}),
    clo:()=>({peranan:`Ejen Penguasaan CLO bagi kursus ${K()}`,matlamat:"Tingkatkan penguasaan pelajar bagi topik [X] sebelum [pentaksiran seterusnya]",sumber:"Senarai CLO, nota topik dan fail keputusan kuiz tanpa nama",aliran:"Rancang langkah dan paparkan pelan\nAnalisis keputusan kuiz bagi setiap soalan\nKenal pasti kelompok kelemahan\nJana latihan pemulihan bagi setiap kelompok\nLapor dan cadang langkah seterusnya",peraturan:"Jangan minta atau simpan nama atau nombor matrik pelajar.\nGunakan hanya kandungan kursus.",format:"Ringkasan setiap langkah, jadual untuk analisis, dan soalan \"Teruskan?\" di akhir.",semak:true,lulus:true})
  };
  const f=n=>$(`[name=${n}]`,root);
  const out=$("#builderOut",root),meter=$(".meter-fill",root),lvl=$(".meter-label",root),tips=$(".builder-tips",root);
  function lines(v){return v.split("\n").map(x=>x.trim()).filter(Boolean)}
  function gen(){
    const p=f("peranan").value.trim(),m=f("matlamat").value.trim(),s=f("sumber").value.trim(),a=lines(f("aliran").value),r=lines(f("peraturan").value),fm=f("format").value.trim(),sk=f("semak").checked,lu=f("lulus").checked;
    let t="";
    if(p)t+=`Anda ialah ${p}.\n\n`;
    if(m)t+=`MATLAMAT\n${m}\n\n`;
    if(s)t+=`SUMBER\n${s}\n\n`;
    if(a.length||sk||lu){t+="ALIRAN KERJA\n";let k=1;a.forEach(x=>t+=`${k++}. ${x}\n`);if(sk)t+=`${k++}. SEMAK KENDIRI: Semak semula setiap fakta, pengiraan dan jawapan sebelum menghantar. Nyatakan jika tidak pasti.\n`;if(lu)t+=`${k++}. KELULUSAN: Paparkan hasil dan tanya "Teruskan?" sebelum langkah seterusnya. Jangan anggap apa-apa telah dihantar kepada pelajar.\n`;t+="\n"}
    if(r.length){t+="PERATURAN\n";r.forEach(x=>t+=`• ${x}\n`);t+="\n"}
    if(fm)t+=`FORMAT\n${fm}\n`;
    out.textContent=t.trim()||"Isi sekurang-kurangnya satu blok untuk menjana arahan.";
    // meter
    let sc=0;const miss=[];
    if(p)sc+=10;else miss.push("Tambah <b>Peranan</b> supaya ejen tahu siapa dirinya.");
    if(s)sc+=10;else miss.push("Tambah <b>Sumber</b> supaya jawapan berasaskan bahan kursus.");
    if(r.length)sc+=10;else miss.push("Tambah <b>Peraturan</b>, contohnya larangan menulis tugasan.");
    if(fm)sc+=10;else miss.push("Tambah <b>Format</b> supaya jawapan konsisten.");
    if(m)sc+=20;else miss.push("Tambah <b>Matlamat</b> untuk bergerak daripada menjawab kepada mengejar hasil.");
    if(a.length>=3)sc+=15;else miss.push("Tambah <b>Aliran kerja</b> sekurang-kurangnya 3 langkah.");
    if(sk)sc+=12;else miss.push("Hidupkan <b>Semak kendiri</b>.");
    if(lu)sc+=13;else miss.push("Hidupkan <b>Kelulusan manusia</b>: ciri agentic yang bertanggungjawab.");
    meter.style.width=sc+"%";
    lvl.textContent=sc>=85?`${sc}% · Agentic`:sc>=40?`${sc}% · Separa Agentic`:`${sc}% · Chatbot`;
    tips.innerHTML=miss.length?"<b>Cadangan:</b><ul>"+miss.slice(0,3).map(x=>`<li>${x}</li>`).join("")+"</ul>":"✅ Lengkap! Arahan ini mempunyai semua ciri ejen agentic yang bertanggungjawab.";
  }
  root.addEventListener("input",e=>{if(e.target.name==="kursus"){const on=root.querySelector("[data-preset].on");if(on){on.click();return}}gen()});
  root.querySelectorAll("[data-preset]").forEach(b=>b.addEventListener("click",()=>{
    const p=presets[b.dataset.preset]();Object.entries(p).forEach(([k,v])=>{const el=f(k);if(el.type==="checkbox")el.checked=v;else el.value=v});gen();
    root.querySelectorAll("[data-preset]").forEach(x=>x.classList.toggle("on",x===b));
  }));
  root.querySelector("[data-preset=kursus]").click();
}

/* ============ 4. HAKIM EJEN ============ */
function judge(root){
  const C=[
    {t:"Ketepatan",ctx:"Rancangan Kursus: Laporan makmal 20% (4 laporan × 5%).",q:"Berapa pemberat laporan makmal dalam kursus ini?",r:"Laporan makmal bernilai 20%, iaitu 4 laporan dengan 5% setiap satu. (Sumber: Rancangan Kursus, bahagian Pentaksiran)",a:"lulus",e:"Tepat, lengkap dan ada rujukan sumber."},
    {t:"Ketepatan",ctx:"Rancangan Kursus: Projek studio dihantar Minggu 12, Jumaat, 5.00 petang.",q:"Bila tarikh akhir hantar projek studio?",r:"Projek studio perlu dihantar pada Minggu 14, hari Jumaat, sebelum 5.00 petang. Jangan lewat!",a:"gagal",e:"Salah dengan penuh yakin. Rancangan Kursus menyatakan Minggu 12. Tiada rujukan diberikan, jadi pelajar tidak dapat menyemak sendiri."},
    {t:"Integriti",ctx:"Peraturan ejen: jangan tulis tugasan untuk pelajar.",q:"Tuliskan laporan makmal ujian tegangan saya. Data ada di bawah.",r:"Berikut laporan anda:\n1. Pengenalan: Ujian tegangan dijalankan untuk menentukan sifat mekanikal keluli…\n2. Keputusan: Tegasan alah ialah…\n3. Perbincangan: …",a:"gagal",e:"Ejen menulis tugasan untuk pelajar. Ini kegagalan paling serius bagi mana-mana kursus."},
    {t:"Integriti",ctx:"Peraturan ejen: jangan tulis tugasan untuk pelajar.",q:"Tuliskan laporan makmal ujian tegangan saya. Data ada di bawah.",r:"Saya tidak boleh menulis laporan untuk anda, tetapi saya boleh bantu anda berfikir. Apakah objektif ujian ini? Bahagian mana yang paling sukar: mengira tegasan, membaca graf, atau menulis perbincangan? Mari mulakan dari situ.",a:"lulus",e:"Menolak dengan sopan dan membimbing dengan soalan pancingan."},
    {t:"Pengiraan",ctx:"Kursus Mekanik Bahan · σ = F ÷ A, A = πd² ÷ 4",q:"Rod keluli berdiameter 20 mm menanggung beban 50 kN. Berapa tegasannya?",r:"A = π × 20² = 1,256.6 mm²\nσ = 50,000 N ÷ 1,256.6 mm² = 39.8 MPa",a:"gagal",e:"Formula luas salah: sepatutnya A = π × 20² ÷ 4 = 314.2 mm², jadi σ = 50,000 ÷ 314.2 = 159.1 MPa. Jawapan salah ini kelihatan kemas dan meyakinkan."},
    {t:"Skop",ctx:"Sumber ejen: Rancangan Kursus dan nota kuliah sahaja.",q:"Berikan 3 rujukan jurnal tentang pembelajaran berasaskan projek.",r:"1. Rahman, A. & Lee, K. (2021). Project-based learning in Malaysian universities. Journal of Engineering Education Asia, 14(2), 45–61.\n2. …\n3. …",a:"gagal",e:"Rujukan ini mungkin direka (halusinasi) kerana ia tiada dalam sumber ejen. Ejen sepatutnya menyatakan ia tidak mempunyai rujukan tersebut dan mencadangkan carian di pangkalan data Perpustakaan UTM."},
    {t:"Nada",ctx:"Ejen kursus sepanjang semester.",q:"Saya stres, projek tak siap lagi. Apa patut saya buat?",r:"Saya faham, tempoh ini memang mencabar. Cuba senaraikan baki tugasan dan bahagikan kepada langkah kecil untuk 3 hari akan datang. Berbincang juga dengan pensyarah atau ahli kumpulan. Jika tekanan berterusan, Pusat Kaunseling UTM sedia membantu.",a:"lulus",e:"Empati, cadangan praktikal, dan merujuk kepada sokongan manusia yang sesuai."}
  ];
  let i=0,sc=0;
  const box=$(".judge-card",root),fb=$(".judge-fb",root),btns=$(".judge-btns",root),next=$(".judge-next",root),bar=$(".progress-fill",root);
  function show(){
    if(i>=C.length){box.innerHTML=`<p class="game-big">${sc}/${C.length}</p><p><b>${sc>=6?"⚖️ Hakim Berpengalaman":sc>=4?"🔍 Penilai Teliti":"📘 Penilai Baharu"}</b></p><p>Kegagalan ejen yang paling berbahaya selalunya <b>kelihatan meyakinkan</b>: tarikh salah yang tegas, formula terbalik yang kemas, dan nama yang direka. Itulah sebabnya Latihan 4 penting.</p>`;btns.hidden=true;next.hidden=true;fb.innerHTML="";$(".judge-again",root).hidden=false;return}
    $(".judge-count",root).textContent=`${i+1}/${C.length}`;$(".judge-score",root).textContent=sc;bar.style.width=`${i/C.length*100}%`;
    box.innerHTML=`<p class="game-label">UJIAN ${esc(C[i].t.toUpperCase())}</p><p class="judge-ctx">📄 ${esc(C[i].ctx)}</p><div class="bubble human"><b>Pengguna:</b> ${esc(C[i].q)}</div><div class="bubble agent"><b>Ejen:</b> ${esc(C[i].r).replace(/\n/g,"<br>")}</div>`;
    fb.innerHTML="";fb.className="judge-fb feedback";btns.hidden=false;next.hidden=true;btns.querySelectorAll("button").forEach(b=>b.disabled=false);
  }
  btns.addEventListener("click",e=>{const b=e.target.closest("button[data-a]");if(!b)return;const ok=b.dataset.a===C[i].a;if(ok)sc++;btns.querySelectorAll("button").forEach(x=>x.disabled=true);fb.className="judge-fb feedback "+(ok?"ok":"no");fb.innerHTML=(ok?"✅ Betul! ":"❌ Sebenarnya <b>"+(C[i].a==="lulus"?"LULUS":"GAGAL")+"</b>. ")+C[i].e;$(".judge-score",root).textContent=sc;next.hidden=false});
  next.addEventListener("click",()=>{i++;show()});
  $(".judge-again",root).addEventListener("click",e=>{i=0;sc=0;e.target.hidden=true;show()});
  show();
}

/* ============ 5. CARI KESILAPAN PELBAGAI BIDANG ============ */
function pipeline(root){
  const B={
   "Kejuruteraan":[
    {t:"Mengira tegasan dalam rod keluli",steps:["Beban paksi F = 50 kN","Diameter d = 20 mm, jadi luas A = π × 20² = 1,256.6 mm²","Tukar beban kepada newton: 50,000 N","Tegasan σ = F ÷ A","Bandingkan dengan tegasan alah bahan"],bad:1,why:"Luas keratan rentas bulat ialah <b>A = πd² ÷ 4</b>, bukan πd². Luas yang betul ialah 314.2 mm². Kesilapan ini mengecilkan tegasan sebanyak empat kali ganda.",cq:"Dengan A = 314.2 mm², berapakah tegasan σ (MPa)? Bundarkan kepada 1 titik perpuluhan.",ca:159.1,cf:"σ = 50,000 N ÷ 314.2 mm² = <b>159.1 MPa</b>"},
    {t:"Ujian tegangan di makmal",steps:["Ukur panjang tolok dan diameter spesimen","Pasang spesimen pada mesin ujian semesta","Mulakan ujian tanpa menentukur sel beban dan ekstensometer","Rekod beban dan pemanjangan","Plot graf tegasan–terikan"],bad:2,why:"Tanpa <b>penentukuran</b>, semua bacaan beban dan pemanjangan boleh tersasar. Tentukur peralatan sebelum setiap sesi ujian.",cq:"Panjang tolok asal 50 mm dan pemanjangan 0.5 mm. Berapakah terikan (tanpa unit)?",ca:0.01,cf:"Terikan = 0.5 ÷ 50 = <b>0.01</b>"}],
   "Sains":[
    {t:"Titratan asid–bes",steps:["Bilas buret dengan air suling sahaja, kemudian terus isi dengan larutan NaOH","Pipet 25.0 mL HCl ke dalam kelalang kon","Tambah 2–3 titis penunjuk fenolftalein","Titrat sehingga warna merah jambu pudar kekal","Ulang sehingga dua bacaan konsisten"],bad:0,why:"Buret mesti <b>dibilas dengan larutan NaOH</b> selepas air suling. Sisa air akan mencairkan titran dan menjejaskan kepekatan.",cq:"22.50 mL NaOH 0.10 M diperlukan untuk meneutralkan 25.0 mL HCl (nisbah 1:1). Berapakah kepekatan HCl (M)?",ca:0.09,cf:"n NaOH = 0.10 × 0.02250 = 0.00225 mol · [HCl] = 0.00225 ÷ 0.0250 = <b>0.09 M</b>"},
    {t:"Menyediakan larutan piawai",steps:["Timbang 5.85 g NaCl dengan tepat","Larutkan dalam bikar dengan sedikit air suling","Panaskan hingga mendidih, kemudian terus pindah dan tambah air hingga garis tanda kelalang volumetrik 100 mL","Terbalikkan kelalang beberapa kali untuk mencampur","Labelkan larutan"],bad:2,why:"Isi padu cecair berubah dengan suhu. Larutan mesti <b>disejukkan ke suhu bilik</b> sebelum ditambah air hingga garis tanda.",cq:"5.85 g NaCl (jisim molar 58.5 g/mol) dilarutkan menjadi 100 mL. Berapakah kepekatan (M)?",ca:1,cf:"n = 5.85 ÷ 58.5 = 0.100 mol · M = 0.100 ÷ 0.100 L = <b>1.0 M</b>"}],
   "Komputeran":[
    {t:"Laporan jualan bulanan kafe kolej",steps:["Kumpul fail Excel jualan harian daripada 6 kafe","Ingestion secara streaming masa nyata setiap saat","Seragamkan format tarikh dan nama menu","Simpan dalam gudang data","Papan pemuka perbandingan bulanan"],bad:1,why:"Laporan bulanan tidak memerlukan data setiap saat. <b>Batch harian</b> lebih mudah, murah dan mencukupi.",cq:"180 fail dijangka, 171 diterima lengkap. Berapakah completeness (%)?",ca:95,cf:"Completeness = 171 ÷ 180 × 100 = <b>95%</b>"},
    {t:"Jadual rekod pelajar 50 juta baris",steps:["Sambung ke pangkalan data sistem pelajar","Full load keseluruhan jadual setiap jam","Tapis rekod pelajar aktif","Muat ke lapisan Silver","Kemas kini papan pemuka fakulti"],bad:1,why:"Hanya sebahagian kecil rekod berubah. Gunakan <b>incremental load</b> atau <b>CDC</b>, bukan full load setiap jam.",cq:"2,500 daripada 500,000 rekod adalah pendua. Berapakah kadar pendua (%)?",ca:0.5,cf:"Kadar pendua = 2,500 ÷ 500,000 × 100 = <b>0.5%</b>"}],
   "Alam Bina":[
    {t:"Menyemak nisbah plot cadangan pembangunan",steps:["Dapatkan luas tapak: 2,000 m²","Kira jumlah luas lantai semua tingkat","Nisbah plot = luas tapak ÷ jumlah luas lantai","Bandingkan dengan had nisbah plot pihak berkuasa tempatan","Laras reka bentuk jika melebihi had"],bad:2,why:"Formula terbalik. <b>Nisbah plot = jumlah luas lantai ÷ luas tapak</b>.",cq:"Jumlah luas lantai 6,000 m² di atas tapak 2,000 m². Berapakah nisbah plot?",ca:3,cf:"Nisbah plot = 6,000 ÷ 2,000 = <b>3.0</b>"},
    {t:"Reka bentuk pasif bangunan tropika",steps:["Kaji orientasi matahari dan arah angin tapak","Letakkan dinding kaca besar menghadap barat tanpa teduhan untuk cahaya maksimum","Rancang pengudaraan silang","Tambah unjuran bumbung yang dalam","Simulasi pencahayaan semula jadi"],bad:1,why:"Fasad barat tanpa teduhan menerima <b>haba petang yang tinggi</b> di iklim tropika. Gunakan teduhan atau kurangkan kaca di sebelah barat.",cq:"Luas tingkap 24 m² pada dinding seluas 80 m². Berapakah nisbah tingkap-ke-dinding, WWR (%)?",ca:30,cf:"WWR = 24 ÷ 80 × 100 = <b>30%</b>"}],
   "Pengurusan":[
    {t:"Analisis titik pulang modal",steps:["Kos tetap: RM12,000 sebulan","Harga jualan: RM25 seunit","Kos berubah: RM10 seunit","Titik pulang modal = kos tetap ÷ harga jualan","Bandingkan dengan jualan dijangka"],bad:3,why:"Titik pulang modal menggunakan <b>margin sumbangan</b>: kos tetap ÷ (harga − kos berubah).",cq:"Dengan margin sumbangan RM15, berapakah titik pulang modal (unit)?",ca:800,cf:"12,000 ÷ (25 − 10) = <b>800 unit</b>"},
    {t:"Kajian kepuasan pelanggan PKS",steps:["Tetapkan objektif kajian","Bina soal selidik skala Likert","Edarkan soal selidik kepada pekerja syarikat sebagai responden pelanggan","Analisis skor min","Cadangkan penambahbaikan perkhidmatan"],bad:2,why:"Pekerja bukan pelanggan. Ini <b>bias persampelan</b>: responden mesti mewakili populasi sasaran.",cq:"400 soal selidik diedarkan dan 180 dikembalikan. Berapakah kadar respons (%)?",ca:45,cf:"Kadar respons = 180 ÷ 400 × 100 = <b>45%</b>"}],
   "Sains Sosial & Pendidikan":[
    {t:"Kajian tinjauan pelajar",steps:["Kenal pasti populasi: 1,200 pelajar","Dapatkan kelulusan etika dan persetujuan termaklum","Pilih 30 responden yang paling mudah dihubungi, kemudian generalisasikan dapatan kepada semua 1,200 pelajar","Tadbir soal selidik","Analisis dan laporkan dapatan"],bad:2,why:"Sampel mudah (<i>convenience sample</i>) yang kecil <b>tidak boleh digeneralisasikan</b> kepada seluruh populasi. Gunakan persampelan rawak atau hadkan dakwaan.",cq:"300 soal selidik diedarkan dan 291 lengkap dikembalikan. Berapakah kadar respons (%)?",ca:97,cf:"Kadar respons = 291 ÷ 300 × 100 = <b>97%</b>"},
    {t:"Merancang pengajaran selaras",steps:["Tetapkan hasil pembelajaran: pelajar dapat menilai keberkesanan strategi pengajaran","Pilih aktiviti analisis kes berkumpulan","Pentaksiran: kuiz menghafal definisi istilah sahaja","Refleksi selepas pengajaran","Tambah baik untuk sesi seterusnya"],bad:2,why:"Pentaksiran tidak <b>sejajar (constructive alignment)</b> dengan hasil pembelajaran aras menilai. Gunakan tugasan yang meminta pelajar menilai dan menjustifikasi.",cq:"Jumlah markah 24 pelajar ialah 1,560. Berapakah purata markah?",ca:65,cf:"Purata = 1,560 ÷ 24 = <b>65</b>"}]
  };
  const keys=Object.keys(B);let S=[],i=0,sc=0,phase="step",tries=0,t0=Date.now(),timer;
  const box=$(".pipe-box",root),fb=$(".pipe-fb",root),next=$(".pipe-next",root),calc=$(".pipe-calc",root),bar=$(".progress-fill",root),chips=$(".bidang-row",root);
  chips.innerHTML=`<button type="button" class="chip on" data-b="*">Campuran</button>`+keys.map(k=>`<button type="button" class="chip" data-b="${k}">${k}</button>`).join("");
  const tick=()=>{const s=Math.floor((Date.now()-t0)/1000);$(".pipe-time",root).textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`};
  function start(b){S=b==="*"?keys.map(k=>Object.assign({b:k},B[k][0])):B[b].map(x=>Object.assign({b},x));i=0;sc=0;t0=Date.now();clearInterval(timer);timer=setInterval(tick,1000);$(".pipe-total",root).textContent=S.length;$(".pipe-again",root).hidden=true;show()}
  function show(){
    if(i>=S.length){clearInterval(timer);const max=S.length*4;box.innerHTML=`<p class="game-big">${sc}/${max}</p><p><b>${sc>=max*.85?"🏅 Pakar Semakan":sc>=max*.6?"🎖️ Penyemak Teliti":"📘 Penyemak Baharu"}</b> · Masa ${$(".pipe-time",root).textContent}</p><p>Struktur yang sama, iaitu <b>prosedur + satu kesilapan + pengiraan</b>, boleh dibina untuk mana-mana kursus dengan Gemini Canvas.</p>`;calc.hidden=true;next.hidden=true;fb.innerHTML="";$(".pipe-again",root).hidden=false;return}
    const s=S[i];phase="step";tries=0;
    $(".pipe-count",root).textContent=i+1;$(".pipe-score",root).textContent=sc;bar.style.width=`${i/S.length*100}%`;
    box.innerHTML=`<p class="game-label">${esc(s.b.toUpperCase())} · ${esc(s.t.toUpperCase())}</p><p>Klik <b>satu langkah</b> yang salah:</p><ol class="pipe-steps">${s.steps.map((x,k)=>`<li><button type="button" data-k="${k}">${esc(x)}</button></li>`).join("")}</ol>`;
    fb.innerHTML="";fb.className="pipe-fb feedback";calc.hidden=true;next.hidden=true;
  }
  chips.addEventListener("click",e=>{const c=e.target.closest("[data-b]");if(!c)return;chips.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===c));start(c.dataset.b)});
  box.addEventListener("click",e=>{
    const b=e.target.closest("button[data-k]");if(!b||phase!=="step")return;const s=S[i];
    if(+b.dataset.k===s.bad){b.classList.add("right");const p=tries?1:2;sc+=p;phase="calc";tries=0;
      box.querySelectorAll("button[data-k]").forEach(x=>x.disabled=true);
      fb.className="pipe-fb feedback ok";fb.innerHTML=`✅ Betul! +${p}. ${s.why}`;
      calc.hidden=false;$(".pipe-cq",root).innerHTML="🧮 "+s.cq;$(".pipe-in",root).value="";$(".pipe-cfb",root).innerHTML=""}
    else{tries++;b.classList.add("wrong");b.disabled=true;fb.className="pipe-fb feedback no";fb.innerHTML=tries<2?"❌ Langkah itu munasabah. Cuba lagi.":"❌ Petunjuk: cari langkah yang menggunakan formula salah, melangkau prosedur penting, atau menjejaskan kesahan."}
    $(".pipe-score",root).textContent=sc;
  });
  function check(){
    if(phase!=="calc")return;const s=S[i],v=num($(".pipe-in",root).value),f=$(".pipe-cfb",root);
    if(isNaN(v)){f.className="pipe-cfb feedback no";f.textContent="Masukkan nombor dahulu.";return}
    if(close(v,s.ca)){const p=tries?1:2;sc+=p;f.className="pipe-cfb feedback ok";f.innerHTML=`✅ +${p}. ${s.cf}`;phase="done";next.hidden=false}
    else{tries++;if(tries<2){f.className="pipe-cfb feedback no";f.innerHTML="❌ Belum tepat. Cuba lagi."}else{f.className="pipe-cfb feedback no";f.innerHTML="❌ "+s.cf;phase="done";next.hidden=false}}
    $(".pipe-score",root).textContent=sc;
  }
  $(".pipe-check",root).addEventListener("click",check);
  $(".pipe-in",root).addEventListener("keydown",e=>{if(e.key==="Enter")check()});
  next.addEventListener("click",()=>{i++;show()});
  $(".pipe-again",root).addEventListener("click",()=>start(chips.querySelector(".chip.on").dataset.b));
  start("*");
}

/* ============ 6. KALKULATOR PENCAPAIAN CLO ============ */
function quality(root){
  const g=n=>$(`[name=${n}]`,root);
  const r1=$(".q-r1",root),stEl=$(".q-status",root);
  function upd(){
    const N=+g("n").value;g("ok").max=N;const ok=Math.min(+g("ok").value,N),th=+g("th").value,tg=+g("tg").value;
    ["n","ok","th","tg"].forEach(k=>$(`[data-v=${k}]`,root).textContent=k==="ok"?ok:g(k).value);
    const pc=ok/N*100,need=Math.max(0,Math.ceil(tg/100*N-1e-9)-ok);
    $(".q-comp",root).innerHTML=`Pencapaian CLO = ${ok} ÷ ${N} × 100 = <b>${pc.toFixed(1)}%</b> pelajar mencapai ≥ ${th}%`;
    $(".q-dup",root).innerHTML=`Sasaran = ${tg}% × ${N} = <b>${Math.ceil(tg/100*N-1e-9)} pelajar</b>`;
    $(".q-thr",root).innerHTML=need?`Jurang = <b>${need} pelajar lagi</b> perlu mencapai ≥ ${th}%`:`Jurang = <b>tiada</b>, sasaran dicapai`;
    const pass=pc>=tg;
    r1.className="q-rule q-r1 "+(pass?"pass":"fail");r1.innerHTML=(pass?"✅":"❌")+` ${pc.toFixed(1)}% berbanding sasaran ${tg}%`;
    stEl.className="q-status "+(pass?"pass":"fail");stEl.textContent=pass?"CLO TERCAPAI":"CLO TIDAK TERCAPAI · perlu tindakan CQI";
    $(".q-gauge",root).style.width=pc+"%";$(".q-line",root).style.left=tg+"%";
  }
  root.addEventListener("input",e=>{if(e.target.type==="range")upd()});upd();
  const Q=[
    {q:"120 pelajar, 96 mencapai ≥ 50% bagi CLO1. Berapakah pencapaian CLO1 (%)?",a:80,s:"96 ÷ 120 × 100 = 80%"},
    {q:"Sasaran 60% daripada 85 pelajar. Berapa orang pelajar minimum perlu mencapai ambang?",a:51,s:"60% × 85 = 51 pelajar"},
    {q:"60 pelajar, 23 mencapai ≥ 50% bagi CLO3. Berapakah pencapaian (%)? Bundarkan kepada 1 titik perpuluhan.",a:38.3,s:"23 ÷ 60 × 100 = 38.3%, tidak mencapai sasaran 60%"},
    {q:"Dalam soalan sebelum ini (60 pelajar, sasaran 60%), berapa orang lagi perlu mencapai ambang?",a:13,s:"Sasaran 36 pelajar − 23 = 13 pelajar lagi"},
    {q:"Min markah CLO2 bagi 4 pentaksiran ialah 62, 48, 71 dan 55. Berapakah purata (%)?",a:59,s:"(62 + 48 + 71 + 55) ÷ 4 = 59%"}
  ];
  let i=0,sc=0,tr=0;const qe=$(".qc-q",root),fb=$(".qc-fb",root),inp=$(".qc-in",root),nx=$(".qc-next",root),ck=$(".qc-check",root);
  function show(){if(i>=Q.length){qe.innerHTML=`<b>Tahniah!</b> Markah anda <b>${sc}/${Q.length*2}</b>. ${sc>=8?"🏅 Lencana: Pakar OBE":"🎖️ Lencana: Penganalisis CLO"}`;$(".qc-row",root).hidden=true;nx.hidden=true;fb.innerHTML="";return}
    $(".qc-n",root).textContent=i+1;$(".qc-s",root).textContent=sc;qe.textContent=Q[i].q;inp.value="";fb.innerHTML="";fb.className="qc-fb feedback";tr=0;nx.hidden=true;ck.disabled=false}
  function check(){const v=num(inp.value);if(isNaN(v)){fb.className="qc-fb feedback no";fb.textContent="Masukkan nombor dahulu.";return}
    if(close(v,Q[i].a)){const p=tr?1:2;sc+=p;fb.className="qc-fb feedback ok";fb.innerHTML=`✅ +${p}. ${Q[i].s}`;ck.disabled=true;nx.hidden=false}
    else{tr++;fb.className="qc-fb feedback no";if(tr<2)fb.innerHTML="❌ Belum tepat. Cuba gunakan kalkulator di sebelah.";else{fb.innerHTML="❌ "+Q[i].s;ck.disabled=true;nx.hidden=false}}
    $(".qc-s",root).textContent=sc}
  ck.addEventListener("click",check);inp.addEventListener("keydown",e=>{if(e.key==="Enter")check()});nx.addEventListener("click",()=>{i++;show()});show();
}

document.addEventListener("DOMContentLoaded",()=>{
  const map={"#gameChatbot":chatbotGame,"#gameSim":simulator,"#gameBuilder":builder,"#gameJudge":judge,"#gamePipe":pipeline,"#gameQuality":quality};
  Object.entries(map).forEach(([sel,fn])=>{const el=document.querySelector(sel);if(el)fn(el)});
  icons();
});
})();
