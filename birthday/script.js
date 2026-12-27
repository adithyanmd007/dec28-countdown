(()=>{
const D0=window.BIRTHDAY_DATA;
if(!D0){document.body.innerHTML="<p style='padding:24px;font-family:sans-serif'>content.js missing</p>";return;}
const d=D0;
d.photos=d.photos||[];d.notes=d.notes||[];
d.letter=d.letter||{heading:"",body:"",signature:"",date:"Dec 28, 2026"};
d.together=d.together||{enabled:1,label:"Time together",subtitle:"",startDate:"2025-12-28",startTime:"00:00"};
d.songPart=d.songPart||{title:"",artist:"",quote:"",url:"",start:"",end:""};
d.music=d.music||{title:"sine fine",subtitle:"",url:""};
d.easterEgg=d.easterEgg||{tag:"Secret",title:"",body:""};
const Q=new URLSearchParams(location.search),PV=Q.get("preview")==="true";
const MD=["stack","coverflow","morph","fade"],A="auto",N="none",TR="translate3d(",SC=") scale(";
const CC=["#e0527c","#ff8fb1","#ffd166","#a78bfa","#7bdff2","#ffffff","#ff5c8d"];
const PL=["Pee-pee! Happy Birthday!","Toot toot! Make a wish!","Pee-pee! Cake time!","Wooo! It's your day!"];
let ix=0,md=d.defaultTransition||"stack",gT,tT,sA,sC,sI="",fT,gd=1,tp=0,bT,ps=[],raf=0,cv,cx,W=0,V=0,aX,pi=0,pH,pR;
const $=i=>document.getElementById(i),T=(i,v)=>{const e=$(i);if(e)e.textContent=v;},H=(e,h)=>e&&e.classList.toggle("hidden",!!h);
const mk=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e;};
const on=(e,v,f)=>e&&e.addEventListener(v,f),p2=n=>String(n).padStart(2,"0");
const gs=k=>{try{return sessionStorage.getItem(k)}catch{}},sS=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
const pSp=u=>{const s=(u||"").trim(),m=s.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album)\/(\w+)/)||s.match(/spotify:(track|playlist|album):(\w+)/);return m?{t:m[1],i:m[2]}:0;};
const pSc=v=>{const s=(v||"").trim();if(!s)return null;if(/^\d+$/.test(s))return+s;const p=s.split(":").map(Number);return p.some(n=>isNaN(n)||n<0)?null:p.length===2?p[0]*60+p[1]:p.length===3?p[0]*3600+p[1]*60+p[2]:null;};
const fmt=s=>s==null?"":`${Math.floor(Math.max(0,s)/60)}:${p2(Math.floor(Math.max(0,s)%60))}`;

const sCv=()=>{cv=$("confettiCanvas");if(!cv)return;cx=cv.getContext("2d");const r=Math.min(devicePixelRatio||1,2);W=innerWidth;V=innerHeight;cv.width=W*r;cv.height=V*r;cx.setTransform(r,0,0,r,0,0);};
const drS=(x,r)=>{x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,l=i%2?r*.44:r;i?x.lineTo(Math.cos(a)*l,Math.sin(a)*l):x.moveTo(Math.cos(a)*l,Math.sin(a)*l);}x.closePath();x.fill();};
const drH=(x,s)=>{x.beginPath();x.moveTo(0,s*.35);x.bezierCurveTo(-s,-s*.35,-s*.5,-s,0,-s*.35);x.bezierCurveTo(s*.5,-s,s,-s*.35,0,s*.35);x.fill();};
const lp=()=>{
  cx.clearRect(0,0,W,V);const n=[];
  for(const p of ps){
    p.t+=p.vt;p.vx=p.vx*p.d+Math.sin(p.t)*.11;p.vy=p.vy*p.d+p.g;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.l--;
    if(p.l<35)p.a=Math.max(0,p.l/35);
    if(p.a>0&&p.y<V+42){
      n.push(p);cx.save();cx.globalAlpha=p.a;cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;
      if(p.k==="r"){cx.scale(1,Math.max(.16,Math.abs(Math.cos(p.t))));cx.fillRect(-p.s/2,-p.s*.35,p.s,p.s*.7);}
      else if(p.k==="b"){cx.fillRect(-p.s*.19,-p.s*.95,p.s*.38,p.s*1.9);}
      else if(p.k==="h")drH(cx,p.s*.75);
      else if(p.k==="s")drS(cx,p.s*.78);
      else{cx.beginPath();cx.arc(0,0,p.s*.34,0,6.28);cx.fill();}
      cx.restore();
    }
  }
  ps=n;if(ps.length)raf=requestAnimationFrame(lp);else{raf=0;cx.clearRect(0,0,W,V);}
};
const push=(x0,y0,ct,sp,up,a0,a1)=>{
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)ct=Math.min(ct,12);
  const sh=["r","r","b","h","s","c"];
  for(let i=0;i<ct;i++){
    if(ps.length>240)ps.shift();
    const ang=a0+(a1-a0)*Math.random(),vel=sp*(.45+.85*Math.random());
    ps.push({x:x0,y:y0,vx:Math.cos(ang)*vel,vy:Math.sin(ang)*vel-up,g:.21+Math.random()*.15,d:.988,s:5+Math.random()*6.5,r:Math.random()*6.28,vr:(Math.random()-.5)*.24,t:Math.random()*6.28,vt:.08+Math.random()*.12,k:sh[Math.random()*sh.length|0],c:CC[Math.random()*CC.length|0],a:1,l:175+Math.random()*95});
  }
  if(!raf){sCv();raf=requestAnimationFrame(lp);}
};
const toot=()=>{try{
  aX=aX||new(window.AudioContext||window.webkitAudioContext)();
  if(aX.state==="suspended")aX.resume();
  const nw=aX.currentTime;
  [[0,.11,470,560],[.14,.32,520,660]].forEach(([dl,du,f0,f1])=>{
    const o=aX.createOscillator(),o2=aX.createOscillator(),f=aX.createBiquadFilter(),g=aX.createGain();
    o.type="sawtooth";o2.type="triangle";
    o.frequency.setValueAtTime(f0,nw+dl);o.frequency.exponentialRampToValueAtTime(f1,nw+dl+du*.55);o.frequency.exponentialRampToValueAtTime(f1*.94,nw+dl+du);
    o2.frequency.setValueAtTime(f0*1.008,nw+dl);o2.frequency.exponentialRampToValueAtTime(f1*1.008,nw+dl+du*.55);
    f.type="bandpass";f.frequency.setValueAtTime(1100,nw+dl);f.Q.value=2.2;
    g.gain.setValueAtTime(.0001,nw+dl);g.gain.linearRampToValueAtTime(.09,nw+dl+.025);g.gain.exponentialRampToValueAtTime(.0001,nw+dl+du);
    o.connect(f);o2.connect(f);f.connect(g);g.connect(aX.destination);
    o.start(nw+dl);o2.start(nw+dl);o.stop(nw+dl+du+.02);o2.stop(nw+dl+du+.02);
  });
}catch{}};
const bln=n=>{
  const lr=$("balloonLayer");if(!lr||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const cols=["#ff7aa2","#ffd166","#b892ff","#7bdff2","#ff9ebb","#f7a1c4"];
  for(let i=0;i<n;i++){
    const el=mk("span","b-float"+(i%3===0?" b-heart":""));
    el.style.left=`${6+Math.random()*84}%`;
    el.style.setProperty("--bc",cols[i%cols.length]);
    el.style.setProperty("--dx",`${(Math.random()-.5)*70}px`);
    el.style.setProperty("--dl",`${Math.random()*.9}s`);
    el.style.setProperty("--du",`${4.2+Math.random()*2}s`);
    if(i%3===0)el.textContent="♥";
    lr.append(el);setTimeout(()=>el.remove(),7200);
  }
};
const popP=snd=>{
  const st=$("puppetStage"),ht=$("puppetHit"),bb=$("puppetBubble");if(!st||!ht)return;
  if(!W)sCv();
  bb.textContent=PL[pi%PL.length];pi++;
  st.classList.add("is-up");
  ht.classList.remove("is-tooting");void ht.offsetWidth;ht.classList.add("is-tooting");
  if(snd)toot();navigator.vibrate?.([14,35,18]);
  setTimeout(()=>push(Math.min(W-34,W/2+78),V-104,30,8,2.6,-Math.PI*.68,-Math.PI*.06),190);
  clearTimeout(pR);pR=setTimeout(()=>ht.classList.remove("is-tooting"),1700);
  clearTimeout(pH);pH=setTimeout(()=>st.classList.remove("is-up"),4800);
};
const cel=(full,snd)=>{
  sCv();
  push(W*.5,V*.35,full?58:36,9.5,3.5,-Math.PI*.96,-Math.PI*.04);
  if(full){
    push(8,V*.8,36,12.5,2.2,-Math.PI*.44,-Math.PI*.12);
    push(W-8,V*.8,36,12.5,2.2,-Math.PI*.88,-Math.PI*.56);
    bln(10);
    setTimeout(()=>{for(let i=0;i<36;i++)push(Math.random()*W,-14,1,2.2,-1.5,Math.PI*.35,Math.PI*.65);},520);
    setTimeout(()=>popP(snd),280);
  }else if(snd)toot();
  navigator.vibrate?.([14,40,14]);
};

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
  const st=new Date(`${c.startDate}T${c.startTime||"00:00"}:00+05:30`).getTime();if(isNaN(st))return T("togetherNote","");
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
const rSo=()=>{
  const c=d.songPart,p=pSp(c.url);if(!p&&!c.quote&&!c.title)return H($("songPartSection"),1);H($("songPartSection"),0);
  T("songPartTitle",c.title||"Our Song");T("songPartArtist",c.artist||"");T("songPartQuote",c.quote||"");H($("songPartQuote"),!c.quote);
  const ss=pSc(c.start),es=pSc(c.end),rg=$("songRangeBadge"),lk=$("songPartLink"),jb=$("jumpPartBtn"),sl=$("songEmbedSlot");
  if(ss!=null&&es!=null&&es>ss){rg.textContent=`${fmt(ss)}–${fmt(es)}`;H(rg,0);}else if(ss!=null){rg.textContent=`From ${fmt(ss)}`;H(rg,0);}else H(rg,1);
  if(p&&p.t==="track"){lk.href=c.url;H(lk,0);jb.textContent=ss!=null?`Play ${fmt(ss)}`:"Play";H(jb,0);T("songPartHint","Signed out? 30s preview; tap Open in Spotify for full part.");
  if(sA)mSp(p.i);else{if(!$("sp-api")){const s=mk("script");s.id="sp-api";s.src="https://open.spotify.com/embed/iframe-api/v1";s.async=1;document.head.append(s);}clearTimeout(fT);fT=setTimeout(()=>{if(!sC&&p.i){sI=p.i;rFb(sl,"track",p.i);}},3200);}}
  else{H(lk,1);H(jb,1);T("songPartHint","");}
};
const rMu=()=>{const u=(d.music.url||"").trim();if(!u&&!d.music.title)return H($("musicSection"),1);H($("musicSection"),0);T("musicTitle",d.music.title||"sine fine");T("musicSub",d.music.subtitle||"");const w=$("musicEmbedWrap"),p=pSp(u);w.innerHTML="";if(p)rFb(w,p.t,p.i);if(u){$("musicLink").href=u;H($("musicLink"),0);}else H($("musicLink"),1);};
const rSl=()=>{const t=$("galleryTrack"),o=$("slideDots");t.innerHTML=o.innerHTML="";if(ix>=d.photos.length)ix=0;
d.photos.forEach((p,i)=>{const c=mk("div","memory-card"),m=mk("img"),b=mk("button","dot");c.dataset.index=i;m.src=p.src;m.alt=p.title||"";m.decoding="async";m.loading=i<3?"eager":"lazy";c.append(m);t.append(c);b.type="button";b.setAttribute("aria-label",`Photo ${i+1}`);on(b,"click",()=>go(i));o.append(b);});uPos();};
const uPos=()=>{
  $("galleryStage").dataset.transition=md;$("segThumb").style.setProperty("--seg-idx",Math.max(0,MD.indexOf(md)));
  document.querySelectorAll(".seg-btn").forEach(b=>b.classList.toggle("active",b.dataset.transition===md));
  const cs=[...document.querySelectorAll(".memory-card")],n=cs.length;if(!n)return;
  cs.forEach((c,i)=>{let f=i-ix;if(n>2){if(f>n/2)f-=n;if(f<-n/2)f+=n;}c.classList.toggle("is-active",!f);
  let tf=`${TR}0,46px,0${SC}.82)`,op=0,z=1,pe=N;
  if(!f){tf=`${TR}0,0,0${SC}1)`;op=1;z=10;pe=A;}
  else if(md==="stack"){if(f===1){tf=`${TR}0,18px,0${SC}.94)`;op=.78;z=8;}else if(f===2){tf=`${TR}0,34px,0${SC}.88)`;op=.45;z=6;}else if(f===-1){tf=`${TR}-112%,-10px,0) rotate(-8deg) scale(.92)`;z=12;}}
  else if(md==="coverflow"){if(Math.abs(f)===1){tf=`${TR}${f*72}%,0,-120px) rotateY(${-f*28}deg) scale(.82)`;op=.68;z=7;pe=A;}else{tf=`${TR}${f<0?-120:120}%,0,-240px) rotateY(${f<0?40:-40}deg) scale(.7)`;z=3;}}
  else if(md==="morph"){tf=`${TR}0,${f>0?26:-16}px,0${SC}${f>0?.88:1.06})`;z=4;}
  else{tf=`${TR}0,0,0${SC}1)`;z=2;}
  Object.assign(c.style,{transform:tf,opacity:op,zIndex:z,pointerEvents:pe});});
  document.querySelectorAll(".dot").forEach((x,i)=>x.classList.toggle("active",i===ix));
  const p=d.photos[ix];T("slideDate",p.date||"");T("slideTitle",p.title||"");T("slideCaption",p.caption||"");T("slideCounter",`${ix+1}/${n}`);
};
const go=i=>{if(d.photos.length){ix=(i+d.photos.length)%d.photos.length;uPos();}};
const bG=()=>{const st=$("galleryStage");let sx=0,sy=0,dx=0,dg=0,ac=0;
on(st,"pointerdown",e=>{const c=e.target.closest(".memory-card");if(!c)return;const i=+c.dataset.index;if(i!==ix&&md==="coverflow")return go(i);if(i!==ix)return;sx=e.clientX;sy=e.clientY;dx=0;dg=1;ac=c;c.classList.add("dragging");c.setPointerCapture?.(e.pointerId);});
on(st,"pointermove",e=>{if(!dg||!ac)return;dx=e.clientX-sx;if(Math.abs(e.clientY-sy)>Math.abs(dx)&&Math.abs(dx)<10)return;ac.style.transform=`${TR}${dx}px,${Math.abs(dx)*.03}px,0) rotate(${md==="stack"?dx*.035:0}deg) scale(${1-Math.min(Math.abs(dx)/1800,.06)})`;});
const en=()=>{if(!dg||!ac)return;ac.classList.remove("dragging");const m=dx;dg=0;ac=0;if(Math.abs(m)<8){oLB(d.photos[ix]);uPos();}else if(Math.abs(m)>55){navigator.vibrate?.(10);go(ix+(m<0?1:-1));}else uPos();};
on(st,"pointerup",en);on(st,"pointercancel",en);
on(window,"keydown",e=>{if(e.key==="ArrowRight")go(ix+1);if(e.key==="ArrowLeft")go(ix-1);if(e.key==="Escape"){H($("lightbox"),1);cSh();cEg();}});};
const oLB=p=>{if(!p)return;$("lightboxImg").src=p.src;$("lightboxImg").alt=p.title||"";T("lightboxCaption",[p.title,p.caption].filter(Boolean).join(" - "));H($("lightbox"),0);};
const oSh=n=>{T("sheetTag",n.tag||"Note");T("sheetTitle",n.title||"");T("sheetBody",n.body||"");H($("sheetBackdrop"),0);H($("noteSheet"),0);navigator.vibrate?.(8);};
const cSh=()=>{H($("sheetBackdrop"),1);H($("noteSheet"),1);};
const oEg=()=>{T("eggTag",d.easterEgg.tag||"Secret");T("eggTitle",d.easterEgg.title||"Found it!");T("eggBody",d.easterEgg.body||"");H($("eggBackdrop"),0);H($("eggModal"),0);cel(1,1);};
const cEg=()=>{H($("eggBackdrop"),1);H($("eggModal"),1);};
const eGt=()=>{
  if(PV||d.gateMode==="open"){clearInterval(gT);return H($("gateOverlay"),1);}
  const um=new Date(d.unlockAt||"2026-12-28T00:00:00+05:30").getTime(),ok=Date.now()>=um,un=gs("dec28_unlocked")==="1";
  if(d.gateMode==="passcode_and_time"){
    if(ok&&un){clearInterval(gT);return H($("gateOverlay"),1);}H($("gateOverlay"),0);
    if(!ok){T("gateTitle","Almost midnight");T("gateSub","Opens Dec 28, 12:00 AM IST.");H($("gateTimer"),0);H($("passForm"),1);clearInterval(gT);
    const k=()=>{const r=um-Date.now();if(r<=0){clearInterval(gT);return eGt();}T("gateTimer",[Math.floor(r/36e5),Math.floor(r%36e5/6e4),Math.floor(r%6e4/1e3)].map(p2).join(":"));};k();gT=setInterval(k,1000);}
    else{T("gateTitle","Happy Birthday");T("gateSub","Enter secret code.");H($("gateTimer"),1);H($("passForm"),0);}
  }else if(d.gateMode==="passcode"){if(un)return H($("gateOverlay"),1);H($("gateOverlay"),0);T("gateTitle","Secret Surprise");T("gateSub","Enter passcode.");H($("gateTimer"),1);H($("passForm"),0);}
};

on($("scrollToGallery"),"click",()=>$("gallerySection").scrollIntoView({behavior:"smooth"}));
on($("confettiBtn"),"click",()=>cel(1,1));
on($("footerConfettiBtn"),"click",()=>cel(1,1));
on($("puppetHit"),"click",()=>popP(1));
on($("prevSlideBtn"),"click",()=>go(ix-1));
on($("nextSlideBtn"),"click",()=>go(ix+1));
on($("heroBadge"),"click",()=>{tp++;const b=$("heroBadge");b.classList.remove("badge-bump");void b.offsetWidth;b.classList.add("badge-bump");navigator.vibrate?.(6);clearTimeout(bT);if(tp>=5){tp=0;oEg();}else bT=setTimeout(()=>tp=0,2200);});
on($("jumpPartBtn"),"click",()=>{const s=pSc(d.songPart.start)??0;gd=1;if(sC){try{sC.seek(s);sC.play();navigator.vibrate?.(10);}catch{T("songPartHint","Tap play below.");}}else T("songPartHint",`Open in Spotify at ${fmt(s)}.`);});
document.querySelectorAll(".seg-btn").forEach(b=>on(b,"click",()=>{md=b.dataset.transition;navigator.vibrate?.(6);uPos();}));
on($("lightboxClose"),"click",()=>H($("lightbox"),1));on($("lightbox"),"click",e=>{if(e.target.id==="lightbox")H($("lightbox"),1);});
on($("sheetClose"),"click",cSh);on($("sheetBackdrop"),"click",cSh);on($("eggClose"),"click",cEg);on($("eggBackdrop"),"click",cEg);
on($("passForm"),"submit",e=>{e.preventDefault();if($("passInput").value.trim()===String(d.passcode||"281208")){sS("dec28_unlocked","1");T("passError","");eGt();cel(1,1);}else{T("passError","Not quite.");$("passInput").value="";}});
on(window,"resize",()=>{if(raf)sCv();});
const rv=document.querySelectorAll(".reveal");
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("is-visible");io.unobserve(x.target);}}),{threshold:.08});rv.forEach(e=>io.observe(e));}else rv.forEach(e=>e.classList.add("is-visible"));
rTh();rHe();rTg();rSl();rNt();rSo();rMu();bG();eGt();
if($("gateOverlay").classList.contains("hidden"))setTimeout(()=>cel(1,0),450);
})();
