/* Sitenin davranışı: çizimler, harita, açılır pencereler, efektler. Metinler js/content.js içinde. */

let lang="tr",mode="all",counted=false,certOpen=false;const open={},LIM=4;
const $=id=>document.getElementById(id);
const hl=s=>s.replace(/\[\[(.+?)\]\]/g,"<mark>$1</mark>");
const off=t=>mode==="all"||t==="all"||t===mode?"":"off";
function render(){
const d=D[lang];document.documentElement.lang=lang;
$("nav").innerHTML=d.nav.map(n=>`<a href="#${n[0]}" data-s="${n[0]}">${n[1]}</a>`).join("");
$("ttl").textContent=d.title;$("role").textContent=d.role;$("sub").textContent=d.sub;
$("ctas").innerHTML=`<a class="cta p" href="#contact">${d.cta2}</a>`;
$("lens").innerHTML=`<span>${d.lens}</span>`+d.filters.map(f=>`<button class="btn" data-m="${f[0]}" aria-pressed="${f[0]===mode}">${f[1]}</button>`).join("");
$("stats").innerHTML=d.stats.map(s=>`<div class="stat"><b data-n="${s[0]}" data-s="${s[1]}">${counted?s[0]+s[1]:"0"+s[1]}</b><small>${s[2]}</small></div>`).join("");
["exp","proj","skills","edu","cert","contact"].forEach(k=>$("h-"+k).textContent=d["h"+k[0].toUpperCase()+k.slice(1)]);
$("p-contact").textContent=d.pContact;$("copy").textContent=d.copy;$("cvbtn").textContent=lang==="tr"?"CV’mi indir":"Download CV";
$("expList").innerHTML=d.exp.map((e,i)=>{
const all=e.li.filter(l=>mode==="all"||l[0]===mode),shown=open[i]?all:all.slice(0,LIM);
const btn=all.length>LIM?`<button class="btn more" data-i="${i}">${open[i]?d.less:d.more(all.length)}</button>`:"";
return `<article class="job ${e.big?"big":""} ${all.length?"":"off"}"><div class="jh"><div><h3>${e.h}</h3><div class="org">${e.o}</div></div><span class="when">${e.when}</span></div><ul>${shown.map(l=>`<li><span>${hl(l[1])}</span></li>`).join("")}</ul>${btn}</article>`}).join("");
const pc=d.proj.map((p,i)=>`<article class="proj ${off(p.t)}"><span class="tg ${p.t}" style="align-self:flex-start">${d.tag[p.t]}</span><h3>${p.h}</h3><p>${p.p}</p><div class="chips">${TECH[lang][i].map(c=>`<span class="chip">${c}</span>`).join("")}</div></article>`).join("");
$("projList").innerHTML=`<div class="track">${pc}${pc.replace(/<article /g,`<article aria-hidden="true" `)}</div>`;
const row=(arr,dir)=>{const ch=arr.map(s=>s[2].split(", ").map(c=>`<span class="chip big ${off(s[0])}">${c}</span>`).join("")).join("");return `<div class="mq"><div class="track2 ${dir}">${ch}${ch.replace(/<span /g,`<span aria-hidden="true" `)}</div></div>`};
$("skillList").innerHTML=row(d.skills.slice(0,2),"l")+row(d.skills.slice(2),"r");
$("eduList").innerHTML=d.edu.map((e,i)=>{const g=["hac","war"][i],im=CIMG[g][0];return `<article class="job edu"><div class="eb" data-e="${i}" tabindex="0" role="button"><div class="jh"><div><h3>${e.h}</h3><div class="org">${e.o}</div></div><span class="when">${e.when}</span></div><ul>${e.li.map(l=>`<li><span>${hl(l)}</span></li>`).join("")}</ul><span class="pill">${lang==="tr"?"Detaylar":"Details"} +</span></div><button class="ph" data-g="${g}" aria-label="${lang==="tr"?"Fotoğrafı büyüt":"Enlarge photo"}"><img src="${im[0]}" alt="" loading="lazy" style="object-position:${g==="hac"?"40% 55%":"50% 40%"}"></button></article>`}).join("");
const certCard=c=>{const im=c.g?CIMG[c.g]:null;return `<article class="cert ${off(c.t)}${im?" has":""}"${im?` data-g="${c.g}" tabindex="0" role="button" aria-label="${c.h}"`:""}>${im?`<div class="cimg"><img src="${im[0][0]}" alt="" loading="lazy">${im.length>1?`<span class="cnt">${im.length}</span>`:""}</div>`:""}<div class="cr"><span class="mono">${c.m}</span>${c.d?`<span class="when">${c.d}</span>`:""}</div><h3>${c.h}</h3><p class="iss">${c.o}</p>${c.n?`<p class="nt">${c.n[lang]}</p>`:""}</article>`};
const featC=CERTS.filter(c=>!c.x),moreC=CERTS.filter(c=>c.x);
$("certList").innerHTML=featC.map(certCard).join("")+`<button class="btn certmore" data-certmore="1" aria-expanded="${certOpen}">${certOpen?(lang==="tr"?"Diğer sertifikaları gizle":"Hide other certificates"):(lang==="tr"?`Diğer sertifikalar (${moreC.length})`:`Other certificates (${moreC.length})`)}</button>`+(certOpen?moreC.map(certCard).join(""):"");
$("lang").textContent=lang==="tr"?"EN":"TR";
watchNav();renderMap();
}
function countUp(){
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n,s=el.dataset.s;if(still){el.textContent=n+s;return}
const t0=performance.now();(function f(t){const k=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)})}
let io;function watchNav(){if(io)io.disconnect();
io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("#nav a").forEach(a=>{const on=a.dataset.s===e.target.id;a.classList.toggle("act",on);if(on){const n=$("nav");if(n.scrollWidth>n.clientWidth)n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.clientWidth/2,behavior:"smooth"})}})}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>io.observe(s))}
$("lens").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;mode=b.dataset.m;const y=scrollY;render();scrollTo(0,y)});
$("expList").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;open[b.dataset.i]=!open[b.dataset.i];const y=scrollY;render();scrollTo(0,y)});
$("lang").addEventListener("click",()=>{lang=lang==="tr"?"en":"tr";const y=scrollY;render();scrollTo(0,y)});
["projList","certList"].forEach(id=>$(id).addEventListener("pointermove",e=>{const c=e.target.closest(".proj,.cert");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--x",(e.clientX-r.left)+"px");c.style.setProperty("--y",(e.clientY-r.top)+"px")}));
$("copy").addEventListener("click",async()=>{const d=D[lang];try{await navigator.clipboard.writeText("aydogduselenay4@gmail.com");$("copy").textContent=d.copied}catch(_){$("copy").textContent="aydogduselenay4@gmail.com"}setTimeout(()=>$("copy").textContent=D[lang].copy,2200)});
addEventListener("scroll",()=>{const h=document.documentElement;$("bar").style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%"},{passive:true});

const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
let cur=MAP.vb.world.slice(),sel=null,raf,playing=false;
const W0=MAP.vb.world[2];
function renderMap(){
const w=WT[lang];
$("h-world").textContent=w.h;$("p-world").textContent=w.p;$("bubble").textContent=w.hi;
const land=MAP.c.map(c=>`<path d="${c[1]}" data-n="${c[0]}" class="${CL[c[0]]||""}"/>`).join("");
const rts=MAP.rt.map(r=>`<path id="rb-${r.id}" class="rb" d="${r.d}"/>`).join("")+MAP.rt.map(r=>`<path id="rh-${r.id}" class="rh"/>`).join("");
const keys=Object.keys(MAP.pts);
const pins=keys.map(k=>{const p=MAP.pts[k];return `<g class="pin ${p[2]}" data-pin="${k}" tabindex="0" role="button" aria-label="${w.pins[k][0]}" transform="translate(${p[0]} ${p[1]}) scale(${cur[2]/W0})"><circle class="ring" r="7"/><circle class="dot" r="5.5"/><text x="11" y="4.5">${w.pins[k][0]}</text></g>`}).join("");
const lg=[["--line",w.lg[0]],["--acc",w.lg[1]]].map(l=>`<span><i style="background:var(${l[0]})"></i>${l[1]}</span>`).join("");
$("mapui").innerHTML=`<div class="ctrl">${w.views.map(v=>`<button class="btn" data-view="${v[0]}">${v[1]}</button>`).join("")}<button class="btn" id="play">${w.play}</button></div>
<div class="mapbox"><svg id="wsvg" viewBox="${cur.join(" ")}" style="aspect-ratio:${MAP.r}" role="img" aria-label="${w.h}"><g class="land">${land}</g><g>${rts}</g><g>${pins}</g><path id="plane" d="M9 0L-6 -5.5L-3 0L-6 5.5Z"/></svg><div class="zoom"><button class="btn" data-z="in" aria-label="+">+</button><button class="btn" data-z="out" aria-label="−">−</button></div><div class="tip" id="tip"></div></div>
<div class="legend">${lg}</div>
<div class="ctrl">${keys.map(k=>`<button class="btn" data-pin="${k}" aria-pressed="false">${w.pins[k][0]}</button>`).join("")}</div>
<div class="minfo" id="minfo"></div>`;
$("wsvg").classList.toggle("lab",cur[2]<=420);paintSel();
}
function paintSel(){const w=WT[lang];
document.querySelectorAll("[data-pin]").forEach(el=>{const on=el.dataset.pin===sel;el.classList.toggle("sel",on);if(el.tagName==="BUTTON")el.setAttribute("aria-pressed",on)});
$("minfo").innerHTML=sel?`<h3>${w.pins[sel][0]}</h3><p>${w.pins[sel][1]}</p><ul class="dl">${w.pins[sel][2].map(d=>`<li><b>${d[0]}</b> ${d[1]}</li>`).join("")}</ul>`:`<p>${w.hint}</p>`}
function setVB(v){cur=v;const s=$("wsvg");s.setAttribute("viewBox",v.map(n=>n.toFixed(2)).join(" "));s.classList.toggle("lab",v[2]<=420);
s.querySelectorAll(".pin").forEach(g=>{const p=MAP.pts[g.dataset.pin];g.setAttribute("transform",`translate(${p[0]} ${p[1]}) scale(${v[2]/W0})`)})}
function fly(to){cancelAnimationFrame(raf);const from=cur.slice(),t0=performance.now(),dur=RM?0:800;
(function f(n){const k=dur?Math.min((n-t0)/dur,1):1,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;setVB(from.map((a,i)=>a+(to[i]-a)*e));if(k<1)raf=requestAnimationFrame(f)})(t0)}
function select(k){sel=k;paintSel();const p=MAP.pts[k],z=p[3],h=z/MAP.r;fly([p[0]-z/2,p[1]-h/2,z,h])}
async function play(){
if(playing)return;playing=true;sel=null;paintSel();fly(MAP.vb.world);
MAP.rt.forEach(r=>$("rh-"+r.id).setAttribute("d",""));
const pl=$("plane");await new Promise(r=>setTimeout(r,RM?0:850));
for(const r of MAP.rt){const b=$("rb-"+r.id),h=$("rh-"+r.id),L=b.getTotalLength(),dur=RM?10:1700,pts=[];
await new Promise(res=>{const t0=performance.now();(function f(n){const k=Math.min((n-t0)/dur,1),p=b.getPointAtLength(k*L),q=b.getPointAtLength(Math.min(k*L+2,L));
pts.push(p.x.toFixed(1)+" "+p.y.toFixed(1));h.setAttribute("d","M"+pts.join("L"));
pl.setAttribute("transform",`translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI}) scale(${cur[2]/W0*1.4})`);pl.style.opacity=1;
if(k<1)requestAnimationFrame(f);else res()})(t0)})}
pl.style.opacity=0;playing=false}
$("mapui").addEventListener("click",e=>{
const p=e.target.closest("[data-pin]");if(p){select(p.dataset.pin);return}
const v=e.target.closest("[data-view]");if(v){sel=null;paintSel();fly(MAP.vb[v.dataset.view]);return}
const z=e.target.closest("[data-z]");if(z){zoomAt(.5,.5,z.dataset.z==="in"?.6:1/.6);return}
if(e.target.closest("#play"))play()});
$("mapui").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.tagName==="g"&&e.target.dataset.pin){e.preventDefault();select(e.target.dataset.pin)}});
$("mapui").addEventListener("pointermove",e=>{const t=$("tip");if(!t)return;const p=e.target.closest&&e.target.closest("path[data-n]");
if(p){const r=t.parentNode.getBoundingClientRect();t.style.left=(e.clientX-r.left)+"px";t.style.top=(e.clientY-r.top)+"px";t.textContent=p.dataset.n;t.style.opacity=1}else t.style.opacity=0});

/* Haritada kaydırarak yakınlaştırma, sürükleyerek gezinme, pinch */
function clampVB(v){const b=MAP.vb.world,w=Math.min(Math.max(v[2],28),b[2]),h=w/MAP.r;return[Math.min(Math.max(v[0],b[0]),b[0]+b[2]-w),Math.min(Math.max(v[1],b[1]),b[1]+b[3]-h),w,h]}
function zoomAt(px,py,f){cancelAnimationFrame(raf);const x=cur[0]+px*cur[2],y=cur[1]+py*cur[3],w=Math.min(Math.max(cur[2]*f,28),W0),h=w/MAP.r;setVB(clampVB([x-px*w,y-py*h,w,h]))}
$("mapui").addEventListener("wheel",e=>{const s=e.target.closest("#wsvg");if(!s)return;if(e.deltaY>0&&cur[2]>=W0-.5)return;e.preventDefault();const r=s.getBoundingClientRect(),d=Math.max(-120,Math.min(120,e.deltaY))*(e.deltaMode?.05:1);zoomAt((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,Math.exp(d*.0015))},{passive:false});
const ptr=new Map();let lastD=0;
$("mapui").addEventListener("pointerdown",e=>{const s=e.target.closest("#wsvg");if(!s||e.target.closest(".pin"))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);s.setPointerCapture(e.pointerId);s.classList.add("drag");lastD=0});
$("mapui").addEventListener("pointermove",e=>{if(!ptr.has(e.pointerId))return;const r=$("wsvg").getBoundingClientRect(),o=ptr.get(e.pointerId);
if(ptr.size===1){cancelAnimationFrame(raf);setVB(clampVB([cur[0]-(e.clientX-o[0])/r.width*cur[2],cur[1]-(e.clientY-o[1])/r.height*cur[3],cur[2],cur[3]]))}
ptr.set(e.pointerId,[e.clientX,e.clientY]);
if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(lastD)zoomAt(((a[0]+b[0])/2-r.left)/r.width,((a[1]+b[1])/2-r.top)/r.height,lastD/d);lastD=d}});
const endP=e=>{ptr.delete(e.pointerId);lastD=0;if(!ptr.size){const s=$("wsvg");if(s)s.classList.remove("drag")}};
$("mapui").addEventListener("pointerup",endP);$("mapui").addEventListener("pointercancel",endP);

/* Hero: koordinat göstergesi ve imleci izleyen İHA */
const hero=document.querySelector(".hero"),drone=$("drone"),coord=$("coord"),RM2=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover)").matches;
let dx=0,dy=0,dtx=0,dty=0,dOn=false;
function setCoord(fx,fy){const la=(43-fy*7).toFixed(4),lo=(26+fx*19).toFixed(4);coord.textContent=lang==="tr"?`K ${la}   D ${lo}`:`N ${la}   E ${lo}`}
setCoord(.161,.401);
hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();setCoord((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);dtx=e.clientX-r.left;dty=e.clientY-r.top;dOn=true});
hero.addEventListener("pointerleave",()=>dOn=false);
if(fine&&!RM2)(function d(){dx+=(dtx-dx)*.08;dy+=(dty-dy)*.08;const vx=dtx-dx;
drone.style.transform=`translate(${dx+16}px,${dy-34+Math.sin(performance.now()/300)*4}px) rotate(${Math.max(-25,Math.min(25,vx*.15))}deg)`;
drone.style.opacity=dOn?1:0;requestAnimationFrame(d)})();

const lb=$("lb");let lbG=null,lbI=0;
function lbShow(){const g=CIMG[lbG];$("lbimg").src=g[lbI][0];$("lbimg").alt=g[lbI][1];$("lbcap").textContent=g[lbI][1]+(g.length>1?"  ("+(lbI+1)+"/"+g.length+")":"");lb.querySelectorAll(".lbn").forEach(b=>b.hidden=g.length<2)}
function lbOpen(k){lbG=k;lbI=0;lb.hidden=false;lbShow();document.body.style.overflow="hidden"}
function lbClose(){lb.hidden=true;document.body.style.overflow=""}
function lbStep(d){lbI=(lbI+d+CIMG[lbG].length)%CIMG[lbG].length;lbShow()}
lb.addEventListener("click",e=>{const b=e.target.closest("[data-lb]");if(b){const a=b.dataset.lb;if(a==="x")lbClose();else lbStep(a==="n"?1:-1);return}if(e.target===lb||e.target.tagName==="FIGURE")lbClose()});
addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")lbClose();else if(e.key==="ArrowRight")lbStep(1);else if(e.key==="ArrowLeft")lbStep(-1)});
$("certList").addEventListener("click",e=>{if(e.target.closest("[data-certmore]")){certOpen=!certOpen;const y=scrollY;render();scrollTo(0,y)}});
["certList","eduList"].forEach(id=>{$(id).addEventListener("click",e=>{const c=e.target.closest("[data-g]");if(c)lbOpen(c.dataset.g)});
$(id).addEventListener("keydown",e=>{const c=e.target.closest("[data-g]");if(c&&(e.key==="Enter"||e.key===" ")){e.preventDefault();lbOpen(c.dataset.g)}})});

const CV={file:"Selenay-Aydogdu-CV.pdf",pages:["cv-onizleme-1.jpg"]};
const pop=$("pop");
function popOpen(t,sub,body,wide){pop.classList.toggle("wide",!!wide);$("pt").textContent=t;$("ps").textContent=sub;$("pb").innerHTML=body;pop.hidden=false}
function popClose(){pop.hidden=true;pop.classList.remove("wide")}
pop.addEventListener("click",e=>{if(e.target===pop||e.target.closest("[data-pop]"))popClose()});
addEventListener("keydown",e=>{if(!pop.hidden&&e.key==="Escape")popClose()});
function openEdu(i){const p=EDUPOP[lang][i],d=D[lang].edu[i];popOpen(d.o.split(" · ")[0],p.sub,p.secs.map(x=>`<h4>${x.h}</h4>`+(x.p?`<p>${x.p}</p>`:"")+(x.chips?`<div class="chips">${x.chips.map(y=>`<span class="chip">${y}</span>`).join("")}</div>`:"")+(x.items?`<ul>${x.items.map(y=>`<li>${y}</li>`).join("")}</ul>`:"")).join(""))}
$("eduList").addEventListener("click",e=>{const b=e.target.closest(".eb");if(b)openEdu(+b.dataset.e)});
$("eduList").addEventListener("keydown",e=>{const b=e.target.closest(".eb");if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openEdu(+b.dataset.e)}});
$("cvbtn").addEventListener("click",()=>{const t=lang==="tr";
const a=document.createElement("a");a.href=CV.file;a.download="Selenay-Aydogdu-CV.pdf";document.body.appendChild(a);a.click();a.remove();
popOpen(t?"Özgeçmişim":"My CV",t?"İndirme başladı. Hızlı bir bakış için aşağıdan inceleyebilirsin. (Türkçe)":"Download started. Quick preview below. (in Turkish)",
`<div class="cvprev">${CV.pages.map(p=>`<img src="${p}" alt="CV">`).join("")}</div><a class="cta p cvb" href="${CV.file}" download>${t?"PDF’yi tekrar indir":"Download the PDF again"}</a>`,true)});
const ct=document.querySelector(".contact");
ct.addEventListener("pointermove",e=>{const r=ct.getBoundingClientRect();ct.style.setProperty("--px",((e.clientX-r.left)/r.width-.5)*-26+"px");ct.style.setProperty("--py",((e.clientY-r.top)/r.height-.5)*-18+"px")});
const doorIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("open");doorIO.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -4% 0px"});
document.querySelectorAll("main section .wrap").forEach(w=>{w.classList.add("door");w.insertAdjacentHTML("afterbegin",`<i class="beam"></i>`);doorIO.observe(w)});
render();
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){counted=true;setTimeout(countUp,450);o.disconnect()}},{threshold:.3}).observe($("stats"));

/* Keskin, vektör kontur haritası (marching squares) */
const cv=$("map"),cx=cv.getContext("2d"),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const COLS=130,SEG=[0,[3,2],[2,1],[3,1],[0,1],[0,3,2,1],[0,2],[0,3],[0,3],[0,2],[0,1,3,2],[0,1],[3,1],[2,1],[3,2],0];
let rows=0,F,dpr=1,mx=.5,my=.5,tx=.5,ty=.5,t=0,boost=0,rgb=[142,27,58];
function color(){const m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(getComputedStyle(document.documentElement).getPropertyValue("--line").trim());if(m)rgb=[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]}
function size(){dpr=Math.min(devicePixelRatio||1,2);cv.width=cv.clientWidth*dpr;cv.height=cv.clientHeight*dpr;rows=Math.ceil(cv.height/(cv.width/COLS));F=new Float32Array((COLS+1)*(rows+1));color();if(reduce)frame()}
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",color);
addEventListener("resize",size);
addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height});
function frame(){
mx+=(tx-mx)*.05;my+=(ty-my)*.05;t+=.004;boost*=.96;
const mu=mx*6,mv=my*6*rows/COLS,W=COLS+1;
for(let j=0;j<=rows;j++)for(let i=0;i<=COLS;i++){const u=i/COLS*6,v=j/COLS*6,dx=u-mu,dy=v-mv;
F[j*W+i]=Math.sin(u*1.1+t*2)+Math.sin(v*2.1-t*1.6)+Math.sin((u+v)*.8+t)+.8*Math.sin(Math.hypot(u-2,v-1.5)*1.7-t*2)+(2.4+6*boost)*Math.exp(-(dx*dx+dy*dy)*1.2)}
const cs=cv.width/COLS,thin=new Path2D,thick=new Path2D;let li=0;
for(let L=-3.8;L<6.2;L+=.6,li++){const P=li%4===0?thick:thin;
for(let j=0;j<rows;j++)for(let i=0;i<COLS;i++){const o=j*W+i,a=F[o],b=F[o+1],c=F[o+W+1],d=F[o+W];
const k=(a>L?8:0)|(b>L?4:0)|(c>L?2:0)|(d>L?1:0),s=SEG[k];if(!s)continue;
for(let m=0;m<s.length;m+=2){const p=pt(s[m]),q=pt(s[m+1]);P.moveTo(p[0]*cs,p[1]*cs);P.lineTo(q[0]*cs,q[1]*cs)}
function pt(e){return e===0?[i+(L-a)/(b-a),j]:e===1?[i+1,j+(L-b)/(c-b)]:e===2?[i+(L-d)/(c-d),j+1]:[i,j+(L-a)/(d-a)]}}}
cx.clearRect(0,0,cv.width,cv.height);cx.lineJoin="round";
cx.strokeStyle=`rgba(${rgb},.38)`;cx.lineWidth=1.1*dpr;cx.stroke(thin);
cx.strokeStyle=`rgba(${rgb},.85)`;cx.lineWidth=2.2*dpr;cx.stroke(thick)}
hero.addEventListener("pointerdown",e=>{if(e.target.closest("a,button,figure"))return;const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;boost=1});
size();if(!reduce)(function loop(){frame();requestAnimationFrame(loop)})();
