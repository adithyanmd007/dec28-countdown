(()=>{
const D0=window.BIRTHDAY_DATA;
if(!D0){document.body.innerHTML="<p style='padding:24px;font-family:sans-serif'>content.js missing</p>";return;}
const cl=o=>JSON.parse(JSON.stringify(o));
let d=cl(D0);
const fx=()=>{
  d.photos=d.photos||[];d.notes=d.notes||[];
  d.letter=d.letter||{heading:"",body:"",signature:"",date:"Dec 28, 2026"};
  d.together=d.together||{enabled:1,label:"Time together",subtitle:"",startDate:"2025-12-28",startTime:"00:00"};
  d.songPart=d.songPart||{title:"",artist:"",quote:"",url:"",start:"",end:""};
  d.music=d.music||{title:"sine fine",subtitle:"",url:""};
  d.easterEgg=d.easterEgg||{tag:"Secret",title:"",body:""};
};fx();
const Q=new URLSearchParams(location.search),ED=Q.get("edit")==="true",PV=Q.get("preview")==="true";
const MD=["stack","coverflow","morph","fade"],A="auto",N="none",TR="translate3d(",SC=") scale(";
let ix=0,md=d.defaultTransition||"stack",dy=0,gT,tT,sT,zT,sA,sC,sI="",fT,gd=1,tp=0,bT;
const $=i=>document.getElementById(i),T=(i,v)=>{$(i).textContent=v;},H=(e,h)=>e.classList.toggle("hidden",!!h);
const mk=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e;};
const on=(e,v,f)=>e&&e.addEventListener(v,f),p2=n=>String(n).padStart(2,"0");
const gs=k=>{try{return sessionStorage.getItem(k)}catch{}},ss=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
const idb=()=>new Promise((ok,no)=>{if(!window.indexedDB)return no();const r=indexedDB.open("d28",1);r.onupgradeneeded=()=>r.result.createObjectStore("s");r.onsuccess=()=>ok(r.result);r.onerror=no;});
const dbS=async()=>{if(!ED)return;try{const x=(await idb()).transaction("s","readwrite");x.objectStore("s").put(d,"d");x.oncomplete=()=>{if(dy)T("exportStatus","Saved.");};}catch{}};
const dbL=async()=>{try{const b=await idb();return await new Promise(ok=>{const r=b.transaction("s").objectStore("s").get("d");r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(0);});}catch{}};
const dbC=async()=>{try{(await idb()).transaction("s","readwrite").objectStore("s").delete("d");}catch{}};
const pSp=u=>{const s=(u||"").trim(),m=s.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album)\/(\w+)/)||s.match(/spotify:(track|playlist|album):(\w+)/);return m?{t:m[1],i:m[2]}:0;};
const pSc=v=>{const s=(v||"").trim();if(!s)return null;if(/^\d+$/.test(s))return+s;const p=s.split(":").map(Number);return p.some(n=>isNaN(n)||n<0)?null:p.length===2?p[0]*60+p[1]:p.length===3?p[0]*3600+p[1]*60+p[2]:null;};
const fmt=s=>s==null?"":`${Math.floor(Math.max(0,s)/60)}:${p2(Math.floor(Math.max(0,s)%60))}`;
const rTh=()=>{document.documentElement.dataset.theme=d.theme||"rose";};
const rHe=()=>{
  const t=d.recipientName?`${d.heroTitle||"Happy Birthday"}, ${d.recipientName}`:d.heroTitle||"Happy Birthday";
  document.title=t;T("heroBadge",d.eyebrow||"Dec 28");T("heroTitle",t);T("heroSubtitle",d.heroSubtitle||"");
  T("letterDate",d.letter.date||"");T("letterHeading",d.letter.heading||"");T("letterSignature",d.letter.signature||"");
  const b=$("letterBody");b.innerHTML="";(d.letter.body||"").split(/\n\s*\n/).filter(Boolean).forEach(x=>{const p=mk("p");p.textContent=x.trim();b.append(p);});
  T("footerText",`Made for ${d.recipientName||"you"} • Dec 28`);
};
const rTg=()=>{
  clearInterval(tT);const c=d.together;if(!c.enabled||!c.startDate)return H($("togetherSection"),1);H($("togetherSection"),0);
  T("togetherLabel",c.label||"Time together");T("togetherSub",c.subtitle||"");
  const st=new Date(`${c.startDate}T${c.startTime||"00:00"}:00+05:30`).getTime();if(isNaN(st))return T("togetherNote","Invalid date.");
  const k=()=>{const ms=Date.now()-st;if(ms<0){T("tDays",0);T("tHrs","00");T("tMin","00");T("tSec","00");return T("togetherNote","Soon.");}
  const s=Math.floor(ms/1e3),dy=Math.floor(s/86400),yr=Math.floor(dy/365),hr=Math.floor(s/3600).toLocaleString("en-IN");
  T("tDays",dy.toLocaleString("en-IN"));T("tHrs",p2(Math.floor(s%86400/3600)));T("tMin",p2(Math.floor(s%3600/60)));T("tSec",p2(s%60));
  T("togetherNote",yr>=1?`${yr} yr${yr>1?"s":""} • ${hr} hrs`:`${hr} hrs & counting`);};
  k();tT=setInterval(k,1000);
};
const rNt=()=>{const g=$("notesGrid");g.innerHTML="";d.notes.forEach(n=>{const b=mk("button","note-card glass pressable"),a=mk("span","pill-badge subtle"),h=mk("h3"),p=mk("p");b.type="button";a.textContent=n.tag||"Note";h.textContent=n.title||"";p.textContent=n.body||"";b.append(a,h,p);on(b,"click",()=>oSh(n));g.append(b);});};
const rFb=(el,t,i)=>{el.innerHTML="";const f=mk("iframe");f.src=`https://open.spotify.com/embed/${t}/${i}?utm_source=generator&theme=0`;f.allow="autoplay;clipboard-write;encrypted-media;fullscreen;picture-in-picture";f.loading="lazy";el.append(f);};
const mSp=i=>{const l=$("songEmbedSlot");if(!l||!sA)return;clearTimeout(fT);l.innerHTML="";const h=mk("div");l.append(h);sI=i;
try{sA.createController(h,{uri:`spotify:track:${i}`,width:"100%",height:152},c=>{sC=c;c.addListener("playback_update",e=>{const x=e?.data;if(!x)return;$("eqBars").classList.toggle("playing",!x.isPaused);const es=pSc(d.songPart.end);if(es!=null&&gd&&!x.isPaused&&x.position>=es*1e3&&x.position<=(es+2.5)*1e3){gd=0;c.pause?.();}});});}catch{rFb(l,"track",i);}};
window.onSpotifyIframeApiReady=a=>{sA=a;const p=pSp(d.songPart.url);if(p&&p.t==="track"&&!sC)mSp(p.i);};
const rSo=rb=>{
  const c=d.songPart,p=pSp(c.url);if(!p&&!c.quote&&!c.title)return H($("songPartSection"),1);H($("songPartSection"),0);
  T("songPartTitle",c.title||"Our Song");T("songPartArtist",c.artist||"");T("songPartQuote",c.quote||"");H($("songPartQuote"),!c.quote);
  const ss=pSc(c.start),es=pSc(c.end),rg=$("songRangeBadge"),lk=$("songPartLink"),jb=$("jumpPartBtn"),sl=$("songEmbedSlot");
  if(ss!=null&&es!=null&&es>ss){rg.textContent=`${fmt(ss)}–${fmt(es)}`;H(rg,0);}else if(ss!=null){rg.textContent=`From ${fmt(ss)}`;H(rg,0);}else H(rg,1);
  if(p&&p.t==="track"){lk.href=c.url;H(lk,0);jb.textContent=ss!=null?`Play ${fmt(ss)}`:"Play";H(jb,0);T("songPartHint","Signed out? 30s preview; tap Open in Spotify for full part.");
  if(p.i!==sI||(rb&&!sC)){if(sC&&p.i!==sI){sI=p.i;gd=1;try{sC.loadUri(`spotify:track:${p.i}`);}catch{rFb(sl,"track",p.i);}}
  else if(sA)mSp(p.i);else{if(!$("sp-api")){const s=mk("script");s.id="sp-api";s.src="https://open.spotify.com/embed/iframe-api/v1";s.async=1;document.head.append(s);}clearTimeout(fT);fT=setTimeout(()=>{if(!sC&&p.i){sI=p.i;rFb(sl,"track",p.i);}},3200);}}
  }else{sI="";sC=0;sl.innerHTML="";H(lk,1);H(jb,1);T("songPartHint",c.url?"Use a track link.":"Add track link in Studio.");}};
const rMu=()=>{const u=(d.music.url||"").trim();if(!u&&!d.music.title)return H($("musicSection"),1);H($("musicSection"),0);T("musicTitle",d.music.title||"sine fine");T("musicSub",d.music.subtitle||"");const w=$("musicEmbedWrap"),p=pSp(u);w.innerHTML="";if(p)rFb(w,p.t,p.i);if(u){$("musicLink").href=u;H($("musicLink"),0);}else H($("musicLink"),1);};
const rSl=()=>{const t=$("galleryTrack"),o=$("slideDots");t.innerHTML=o.innerHTML="";if(ix>=d.photos.length)ix=0;
d.photos.forEach((p,i)=>{const c=mk("div","memory-card"),m=mk("img"),b=mk("button","dot");c.dataset.index=i;m.src=p.src;m.alt=p.title||"";m.decoding="async";m.loading=i<3?"eager":"lazy";c.append(m);t.append(c);b.type="button";b.setAttribute("aria-label",`Photo ${i+1}`);on(b,"click",()=>go(i));o.append(b);});uPos();};
const uPos=()=>{
  $("galleryStage").dataset.transition=md;$("segThumb").style.setProperty("--seg-idx",Math.max(0,MD.indexOf(md)));
  document.querySelectorAll(".seg-btn").forEach(b=>b.classList.toggle("active",b.dataset.transition===md));
  const cs=[...document.querySelectorAll(".memory-card")],n=cs.length;
  if(!n){T("slideDate","");T("slideCaption","");T("slideCounter","");return T("slideTitle","Add photos in ?edit=true");}
  cs.forEach((c,i)=>{let f=i-ix;if(n>2){if(f>n/2)f-=n;if(f<-n/2)f+=n;}c.classList.toggle("is-active",!f);
  let tf=`${TR}0,46px,0${SC}.82)`,op=0,z=1,pe=N;
  if(!f){tf=`${TR}0,0,0${SC}1)`;op=1;z=10;pe=A;}
  else if(md==="stack"){if(f===1){tf=`${TR}0,18px,0${SC}.94)`;op=.78;z=8;}else if(f===2){tf=`${TR}0,34px,0${SC}.88)`;op=.45;z=6;}else if(f===-1){tf=`${TR}-112%,-10px,0) rotate(-8deg) scale(.92)`;z=12;}}
  else if(md==="coverflow"){if(Math.abs(f)===1){tf=`${TR}${f*72}%,0,-120px) rotateY(${-f*28}deg) scale(.82)`;op=.68;z=7;pe=A;}else{tf=`${TR}${f<0?-120:120}%,0,-240px) rotateY(${f<0?40:-40}deg) scale(.7)`;z=3;}}
  else if(md==="morph"){tf=`${TR}0,${f>0?26:-16}px,0${SC}${f>0?.88:1.06})`;z=4;}
  else{tf=`${TR}0,0,0${SC}1)`;z=2;}
  Object.assign(c.style,{transform:tf,opacity:op,zIndex:z,pointerEvents:pe});});
  document.querySelectorAll(".dot").forEach((x,i)=>x.classList.toggle("active",i===ix));
  const p=d.photos[ix];T("slideDate",p.date||"");T("slideTitle",p.title||"");T("slideCaption",p.caption||"");T("slideCounter",`${ix+1}/${n}`);};
const go=i=>{if(d.photos.length){ix=(i+d.photos.length)%d.photos.length;uPos();}};
const bG=()=>{const st=$("galleryStage");let sx=0,sy=0,dx=0,dg=0,ac=0;
on(st,"pointerdown",e=>{const c=e.target.closest(".memory-card");if(!c)return;const i=+c.dataset.index;if(i!==ix&&md==="coverflow")return go(i);if(i!==ix)return;sx=e.clientX;sy=e.clientY;dx=0;dg=1;ac=c;c.classList.add("dragging");c.setPointerCapture?.(e.pointerId);});
on(st,"pointermove",e=>{if(!dg||!ac)return;dx=e.clientX-sx;if(Math.abs(e.clientY-sy)>Math.abs(dx)&&Math.abs(dx)<10)return;ac.style.transform=`${TR}${dx}px,${Math.abs(dx)*.03}px,0) rotate(${md==="stack"?dx*.035:0}deg) scale(${1-Math.min(Math.abs(dx)/1800,.06)})`;});
const en=()=>{if(!dg||!ac)return;ac.classList.remove("dragging");const m=dx;dg=0;ac=0;if(Math.abs(m)<8){oLB(d.photos[ix]);uPos();}else if(Math.abs(m)>55){navigator.vibrate?.(10);go(ix+(m<0?1:-1));}else uPos();};
on(st,"pointerup",en);on(st,"pointercancel",en);
on(window,"keydown",e=>{if(!$("studioDrawer").classList.contains("hidden"))return;if(e.key==="ArrowRight")go(ix+1);if(e.key==="ArrowLeft")go(ix-1);if(e.key==="Escape"){H($("lightbox"),1);cSh();cEg();}});};
const oLB=p=>{if(!p)return;$("lightboxImg").src=p.src;$("lightboxImg").alt=p.title||"";T("lightboxCaption",[p.title,p.caption].filter(Boolean).join(" - "));H($("lightbox"),0);};
const oSh=n=>{T("sheetTag",n.tag||"Note");T("sheetTitle",n.title||"");T("sheetBody",n.body||"");H($("sheetBackdrop"),0);H($("noteSheet"),0);navigator.vibrate?.(8);};
const cSh=()=>{H($("sheetBackdrop"),1);H($("noteSheet"),1);};
const oEg=()=>{T("eggTag",d.easterEgg.tag||"Secret");T("eggTitle",d.easterEgg.title||"Found it!");T("eggBody",d.easterEgg.body||"");H($("eggBackdrop"),0);H($("eggModal"),0);navigator.vibrate?.([15,45,25]);cf();};
const cEg=()=>{H($("eggBackdrop"),1);H($("eggModal"),1);};
const eGt=()=>{
  if(ED||PV||d.gateMode==="open"){clearInterval(gT);return H($("gateOverlay"),1);}
  const um=new Date(d.unlockAt||"2026-12-28T00:00:00+05:30").getTime(),ok=Date.now()>=um,un=gs("dec28_unlocked")==="1";
  if(d.gateMode==="passcode_and_time"){
    if(ok&&un){clearInterval(gT);return H($("gateOverlay"),1);}H($("gateOverlay"),0);
    if(!ok){T("gateTitle","Almost midnight");T("gateSub","Opens Dec 28, 12:00 AM IST.");H($("gateTimer"),0);H($("passForm"),1);clearInterval(gT);
    const k=()=>{const r=um-Date.now();if(r<=0){clearInterval(gT);return eGt();}T("gateTimer",[Math.floor(r/36e5),Math.floor(r%36e5/6e4),Math.floor(r%6e4/1e3)].map(p2).join(":"));};k();gT=setInterval(k,1000);}
    else{T("gateTitle","Happy Birthday");T("gateSub","Enter secret code.");H($("gateTimer"),1);H($("passForm"),0);}
  }else if(d.gateMode==="passcode"){if(un)return H($("gateOverlay"),1);H($("gateOverlay"),0);T("gateTitle","Secret Surprise");T("gateSub","Enter passcode.");H($("gateTimer"),1);H($("passForm"),0);}};
const cf=()=>{navigator.vibrate?.(12);const cv=$("confettiCanvas"),x=cv.getContext("2d"),dp=Math.min(devicePixelRatio||1,2),W=innerWidth,V=innerHeight;
cv.width=W*dp;cv.height=V*dp;x.setTransform(dp,0,0,dp,0,0);const cl=["#e0527c","#ff9ebb","#f7c873","#a78bfa","#fff"];
const ps=Array.from({length:65},()=>({x:W/2+(Math.random()-.5)*140,y:V*.34,vx:(Math.random()-.5)*11,vy:-Math.random()*12-4,g:.28+Math.random()*.14,s:5+Math.random()*5,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.22,c:cl[Math.random()*5|0],a:1}));
const fr=()=>{x.clearRect(0,0,W,V);let al=0;for(const p of ps){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;if(p.y>V*.72)p.a-=.025;if(p.a>0&&p.y<V+30){al=1;x.save();x.globalAlpha=Math.max(0,p.a);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.65);x.restore();}}al?requestAnimationFrame(fr):x.clearRect(0,0,W,V);};requestAnimationFrame(fr);};
const rSz=()=>{let b=4096;d.photos.forEach(p=>b+=(p.src||"").length);T("sizeBadge",`${d.photos.length} pics • ${(b/1048576).toFixed(2)} MB`);};
const mkD=()=>{dy=1;clearTimeout(sT);sT=setTimeout(dbS,650);clearTimeout(zT);zT=setTimeout(rSz,300);};
const shr=f=>new Promise((ok,no)=>{const m=new Image(),u=URL.createObjectURL(f);m.onload=()=>{let{width:w,height:h}=m;if(w>960||h>960){const k=960/Math.max(w,h);w=Math.round(w*k);h=Math.round(h*k);}const c=mk("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(m,0,0,w,h);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.74));};m.onerror=()=>{URL.revokeObjectURL(u);no(new Error(`Skip ${f.name}`));};m.src=u;});
const aFl=async fl=>{const fs=[...fl].filter(f=>f.type.startsWith("image/")||/\.(jpe?g|png|webp)$/i.test(f.name));if(!fs.length)return;if(d.photos.every(p=>String(p.id||"").startsWith("starter-")))d.photos=[];for(let i=0;i<fs.length;i++){T("sizeBadge",`${i+1}/${fs.length}...`);try{d.photos.push({id:`p-${Date.now()}-${i}`,src:await shr(fs[i]),title:fs[i].name.replace(/\.[^.]+$/,"").replace(/[-_]+/g," "),date:`Memory ${p2(d.photos.length+1)}`,caption:""});}catch(e){T("exportStatus",e.message);}}rSP();rSl();mkD();};
const rSP=()=>{const l=$("photoList");l.innerHTML="";d.photos.forEach((p,i)=>{const it=mk("div","photo-item"),im=mk("img"),fd=mk("div","photo-item-fields"),ac=mk("div","photo-item-actions");im.src=p.src;
const ip=(ph,k)=>{const e=mk("input");e.placeholder=ph;e.value=p[k]||"";on(e,"input",()=>{p[k]=e.value;mkD();uPos();});return e;};
const bt=(lb,c,fn,ds)=>{const b=mk("button",c);b.type="button";b.textContent=lb;b.disabled=!!ds;on(b,"click",fn);return b;};
const mv=v=>{[d.photos[i+v],d.photos[i]]=[d.photos[i],d.photos[i+v]];rSP();rSl();mkD();};
ac.append(bt("↑","btn-mini",()=>mv(-1),!i),bt("↓","btn-mini",()=>mv(1),i===d.photos.length-1),bt("Del","btn-mini danger",()=>{d.photos.splice(i,1);rSP();rSl();mkD();}));
fd.append(ip("Title","title"),ip("Date","date"),ip("Caption","caption"),ac);it.append(im,fd);l.append(it);});};
const rSN=()=>{const w=$("edNotes");w.innerHTML="";d.notes.forEach((n,i)=>{const x=mk("div","ed-note-box"),f=(t,ph,k)=>{const e=mk(t);if(t==="textarea")e.rows=2;e.placeholder=ph;e.value=n[k]||"";on(e,"input",()=>{n[k]=e.value;rNt();mkD();});return e;};
const dl=mk("button","btn-mini danger");dl.type="button";dl.textContent="Delete";on(dl,"click",()=>{d.notes.splice(i,1);rSN();rNt();mkD();});x.append(f("input","Tag","tag"),f("input","Title","title"),f("textarea","Note","body"),dl);w.append(x);});};
const FN={h:rHe,t:rTh,m:v=>{md=v;uPos();},g:rTg,s:()=>rSo(1),q:()=>rSo(0),u:rMu};
const MP="edName,,recipientName,h;edEyebrow,,eyebrow,h;edHeroTitle,,heroTitle,h;edHeroSub,,heroSubtitle,h;edTheme,,theme,t,1;edTransition,,defaultTransition,m,1;edGateMode,,gateMode,,1;edTogEnabled,together,enabled,g,1;edTogLabel,together,label,g;edTogSub,together,subtitle,g;edTogDate,together,startDate,g,1;edTogTime,together,startTime,g,1;edLetterHeading,letter,heading,h;edLetterBody,letter,body,h;edSignature,letter,signature,h;edSongUrl,songPart,url,s,1;edSongTitle,songPart,title,q;edSongArtist,songPart,artist,q;edSongQuote,songPart,quote,q;edSongStart,songPart,start,q;edSongEnd,songPart,end,q;edMusicTitle,music,title,u;edMusicSub,music,subtitle,u;edMusicUrl,music,url,u,1;edEggTag,easterEgg,tag;edEggTitle,easterEgg,title;edEggBody,easterEgg,body".split(";").map(s=>s.split(","));
const sUI=()=>{fx();MP.forEach(([id,g,k])=>{const e=$(id),v=(g?d[g]:d)[k];if(e.type==="checkbox")e.checked=!!v;else e.value=v||"";});rSP();rSN();rSz();};
const rAll=()=>{rTh();rHe();rTg();rSl();rNt();rSo(1);rMu();};
const iSt=async()=>{
  if(!ED)return;H($("studioFab"),0);const sv=await dbL();if(sv?.photos){d=sv;fx();md=d.defaultTransition||"stack";rAll();T("exportStatus","Draft restored.");}
  const op=()=>{H($("studioBackdrop"),0);H($("studioDrawer"),0);sUI();},cx=()=>{H($("studioBackdrop"),1);H($("studioDrawer"),1);};
  on($("studioFab"),"click",op);on($("studioClose"),"click",cx);on($("studioBackdrop"),"click",cx);
  const dz=$("dropZone"),fi=$("fileInput");on(dz,"click",()=>fi.click());on(fi,"change",e=>{aFl(e.target.files);fi.value="";});
  ["dragenter","dragover"].forEach(v=>on(dz,v,e=>{e.preventDefault();dz.classList.add("dragover");}));
  ["dragleave","drop"].forEach(v=>on(dz,v,e=>{e.preventDefault();dz.classList.remove("dragover");}));on(dz,"drop",e=>aFl(e.dataTransfer.files));
  MP.forEach(([id,g,k,fn,ch])=>on($(id),ch?"change":"input",e=>{const v=ch&&e.target.type==="checkbox"?e.target.checked:e.target.value;(g?d[g]:d)[k]=v;if(fn&&FN[fn])FN[fn](v);mkD();}));
  on($("addNoteBtn"),"click",()=>{d.notes.push({tag:"Note",title:"One more thing",body:"Write here."});rSN();rNt();mkD();});
  on($("exportContentBtn"),"click",async()=>{await dbS();const u=URL.createObjectURL(new Blob([`window.BIRTHDAY_DATA=${JSON.stringify(d)};\n`],{type:"application/javascript"}));const a=mk("a");a.href=u;a.download="content.js";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1e3);dy=0;T("exportStatus","Downloaded content.js!");});
  on($("resetDraftBtn"),"click",async()=>{await dbC();d=cl(D0);fx();md=d.defaultTransition||"stack";dy=0;sUI();rAll();T("exportStatus","Reset.");});
  on(window,"beforeunload",e=>{if(dy){e.preventDefault();e.returnValue="";}});op();};
on($("scrollToGallery"),"click",()=>$("gallerySection").scrollIntoView({behavior:"smooth"}));
on($("confettiBtn"),"click",cf);on($("footerConfettiBtn"),"click",cf);on($("prevSlideBtn"),"click",()=>go(ix-1));on($("nextSlideBtn"),"click",()=>go(ix+1));
on($("heroBadge"),"click",()=>{tp++;const b=$("heroBadge");b.classList.remove("badge-bump");void b.offsetWidth;b.classList.add("badge-bump");navigator.vibrate?.(6);clearTimeout(bT);if(tp>=5){tp=0;oEg();}else bT=setTimeout(()=>tp=0,2200);});
on($("jumpPartBtn"),"click",()=>{const s=pSc(d.songPart.start)??0;gd=1;if(sC){try{sC.seek(s);sC.play();navigator.vibrate?.(10);}catch{T("songPartHint","Tap play below.");}}else T("songPartHint",`Open in Spotify at ${fmt(s)}.`);});
document.querySelectorAll(".seg-btn").forEach(b=>on(b,"click",()=>{md=b.dataset.transition;navigator.vibrate?.(6);uPos();}));
on($("lightboxClose"),"click",()=>H($("lightbox"),1));on($("lightbox"),"click",e=>{if(e.target.id==="lightbox")H($("lightbox"),1);});
on($("sheetClose"),"click",cSh);on($("sheetBackdrop"),"click",cSh);on($("eggClose"),"click",cEg);on($("eggBackdrop"),"click",cEg);
on($("passForm"),"submit",e=>{e.preventDefault();if($("passInput").value.trim()===String(d.passcode||"281208")){ss("dec28_unlocked","1");T("passError","");eGt();cf();}else{T("passError","Not quite.");$("passInput").value="";}});
const rv=document.querySelectorAll(".reveal");
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("is-visible");io.unobserve(x.target);}}),{threshold:.08});rv.forEach(e=>io.observe(e));}else rv.forEach(e=>e.classList.add("is-visible"));
rAll();bG();eGt();iSt();if(!ED&&$("gateOverlay").classList.contains("hidden"))setTimeout(cf,500);
})();
