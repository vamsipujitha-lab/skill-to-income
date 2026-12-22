// Path map (prototype, 22 Dec 2026): the QA Automation path as a flow chart.
// Same steps for everyone, then the student picks a language (Java, C# or Python), then the shared steps again.
// Every box opens that course level (its modules and videos). Box colour = how much of it is ticked.
// Built only from our own course data; the two outside boxes link to free official guides.
const QAMAP={
 trunk:[
  {c:"testing",l:[0],s:"Test cases, bug reports, test types"},
  {c:"sql",l:[0,1],t:"SQL for testers",s:"Check the data behind the screen"},
  {c:"github",l:[0,1,2],t:"Git and GitHub",s:"Save and share your test code"},
  {c:"aitest",l:[0],s:"Use AI safely from day one"}],
 langs:{
  java:{name:"Java",why:"Most service companies",prog:"sdet",color:"var(--l-java)",steps:[
   {c:"java",l:[0,1,2],t:"Java: basics, OOP and core APIs"},
   {c:"testing",l:[1],t:"Coding base: Git, web basics, locators"},
   {c:"testing",l:[2]},{c:"testing",l:[3]},
   {c:"testing",l:[4],t:"API testing: Postman and REST Assured"},
   {c:"testing",l:[5],t:"Mobile testing with Appium"},
   {c:"testing",l:[6]},
   {c:"testing",l:[7],t:"Jenkins, CI/CD and advanced skills"}]},
  cs:{name:"C#",why:".NET companies, banks",prog:"sdetcs",color:"var(--l-csqa)",steps:[
   {c:"csqa",l:[0]},{c:"csqa",l:[1]},{c:"csqa",l:[2]},
   {c:"csqa",l:[3],t:"Framework design and Reqnroll"},
   {c:"csqa",l:[4]},{c:"csqa",l:[5]},
   {c:"csqa",l:[6],t:"CI/CD: Azure DevOps and Jenkins"},
   {c:"csqa",l:[7]}]},
  py:{name:"Python",why:"Startups and AI testing",color:"var(--l-python)",note:"Preview track: our Python course plus free official guides. A full Python testing course is planned.",steps:[
   {c:"python",l:[0,1,2],t:"Python: basics to intermediate"},
   {c:"python",l:[3],t:"Python automation and APIs"},
   {u:"https://docs.pytest.org/en/stable/getting-started.html",t:"pytest: write and run tests",s:"Free official guide"},
   {u:"https://playwright.dev/python/docs/intro",t:"Playwright for Python",s:"Free official guide"},
   {c:"testing",l:[4],t:"API testing ideas",s:"Same ideas; in Python use the requests library"},
   {c:"github",l:[4],t:"CI with GitHub Actions"}]}},
 join:[
  {c:"aitest",l:[1,2],t:"AI coding assistants and MCP agents"},
  {c:"aitest",l:[3,4,5],t:"Testing AI apps and AI reliability"},
  {by:{java:{c:"testing",l:[8]},cs:{c:"csqa",l:[8]},py:{c:"aitest",l:[6]}},t:"Career: resume, projects, get hired"},
  {c:"placement",l:[4],t:"Interview practice"}]};
const QALANGS=["java","cs","py"];
let qaLang="java";try{const x=localStorage.getItem("sti-qa-lang");if(QALANGS.includes(x))qaLang=x}catch(e){}
let qaHrs=2,qaHide=false,fmFirst=true;try{const h=+localStorage.getItem("sti-qa-hrs");if([1,2,3,4].includes(h))qaHrs=h}catch(e){}
const MV=(typeof MODV!=="undefined"&&MODV)||{},VV=(typeof VIDEOS!=="undefined"&&VIDEOS)||{};
const hasVid=(c,m)=>!!((MV[c+"::"+m.name]||{}).en||(MV[c+"::"+m.name]||{}).hi||m.topics.some(t=>VV[c+"::"+split(t)[0]]));
// One station: its course, levels, title, link, ticks, hours and modules.
function fmBox(b,lang){const x=b.by?b.by[lang]:b;
 if(x.u)return {t:b.t,s:b.s,href:x.u,ext:true,a:0,n:0,hrs:0,color:"var(--muted)"};
 const S=SYL[x.c];if(!S)return null;const lv=x.l.filter(i=>S.levels[i]);if(!lv.length)return null;
 const ph=parseFloat(S.perDay)*(/min/.test(S.perDay)?1/60:1);
 let a=0,n=0,days=0;const mods=[];lv.forEach(i=>{const L=S.levels[i],[d,m]=counts(x.c,L);a+=d;n+=m;days+=lvDays(L);
  L.modules.forEach((m,j)=>mods.push({name:m.name,href:`#${x.c}:${i}:${j}`,d:m.topics.filter(t=>done[tk(x.c,split(t)[0])]).length,n:m.topics.length,vid:hasVid(x.c,m),full:typeof hasFull==="function"&&hasFull(x.c,m)}))});
 const lab=lv.length>1?`Levels ${lv[0]+1}–${lv[lv.length-1]+1}`:`Level ${lv[0]+1}`;
 return {t:b.t||x.t||S.levels[lv[0]].name,s:b.s||x.s||"",chip:S.short,lab,days,href:`#${x.c}:${lv[0]}`,a,n,hrs:days*ph,mods,color:S.color}}
function fmPath(lang){const L=QAMAP.langs[lang];const mk=(arr,g)=>arr.map(b=>{const o=fmBox(b,lang);if(o)o.g=g;return o}).filter(Boolean);
 return [...mk(QAMAP.trunk,"trunk"),...mk(L.steps,"track"),...mk(QAMAP.join,"join")]}
const fmLeft=b=>b.n?b.hrs*(1-b.a/b.n):0;
const fmDays=h=>Math.max(1,Math.ceil(h/qaHrs));
const fmDate=d=>{const t=new Date(Date.now()+d*864e5);return t.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})};
// Overview: the same path drawn as a small metro map. Tap a station to open it below.
function fmOverview(paths){const X=c=>34+c*46,YR={java:34,cs:78,py:122},Y0=78,W=X(16.6)+30,H=160;
 const pts={};let svg="",dots="";
 QALANGS.forEach(lg=>{const P=paths[lg],tr=P.filter(b=>b.g==="track"),n=tr.length,on=lg===qaLang,o=QAMAP.langs[lg],y=YR[lg];
  const xs=tr.map((b,i)=>X(4+(n>1?i*7/(n-1):0)));
  const d=`M ${X(3)} ${Y0} C ${X(3.6)} ${Y0}, ${X(3.4)} ${y}, ${xs[0]} ${y} L ${xs[n-1]} ${y} C ${xs[n-1]+28} ${y}, ${X(11.4)} ${Y0}, ${X(12)} ${Y0}`;
  svg+=`<path d="${d}" class="ov-line${on?" on":""}" style="--lc:${o.color}" ${on?`pathLength="1"`:""}/>`;
  dots+=`<text x="${xs[0]-6}" y="${y-15}" class="ov-lab${on?" on":""}" style="--lc:${o.color}" data-lang="${lg}">${esc(o.name)}</text>`;
  tr.forEach((b,i)=>{pts[lg+":"+i]={x:xs[i],y,b,on,lg}})});
 const P=paths[qaLang],tr=P.filter(b=>b.g==="trunk"),jn=P.filter(b=>b.g==="join");
 svg=`<path d="M ${X(0)} ${Y0} L ${X(3)} ${Y0}" class="ov-line on" style="--lc:var(--l-testing)" pathLength="1"/><path d="M ${X(12)} ${Y0} L ${X(16.6)} ${Y0}" class="ov-line on" style="--lc:var(--l-aitest)" pathLength="1"/>`+svg;
 tr.forEach((b,i)=>pts["t:"+i]={x:X(i),y:Y0,b,on:true});jn.forEach((b,i)=>pts["j:"+i]={x:X(12+i),y:Y0,b,on:true});
 Object.values(pts).forEach(q=>{const b=q.b,st=b.ext?"ext":b.n&&b.a===b.n?"full":b.a?"part":"none",no=q.on?P.indexOf(b)+1:"";
  dots+=`<g class="ov-st ov-${st}${q.on?" on":""}${b.here?" ov-here":""}" data-no="${no}" ${q.lg&&!q.on?`data-lang="${q.lg}"`:""} transform="translate(${q.x} ${q.y})">${b.here?`<circle r="16" class="ov-pulse"/>`:""}<circle r="${q.on?11:7}"/>${q.on?`<text y="1" class="ov-n">${st==="full"?"✓":no}</text>`:""}</g>`});
 dots+=`<g class="ov-goal" transform="translate(${X(16.6)} ${Y0})"><circle r="14"/><text y="1" class="ov-n">★</text></g>`;
 const a=fmFirst||fmOverview.anim;fmFirst=false;return `<div class="fm-ov${a?" ov-anim":""}"><div class="fm-ovs" id="fmovs" tabindex="0" role="region" aria-label="Overview map of the path. Scroll sideways to see all stations; use the station list below to open them."><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${svg}${dots}</svg></div><p class="fm-cap" id="fmcap" aria-live="polite">Tap a station on the map to jump to it.</p></div>`}
function renderQAMap(pick,anim){if(QALANGS.includes(pick)){qaLang=pick;try{localStorage.setItem("sti-qa-lang",pick)}catch(e){}}
 const v=document.getElementById("view"),L=QAMAP.langs[qaLang];v.style.setProperty("--c",L.color);
 const paths={};QALANGS.forEach(x=>paths[x]=fmPath(x));const path=paths[qaLang];
 const inner=path.filter(b=>!b.ext),hb=path.find(b=>!b.ext&&b.a<b.n)||null;if(hb)hb.here=true;
 const fullN=inner.filter(b=>b.n&&b.a===b.n).length,ta=inner.reduce((s,b)=>s+b.a,0),tn=inner.reduce((s,b)=>s+b.n,0);
 const leftH=inner.reduce((s,b)=>s+fmLeft(b),0),leftD=fmDays(leftH);
 const box=(b,i,ghost)=>{const st=b.ext?"ext":b.n&&b.a===b.n?"full":b.a?"part":"none",p=b.n?Math.round(b.a/b.n*100):0,isH=!!b.here&&!ghost,no=ghost?(i+5):path.indexOf(b)+1;
  const word=b.ext?"Free outside guide":st==="full"?"Done":st==="part"?`${p}% done`:"Not started";
  const dot=st==="full"?"✓":b.ext?"↗":no,id=`fm-s-${no}`,hide=qaHide&&st==="full"&&!ghost;
  const head=`${isH?`<span class="fm-you">▶ You are here</span>`:""}<span class="fm-t">${esc(b.t)}${b.ext?` <span aria-hidden="true">↗</span>`:""}</span>${b.s?`<span class="fm-s">${esc(b.s)}</span>`:""}
   <span class="fm-row">${b.chip?`<span class="fm-chip">${esc(b.chip)}</span><span class="fm-m">${esc(b.lab)} · ${st==="full"?`${b.days} days`:`about ${fmDays(fmLeft(b))} days at ${qaHrs} hr a day`}</span>`:`<span class="fm-chip fm-chipx">Outside guide</span>`}<span class="fm-st">${esc(word)}</span></span>
   ${b.ext?"":`<span class="fm-bar"><i style="width:${p}%"></i></span>`}`;
  const body=b.ext||ghost?`<a class="fm-box" href="${b.ext?U(b.href):esc(b.href)}"${b.ext?` data-ext="1" target="_blank" rel="noopener noreferrer"`:""}${ghost?` tabindex="-1"`:""} style="--bc:${b.color}">${head}</a>`
   :`<div class="fm-box" style="--bc:${b.color}"><button type="button" class="fm-open" aria-expanded="false" aria-controls="${id}-m"><span class="sr">Step ${no}: </span>${head}<span class="fm-chev" aria-hidden="true">▾</span></button>
    <div class="fm-more" id="${id}-m" hidden><p class="fm-mh">${b.mods.length} module${b.mods.length>1?"s":""}. Tap one to open it with its videos.${b.mods.some(m=>m.full)?` "Full course video" means you can also watch the whole module as one video.`:""}</p><ul class="fm-mods">${b.mods.map(m=>`<li><a href="${esc(m.href)}"><span class="fm-mi" aria-hidden="true">${m.d===m.n?"✓":m.vid?"▶":"•"}</span><span class="fm-mn">${esc(m.name)}${m.full?`<span class="fm-full-tag">▶ Full course video</span>`:""}</span><span class="fm-mc">${m.d}/${m.n} topics</span></a></li>`).join("")}</ul>
    <a class="fm-go" href="${esc(b.href)}">${st==="full"?"Review this level":st==="part"?"Continue this level":"Start this level"} →</a></div></div>`;
  return `<li class="fm-step fm-${st}${isH?" fm-here":""}" id="${ghost?"":id}"${hide?" hidden":""}${i!==undefined?` style="--d:${i}"`:""}><span class="fm-dot" style="--p:${p}%" aria-hidden="true"><b>${dot}</b></span>${body}</li>`};
 const tr=path.filter(b=>b.g==="trunk"),jn=path.filter(b=>b.g==="join"),mine=path.filter(b=>b.g==="track");
 const cols=QALANGS.map(x=>{const o=QAMAP.langs[x],on=x===qaLang;
  return `<div class="fm-tcol${on?" on":""}" data-lang="${x}" style="--lc:${o.color}"${on?"":` aria-hidden="true"`}><h3 class="fm-stage"><span class="fm-sn">3</span>${on?"Your ":""}${esc(o.name)} track</h3>${o.note?`<p class="fm-note">${esc(o.note)}</p>`:""}<ol class="fm-col${anim&&on?" fm-anim":""}">${(on?mine:paths[x].filter(b=>b.g==="track")).map((b,i)=>box(b,i,!on)).join("")}</ol></div>`}).join("");
 const prog=L.prog?`#job-${L.prog}`:"#testing",pct=tn?Math.round(ta/tn*100):0,mono={java:"J",cs:"C#",py:"Py"};
 v.innerHTML=`<section class="fm-hero" style="--lc:${L.color}">
  <div class="fm-ring" style="--p:${pct}%" role="img" aria-label="${pct}% of the ${esc(L.name)} path done"><b>${pct}%</b><small>done</small></div>
  <div class="fm-htxt"><div class="fm-eyebrow">Path map · preview</div><h2>QA Automation: the map</h2>
   <p class="fm-hstat"><b>${fullN}</b> of ${inner.length} stations done · <b>${ta}</b> of ${tn} topics · <span class="fm-hlang">${esc(L.name)} track</span></p>
   <p class="fm-eta">${leftH?`At <b>${qaHrs} hr a day</b> you reach the goal in about <b>${leftD} days</b>: around <b>${fmDate(leftD)}</b>.`:"Every station is done."}</p>
   <div class="fm-pace" role="group" aria-label="Hours a day you can study"><span>Your pace:</span>${[1,2,3,4].map(h=>`<button type="button" data-hrs="${h}" aria-pressed="${h===qaHrs}">${h} hr</button>`).join("")}</div>
   <div class="fm-hbtn">${hb?`<a class="btn-main" href="${esc(hb.href)}">Continue: ${esc(hb.t)} →</a>`:`<a class="btn-main" href="#interview">All done: try a mock interview →</a>`}<a class="fm-ghost" href="${prog}">See it as a list, with tasks</a></div></div></section>
 ${(fmOverview.anim=!!anim,fmOverview(paths))}
 <div class="fm-tools"><div class="fm-legend" aria-hidden="true"><span><i class="fm-k fm-k-full">✓</i>Done</span><span><i class="fm-k fm-k-part"></i>In progress</span><span><i class="fm-k">4</i>Not started</span><span><i class="fm-k fm-k-here">▶</i>You are here</span></div>
  <label class="fm-hide"><input type="checkbox" id="fmhide"${qaHide?" checked":""}> Hide finished stations</label></div>
 <div class="fm${anim?" fm-drawn":""}" id="fmap">
  <div class="fm-mid" style="--lc:var(--l-testing)"><h3 class="fm-stage"><span class="fm-sn">1</span>Same for everyone</h3><ol class="fm-col">${tr.map(b=>box(b)).join("")}</ol></div>
  <fieldset class="fm-fork"><legend class="fm-stage"><span class="fm-sn">2</span>Pick your automation language</legend><p class="fm-note">Not sure? Look at 10 job posts in your city and pick the language most of them ask for. You can change this any time; your ticks stay.</p>
   <div class="fm-langs">${QALANGS.map(x=>{const o=QAMAP.langs[x],t=paths[x].filter(b=>b.g==="track"),hr=t.reduce((s,b)=>s+b.hrs,0);return `<label class="fm-lang${x===qaLang?" on":""}" style="--lc:${o.color}"><input type="radio" name="fmlang" value="${x}"${x===qaLang?" checked":""}><span class="fm-mono" aria-hidden="true">${mono[x]}</span><span class="fm-ln">${esc(o.name)}</span><span class="fm-lw">${esc(o.why)}</span><span class="fm-lh">${t.length} stations${hr?` · ${Math.round(hr)} hrs`:""}</span></label>`}).join("")}</div></fieldset>
  <div class="fm-tracks">${cols}</div>
  <div class="fm-mid" style="--lc:var(--l-aitest)"><h3 class="fm-stage"><span class="fm-sn">4</span>Same again for everyone</h3><ol class="fm-col">${jn.map(b=>box(b)).join("")}</ol>
  <a class="fm-goal" href="${prog}"><span class="fm-gstar" aria-hidden="true">★</span><b>Goal: interview-ready</b><span>Open the full ${esc(L.prog?PROGRAMS[L.prog].name:"Testing course")} for its plan, tasks and milestones</span></a></div>
 </div>`;
 markDead(v);fmWire(v,path);}
function fmOpen(li,on){const bt=li&&li.querySelector(".fm-open");if(!bt)return;const m=document.getElementById(bt.getAttribute("aria-controls"));const o=on===undefined?bt.getAttribute("aria-expanded")!=="true":on;bt.setAttribute("aria-expanded",o);m.hidden=!o;li.classList.toggle("open",o)}
function fmWire(v,path){
 const sw=lg=>{const r=v.querySelector(`input[value=${lg}]`);if(r){r.checked=true;r.dispatchEvent(new Event("change"))}};
 v.querySelectorAll("input[name=fmlang]").forEach(r=>r.addEventListener("change",()=>{const y=scrollY;renderQAMap(r.value,true);try{history.replaceState(null,"","#map-qa:"+r.value)}catch(e){}scrollTo(0,y);const f=v.querySelector(`input[value=${r.value}]`);if(f)f.focus()}));
 v.querySelectorAll(".fm-tcol:not(.on)").forEach(c=>c.addEventListener("click",()=>sw(c.dataset.lang)));
 v.querySelectorAll(".fm-open").forEach(b=>b.addEventListener("click",()=>fmOpen(b.closest(".fm-step"))));
 v.querySelectorAll("[data-hrs]").forEach(b=>b.addEventListener("click",()=>{qaHrs=+b.dataset.hrs;try{localStorage.setItem("sti-qa-hrs",qaHrs)}catch(e){}const y=scrollY;renderQAMap();scrollTo(0,y);const f=v.querySelector(`[data-hrs="${qaHrs}"]`);if(f)f.focus()}));
 const hd=v.querySelector("#fmhide");if(hd)hd.addEventListener("change",()=>{qaHide=hd.checked;const y=scrollY;renderQAMap();scrollTo(0,y);const f=v.querySelector("#fmhide");if(f)f.focus()});
 // Overview map: hover shows the name; tap jumps to the station and opens it; tap another line to switch language.
 const cap=v.querySelector("#fmcap"),ov=v.querySelector("#fmovs");if(!ov)return;
 const info=g=>{const no=+g.dataset.no,b=path[no-1];return b?`Station ${no}: ${b.t}. ${b.ext?"Free outside guide":b.n&&b.a===b.n?"Done":b.a?Math.round(b.a/b.n*100)+"% done":"Not started"}${b.here?". You are here":""}.`:""};
 ov.addEventListener("mouseover",e=>{const g=e.target.closest(".ov-st.on");if(g)cap.textContent=info(g)});
 ov.addEventListener("click",e=>{const l=e.target.closest("[data-lang]");if(l){sw(l.dataset.lang);return}const g=e.target.closest(".ov-st.on");if(!g)return;
  const li=document.getElementById("fm-s-"+g.dataset.no);cap.textContent=info(g);if(!li)return;if(li.hidden){li.hidden=false}
  if(li.querySelector(".fm-open"))fmOpen(li,true);scrollToEl(li);li.classList.remove("flash");void li.offsetWidth;li.classList.add("flash")});
 const h=ov.querySelector(".ov-here");if(h&&ov.scrollWidth>ov.clientWidth){const x=+h.getAttribute("transform").match(/[\d.]+/)[0];ov.scrollLeft=Math.max(0,x-ov.clientWidth/2)}}
