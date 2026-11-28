// Free tools: search everything, resume builder, mock interview, my progress (streaks, badges, quests), where to apply,
// and the "What's new" note. Everything runs in the browser: nothing is uploaded, and saved data stays in this browser.
// Loaded before app.js; the functions use app.js helpers (esc, U, SYL, ORDER, done, counts, split, saveFile …) when called.

const FREETOOLS={
 search:{name:"Search everything",short:"Search",icon:"🔎"},
 resume:{name:"Resume builder",short:"Resume",icon:"📄"},
 interview:{name:"Mock interview",short:"Mock interview",icon:"🎤"},
 me:{name:"My progress and badges",short:"My progress",icon:"🏆"},
 apply:{name:"Where to apply",short:"Where to apply",icon:"💼"}
};
const isTool=k=>Object.prototype.hasOwnProperty.call(FREETOOLS,k);
const hasOwn=(o,k)=>!!o&&typeof o==="object"&&Object.prototype.hasOwnProperty.call(o,k);
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==="object"&&!Array.isArray(v)?v:d}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const clip=(s,n)=>String(s==null?"":s).slice(0,n);
const okUrl=u=>/^https:\/\/[^\s"'<>]{3,300}$/i.test(u||"");

// A tool can leave timers, voices or the microphone running; the router calls stopTool() before every page change.
let toolCleanup=null;
function stopTool(){if(toolCleanup){try{toolCleanup()}catch(e){}toolCleanup=null}
 document.body&&document.body.classList.remove("printok")}

// ---------- Activity log: one small record per day, used for streaks, quests and badges ----------
const ACT="sti-activity-v1",IVK="sti-interview-v1",RSK="sti-resume-v1",NEWSK="sti-news-seen";
const dkey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const dayActive=(d,k)=>hasOwn(d,k)&&Object.values(d[k]||{}).some(v=>+v>0);
function streakOf(d){let n=0;const t=new Date();if(!dayActive(d,dkey(t)))t.setDate(t.getDate()-1);
 while(n<4000&&dayActive(d,dkey(t))){n++;t.setDate(t.getDate()-1)}return n}
function actData(){const a=jget(ACT,{});return {d:hasOwn(a,"d")&&typeof a.d==="object"?a.d:{},best:+a.best||0}}
function logAct(kind,n=1){const a=actData(),k=dkey(),day=hasOwn(a.d,k)&&typeof a.d[k]==="object"?a.d[k]:{};
 day[kind]=(+day[kind]||0)+n;a.d[k]=day;const keys=Object.keys(a.d).sort();while(keys.length>400)delete a.d[keys.shift()];
 a.best=Math.max(a.best,streakOf(a.d));jset(ACT,a);toolbarStreak()}
// Monday-to-Sunday totals for this week.
function weekDays(){const t=new Date(),dow=(t.getDay()+6)%7,o=[];for(let i=0;i<=dow;i++){const x=new Date(t);x.setDate(t.getDate()-dow+i);o.push(dkey(x))}return o}
function weekSum(kind){const {d}=actData();const days=weekDays();
 if(kind==="days")return days.filter(k=>dayActive(d,k)).length;return days.reduce((s,k)=>s+(hasOwn(d,k)?+d[k][kind]||0:0),0)}
// Any ticked box (topic, task, DSA problem) counts as activity for today.
if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("change",e=>{const t=e.target;
 if(t&&t.matches&&t.matches("input[type=checkbox][data-id]")&&t.checked)logAct("t")},true);

// ---------- Tool bar under the header ----------
function toolbar(cur){const el=document.getElementById("toolbar");if(!el){toolbarStreak();return}
 const it=[["practice","🧩","Practice hub"],...Object.keys(FREETOOLS).map(k=>[k,FREETOOLS[k].icon,FREETOOLS[k].short])];
 el.innerHTML=`<span class="tblab">Free tools</span>${it.map(([k,i,l])=>`<a class="tbl" href="#${k}"${k===cur?' aria-current="page"':""}><span aria-hidden="true">${i}</span> ${esc(l)}</a>`).join("")}<span class="tbstreak" id="tbstreak" hidden></span>`;
 toolbarStreak()}
function toolbarStreak(){const el=document.getElementById("tbstreak");if(!el)return;const s=streakOf(actData().d);
 el.hidden=s<1;el.textContent=s?`🔥 ${s}-day streak`:""}

// ---------- 1. Search everything ----------
let SIDX=null,TOPICAT={};
function buildIdx(){const o=[];TOPICAT={};
 ORDER.forEach(k=>{const S=SYL[k];o.push({k:"Course",t:S.name,s:`${S.group} · ${S.days} days`,h:"#"+k});
  S.levels.forEach((L,i)=>L.modules.forEach((m,j)=>m.topics.forEach(tp=>{const [nm,ds]=split(tp);TOPICAT[k+"::"+nm]=`#${k}:${i}:${j}`;
   o.push({k:"Topic",t:nm,s:`${S.short} › Level ${i+1} › ${m.name}`,d:ds,h:`#${k}:${i}:${j}`})})))});
 PORDER.forEach(p=>o.push({k:"Program",t:PROGRAMS[p].name,s:"Job program",h:"#job-"+p}));
 const q=x=>Array.isArray(x)?x[0]:x;
 if(typeof QB==="object")Object.keys(QB).forEach(k=>{if(!hasOwn(SYL,k))return;const c=QB[k],S=SYL[k];
  [["full","Interview question"],["prog","Interview program"],["tasks","Practical task"]].forEach(([f,lab])=>(Array.isArray(c[f])?c[f]:[]).forEach(x=>o.push({k:"Question",t:q(x),s:`${S.short} › ${lab}`,h:`#${k}:questions`})));
  Object.keys(c.topics||{}).forEach(tn=>(Array.isArray(c.topics[tn])?c.topics[tn]:[]).forEach(x=>o.push({k:"Question",t:q(x),s:`${S.short} › ${tn}`,h:TOPICAT[k+"::"+tn]||"#"+k})))});
 if(typeof CERTS==="object")Object.keys(CERTS).forEach(k=>hasOwn(SYL,k)&&(CERTS[k]||[]).forEach(c=>o.push({k:"Certificate",t:c.name,s:`${SYL[k].short}${c.by?" › "+c.by:""}`,h:`#${k}:certs`})));
 Object.keys(FREETOOLS).forEach(t=>o.push({k:"Tool",t:FREETOOLS[t].name,s:"Free tool",h:"#"+t}));
 o.forEach(x=>{x.x=(x.t+" "+x.s+" "+(x.d||"")).toLowerCase();x.tl=x.t.toLowerCase()});SIDX=o}
const KINDS=["Course","Program","Tool","Topic","Certificate","Question"];
function searchIdx(qs){if(!SIDX)buildIdx();const q=qs.toLowerCase().replace(/\s+/g," ").trim().slice(0,80);if(q.length<2)return [];
 const stem=t=>t.length>4?t.replace(/(ies)$/,"y").replace(/(es|s|ing)$/,""):t;const toks=q.split(" ").filter(Boolean).slice(0,8).map(stem);const r=[];
 for(const x of SIDX){if(!toks.every(t=>x.x.includes(t)))continue;
  const sc=(x.tl===q?50:0)+(x.tl.startsWith(q)?20:0)+(x.tl.includes(q)?10:0)+toks.filter(t=>x.tl.includes(t)).length*3-KINDS.indexOf(x.k);r.push([sc,x])}
 return r.sort((a,b)=>b[0]-a[0]).map(a=>a[1])}
function renderSearch(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 v.innerHTML=`<p class="eyebrow">Free tool</p><h2 class="ttl">🔎 Search everything</h2>
 <p class="lead2">Find any course, job program, topic, interview question or certificate on this site.</p>
 <div class="tsearch"><label for="sq" class="sr">Search</label><input id="sq" type="search" autocomplete="off" spellcheck="false" maxlength="80" placeholder="Try: docker, linked list, SQL joins, GATE, resume…"></div>
 <p class="tcount" id="scount" aria-live="polite"></p><div id="sres"></div>`;
 const inp=document.getElementById("sq"),out=document.getElementById("sres"),cnt=document.getElementById("scount");let tm=0;
 const run=()=>{const r=searchIdx(inp.value);if(inp.value.trim().length<2){cnt.textContent="Type at least 2 letters.";out.innerHTML="";return}
  cnt.textContent=r.length?`${r.length>200?"200+":r.length} match${r.length===1?"":"es"}`:"No matches. Try fewer or shorter words.";
  const by={};r.slice(0,200).forEach(x=>(by[x.k]=by[x.k]||[]).push(x));
  out.innerHTML=KINDS.filter(k=>by[k]).map(k=>`<section class="block sgrp"><h3 class="sec">${esc(k==="Question"?"Questions":k+"s")} <span class="qcount">${by[k].length}</span></h3><ul class="slist">${by[k].slice(0,k==="Question"?25:15).map(x=>`<li><a href="${esc(x.h)}"><b>${esc(x.t)}</b><span>${esc(x.s)}</span></a></li>`).join("")}</ul>${by[k].length>(k==="Question"?25:15)?`<p class="hint">Showing the best ${k==="Question"?25:15}. Add another word to narrow it down.</p>`:""}</section>`).join("")};
 inp.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(run,140)});toolCleanup=()=>clearTimeout(tm);
 setTimeout(()=>inp.focus(),0);run()}

// ---------- 2. Resume builder ----------
const RS_DEF=()=>({v:1,tpl:"classic",name:"",head:"",email:"",phone:"",city:"",linkedin:"",github:"",site:"",summary:"",skills:"",useCourses:true,
 edu:[{deg:"",inst:"",yrs:"",score:""}],exp:[],proj:[],cert:[],ach:""});
const RS_LIM={name:80,head:120,email:120,phone:30,city:80,linkedin:200,github:200,site:200,summary:900,skills:600,ach:900};
const RS_ROW={edu:[["deg","Degree / course","B.E. Computer Science"],["inst","College / school","ABC Institute of Technology"],["yrs","Years","2022 – 2026"],["score","Score (optional)","CGPA 8.1"]],
 exp:[["role","Role","QA Intern"],["org","Company","XYZ Pvt Ltd"],["dates","Dates","Jun 2025 – Aug 2025"],["pts","What you did (one point per line, with numbers)","Wrote 120 test cases for the login module\nFound 18 bugs before release"]],
 proj:[["name","Project name","Student records manager"],["link","GitHub or live link (required)","https://github.com/you/project"],["tech","Tools used","C, file handling"],["pts","What it does (one point per line)","Adds, searches and edits records saved to a file"]],
 cert:[["name","Certificate","AWS Certified Cloud Practitioner"],["org","Issued by","Amazon Web Services"],["year","Year","2026"],["link","Credential link (optional)","https://…"]]};
const RS_MAX={edu:4,exp:6,proj:8,cert:8};
function rsLoad(){const d=RS_DEF(),s=jget(RSK,{});const o={...d};
 Object.keys(RS_LIM).forEach(k=>{if(typeof s[k]==="string")o[k]=clip(s[k],RS_LIM[k])});
 o.tpl=s.tpl==="compact"?"compact":"classic";o.useCourses=s.useCourses!==false;
 Object.keys(RS_ROW).forEach(g=>{if(Array.isArray(s[g]))o[g]=s[g].slice(0,RS_MAX[g]).filter(r=>r&&typeof r==="object").map(r=>{const x={};RS_ROW[g].forEach(([f])=>x[f]=clip(r[f],f==="pts"?1200:300));if(typeof r.src==="string")x.src=clip(r.src,20);return x})});
 return o}
const GHREPO=/^https:\/\/github\.com\/([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\/([A-Za-z0-9._-]{1,100}?)(?:\.git)?\/?$/;
const GHS={}; // link -> {ok,msg}
function startedCourses(){return ORDER.filter(k=>counts(k)[0]>0)}
function rsProblems(r){const p=[];
 if(!r.name.trim())p.push("Add your name.");
 if(r.email&&!/^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(r.email.trim()))p.push("The email does not look right.");
 if(!r.email.trim())p.push("Add an email address.");
 if(r.phone&&!/^[+0-9 ()-]{7,20}$/.test(r.phone.trim()))p.push("The phone number has letters or is too short.");
 [["linkedin","LinkedIn"],["github","GitHub profile"],["site","Portfolio"]].forEach(([k,l])=>{if(r[k].trim()&&!okUrl(r[k].trim()))p.push(`${l} link must start with https://`)});
 if(r.linkedin.trim()&&okUrl(r.linkedin.trim())&&!/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\//i.test(r.linkedin.trim()))p.push("LinkedIn link should look like https://www.linkedin.com/in/your-name");
 r.proj.forEach((x,i)=>{const n=x.name.trim()||`Project ${i+1}`;if(!x.link.trim())p.push(`"${n}" is left out: add its GitHub or live link.`);
  else if(!okUrl(x.link.trim()))p.push(`"${n}" link must start with https://`);
  else if(GHS[x.link.trim()]&&!GHS[x.link.trim()].ok)p.push(`"${n}": ${GHS[x.link.trim()].msg}`)});
 if(!r.proj.some(x=>okUrl(x.link.trim())))p.push("Add at least one project with a working link: recruiters open these first.");
 return p}
function rsSkills(r){const s=r.skills.split(/[,\n]/).map(x=>x.trim()).filter(Boolean);
 const self=r.useCourses?startedCourses().map(k=>SYL[k].name.replace(/\s*\(.*\)$/,"")):[];return {s,self}}
const rsProjOk=x=>okUrl(x.link.trim())&&!(GHS[x.link.trim()]&&!GHS[x.link.trim()].ok);
// ATS-friendly: one column, standard headings, plain text, no tables, icons or images.
// Make contact details and project/certificate links clickable in the PDF and Word file (text stays the same for ATS).
function rsHref(x){x=(x||"").trim();if(/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(x))return "mailto:"+x;
 if(/^\+?[\d][\d\s()-]{6,18}$/.test(x))return "tel:"+x.replace(/[^\d+]/g,"");
 if(okUrl(x))return x;if(/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/[^\s"'<>]*)?$/i.test(x)&&okUrl("https://"+x))return "https://"+x;return ""}
function rsA(x){const h=rsHref(x);return h?`<a href="${esc(h)}">${esc(x.trim())}</a>`:esc(x.trim())}
function rsHtml(r){const e=esc,pts=t=>t.split("\n").map(x=>x.replace(/^[-•*\s]+/,"").trim()).filter(Boolean);
 const {s,self}=rsSkills(r);const contact=[r.email,r.phone,r.city,r.linkedin,r.github,r.site].map(x=>x.trim()).filter(Boolean);
 const sec=(t,b)=>b?`<section><h2>${t}</h2>${b}</section>`:"";
 const list=a=>a.length?`<ul>${a.map(x=>`<li>${e(x)}</li>`).join("")}</ul>`:"";
 const projs=r.proj.filter(rsProjOk),edu=r.edu.filter(x=>x.deg.trim()||x.inst.trim()),exp=r.exp.filter(x=>x.role.trim()||x.org.trim()),cert=r.cert.filter(x=>x.name.trim());
 return `<div class="rs-paper rs-${r.tpl}"><header><h1>${e(r.name.trim()||"Your Name")}</h1>${r.head.trim()?`<p class="rs-head">${e(r.head.trim())}</p>`:""}${contact.length?`<p class="rs-contact">${contact.map(rsA).join(" | ")}</p>`:""}</header>
 ${sec("Summary",r.summary.trim()?`<p>${e(r.summary.trim())}</p>`:"")}
 ${sec("Skills",(s.length?`<p>${e(s.join(", "))}</p>`:"")+(self.length?`<p><b>Self-study:</b> ${e(self.join(", "))}</p>`:""))}
 ${sec("Experience",exp.map(x=>`<div class="rs-item"><p class="rs-row"><span><b>${e(x.role.trim())}</b>${x.org.trim()?`, ${e(x.org.trim())}`:""}</span><span>${e(x.dates.trim())}</span></p>${list(pts(x.pts))}</div>`).join(""))}
 ${sec("Projects",projs.map(x=>`<div class="rs-item"><p class="rs-row"><span><b>${e(x.name.trim()||"Project")}</b>${x.tech.trim()?` | ${e(x.tech.trim())}`:""}</span></p><p class="rs-link">${rsA(x.link)}</p>${list(pts(x.pts))}</div>`).join(""))}
 ${sec("Education",edu.map(x=>`<div class="rs-item"><p class="rs-row"><span><b>${e(x.deg.trim())}</b>${x.inst.trim()?`, ${e(x.inst.trim())}`:""}</span><span>${e(x.yrs.trim())}</span></p>${x.score.trim()?`<p>${e(x.score.trim())}</p>`:""}</div>`).join(""))}
 ${sec("Certifications",cert.length?`<ul>${cert.map(x=>`<li>${e(x.name.trim())}${x.org.trim()?`, ${e(x.org.trim())}`:""}${x.year.trim()?` (${e(x.year.trim())})`:""}${okUrl(x.link.trim())?` | ${rsA(x.link)}`:""}</li>`).join("")}</ul>`:"")}
 ${sec("Achievements",list(pts(r.ach)))}</div>`}
function rsText(r){const pts=t=>t.split("\n").map(x=>x.replace(/^[-•*\s]+/,"").trim()).filter(Boolean);const o=[],NL2="\r\n";
 const {s,self}=rsSkills(r);o.push((r.name.trim()||"Your Name").toUpperCase());if(r.head.trim())o.push(r.head.trim());
 o.push([r.email,r.phone,r.city,r.linkedin,r.github,r.site].map(x=>x.trim()).filter(Boolean).join(" | "));
 const sec=(t,lines)=>{if(lines.length){o.push("",t.toUpperCase(),...lines)}};
 sec("Summary",r.summary.trim()?[r.summary.trim()]:[]);
 sec("Skills",[...(s.length?[s.join(", ")]:[]),...(self.length?["Self-study: "+self.join(", ")]:[])]);
 sec("Experience",r.exp.filter(x=>x.role.trim()||x.org.trim()).flatMap(x=>[`${x.role.trim()}${x.org.trim()?", "+x.org.trim():""}${x.dates.trim()?"  ("+x.dates.trim()+")":""}`,...pts(x.pts).map(p=>"- "+p)]));
 sec("Projects",r.proj.filter(rsProjOk).flatMap(x=>[`${x.name.trim()||"Project"}${x.tech.trim()?" | "+x.tech.trim():""}`,x.link.trim(),...pts(x.pts).map(p=>"- "+p)]));
 sec("Education",r.edu.filter(x=>x.deg.trim()||x.inst.trim()).flatMap(x=>[`${x.deg.trim()}${x.inst.trim()?", "+x.inst.trim():""}${x.yrs.trim()?"  ("+x.yrs.trim()+")":""}`,...(x.score.trim()?[x.score.trim()]:[])]));
 sec("Certifications",r.cert.filter(x=>x.name.trim()).map(x=>`- ${x.name.trim()}${x.org.trim()?", "+x.org.trim():""}${x.year.trim()?" ("+x.year.trim()+")":""}${okUrl(x.link.trim())?" | "+x.link.trim():""}`));
 sec("Achievements",pts(r.ach).map(p=>"- "+p));return o.join(NL2)+NL2}
const RS_DOC_CSS="a{color:#000}body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#000;margin:0.6in}h1{font-size:20pt;margin:0}h2{font-size:12pt;text-transform:uppercase;border-bottom:1px solid #000;margin:14pt 0 4pt}p{margin:2pt 0}ul{margin:2pt 0 4pt 18pt;padding:0}.rs-row span{float:right}.rs-contact,.rs-head{margin:2pt 0}";
async function ghCheck(link){const m=GHREPO.exec(link);if(!m)return null;if(GHS[link]&&GHS[link].ok!==undefined&&!GHS[link].retry)return GHS[link];
 try{const r=await fetch(`https://api.github.com/repos/${m[1]}/${m[2]}`,{headers:{Accept:"application/vnd.github+json"},credentials:"omit",referrerPolicy:"no-referrer"});
  if(r.status===200){const j=await r.json();GHS[link]=j&&j.private===false?{ok:true,msg:`public repository${j.pushed_at?`, last updated ${String(j.pushed_at).slice(0,10)}`:""}`}:{ok:false,msg:"repository is not public"}}
  else if(r.status===404)GHS[link]={ok:false,msg:"repository not found or private. Make it public on GitHub."};
  else if(r.status===403||r.status===429)GHS[link]={ok:undefined,retry:true,msg:"GitHub check limit reached for now; try again in an hour."};
  else GHS[link]={ok:undefined,retry:true,msg:`GitHub answered ${r.status}; try again later.`}}
 catch(e){GHS[link]={ok:undefined,retry:true,msg:"could not reach GitHub; check your internet."}}
 return GHS[link]}
function renderResume(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");document.body.classList.add("printok");
 let r=rsLoad();const e=esc;
 const fld=(k,lab,ph,type="text",big)=>`<label class="rf"><span>${lab}</span>${big?`<textarea data-k="${k}" rows="4" maxlength="${RS_LIM[k]}" placeholder="${e(ph)}">${e(r[k])}</textarea>`:`<input data-k="${k}" type="${type}" maxlength="${RS_LIM[k]}" placeholder="${e(ph)}" value="${e(r[k])}">`}</label>`;
 const rows=g=>r[g].map((x,i)=>`<fieldset class="rrow"><legend>${({edu:"Education",exp:"Experience",proj:"Project",cert:"Certificate"})[g]} ${i+1}</legend>${RS_ROW[g].map(([f,lab,ph])=>`<label class="rf"><span>${lab}</span>${f==="pts"?`<textarea data-g="${g}" data-i="${i}" data-f="${f}" rows="3" maxlength="1200" placeholder="${e(ph)}">${e(x[f])}</textarea>`:`<input data-g="${g}" data-i="${i}" data-f="${f}" maxlength="300" placeholder="${e(ph)}" value="${e(x[f])}"${f==="link"?' inputmode="url"':""}>`}</label>`).join("")}${g==="proj"?`<p class="ghst" data-gh="${i}" aria-live="polite"></p>`:""}<button type="button" class="ghost sm" data-del="${g}" data-i="${i}">Remove</button></fieldset>`).join("")+(r[g].length<RS_MAX[g]?`<button type="button" class="ghost" data-add="${g}">+ Add ${({edu:"education",exp:"experience",proj:"project",cert:"certificate"})[g]}</button>`:"");
 const sugg=()=>{const ks=startedCourses().filter(k=>(CAP[k]||[]).length);if(!ks.length)return `<p class="hint">Tick topics in a course and its capstone projects will show here, ready to add.</p>`;
  return `<ul class="rsugg">${ks.flatMap(k=>(CAP[k]||[]).map((c,j)=>[k,j,c])).slice(0,24).map(([k,j,c])=>`<li><span><b>${e(c.t)}</b> <small>${e(SYL[k].short)} · ${e(c.lv||"")}</small></span><button type="button" class="ghost sm" data-cap="${e(k)}" data-j="${j}"${r.proj.some(p=>p.src===k&&p.name===c.t)?" disabled":""}>Add</button></li>`).join("")}</ul>`};
 const draw=()=>{v.innerHTML=`<p class="eyebrow">Free tool</p><h2 class="ttl">📄 Resume builder</h2>
 <p class="lead2">Make a clean, ATS-friendly resume (one column, standard headings) and download it as PDF, Word or text. What you type stays only in this browser.</p>
 <div class="rs-grid"><form class="rs-form" id="rsf" autocomplete="on" onsubmit="return false">
  <section class="block"><h3 class="sec">About you</h3>${fld("name","Full name","Priya Sharma")}${fld("head","Headline","Final-year CSE student | Java, SQL, Selenium")}${fld("email","Email","priya@example.com","email")}${fld("phone","Phone","+91 98765 43210","tel")}${fld("city","City","Bengaluru")}${fld("linkedin","LinkedIn","https://www.linkedin.com/in/your-name","url")}${fld("github","GitHub profile","https://github.com/your-name","url")}${fld("site","Portfolio (optional)","https://your-site.com","url")}</section>
  <section class="block"><h3 class="sec">Summary</h3>${fld("summary","2–3 lines about what you do and want","Final-year student who builds and tests web apps. Looking for an entry-level QA automation role.","text",true)}</section>
  <section class="block"><h3 class="sec">Skills</h3>${fld("skills","Skills (separate with commas)","Java, SQL, Selenium, Git, Postman","text",true)}
   <label class="rchk"><input type="checkbox" id="usec"${r.useCourses?" checked":""}> Add the courses I study on this site as "Self-study" (${startedCourses().length} started)</label>
   <p class="hint">Ticks are your own record, so courses appear as self-study, never as certificates.</p></section>
  <section class="block"><h3 class="sec">Projects</h3><p class="hint">Only projects with a working GitHub or live link go on the resume: recruiters open these first. GitHub links are checked to be real, public repositories.</p>${rows("proj")}<details class="rsd"><summary>Add a capstone project from your courses</summary>${sugg()}</details></section>
  <section class="block"><h3 class="sec">Experience (internships, jobs, freelance)</h3>${rows("exp")}</section>
  <section class="block"><h3 class="sec">Education</h3>${rows("edu")}</section>
  <section class="block"><h3 class="sec">Certifications</h3><p class="hint">Only real certificates from the issuer, ideally with a credential link.</p>${rows("cert")}</section>
  <section class="block"><h3 class="sec">Achievements (optional)</h3>${fld("ach","One per line","Top 10 in college hackathon 2025","text",true)}</section>
 </form>
 <div class="rs-side"><div class="rs-tools"><label>Style <select id="rstpl"><option value="classic"${r.tpl==="classic"?" selected":""}>Classic</option><option value="compact"${r.tpl==="compact"?" selected":""}>Compact (fits more on one page)</option></select></label>
  <div class="rs-btns"><button type="button" id="rspdf">⬇ PDF</button><button type="button" class="ghost" id="rsdoc">⬇ Word</button><button type="button" class="ghost" id="rstxt">⬇ Text</button><button type="button" class="ghost" id="rsgh">Check GitHub links</button></div>
  <p class="hint">PDF: your browser's print window opens. Choose <b>Save as PDF</b>.</p><ul class="rsprob" id="rsprob" aria-live="polite"></ul><p class="tst" id="rsst" aria-live="polite"></p></div>
  <div class="rs-prev" id="rsprev" aria-label="Resume preview"></div>
  <details class="rsd"><summary>Tips that get resumes shortlisted</summary><ul><li>Keep it to one page if you have under 3 years of experience.</li><li>Copy key words from the job post (for example "Selenium", "REST API") into your skills and project points.</li><li>Start each point with an action and a number: "Automated 40 test cases, cutting test time by 60%".</li><li>Use the same file for every job, but change the headline and summary for each one.</li><li>Name the file like <code>Priya-Sharma-QA-Resume.pdf</code>.</li></ul></details>
  <p class="hint">Your resume is saved only in this browser. <button type="button" class="linkbtn" id="rsclr">Delete my resume data</button></p></div></div>`;
  paint();(r.proj||[]).forEach((x,i)=>ghPaint(i,x.link.trim()))};
 const save=()=>jset(RSK,r);
 const paint=()=>{const pv=document.getElementById("rsprev");if(pv)pv.innerHTML=rsHtml(r);const pr=document.getElementById("rsprob");if(pr){const p=rsProblems(r);pr.innerHTML=p.map(x=>`<li>${e(x)}</li>`).join("")}};
 const ghPaint=(i,link)=>{const el=v.querySelector(`[data-gh="${i}"]`);if(!el)return;const st=GHS[link];
  el.textContent=!link?"":!GHREPO.test(link)?(okUrl(link)?"Live link (not checked).":""):st?(st.ok?"✓ "+st.msg:st.ok===false?"✗ "+st.msg:"… "+st.msg):"Press Check GitHub links to confirm it is public.";el.className="ghst"+(st&&st.ok?" ok":st&&st.ok===false?" bad":"")};
 let tm=0;const later=()=>{clearTimeout(tm);tm=setTimeout(()=>{save();paint()},180)};
 const ac=new AbortController(),on={signal:ac.signal}; // listeners on #view are removed when you leave the page
 draw();
 v.addEventListener("input",ev=>{const t=ev.target;if(t.dataset.k&&hasOwn(RS_LIM,t.dataset.k)){r[t.dataset.k]=clip(t.value,RS_LIM[t.dataset.k]);later()}
  else if(t.dataset.g&&hasOwn(RS_ROW,t.dataset.g)){const row=r[t.dataset.g][+t.dataset.i];if(row&&RS_ROW[t.dataset.g].some(([f])=>f===t.dataset.f)){row[t.dataset.f]=clip(t.value,t.dataset.f==="pts"?1200:300);if(t.dataset.f==="link")ghPaint(+t.dataset.i,row.link.trim());later()}}},on);
 v.addEventListener("change",ev=>{const t=ev.target;if(t.id==="usec"){r.useCourses=t.checked;save();paint()}if(t.id==="rstpl"){r.tpl=t.value==="compact"?"compact":"classic";save();paint()}},on);
 v.addEventListener("click",async ev=>{const b=ev.target.closest&&ev.target.closest("button");if(!b)return;const st=document.getElementById("rsst");
  if(b.dataset.add&&hasOwn(RS_ROW,b.dataset.add)){const g=b.dataset.add;if(r[g].length<RS_MAX[g]){const x={};RS_ROW[g].forEach(([f])=>x[f]="");r[g].push(x);save();draw();const ins=v.querySelectorAll(`[data-g="${g}"][data-i="${r[g].length-1}"]`);if(ins[0])ins[0].focus()}}
  else if(b.dataset.del&&hasOwn(RS_ROW,b.dataset.del)){r[b.dataset.del].splice(+b.dataset.i,1);save();draw()}
  else if(b.dataset.cap&&hasOwn(SYL,b.dataset.cap)){const c=(CAP[b.dataset.cap]||[])[+b.dataset.j];if(c&&r.proj.length<RS_MAX.proj){r.proj.push({name:clip(c.t,300),link:"",tech:clip((c.c||[]).join(", "),300),pts:clip(c.b||"",1200),src:b.dataset.cap});save();draw();const ins=v.querySelector(`[data-g="proj"][data-i="${r.proj.length-1}"][data-f="link"]`);if(ins){ins.focus();ins.scrollIntoView({block:"center"})}}}
  else if(b.id==="rsgh"){const ls=r.proj.map(x=>x.link.trim()),gh=ls.filter(l=>GHREPO.test(l));if(!gh.length){st.textContent="No GitHub project links to check yet.";return}
   st.textContent="Checking with GitHub…";for(const l of gh.slice(0,8)){if(GHS[l]&&GHS[l].retry)delete GHS[l];await ghCheck(l)}ls.forEach((l,i)=>ghPaint(i,l));paint();
   const bad=gh.filter(l=>GHS[l]&&GHS[l].ok===false).length;st.textContent=bad?`${bad} link${bad>1?"s need":" needs"} fixing (see the list above).`:"GitHub links checked."}
  else if(b.id==="rspdf"){const p=document.getElementById("printarea")||document.body.appendChild(Object.assign(document.createElement("div"),{id:"printarea"}));p.innerHTML=rsHtml(r);
   const done2=()=>{p.remove();removeEventListener("afterprint",done2)};addEventListener("afterprint",done2);window.print()}
  else if(b.id==="rsdoc"){const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${e(r.name.trim()||"Resume")}</title><style>${RS_DOC_CSS}</style></head><body>${rsHtml(r)}</body></html>`;
   st.textContent=await saveFile(fname(r,"doc"),html,"application/msword")==="saved"?"Word file saved. Open it in Word or Google Docs.":"Could not save the file."}
  else if(b.id==="rstxt"){st.textContent=await saveFile(fname(r,"txt"),rsText(r),"text/plain;charset=utf-8")==="saved"?"Text file saved.":"Could not save the file."}
  else if(b.id==="rsclr"){if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="Press again to delete everything";return}
   try{localStorage.removeItem(RSK)}catch(e2){}r=rsLoad();draw();document.getElementById("rsst").textContent="Your resume data was deleted from this browser."}},on);
 toolCleanup=()=>{ac.abort();clearTimeout(tm);const p=document.getElementById("printarea");if(p)p.remove()}}
const fname=(r,ext)=>((r.name.trim()||"My").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"My")+"-Resume."+ext;

// ---------- 3. Mock interview ----------
function ivPool(k,src){const c=hasOwn(QB,k)?QB[k]:null;if(!c)return [];if(!SIDX)buildIdx();
 const q=(x,h,lab)=>Array.isArray(x)?{t:x[0],u:x[1],h,lab}:{t:x,h,lab};const o=[];
 if(src==="full"||src==="mix")(c.full||[]).forEach(x=>o.push(q(x,`#${k}:questions`,"Interview question")));
 if(src==="prog"||src==="mix")(c.prog||[]).forEach(x=>o.push(Object.assign(q(x,`#${k}:questions`,"Coding question"),{kind:"code"})));
 if(src==="tasks"||src==="mix")(c.tasks||[]).forEach(x=>o.push(Object.assign(q(x,`#${k}:questions`,"Practical task"),{kind:"task"})));
 if(src==="topics"||src==="mix")Object.keys(c.topics||{}).forEach(tn=>(c.topics[tn]||[]).forEach(x=>o.push(q(x,TOPICAT[k+"::"+tn]||"#"+k,tn))));
 return o}
// Time per question depends on what is asked and on the chosen pace. Students explain coding questions out loud
// (idea, steps, example, complexity); writing full code under a timer is left for practice sites.
const IVTIME={relaxed:{q:180,code:420,task:300},real:{q:120,code:300,task:240}};
const ivSecs=(q,pace)=>pace==="none"?0:(IVTIME[pace]||IVTIME.relaxed)[q.kind||"q"]||180;
// A student's mixed round has at most 2 coding questions in 10, so most of it is concepts they can answer.
function ivPick(pool,n,level){if(level!=="student")return pick(pool,n);const code=pool.filter(x=>x.kind==="code"),rest=pool.filter(x=>x.kind!=="code");
 if(!rest.length)return pick(code,n);const c=pick(code,Math.min(code.length,Math.max(0,Math.floor(n/5))));return pick(pick(rest,n-c.length).concat(c),n)}
function rnd(n){try{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n}catch(e){return Math.floor(Math.random()*n)}}
function pick(a,n){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=rnd(i+1);[b[i],b[j]]=[b[j],b[i]]}return b.slice(0,n)}
function renderInterview(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const canSpeak=typeof speechSynthesis!=="undefined"&&typeof SpeechSynthesisUtterance!=="undefined";
 const canRec=typeof navigator!=="undefined"&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&typeof MediaRecorder!=="undefined";
 const pref=jget(IVK,{}),last=hasOwn(SYL,pref.k)?pref.k:(lastPick.course&&hasOwn(SYL,lastPick.course)?lastPick.course:"placement");
 let S=null,timer=0,left=0,rec=null,stream=null,chunks=[],audioUrl="";
 const stopRec=()=>{try{if(rec&&rec.state!=="inactive")rec.stop()}catch(e){}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}};
 const clearAudio=()=>{if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl=""}};
 const hush=()=>{try{canSpeak&&speechSynthesis.cancel()}catch(e){}};
 const say=t=>{if(!canSpeak||!S||!S.voice)return;hush();const u=new SpeechSynthesisUtterance(t);const vs=speechSynthesis.getVoices();
  u.voice=vs.find(x=>/en-IN/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang))||null;u.rate=0.95;speechSynthesis.speak(u)};
 toolCleanup=()=>{clearInterval(timer);hush();stopRec();clearAudio()};
 const setup=()=>{clearInterval(timer);hush();stopRec();clearAudio();
  v.innerHTML=`<p class="eyebrow">Free tool</p><h2 class="ttl">🎤 Mock interview</h2>
  <p class="lead2">Practise like a real interview: questions one at a time, read aloud, with a timer. Answer out loud, then rate yourself. Nothing is sent anywhere.</p>
  <form class="ivset block" id="ivset" onsubmit="return false">
   <label class="rf"><span>Course</span><select id="ivk">${GROUPS.map(g=>`<optgroup label="${esc(g)}">${ORDER.filter(k=>SYL[k].group===g).map(k=>`<option value="${esc(k)}"${k===last?" selected":""}>${esc(SYL[k].name)}</option>`).join("")}</optgroup>`).join("")}</select></label>
   <label class="rf"><span>Questions from</span><select id="ivsrc"><option value="mix">Everything (mixed)</option><option value="full">Interview questions</option><option value="prog">Coding questions (explain your approach)</option><option value="tasks">Practical tasks</option><option value="topics">Topic practice questions</option></select></label>
   <label class="rf"><span>How many</span><select id="ivn"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>
   <label class="rf"><span>I am a</span><select id="ivlvl"><option value="student"${pref.lvl==="exp"?"":" selected"}>Student or fresher</option><option value="exp"${pref.lvl==="exp"?" selected":""}>Working (1–3 years)</option></select></label>
   <label class="rf"><span>Pace</span><select id="ivpace"><option value="relaxed"${pref.pace==="real"||pref.pace==="none"?"":" selected"}>Relaxed (3 min a question, 7 for coding)</option><option value="real"${pref.pace==="real"?" selected":""}>Like a real interview (2 min, 5 for coding)</option><option value="none"${pref.pace==="none"?" selected":""}>No timer</option></select></label>
   <p class="hint">Coding questions are not about typing code here. Explain your idea out loud: what goes in and out, the steps, a small example, and how fast it is. Write the full code later on the practice link.</p>
   ${canSpeak?`<label class="rchk"><input type="checkbox" id="ivv" checked> Read each question aloud</label>`:`<p class="hint">Your browser cannot read questions aloud; they will be shown on screen.</p>`}
   ${canRec?`<label class="rchk"><input type="checkbox" id="ivr"> Let me record my answers to play back (stays on this device, deleted when you leave)</label>`:""}
   <button type="button" id="ivgo">Start interview</button><p class="tst" id="ivst" aria-live="polite"></p></form>
  ${history()}`;
  document.getElementById("ivgo").onclick=()=>{const k=document.getElementById("ivk").value;if(!hasOwn(SYL,k))return;
   const src=document.getElementById("ivsrc").value,n=Math.max(1,Math.min(20,+document.getElementById("ivn").value||10)),
    lvl=document.getElementById("ivlvl").value==="exp"?"exp":"student",pv=document.getElementById("ivpace").value,pace=["relaxed","real","none"].includes(pv)?pv:"relaxed";
   const pool=ivPool(k,["mix","full","prog","tasks","topics"].includes(src)?src:"mix");if(!pool.length){document.getElementById("ivst").textContent="No questions for this choice yet. Pick another.";return}
   S={k,src,lvl,pace,qs:ivPick(pool,n,src==="mix"?lvl:"exp"),i:0,rate:[],voice:!!(document.getElementById("ivv")||{}).checked,rec:!!(document.getElementById("ivr")||{}).checked};
   const p=jget(IVK,{});p.k=k;p.lvl=lvl;p.pace=pace;jset(IVK,p);ask()}};
 const history=()=>{const p=jget(IVK,{}),h=Array.isArray(p.h)?p.h.slice(-8).reverse():[];if(!h.length)return "";
  return `<section class="block"><h3 class="sec">Your last interviews</h3><ul class="ivhist">${h.filter(x=>x&&hasOwn(SYL,x.k)).map(x=>`<li><b>${esc(SYL[x.k].short)}</b> · ${esc(String(x.d||"").slice(0,10))} · ${+x.good||0} well, ${+x.part||0} partly, ${+x.bad||0} to revise</li>`).join("")}</ul></section>`};
 const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
 const ask=()=>{clearInterval(timer);stopRec();clearAudio();const q=S.qs[S.i];left=ivSecs(q,S.pace);const up=!left;
  v.innerHTML=`<p class="eyebrow">Mock interview · ${esc(SYL[S.k].name)}</p><h2 class="ttl">Question ${S.i+1} of ${S.qs.length}</h2>
  <div class="ivq block"><p class="ivlab">${esc(q.lab)}</p><p class="ivtext" id="ivtext">${esc(q.t)}</p>
  ${q.kind==="code"?`<ul class="ivhow"><li>Say what goes in and what comes out.</li><li>Explain your idea in simple steps.</li><li>Walk through one small example.</li><li>If you can, say how fast it is (for example, it checks every item once).</li></ul>`
   :q.kind==="task"?`<p class="ivhowp">Describe how you would do it, step by step, and what you would check at the end.</p>`:""}
  ${q.u&&okUrl(q.u)?`<p><a class="xlink" href="${U(q.u)}" data-ext="1" target="_blank" rel="noopener noreferrer">Write the code later on ${esc(host(q.u))} <span aria-hidden="true">↗</span></a></p>`:""}
  <p class="ivtime${up?" up":""}" id="ivtime" role="timer" aria-live="off">${up?"0:00":fmt(left)}</p>
  <div class="ivbtns">${S.voice?`<button type="button" class="ghost" id="ivsay">🔊 Read again</button>`:""}${S.rec?`<button type="button" class="ghost" id="ivrec">⏺ Record answer</button>`:""}</div><div id="ivplay"></div>
  <p class="hint">Answer out loud as if the interviewer is listening. Then rate yourself honestly:</p>
  <div class="ivrate"><button type="button" data-r="good">✅ Answered well</button><button type="button" class="ghost" data-r="part">🤔 Partly</button><button type="button" class="ghost" data-r="bad">❌ Need to revise</button><button type="button" class="linkbtn" data-r="skip">Skip</button></div></div>
  <p><button type="button" class="linkbtn" id="ivquit">End interview</button></p>`;
  const tEl=document.getElementById("ivtime");
  timer=setInterval(()=>{if(up){left++;tEl.textContent=fmt(left);return}left--;if(left<=0){clearInterval(timer);tEl.textContent="Time is up. Finish your sentence, then rate yourself.";tEl.classList.add("over")}else tEl.textContent=fmt(left)},1000);
  say(q.t);const sa=document.getElementById("ivsay");if(sa)sa.onclick=()=>say(q.t);
  const rb=document.getElementById("ivrec");if(rb)rb.onclick=async()=>{if(rec&&rec.state==="recording"){stopRec();rb.textContent="⏺ Record again";return}
   try{clearAudio();stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];rec=new MediaRecorder(stream);
    rec.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
    rec.onstop=()=>{if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}if(!chunks.length)return;clearAudio();audioUrl=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||"audio/webm"}));chunks=[];
     const pl=document.getElementById("ivplay");if(pl)pl.innerHTML=`<audio controls src="${audioUrl}"></audio>`};
    rec.start();rb.textContent="⏹ Stop recording"}catch(e){rb.disabled=true;rb.textContent="Microphone not allowed";}};
  v.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{S.rate[S.i]=b.dataset.r;if(b.dataset.r!=="skip")logAct("q");S.i++;hush();if(S.i<S.qs.length)ask();else finish()});
  document.getElementById("ivquit").onclick=()=>{hush();finish()}};
 const finish=()=>{clearInterval(timer);stopRec();clearAudio();hush();const c={good:0,part:0,bad:0,skip:0};S.rate.forEach(x=>{if(hasOwn(c,x))c[x]++});
  const answered=c.good+c.part+c.bad;if(answered){logAct("i");const p=jget(IVK,{});p.sessions=(+p.sessions||0)+1;p.answered=(+p.answered||0)+answered;
   p.h=(Array.isArray(p.h)?p.h:[]).concat([{k:S.k,d:dkey(),good:c.good,part:c.part,bad:c.bad}]).slice(-30);jset(IVK,p)}
  const rev=S.qs.map((q,i)=>[q,S.rate[i]]).filter(([,r])=>r==="bad"||r==="part"),code=S.qs.filter(q=>q.kind==="code"&&q.u&&okUrl(q.u));
  v.innerHTML=`<p class="eyebrow">Mock interview · ${esc(SYL[S.k].name)}</p><h2 class="ttl">Well done! Here is how it went</h2>
  <div class="ivsum"><span class="ok">✅ ${c.good} well</span><span>🤔 ${c.part} partly</span><span class="bad">❌ ${c.bad} to revise</span><span>⏭ ${c.skip+(S.qs.length-S.rate.length)} skipped</span></div>
  ${rev.length?`<section class="block"><h3 class="sec">Revise these</h3><ol class="qlist big">${rev.map(([q])=>`<li><a href="${esc(q.h)}">${esc(q.t)}</a> <span class="qhost">${esc(q.lab)}</span></li>`).join("")}</ol></section>`:`<p class="lead2">Nothing to revise from this round. Try a harder mix or more questions.</p>`}
  ${code.length?`<section class="block"><h3 class="sec">Write these in code when you have time</h3><ul class="qlist qcode">${code.map(q=>`<li><a class="xlink" href="${U(q.u)}" data-ext="1" target="_blank" rel="noopener noreferrer">${esc(q.t)} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul></section>`:""}
  <p class="rs-btns"><button type="button" id="ivagain">Another round</button><a class="ilink" href="#me">See my badges →</a></p>`;
  document.getElementById("ivagain").onclick=setup};
 setup()}

// ---------- 4. My progress: streak, weekly quests, badges, map of every course ----------
const QUESTS=[["t",10,"Tick 10 topics this week"],["days",4,"Learn on 4 different days this week"],["i",2,"Finish 2 mock interviews this week"],["q",15,"Answer 15 interview questions this week"],["t",20,"Tick 20 topics this week"],["i",1,"Finish 1 mock interview this week"],["days",6,"Learn on 6 different days this week"],["q",30,"Answer 30 interview questions this week"]];
function weekNo(){const t=new Date(),m=new Date(t);m.setDate(t.getDate()-((t.getDay()+6)%7));return Math.floor(Date.UTC(m.getFullYear(),m.getMonth(),m.getDate())/604800000)}
function weekQuests(){const w=weekNo(),o=[];for(let i=0;o.length<3&&i<QUESTS.length*3;i++){const q=QUESTS[(w*3+i*5)%QUESTS.length];if(!o.some(x=>x[0]===q[0]))o.push(q)}return o}
function badges(){const a=actData(),iv=jget(IVK,{}),rs=rsLoad();const ticks=Object.keys(done).length;let lv=0,cf=0;
 ORDER.forEach(k=>{let all=true;SYL[k].levels.forEach(L=>{const [x,n]=counts(k,L);if(n&&x===n)lv++;else all=false});if(all)cf++});
 const best=Math.max(a.best,streakOf(a.d)),ses=+iv.sessions||0,ans=+iv.answered||0,resOk=!!(rs.name.trim()&&rs.email.trim()&&rs.proj.some(p=>okUrl(p.link.trim())));
 return [["🌱","First step","Tick your first topic",ticks>=1],["📗","Getting going","Tick 10 topics",ticks>=10],["📘","Steady learner","Tick 50 topics",ticks>=50],["📙","Century","Tick 100 topics",ticks>=100],["📚","Bookworm","Tick 250 topics",ticks>=250],
  ["🏅","Level up","Finish a whole level",lv>=1],["🎖️","Five levels","Finish 5 levels",lv>=5],["🏆","Course complete","Finish every topic of a course",cf>=1],
  ["🔥","3-day streak","Learn 3 days in a row",best>=3],["⚡","7-day streak","Learn 7 days in a row",best>=7],["🌟","30-day streak","Learn 30 days in a row",best>=30],
  ["🎤","First interview","Finish a mock interview",ses>=1],["🗣️","Interview regular","Finish 10 mock interviews",ses>=10],["💬","50 answers","Answer 50 interview questions",ans>=50],["📄","Resume ready","Resume with name, email and a linked project",resOk]]}
function renderMe(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const a=actData(),s=streakOf(a.d),b=badges(),got=b.filter(x=>x[3]).length,ticks=Object.keys(done).length;
 const started=ORDER.filter(k=>counts(k)[0]>0),rest=ORDER.filter(k=>counts(k)[0]===0);
 const bar=k=>{const [d,n]=counts(k);const p=n?Math.round(d/n*100):0;return `<a class="cmapc" href="#${esc(k)}" style="--pc:${SYL[k].color}"><span>${esc(SYL[k].short)}</span><span class="pbar"><i style="width:${p}%"></i></span><small>${d}/${n}</small></a>`};
 const last14=[];for(let i=13;i>=0;i--){const t=new Date();t.setDate(t.getDate()-i);const k=dkey(t);last14.push([k,dayActive(a.d,k)])}
 v.innerHTML=`<p class="eyebrow">Free tool</p><h2 class="ttl">🏆 My progress and badges</h2>
 <p class="lead2">Everything here is worked out from your ticks and practice in this browser. Use <b>Save progress</b> at the top to move it to another device.</p>
 <div class="mestats"><div><b>${s}</b><span>day streak 🔥</span></div><div><b>${Math.max(a.best,s)}</b><span>best streak</span></div><div><b>${ticks}</b><span>things ticked</span></div><div><b>${got}/${b.length}</b><span>badges</span></div></div>
 <section class="block"><h3 class="sec">Last 14 days</h3><div class="days14" role="img" aria-label="${last14.filter(x=>x[1]).length} of the last 14 days had learning">${last14.map(([k,on])=>`<span class="${on?"on":""}" title="${esc(k)}"></span>`).join("")}</div><p class="hint">A day counts when you tick a topic or answer a mock-interview question.</p></section>
 <section class="block"><h3 class="sec">This week's quests</h3><ul class="quests">${weekQuests().map(([kind,goal,t])=>{const n=Math.min(goal,weekSum(kind));return `<li class="${n>=goal?"done":""}"><span>${n>=goal?"✅":"🎯"} ${esc(t)}</span><span class="pbar"><i style="width:${Math.round(n/goal*100)}%"></i></span><small>${n}/${goal}</small></li>`}).join("")}</ul><p class="hint">New quests every Monday.</p></section>
 <section class="block"><h3 class="sec">Badges</h3><ul class="badges">${b.map(([i,n,d,ok])=>`<li class="${ok?"got":""}"><span class="bi" aria-hidden="true">${ok?i:"🔒"}</span><b>${esc(n)}</b><small>${esc(d)}</small><span class="sr">${ok?"earned":"not yet"}</span></li>`).join("")}</ul></section>
 <section class="block"><h3 class="sec">Your course map</h3>${started.length?`<div class="cmap">${started.map(bar).join("")}</div>`:`<p class="hint">Tick your first topic in any course and it will show here.</p>`}
 <details class="rsd"><summary>All other courses (${rest.length})</summary><div class="cmap">${rest.map(bar).join("")}</div></details></section>
 <p class="rs-btns"><a class="ilink" href="#interview">Start a mock interview →</a><a class="ilink" href="#resume">Build my resume →</a></p>`}

// ---------- 5. Where to apply ----------
function renderApply(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const A=typeof APPLY==="object"?APPLY:{sections:[],tips:[]};let who="all";
 const draw=()=>{const box=document.getElementById("aplist");box.innerHTML=A.sections.map(s=>{const it=s.items.filter(x=>who==="all"||x[3].includes(who)||x[3].includes("all"));
  return it.length?`<section class="block" id="ap-${esc(s.id)}"><h3 class="sec">${esc(s.title)}</h3><p class="sub">${esc(s.note)}</p><div class="grid">${it.map(([n,u,note])=>siteCard([n,u,note])).join("")}</div></section>`:""}).join("")};
 v.innerHTML=`<p class="eyebrow">Free tool</p><h2 class="ttl">💼 Where to apply</h2>
 <p class="lead2">Free, trusted places to find jobs, internships and apprenticeships in India. Every link opens the official site after a short safety note.</p>
 <div class="apwho" role="group" aria-label="Show sites for"><button type="button" class="ghost sm" data-w="all" aria-pressed="true">Everyone</button><button type="button" class="ghost sm" data-w="it" aria-pressed="false">IT and software</button><button type="button" class="ghost sm" data-w="core" aria-pressed="false">Core engineering (ECE, EEE, Mech, Civil)</button></div>
 <div id="aplist"></div>
 <section class="block safe"><h3 class="sec">⚠️ Before you apply: avoid job scams</h3><ul>${A.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></section>
 <p class="rs-btns"><a class="ilink" href="#resume">Build my resume first →</a><a class="ilink" href="#interview">Practise a mock interview →</a></p>`;
 v.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{who=b.dataset.w;v.querySelectorAll("[data-w]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));draw()});draw()}

function renderTool(k){stopTool();if(k==="search")renderSearch();else if(k==="resume")renderResume();else if(k==="interview")renderInterview();else if(k==="me")renderMe();else if(k==="apply")renderApply()}

// ---------- What's new: shown once per update, closes with OK ----------
const NEWS={v:"2026-11-28-ui",title:"New look, easier to use",items:[
 ["🧭","A clear menu","Job programs, Courses, Practice and Free tools are always one tap away (at the bottom on phones).","#programs"],
 ["🎤","Mock interview at your pace","More time for each question. For coding questions you explain your idea out loud; no typing code against a timer.","#interview"],
 ["📊","Data Science course and job program","120 days from Python to machine learning, with English and Hindi videos.","#job-ds"],
 ["📄","Clickable resume links","Email, LinkedIn, GitHub and project links now open from your PDF.","#resume"]]};
function newsDialog(force){if(typeof document==="undefined"||!document.body)return;
 let seen="";try{seen=localStorage.getItem(NEWSK)||""}catch(e){}
 if(!force&&(seen===NEWS.v||(typeof navigator!=="undefined"&&navigator.webdriver)))return;
 let d=document.getElementById("news");if(d)d.remove();d=document.createElement("dialog");d.id="news";d.setAttribute("aria-labelledby","nw-title");
 d.innerHTML=`<h2 id="nw-title">🎉 ${esc(NEWS.title)}</h2><p class="sub">All free, no login. Your data stays in your browser.</p><ul class="nwl">${NEWS.items.map(([i,t,s,h])=>`<li><span aria-hidden="true">${i}</span><div><a href="${esc(h)}" data-nw="1">${esc(t)}</a><small>${esc(s)}</small></div></li>`).join("")}</ul><form method="dialog"><button type="submit" id="nwok" autofocus>OK</button></form>`;
 document.body.appendChild(d);const mark=()=>{try{localStorage.setItem(NEWSK,NEWS.v)}catch(e){}};
 d.addEventListener("close",()=>{mark();d.remove()});d.querySelectorAll("[data-nw]").forEach(a=>a.addEventListener("click",()=>{mark();d.close()}));
 if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","")}
