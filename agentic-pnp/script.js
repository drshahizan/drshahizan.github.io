"use strict";
document.addEventListener("DOMContentLoaded",()=>{
  if(window.lucide)lucide.createIcons();
  const root=document.documentElement,header=document.getElementById("siteHeader"),progress=document.getElementById("scrollProgress"),back=document.getElementById("backTop"),menu=document.getElementById("menuToggle"),nav=document.getElementById("navLinks"),theme=document.getElementById("themeToggle");

  // Tema terang / gelap
  let saved=null;try{saved=localStorage.getItem("pnp-theme")}catch(e){}
  if(saved)root.dataset.theme=saved;
  const icon=()=>{if(!theme)return;theme.innerHTML=`<i data-lucide="${root.dataset.theme==="dark"?"sun":"moon"}"></i>`;if(window.lucide)lucide.createIcons()};
  icon();
  theme?.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("pnp-theme",root.dataset.theme)}catch(e){}icon()});

  // Menu mudah alih
  menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
  nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

  // Bar kemajuan tatal dan butang ke atas
  const scroll=()=>{
    const top=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    header?.classList.toggle("compact",top>25);
    back?.classList.toggle("visible",top>500);
    if(progress)progress.style.width=`${max>0?top/max*100:0}%`;
  };
  scroll();
  addEventListener("scroll",scroll,{passive:true});
  back?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));

  // Animasi muncul
  const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.1});
  document.querySelectorAll(".reveal").forEach(e=>observer.observe(e));

  // Lightbox poster
  const lightbox=document.getElementById("posterLightbox"),open=document.getElementById("posterOpen"),close=document.getElementById("posterClose");
  const shut=()=>{if(lightbox){lightbox.hidden=true;document.body.style.overflow=""}};
  open?.addEventListener("click",()=>{lightbox.hidden=false;document.body.style.overflow="hidden";close.focus()});
  close?.addEventListener("click",shut);
  lightbox?.addEventListener("click",e=>{if(e.target===lightbox)shut()});
  addEventListener("keydown",e=>{if(e.key==="Escape")shut()});

  // Butang salin prompt
  document.addEventListener("click",async e=>{
    const btn=e.target.closest("[data-copy]");if(!btn)return;
    const src=document.getElementById(btn.dataset.copy);if(!src)return;
    const text=src.innerText.trim();
    try{await navigator.clipboard.writeText(text)}catch{const area=document.createElement("textarea");area.value=text;area.style.cssText="position:fixed;opacity:0";document.body.append(area);area.select();document.execCommand("copy");area.remove()}
    const label=btn.querySelector("span"),old=label?label.textContent:"";
    btn.classList.add("copied");if(label)label.textContent="Disalin ✓";
    setTimeout(()=>{btn.classList.remove("copied");if(label)label.textContent=old},1800);
  });

  // Senarai semak boleh ditanda
  document.querySelectorAll(".tick-list li").forEach(li=>li.addEventListener("click",()=>li.classList.toggle("done")));

  // Kiraan detik
  const cd=document.getElementById("countdown");
  if(cd){
    const target=new Date("2026-12-30T14:30:00+08:00").getTime(),pad=n=>String(n).padStart(2,"0");
    const tick=()=>{const d=target-Date.now();
      if(d<=0){cd.innerHTML='<p class="countdown-done">Sesi sedang berlangsung atau telah tamat. Terima kasih atas penyertaan anda!</p>';return}
      cd.querySelector("[data-d]").textContent=Math.floor(d/864e5);
      cd.querySelector("[data-h]").textContent=pad(Math.floor(d%864e5/36e5));
      cd.querySelector("[data-m]").textContent=pad(Math.floor(d%36e5/6e4));
      cd.querySelector("[data-s]").textContent=pad(Math.floor(d%6e4/1e3));
      setTimeout(tick,1000)};
    tick();
  }

  // Status menu aktif (laman disusun dalam folder: data-root & data-page pada <body>)
  const ROOT=document.body.dataset.root||"",page=document.body.dataset.page||"index.html";
  const rootURL=new URL(ROOT||"./",location.href),abs=p=>new URL(p,rootURL).href;
  const folder=page.includes("/")?page.split("/")[0]:"";
  const sectionFor=["latihan","permainan","panduan"].includes(folder)?folder+"/index.html":page;
  const navFor=folder==="latihan"?"latihan/index.html":folder==="panduan"?"panduan/index.html":page==="bengkel/tentatif.html"?page:(folder==="permainan"||folder==="sumber"||folder==="bengkel")?"sumber/index.html":page;
  nav?.querySelectorAll("a").forEach(a=>{
    const raw=a.getAttribute("href")||"";
    const active=!raw.includes("#")&&a.href===abs(navFor);
    a.classList.toggle("active",active);
    if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });

  // Breadcrumb
  const pageNames=window.PAGES||{};
  if(page!=="index.html"&&page!=="404.html"&&pageNames[page]){
    const hero=document.querySelector("main > section:first-child");
    const group=sectionFor!==page?`<a href="${abs(sectionFor)}">${pageNames[sectionFor]}</a><span aria-hidden="true">›</span>`:"";
    const crumb=document.createElement("nav");
    crumb.className="breadcrumbs";crumb.setAttribute("aria-label","Breadcrumb");
    crumb.innerHTML=`<div class="container"><a href="${abs("index.html")}">Laman Utama</a><span aria-hidden="true">›</span>${group}<span aria-current="page">${pageNames[page]}</span></div>`;
    hero?.before(crumb);
  }

  // Carian laman
  const searchItems=Object.entries(pageNames).map(([url,title])=>({url:abs(url),title,terms:(title+" "+url.replaceAll("-"," ")).toLowerCase()}));
  const navActions=document.querySelector(".nav-actions");
  if(navActions){
    const sb=document.createElement("button");
    sb.className="icon-button site-search-button";sb.type="button";
    sb.setAttribute("aria-label","Cari dalam laman ini");sb.innerHTML='<i data-lucide="search"></i>';
    navActions.prepend(sb);
    const dialog=document.createElement("dialog");dialog.className="site-search-dialog";
    dialog.innerHTML='<form method="dialog" class="site-search-head"><label for="siteSearchInput">Cari dalam laman ini</label><button class="icon-button" value="cancel" aria-label="Tutup carian"><i data-lucide="x"></i></button></form><div class="site-search-field"><i data-lucide="search"></i><input id="siteSearchInput" type="search" placeholder="Cari aktiviti, alat dan prompt…" autocomplete="off"></div><div class="site-search-results"><p>Mula menaip untuk mencari halaman.</p></div>';
    document.body.append(dialog);
    const input=dialog.querySelector("input"),results=dialog.querySelector(".site-search-results");
    const render=()=>{const q=input.value.trim().toLowerCase();const m=q?searchItems.filter(x=>x.terms.includes(q)).slice(0,8):[];results.innerHTML=m.length?m.map(x=>`<a href="${x.url}"><span>${x.title}</span><i data-lucide="arrow-right"></i></a>`).join(""):(q?"<p>Tiada halaman sepadan.</p>":"<p>Mula menaip untuk mencari halaman.</p>");window.lucide?.createIcons()};
    sb.addEventListener("click",()=>{dialog.showModal();setTimeout(()=>input.focus(),20)});
    input.addEventListener("input",render);
  }
  // Tetapan laman (assets/js/tetapan.js)
  const T=window.TETAPAN||{};
  document.querySelectorAll("[data-cfg]").forEach(el=>{
    const v=(T[el.dataset.cfg]||"").trim();if(!v)return;
    const k=el.dataset.kind,lbl=el.dataset.label||v,a=document.createElement("a");
    if(k==="mailto"){a.href="mailto:"+v;a.textContent=v}else{a.href=v;a.target="_blank";a.rel="noopener";a.textContent=lbl}
    if(k==="button"){a.className="button";a.innerHTML='<i data-lucide="send"></i> '+lbl}
    el.replaceWith(a);
  });
  const KA=T.alat_kes||{};
  document.querySelectorAll("[data-kes-alat]").forEach(el=>{const v=(KA[el.dataset.kesAlat]||"").trim();if(v){el.textContent=v;el.classList.add("on")}});
  if(T.ga_id&&/^G-[A-Z0-9]+$/.test(T.ga_id)){
    const g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+T.ga_id;document.head.append(g);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",T.ga_id,{anonymize_ip:true});
  }

  // Jalur "Sesi Hari Ini" (berdasarkan jadual 30 Disember 2026)
  (function(){
    const J=window.JADUAL||[];if(!J.length)return;
    const q=new URLSearchParams(location.search).get("sesi");
    const t=q&&/^\d\d:\d\d$/.test(q)?new Date("2026-12-30T"+q+":00+08:00"):new Date();
    const D=s=>new Date("2026-12-30T"+s+":00+08:00");
    const start=D(J[0].a),end=D(J[J.length-1].b);
    let html="";
    const mula=`<a href="${abs("mula/index.html")}">Mula Di Sini</a>`;
    if(t>=new Date(start-90*60e3)&&t<start){html=`<b>Sesi bermula 2.30 petang</b> di Dewan Al-Ghazali. Sementara menunggu: ${mula}`}
    else if(t>=start&&t<end){
      const i=J.findIndex(x=>t>=D(x.a)&&t<D(x.b));if(i<0)return;const c=J[i],n=J[i+1];
      const f=s=>{const h=+s.slice(0,2);return (h>12?h-12:h)+"."+s.slice(3)};
      html=`<span class="sb-live">● KINI</span> <b>${c.t}</b> (${f(c.a)}–${f(c.b)}) <a href="${abs(c.u)}">Buka →</a>`+(n?` <span class="sb-next">Seterusnya: ${n.t} (${f(n.a)})</span>`:"")+` <span class="sb-next">· ${mula}</span>`;
    }
    else if(t>=end&&t-end<3*3600e3){html=`<b>Terima kasih kerana hadir.</b> Bahan untuk dibawa pulang: <a href="${abs("sumber/selepas-bengkel.html")}">Selepas Bengkel</a>`}
    if(!html)return;
    try{if(sessionStorage.getItem("sb-tutup")===String(Math.floor(t/600e3)))return}catch(e){}
    const bar=document.createElement("div");bar.className="session-bar";bar.setAttribute("role","status");
    bar.innerHTML=`<div class="container">${html}<button type="button" aria-label="Tutup jalur sesi">×</button></div>`;
    bar.querySelector("button").onclick=()=>{bar.remove();try{sessionStorage.setItem("sb-tutup",String(Math.floor(t/600e3)))}catch(e){}};
    document.body.append(bar);document.body.classList.add("has-sbar");
    bar.querySelector("button").addEventListener("click",()=>document.body.classList.remove("has-sbar"));
  })();

  // Butang "Saya tersekat"
  {
    const sb=document.createElement("button");sb.type="button";sb.className="stuck-fab";sb.innerHTML='<i data-lucide="life-buoy"></i><span>Saya tersekat</span>';sb.setAttribute("aria-label","Bantuan: saya tersekat");
    document.body.append(sb);
    const Q=[["Tidak boleh log masuk atau akaun salah","Gunakan akaun Google <b>UTM</b>. Klik gambar profil di penjuru kanan atas gemini.google.com dan tukar akaun. Jika masih bercampur, buka tetingkap inkognito (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>) dan log masuk dengan akaun UTM sahaja."],
      ["Gems, Canvas atau Gemini Notebook tiada","Pastikan anda log masuk dengan akaun UTM, bukan akaun peribadi. Jika masih tiada, bekerja berpasangan dengan rakan sebelah dan beritahu fasilitator."],
      ["Butang Salin tidak berfungsi","Pilih teks prompt dengan tetikus, tekan <kbd>Ctrl</kbd>+<kbd>C</kbd> (Mac: <kbd>Cmd</kbd>+<kbd>C</kbd>). Di telefon, tekan lama pada teks dan pilih Salin."],
      ["Gemini lambat atau tiada jawapan","Tunggu 30 saat. Jika masih tiada, muat semula halaman atau mulakan sembang baharu dan tampal semula prompt. Wi-Fi dewan mungkin sesak."],
      ["Tertinggal atau tidak tahu di mana","Buka <a href='"+abs("mula/index.html")+"'>Mula Di Sini</a>. Jalur merah di atas halaman menunjukkan aktiviti semasa."],
      ["Laman terlalu kecil di telefon","Gunakan komputer riba jika ada. Di telefon, pusingkan skrin atau gunakan menu ☰ di atas."]];
    const d=document.createElement("dialog");d.className="site-search-dialog stuck-dialog";d.setAttribute("aria-label","Bantuan");
    d.innerHTML=`<form method="dialog" class="site-search-head"><label>Saya tersekat</label><button class="icon-button" value="cancel" aria-label="Tutup"><i data-lucide="x"></i></button></form>
      <div class="stuck-body">${Q.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join("")}
      <p class="stuck-hand"><b>Masih tersekat?</b> Angkat tangan atau kad merah. Fasilitator akan datang.</p>
      <p class="stuck-links"><a href="${abs("panduan/1-asas-gemini.html")}">Panduan 1: Asas Gemini</a> · <a href="${abs("mula/index.html")}">Mula Di Sini</a> · <a href="${abs("sumber/hubungi.html")}">Hubungi</a></p></div>`;
    document.body.append(d);
    const open=()=>{d.showModal();window.lucide&&lucide.createIcons()};
    sb.addEventListener("click",open);
    document.querySelectorAll("[data-stuck-open]").forEach(b=>b.addEventListener("click",open));
  }

  // Lightbox infografik
  {
    const ld=document.createElement("dialog");ld.className="ig-lightbox";ld.setAttribute("aria-label","Infografik");
    ld.innerHTML='<button type="button" class="ig-close" aria-label="Tutup">×</button><img alt=""><p></p>';
    document.body.append(ld);
    ld.querySelector(".ig-close").onclick=()=>ld.close();ld.addEventListener("click",e=>{if(e.target===ld)ld.close()});
    document.querySelectorAll("a[data-ig]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const im=ld.querySelector("img");im.src=a.getAttribute("href");im.alt="Infografik: "+a.dataset.cap;
      ld.querySelector("p").innerHTML=a.dataset.cap+' · <a href="'+a.getAttribute("href")+'" download>Muat turun</a>';ld.showModal()}));
  }

  // Kongsi halaman + kod QR
  if(navActions){
    const shb=document.createElement("button");
    shb.className="icon-button site-share-button";shb.type="button";
    shb.setAttribute("aria-label","Kongsi halaman ini");shb.innerHTML='<i data-lucide="share-2"></i>';
    navActions.prepend(shb);
    const url=(document.querySelector('link[rel="canonical"]')||{}).href||location.href.split("#")[0];
    const sd=document.createElement("dialog");sd.className="site-search-dialog share-dialog";sd.setAttribute("aria-label","Kongsi halaman ini");
    sd.innerHTML=`<form method="dialog" class="site-search-head"><label>Kongsi halaman ini</label><button class="icon-button" value="cancel" aria-label="Tutup"><i data-lucide="x"></i></button></form>
      <p class="share-title"></p><div class="share-qr" aria-hidden="true"></div>
      <div class="share-row"><input readonly aria-label="Pautan halaman"><button type="button" class="button share-copy"><i data-lucide="copy"></i> Salin</button></div>
      <div class="share-row"><a class="button button-outline share-dl" download="qr-halaman.svg"><i data-lucide="download"></i> Muat turun QR</a><a class="button button-outline share-wa" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> WhatsApp</a></div>`;
    document.body.append(sd);
    const inp=sd.querySelector("input");inp.value=url;
    sd.querySelector(".share-title").textContent=document.title.split(" · ")[0];
    sd.querySelector(".share-wa").href="https://wa.me/?text="+encodeURIComponent(document.title.split(" · ")[0]+" "+url);
    const cp=sd.querySelector(".share-copy");
    cp.addEventListener("click",()=>{(navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).catch(()=>{inp.select();document.execCommand("copy")}).finally(()=>{cp.textContent="Disalin ✓";setTimeout(()=>{cp.innerHTML='<i data-lucide="copy"></i> Salin';window.lucide&&lucide.createIcons()},1800)})});
    const drawQR=()=>{const q=qrcode(0,"M");q.addData(url);q.make();const svg=q.createSvgTag({cellSize:5,margin:3,scalable:true});
      sd.querySelector(".share-qr").innerHTML=svg;sd.querySelector(".share-dl").href="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)};
    shb.addEventListener("click",()=>{sd.showModal();
      if(window.qrcode)drawQR();else{const sc=document.createElement("script");sc.src=abs("assets/js/qrcode.js");sc.onload=drawQR;document.head.append(sc)}});
  }
  // Demo slideshow (Panduan)
  const ds=document.querySelector("[data-demo]");
  if(ds){
    const steps=[...document.querySelectorAll(".pstep")].filter(s=>s.querySelector("figure"));
    if(steps.length){
      ds.hidden=false;let k=0,playing=!matchMedia("(prefers-reduced-motion: reduce)").matches,t;
      const stage=ds.querySelector(".ds-stage"),cap=ds.querySelector(".ds-cap"),cnt=ds.querySelector(".ds-count"),pb=ds.querySelector(".ds-play");
      const show=()=>{const s=steps[k];stage.innerHTML=s.querySelector("figure .mk-win").outerHTML;const n=s.querySelector(".sub-id").textContent,h=s.querySelector("h3").textContent;cap.innerHTML=`<b>Langkah ${n}:</b> ${h}`;cnt.textContent=`${k+1}/${steps.length}`};
      const go=d=>{k=(k+d+steps.length)%steps.length;show()};
      const loop=()=>{clearInterval(t);if(playing)t=setInterval(()=>go(1),3500);pb.textContent=playing?"⏸ Jeda":"▶ Main"};
      ds.querySelector(".ds-prev").onclick=()=>{go(-1);playing=false;loop()};
      ds.querySelector(".ds-next").onclick=()=>{go(1);playing=false;loop()};
      pb.onclick=()=>{playing=!playing;loop()};
      show();loop();
    }
  }
  if(window.lucide)lucide.createIcons();
});
