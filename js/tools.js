// Free tools: search everything, resume builder, mock interview, my progress (streaks, badges, quests), where to apply,
// and the "What's new" note. Everything runs in the browser: nothing is uploaded, and saved data stays in this browser.
// Loaded before app.js; the functions use app.js helpers (esc, U, SYL, ORDER, done, counts, split, saveFile …) when called.

const FREETOOLS={
 search:{name:"Search everything",short:"Search",icon:"🔎"},
 resume:{name:"Resume builder",short:"Resume",icon:"📄"},
 interview:{name:"Mock interview",short:"Mock interview",icon:"🎤"},
 me:{name:"My progress and badges",short:"My progress",icon:"🏆"},
 apply:{name:"Where to apply",short:"Where to apply",icon:"💼"},
 "get-hired":{name:"Get hired: jobs and internships",short:"Get hired",icon:"🎯"},
 "share-opening":{name:"Share an opening",short:"Share an opening",icon:"📣"},
 contribute:{name:"Help improve this site",short:"Help improve",icon:"🙌"},
 review:{name:"Review what you learnt",short:"Review",icon:"🔁"},
 daily:{name:"Today's 5 questions",short:"Today's 5",icon:"✅"},
 asked:{name:"Asked in real interviews",short:"Asked in interviews",icon:"💬"}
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
function drawToolbar(cur){const el=document.getElementById("toolbar");if(!el){toolbarStreak();return}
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
 o.push({k:"Program",t:"QA Automation / SDET: Java, C# or Python",s:"Job program: pick your language inside",h:"#map-qa"}); // the one card the lists show
 PORDER.forEach(p=>o.push({k:"Program",t:PROGRAMS[p].name,s:"Job program",h:"#job-"+p}));
 const q=x=>Array.isArray(x)?x[0]:x;
 if(typeof QB==="object")Object.keys(QB).forEach(k=>{if(!hasOwn(SYL,k))return;const c=QB[k],S=SYL[k];
  [["full","Interview question"],["prog","Interview program"],["tasks","Practical task"]].forEach(([f,lab])=>(Array.isArray(c[f])?c[f]:[]).forEach(x=>o.push({k:"Question",t:q(x),s:`${S.short} › ${lab}`,h:`#${k}:questions`})));
  Object.keys(c.topics||{}).forEach(tn=>(Array.isArray(c.topics[tn])?c.topics[tn]:[]).forEach(x=>o.push({k:"Question",t:q(x),s:`${S.short} › ${tn}`,h:TOPICAT[k+"::"+tn]||"#"+k})))});
 RP.q.forEach(r=>hasOwn(SYL,r.c)&&o.push({k:"Question",t:r.q,s:`${SYL[r.c].short} › Asked in real interviews${(r.co||[]).length?" › "+r.co.join(", "):""}`,h:repHref(r)}));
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
 <div class="rs-grid"><form class="rs-form" id="rsf" autocomplete="on">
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

// Forms on this site never send anything to a server: stop the browser's own submit (Enter key) everywhere.
// Not <form method="dialog">: that is how the OK and Close buttons of pop-ups close them (blocking it broke OK, Dec 2026).
// (An inline is blocked by the security policy, so it is done here.)
if(typeof document!=="undefined")document.addEventListener("submit",e=>{const f=e.target;if(f.getAttribute("action")||(f.getAttribute("method")||"").toLowerCase()==="dialog")return;e.preventDefault()});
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
// Company practice (js/company.js) is loaded only when the Company tab is opened, so the rest of the site stays light.
// Company ids are checked by the Company tab itself (new companies are added every week), so any short id is allowed here.
const IVTAB="sti-iv-tab";
const ivSubOk=a=>a==="subject"||a==="company"||/^[a-z0-9]{2,40}$/.test(a||"");
let coWait=null;
function loadCompany(cb){if(typeof CompanyPrep!=="undefined")return cb(true);if(coWait){coWait.push(cb);return}coWait=[cb];
 const m=/[?&]v=([0-9a-f]+)/.exec(((document.querySelector('script[src*="site.js"]')||{}).src)||""),sc=document.createElement("script");
 const done=ok=>{const w=coWait||[];coWait=null;w.forEach(f=>f(ok&&typeof CompanyPrep!=="undefined"))};
 sc.src="js/company.js"+(m?"?v="+m[1]:"");sc.onload=()=>done(true);sc.onerror=()=>{sc.remove();done(false)};setTimeout(()=>{if(coWait)done(false)},15000);document.head.appendChild(sc)}
const ivTabs=cur=>`<nav class="ivtabs" aria-label="Practise by"><a href="#interview:subject"${cur==="subject"?' aria-current="page"':""}>By subject</a><a href="#interview:company"${cur==="company"?' aria-current="page"':""}>By company</a></nav>`;
function renderInterview(sub){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 if(!sub)sub=ivAuto?"subject":(jget(IVTAB,{}).t==="company"?"company":"subject");
 if(sub!=="subject"){const p=jget(IVTAB,{});p.t="company";jset(IVTAB,p);
  v.innerHTML=`<p class="eyebrow">Free tool</p><h2 class="ttl">🎤 Mock interview</h2>
  <p class="lead2">Pick a company to see how it hires, then practise each round with a timer, like the real test. New questions every time. Your answers and scores stay on your device.</p>${ivTabs("company")}<div id="cobox"><p class="hint" aria-live="polite">Loading company practice…</p></div>`;
  const box=document.getElementById("cobox");let alive=true;toolCleanup=()=>{alive=false};
  loadCompany(ok=>{if(!alive||!box.isConnected)return;if(!ok){box.innerHTML=`<p class="note">Company practice could not load. It needs the internet: check your connection and open this page again, or open it on <a href="https://vamsipujitha-lab.github.io/skill-to-income/#interview:company" target="_blank" rel="noopener">our website</a>.</p>`;return}
   const st=CompanyPrep.view(box,sub);toolCleanup=()=>{alive=false;st()}});return}
 {const p=jget(IVTAB,{});p.t="subject";jset(IVTAB,p)}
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
  <p class="lead2">Practise like a real interview: questions one at a time, read aloud, with a timer. Answer out loud, then rate yourself. Nothing is sent anywhere.</p>${ivTabs("subject")}
  <form class="ivset block" id="ivset">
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
 setup();
 // Started from the Practice page: the choices are already saved, so begin straight away.
 if(ivAuto){ivAuto=false;const g=document.getElementById("ivgo");if(g)g.click()}}

// ---------- 4. My progress: streak, weekly quests, badges, map of every course ----------
const QUESTS=[["t",10,"Tick 10 topics this week"],["days",4,"Learn on 4 different days this week"],["i",2,"Finish 2 mock interviews this week"],["q",15,"Answer 15 interview questions this week"],["t",20,"Tick 20 topics this week"],["i",1,"Finish 1 mock interview this week"],["days",6,"Learn on 6 different days this week"],["q",30,"Answer 30 interview questions this week"]];
function weekNo(){const t=new Date(),m=new Date(t);m.setDate(t.getDate()-((t.getDay()+6)%7));return Math.floor(Date.UTC(m.getFullYear(),m.getMonth(),m.getDate())/604800000)}
function weekQuests(){const w=weekNo(),o=[];for(let i=0;o.length<3&&i<QUESTS.length*3;i++){const q=QUESTS[(w*3+i*5)%QUESTS.length];if(!o.some(x=>x[0]===q[0]))o.push(q)}return o}
function badges(){const a=actData(),iv=jget(IVK,{}),rs=rsLoad(),apps=appsLoad();const ticks=Object.keys(done).length;let lv=0,cf=0;
 const wkOf=d=>{const t=new Date(d+"T12:00:00");t.setDate(t.getDate()-((t.getDay()+6)%7));return dkey(t)},per={};apps.forEach(x=>{const w=wkOf(x.date);per[w]=(per[w]||0)+1});const bestWeek=Math.max(0,...Object.values(per));
 ORDER.forEach(k=>{let all=true;SYL[k].levels.forEach(L=>{const [x,n]=counts(k,L);if(n&&x===n)lv++;else all=false});if(all)cf++});
 const best=Math.max(a.best,streakOf(a.d)),ses=+iv.sessions||0,ans=+iv.answered||0,resOk=!!(rs.name.trim()&&rs.email.trim()&&rs.proj.some(p=>okUrl(p.link.trim())));
 return [["🌱","First step","Tick your first topic",ticks>=1],["📗","Getting going","Tick 10 topics",ticks>=10],["📘","Steady learner","Tick 50 topics",ticks>=50],["📙","Century","Tick 100 topics",ticks>=100],["📚","Bookworm","Tick 250 topics",ticks>=250],
  ["🏅","Level up","Finish a whole level",lv>=1],["🎖️","Five levels","Finish 5 levels",lv>=5],["🏆","Course complete","Finish every topic of a course",cf>=1],
  ["🔥","3-day streak","Learn 3 days in a row",best>=3],["⚡","7-day streak","Learn 7 days in a row",best>=7],["🌟","30-day streak","Learn 30 days in a row",best>=30],
  ["🎤","First interview","Finish a mock interview",ses>=1],["🗣️","Interview regular","Finish 10 mock interviews",ses>=10],["💬","50 answers","Answer 50 interview questions",ans>=50],["📄","Resume ready","Resume with name, email and a linked project",resOk],
  ["📨","First application","Track your first job or internship application",apps.length>=1],["🎯","Ten in a week","Apply to 10 openings in one week",bestWeek>=10],["🤝","Follow-up pro","Follow up on 5 applications",apps.filter(x=>x.fu).length>=5],["🎉","First offer","Mark an application as Offer",apps.some(x=>x.status==="offer")]]}
// My applications shows APP_PAGE rows at first and APP_PAGE more on each "More" tap (a student can track up to 300).
let meFilter="all",meShown=10;const APP_PAGE=10;
function setZoom(z){z=[1,1.15,1.3].includes(+z)?+z:1;try{z===1?localStorage.removeItem("sti-zoom"):localStorage.setItem("sti-zoom",String(z))}catch(e){}document.documentElement.style.setProperty("--zoom",String(z))}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-zoom]");if(!b)return;setZoom(b.dataset.zoom);document.querySelectorAll("[data-zoom]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
function renderMe(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const a=actData(),s=streakOf(a.d),b=badges(),got=b.filter(x=>x[3]).length,ticks=Object.keys(done).length,L=appsLoad(),wk=appsWeek(L);
 const started=ORDER.filter(k=>counts(k)[0]>0),rest=ORDER.filter(k=>counts(k)[0]===0);
 const bar=k=>{const [d,n]=counts(k);const p=n?Math.round(d/n*100):0;return `<a class="cmapc" href="#${esc(k)}" style="--pc:${SYL[k].color}"><span>${esc(SYL[k].short)}</span><span class="pbar"><i style="width:${p}%"></i></span><small>${d}/${n}</small></a>`};
 const last14=[];for(let i=13;i>=0;i--){const t=new Date();t.setDate(t.getDate()-i);const k=dkey(t);last14.push([k,dayActive(a.d,k)])}
 // Continue learning: courses started but not finished, and job programs with a ticked task.
 const cont=started.filter(k=>{const [d,n]=counts(k);return d<n});
 const progs=(typeof PORDER!=="undefined"?PORDER:[]).map(p=>{const P=PROGRAMS[p],ids=P.phases.flatMap((ph,i)=>ph.tasks.map((t,j)=>`job-${p}::${i}::${j}`)),d=ids.filter(x=>done[x]).length;return [p,d,ids.length]}).filter(x=>x[1]>0);
 const ptile=([p,d,n])=>`<a class="ctile" href="#job-${esc(p)}" style="--lc:${esc(PROGRAMS[p].color)}"><b>${esc(PROGRAMS[p].name)}</b><small>Job program · ${d} of ${n} tasks done</small><span class="hbar" aria-hidden="true"><i style="width:${Math.round(d/n*100)}%"></i></span></a>`;
 const cnt=k=>k==="all"?L.length:L.filter(x=>x.status===k).length;if(meFilter!=="all"&&!ST_APP.some(x=>x[0]===meFilter))meFilter="all";
 const shown=L.filter(x=>meFilter==="all"||x.status===meFilter).reverse().sort((a,b)=>b.date.localeCompare(a.date));
 const row=x=>{const age=dayDiff(x.date),nudge=x.status==="applied"&&!x.fu&&age>=7,lab=(ST_APP.find(y=>y[0]===x.status)||ST_APP[0])[1];
  return `<li class="aprow" data-id="${esc(x.id)}"><div class="aptop"><div class="apwho"><b>${esc(x.role)}</b><small>${x.company?esc(x.company)+" · ":""}applied ${esc(fmtDay(x.date))} (${esc(ago(x.date))})${x.fu?` · followed up ${esc(fmtDay(x.fu))}`:""}</small></div><span class="apst st-${esc(x.status)}">${esc(lab)}</span></div>
  ${nudge?`<div class="apnudge"><p><b>No reply after ${age} days.</b> A short, polite follow-up often gets you noticed.</p><div class="apbtns"><button type="button" data-act="copyfu">Copy follow-up message</button><button type="button" class="ghost" data-act="fu">I followed up</button></div></div>`:""}
  ${x.status==="noreply"&&x.auto?`<p class="apcalm">Moved to No reply after 21 days. Silence is normal and says nothing about you. Your next application is the one that counts.</p>`:""}
  <div class="apact"><label class="apsel"><span>Status</span><select data-act="status" aria-label="Status of ${esc(x.role)}">${ST_APP.map(([k,l])=>`<option value="${k}"${k===x.status?" selected":""}>${l}</option>`).join("")}</select></label>${x.link?`<a class="see" href="${U(x.link)}" data-ext="1" target="_blank" rel="noopener noreferrer">Open the opening ↗</a>`:""}<button type="button" class="linkbtn" data-act="del">Remove</button></div><p class="tst" aria-live="polite"></p></li>`};
 v.innerHTML=`<p class="eyebrow">Your progress</p><h2 class="ttl">🏆 My progress</h2>
 <p class="lead2">Your learning, practice and job applications, worked out in this browser. Nothing is sent to us. Use <b>Save progress</b> at the bottom of the page to move it to another device.</p>
 <div class="tsize" role="group" aria-label="Text size"><b>Text size</b>${[["1","Normal"],["1.15","Large"],["1.3","Larger"]].map(([z,l])=>`<button type="button" data-zoom="${z}" aria-pressed="${String(+(localStorage.getItem("sti-zoom")||1))===String(+z)}">${l}</button>`).join("")}<small>Saved on this device. Lessons have their own A button.</small></div>
 <div class="mestats"><div><b>${s}</b><span>day streak 🔥</span></div><div><b>${Math.max(a.best,s)}</b><span>best streak</span></div><div><b>${ticks}</b><span>things ticked</span></div>${(()=>{const c=Object.values(ckAll()),ok=c.filter(ckPass).length;return c.length?`<div><b>${ok}/${c.length}</b><span>self-checks passed</span></div>`:""})()}<div><b>${wk}/${APPLY_GOAL}</b><span>applied this week</span></div><div><b>${got}/${b.length}</b><span>badges</span></div>${Object.keys(notesAll()).length?studyMeStat():""}</div>
 ${studyMe()}
 <section class="block"><h3 class="sec">Continue learning</h3>${cont.length||progs.length?`<div class="cgrid">${progs.map(ptile).join("")}${cont.slice(0,8).map(ctile).join("")}</div>`:`<p class="hint">Tick your first topic in any <a class="see" href="#courses">course</a> or <a class="see" href="#programs">job program</a> and it will show here.</p>`}</section>
 <section class="block" id="myapps"><h3 class="sec">My applications</h3>
  <div class="apgoal"><span>Applied this week: <b>${wk} of ${APPLY_GOAL}</b></span><span class="pbar" aria-hidden="true"><i style="width:${Math.min(100,Math.round(wk/APPLY_GOAL*100))}%"></i></span></div>
  ${L.length?`<div class="segb wraps" role="group" aria-label="Show applications">${[["all","All"],...ST_APP].map(([k,l])=>`<button type="button" data-apf="${k}" aria-pressed="${k===meFilter}">${l} · ${cnt(k)}</button>`).join("")}</div>
  ${shown.length?`<ul class="aplist">${shown.slice(0,meShown).map(row).join("")}</ul>${shown.length>meShown?`<div class="apmorebar"><button type="button" class="ghost" data-apmore aria-label="More applications (${shown.length-meShown} not shown yet)">More</button><span class="hint">Showing ${meShown} of ${shown.length}</span></div>`:""}`:`<p class="hint">No applications with this status.</p>`}`:`<p class="hint">Nothing tracked yet. Tap <b>I applied</b> on an opening in <a class="see" href="#get-hired">Get hired</a>, or add one you applied to somewhere else.</p>`}
  <details class="apadd"${L.length?"":" open"}><summary>Add an application</summary><form class="apform"><label class="rf"><span>Role</span><input id="ap-role" maxlength="120" autocomplete="off" placeholder="Junior Data Analyst"></label><label class="rf"><span>Company</span><input id="ap-co" maxlength="120" autocomplete="off"></label><label class="rf"><span>Link <small class="opt">(optional)</small></span><input id="ap-link" type="url" maxlength="300" autocomplete="off" placeholder="https://"></label><label class="rf"><span>Applied on</span><input id="ap-date" type="date" value="${dkey()}" max="${dkey()}"></label><button type="button" id="ap-add">Add</button><p class="tst" id="ap-st" aria-live="polite"></p></form></details>
  <p class="hint">After 7 days with no reply you get a ready follow-up message. After 21 days an application moves to No reply by itself, so your list stays fresh.</p></section>
 <section class="block"><h3 class="sec">Last 14 days</h3><div class="days14" role="img" aria-label="${last14.filter(x=>x[1]).length} of the last 14 days had learning">${last14.map(([k,on])=>`<span class="${on?"on":""}" title="${esc(k)}"></span>`).join("")}</div><p class="hint">A day counts when you tick a topic or answer a mock-interview question.</p></section>
 <section class="block"><h3 class="sec">This week's quests</h3><ul class="quests">${weekQuests().map(([kind,goal,t])=>{const n=Math.min(goal,weekSum(kind));return `<li class="${n>=goal?"done":""}"><span>${n>=goal?"✅":"🎯"} ${esc(t)}</span><span class="pbar"><i style="width:${Math.round(n/goal*100)}%"></i></span><small>${n}/${goal}</small></li>`}).join("")}</ul><p class="hint">New quests every Monday.</p></section>
 <section class="block"><h3 class="sec">Badges</h3><ul class="badges">${b.map(([i,n,d,ok])=>`<li class="${ok?"got":""}"><span class="bi" aria-hidden="true">${ok?i:"🔒"}</span><b>${esc(n)}</b><small>${esc(d)}</small><span class="sr">${ok?"earned":"not yet"}</span></li>`).join("")}</ul></section>
 <section class="block"><h3 class="sec">Your course map</h3>${started.length?`<div class="cmap">${started.map(bar).join("")}</div>`:`<p class="hint">Tick your first topic in any course and it will show here.</p>`}
 <details class="rsd"><summary>All other courses (${rest.length})</summary><div class="cmap">${rest.map(bar).join("")}</div></details></section>
 <p class="rs-btns"><a class="ilink" href="#interview">Start a mock interview →</a><a class="ilink" href="#resume">Build my resume →</a><a class="ilink" href="#get-hired">Find jobs and internships →</a></p>`;
 studyWireMe(v);
 const box=document.getElementById("myapps"),redo=focusSel=>{const y=scrollY;renderMe();scrollTo(0,y);const el=focusSel&&document.querySelector(focusSel);if(el)el.focus({preventScroll:true})};
 const upd=(id,fn)=>{const L2=appsLoad(),x=L2.find(y=>y.id===id);if(!x)return;fn(x,L2);appsSave(L2)};
 box.addEventListener("click",e=>{const f=e.target.closest("[data-apf]");if(f){meFilter=f.dataset.apf;meShown=APP_PAGE;redo(`[data-apf="${meFilter}"]`);return}
  if(e.target.closest("[data-apmore]")){const from=meShown;meShown+=APP_PAGE;redo(`#myapps .aplist > li:nth-child(${from+1}) select`);return} // focus lands on the first new row
  const b=e.target.closest("button[data-act]");if(!b)return;const li=b.closest(".aprow"),id=li&&li.dataset.id;if(!id)return;const st=li.querySelector(".tst");
  if(b.dataset.act==="copyfu"){const x=appsLoad().find(y=>y.id===id);if(x)copyText(fuMsg(x),st)}
  else if(b.dataset.act==="fu"){upd(id,x=>{x.fu=dkey()});redo(`.aprow[data-id="${id}"] select`)}
  else if(b.dataset.act==="del"){if(b.dataset.armed){upd(id,(x,L2)=>L2.splice(L2.indexOf(x),1));redo("#myapps h3")}else{b.dataset.armed="1";b.textContent="Tap again to remove";setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent="Remove"}},4000)}}});
 box.addEventListener("change",e=>{const sel=e.target.closest("select[data-act=status]");if(!sel)return;const id=sel.closest(".aprow").dataset.id;
  if(!ST_APP.some(x=>x[0]===sel.value))return;upd(id,x=>{x.status=sel.value;x.auto=1});redo(`.aprow[data-id="${id}"] select`)});
 document.getElementById("ap-add").onclick=()=>{const g=i=>document.getElementById(i),st=g("ap-st"),role=g("ap-role").value.trim(),co=g("ap-co").value.trim(),link=g("ap-link").value.trim(),dt=g("ap-date").value;
  if(!role){st.textContent="Add the role you applied for.";g("ap-role").focus();return}if(link&&!okUrl(link)){st.textContent="The link must start with https:// (or leave it empty).";g("ap-link").focus();return}
  if(dt&&(!isDate(dt)||dayDiff(dt)<0)){st.textContent="The date cannot be in the future.";g("ap-date").focus();return}
  if(!appAdd({role,company:co,link,date:isDate(dt)?dt:dkey()})){st.textContent="Could not save. Your browser may be blocking storage.";return}meFilter="all";redo("#myapps .aprow select")}}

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

// ---------- 6. Get hired: checked openings, search links, and every application tracked in this browser ----------
const APK="sti-apps-v1",HIREK="sti-hire-v1",IV_GOAL=3,APPLY_GOAL=10;
const REPO="https://github.com/vamsipujitha-lab/skill-to-income";
// Optional: a Google Form (https) for "Share an opening". Empty = the share form opens a pre-filled GitHub issue.
const SHARE_FORM="";
const OPTYPES=[["job","Jobs","job"],["intern","Internships","internship"],["free","Freelance","freelance gig"]];
const ST_APP=[["applied","Applied"],["heard","Heard back"],["interview","Interview"],["offer","Offer"],["noreply","No reply"]];
const EXPS=[["any","Any experience"],["0","Freshers"],["1","Up to 1 year"],["3","Up to 3 years"],["5","Up to 5 years"]];
// Search words for each job program, used for the "Search more sites" links.
const ROLEQ={sde:"software engineer",fullstack:"full stack developer",sdet:"QA automation tester",sdetcs:"C# automation tester",data:"data analyst",ds:"data scientist",aiml:"machine learning engineer",mobile:"android developer",devops:"devops engineer",cyber:"cyber security analyst",ece:"embedded engineer",eee:"electrical engineer",mech:"mechanical design engineer",civil:"civil engineer"};
const isDate=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(new Date(s+"T00:00:00"));
// Whole days from a to b (both "YYYY-MM-DD"; b defaults to today).
const dayDiff=(a,b)=>Math.round((new Date((b||dkey())+"T12:00:00")-new Date(a+"T12:00:00"))/864e5);
const fmtDay=s=>isDate(s)?new Date(s+"T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"";
const ago=s=>{const n=dayDiff(s);return n<=0?"today":n===1?"yesterday":n+" days ago"};
const progName=p=>typeof PROGRAMS==="object"&&hasOwn(PROGRAMS,p)?PROGRAMS[p].name.replace(/\s*\(.*\)$/,""):"";
// Openings: checked ones shared by people (OPENINGS) and the daily list from companies' careers pages (FEED,
// loaded only when Get hired opens). Bad entries are skipped, never shown. A daily list older than 10 days is not shown.
const FEED_MAX_AGE=10, POST_MAX_AGE=60;   // keep in step with MAX_AGE_DAYS in tools/feeds.js
const feedOk=()=>typeof FEED==="object"&&FEED&&Array.isArray(typeof unpackFeed==="function"?unpackFeed(FEED):FEED.items)&&/^\d{4}-\d{2}-\d{2}/.test(FEED.updated||"")&&dayDiff(String(FEED.updated).slice(0,10))<=FEED_MAX_AGE;
// The daily list is loaded once. Every caller gets its answer: also a caller that comes after the file has failed
// (no internet), which used to wait forever because the "error" event had already happened.
function loadFeed(cb){if(typeof FEED!=="undefined"||typeof document==="undefined"){cb();return}
 const old=document.getElementById("feedjs");
 if(old&&old.dataset.done){old.remove()}  // tried before and failed: try once more
 else if(old){let d=false;const f=()=>{if(!d){d=true;cb()}};old.addEventListener("load",f,{once:true});old.addEventListener("error",f,{once:true});setTimeout(f,8000);return}
 const sc=document.createElement("script");sc.id="feedjs";sc.src="js/data/feed.js";let done=false;const fin=()=>{if(!done){done=true;sc.dataset.done="1";cb()}};sc.onload=fin;sc.onerror=fin;setTimeout(fin,8000);document.head.appendChild(sc)}
const fieldOfOp=o=>typeof FIELDS!=="undefined"&&FIELDS.some(f=>f[0]===o.field)?o.field:(typeof PROG_FIELD!=="undefined"&&hasOwn(PROG_FIELD,o.program)?PROG_FIELD[o.program]:(typeof fieldOf==="function"?fieldOf(o.role):"other"));
function openings(){const O=typeof OPENINGS==="object"&&OPENINGS&&Array.isArray(OPENINGS.items)?OPENINGS.items:[],F=feedOk()?FEED.items:[],t=dkey(),seen=new Set();
 const ok=(o,feed)=>{if(!o||typeof o!=="object"||!/^[a-z0-9-]{3,60}$/.test(o.id||"")||seen.has(o.id))return false;
  if(!OPTYPES.some(x=>x[0]===o.type)||!okUrl(o.link)||typeof o.role!=="string"||!o.role.trim()||typeof o.company!=="string"||!o.company.trim()||!isDate(o.added))return false;
  if(o.closes)return isDate(o.closes)&&dayDiff(t,o.closes)>=0;
  // Old posts are usually filled even when the careers page still lists them: hide them after POST_MAX_AGE days.
  if(feed)return !(o.posted&&isDate(o.posted)&&dayDiff(o.posted,t)>POST_MAX_AGE);return dayDiff(o.added,t)<=45};
 const out=[];O.forEach(o=>{if(ok(o,false)){seen.add(o.id);out.push({...o,source:o.source==="careers"?"careers":"checked",fld:fieldOfOp(o)})}});
 F.forEach(o=>{if(ok(o,true)){seen.add(o.id);out.push({...o,source:"careers",fld:fieldOfOp(o)})}});
 // Volunteer-checked first, then closing soonest, then entry-level, then newest.
 const mn=o=>Number.isInteger(o.min)?o.min:2.5;
 return out.sort((a,b)=>(a.source==="checked"?0:1)-(b.source==="checked"?0:1)||(a.closes||"9999").localeCompare(b.closes||"9999")||mn(a)-mn(b)||String(b.posted||b.added).localeCompare(String(a.posted||a.added)))}
// Applications: [{id, role, company, link, type, date, status, fu (follow-up date), oid (opening id)}], newest last.
function appClean(x){if(!x||typeof x!=="object")return null;
 const o={id:String(x.id||"").replace(/[^a-z0-9]/gi,"").slice(0,24),role:clip(x.role,120).trim(),company:clip(x.company,120).trim(),link:okUrl(x.link)?String(x.link):"",
  type:OPTYPES.some(t=>t[0]===x.type)?x.type:"job",date:isDate(x.date)?x.date:dkey(),status:ST_APP.some(s=>s[0]===x.status)?x.status:"applied",fu:isDate(x.fu)?x.fu:"",oid:/^[a-z0-9-]{3,60}$/.test(x.oid||"")?x.oid:""};
 if(x.auto)o.auto=1;return o.id&&o.role?o:null}
const appsSave=L=>jset(APK,{v:1,list:L.slice(-300)});
// No reply after 21 days moves an application to "No reply" by itself (it can be moved back).
function appsLoad(){const a=jget(APK,{}),L=(Array.isArray(a.list)?a.list:[]).map(appClean).filter(Boolean);let ch=false;
 L.forEach(x=>{if(x.status==="applied"&&!x.auto&&dayDiff(x.date)>=21){x.status="noreply";x.auto=1;ch=true}});if(ch)appsSave(L);return L}
const appsWeek=L=>{const w=weekDays();return L.filter(a=>w.includes(a.date)).length};
const appNew=()=>(Date.now().toString(36)+rnd(1e9).toString(36)).slice(0,20);
function appAdd(x){const L=appsLoad(),c=appClean({...x,id:appNew(),date:x.date||dkey(),status:"applied"});if(!c)return false;L.push(c);return appsSave(L)}
const fuMsg=a=>`Subject: Following up on my application for ${a.role}\n\nDear Hiring Team,\n\nI applied for the ${a.role} role${a.company?` at ${a.company}`:""} on ${fmtDay(a.date)}. I am still very interested and happy to share more about my projects, or to join an interview at a time that suits you.\n\nThank you for your time.\n\nRegards,\n[Your name]\n[Phone] | [LinkedIn or GitHub link]`;
function copyText(t,st){const done=m=>{if(st)st.textContent=m};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>done("Copied. Paste it into your email or message."),()=>done("Copy is blocked here. Select the text and copy it."));else done("Copy is blocked here. Select the text and copy it.")}
function hirePrefs(){const p=jget(HIREK,{}),last=lastPick.job&&lastPick.job.startsWith("job-")?lastPick.job.slice(4):"";
 const prog=hasOwn(p,"prog")?(hasOwn(ROLEQ,p.prog)?p.prog:""):hasOwn(p,"role")?(hasOwn(ROLEQ,p.role)?p.role:""):(hasOwn(ROLEQ,last)?last:"");
 const fl=typeof FIELDS!=="undefined"&&FIELDS.some(x=>x[0]===p.field)?p.field:(prog&&typeof PROG_FIELD!=="undefined"?PROG_FIELD[prog]||"":"");
 return {t:OPTYPES.some(x=>x[0]===p.t)?p.t:"job",field:fl,prog,city:typeof p.city==="string"&&/^[A-Za-z .()-]{2,30}$/.test(p.city)?p.city:"",exp:EXPS.some(x=>x[0]===p.exp)?p.exp:"any",ns:p.ns!==false,co:typeof p.co==="string"&&p.co.length<=80&&!/[<>]/.test(p.co)?p.co:"",sort:p.sort==="new"?"new":p.sort==="skills"?"skills":"best",q:""}}
// "Ready to apply?" from a job program: choose that program's field and use its words for searches.
const setHireRole=r=>{const p=jget(HIREK,{});p.prog=hasOwn(ROLEQ,r)?r:"";if(p.prog&&typeof PROG_FIELD!=="undefined")p.field=PROG_FIELD[p.prog];delete p.role;jset(HIREK,p)};
// Search links carry the chosen role, city and experience. Only links whose address format is stable are deep links.
function hireLinks(f){const e=encodeURIComponent,slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const fw=typeof FIELDS!=="undefined"&&FIELDS.find(x=>x[0]===f.field),base=ROLEQ[f.prog]||(fw&&fw[0]!=="other"?fw[2]:"")||"fresher";
 const kw=base+(f.t==="intern"?" internship":""),rem=f.city==="Remote",loc=f.city&&!rem?f.city:"India",fresh=f.exp==="0";
 const lx=f.t==="intern"?"1":f.exp==="0"?"1%2C2":f.exp==="1"?"2":f.exp==="3"?"2%2C3":f.exp==="5"?"3%2C4":"",nx=f.exp==="any"?"":"&experience="+f.exp;
 if(f.t==="free"){const w=base==="fresher"?"data entry":base;
  return [["Upwork","https://www.upwork.com/nx/search/jobs/?q="+e(w),"Search freelance projects. Start with small, fixed-price work."],["Freelancer.in","https://www.freelancer.in/","Indian site for freelance projects."],["Fiverr","https://www.fiverr.com/","Offer a small service (a gig) at a fixed price."],["Internshala: work from home","https://internshala.com/internships/","Paid part-time and work-from-home internships."],
   ...(typeof EARN!=="undefined"?EARN.slice(0,3).map(([n,w2,pp,u])=>[n+" (paid testing)",u,w2+". "+pp]):[])]}
 const L=[["LinkedIn","https://www.linkedin.com/jobs/search/?keywords="+e(kw)+"&location="+e(loc)+(lx?"&f_E="+lx:"")+(rem?"&f_WT=2":""),"Your field, city and experience are filled in."],
  ["Naukri","https://www.naukri.com/"+slug(kw)+"-jobs"+(f.city&&!rem?"-in-"+slug(f.city.replace(" NCR","")):"")+"?k="+e(kw)+(f.city&&!rem?"&l="+e(f.city.replace(" NCR","")):"")+nx,"Your field, city and experience are filled in."],
  ["Indeed","https://in.indeed.com/jobs?q="+e(kw+(fresh?" fresher":""))+"&l="+e(rem?"remote":loc),"Your field and city are filled in."],
  ["Internshala",f.t==="intern"?"https://internshala.com/internships/":"https://internshala.com/jobs/","Type your role in their search."]];
 L.push(f.t==="intern"?["PM Internship Scheme (govt)","https://pminternship.mca.gov.in/","12-month paid internships in top companies."]:["National Career Service (govt)","https://www.ncs.gov.in/","Free government job portal for every kind of job."]);
 L.push(["Apprenticeship India (govt)","https://www.apprenticeshipindia.gov.in/","Paid apprenticeships for graduates, diploma and ITI holders."]);return L}
// Places: an opening lists every city (o.cities); older entries only have the label ("Pune +2"). Gurugram and Noida are Delhi NCR.
const NCR=["Delhi NCR","Gurugram","Noida","Ghaziabad","Faridabad"],cityKey=c=>NCR.includes(c)?"Delhi NCR":c;
function opCities(o){if(Array.isArray(o.cities)&&o.cities.length)return [...new Set(o.cities.map(cityKey))];const c=String(o.city||"").replace(/ \+\d+| or remote/g,"");return c&&!/^(India|Remote \(India\))$/.test(c)?[cityKey(c)]:[]}
const opRemote=o=>/remote|work from home/i.test(String(o.city||""));
function opMatch(o,f){if(o.type!==f.t)return false;if(f.field&&o.fld!==f.field)return false;if(f.co&&o.company!==f.co)return false;
 if(f.city&&!(f.city==="Remote"?opRemote(o):opCities(o).includes(f.city)))return false;
 if(f.exp!=="any"){if(!Number.isInteger(o.min))return !!f.ns;if(o.min>+f.exp)return false}
 if(f.q){const q=f.q.toLowerCase(),h=[o.role,o.company,o.city,(o.cities||[]).join(" "),(o.skills||[]).join(" ")].join(" ").toLowerCase();if(!q.split(/\s+/).every(w=>h.includes(w)))return false}
 return true}
// Choices for the City and Company lists, with how many openings each has under the other filters.
function opCounts(all,f,key){const m=new Map();all.filter(o=>opMatch(o,{...f,[key]:""})).forEach(o=>(key==="city"?[...(opRemote(o)?["Remote"]:[]),...opCities(o)]:[o.company]).forEach(k=>m.set(k,(m.get(k)||0)+1)));return [...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
const GROUP_AT=3,GROUP_SHOW=2;
// One opening = one short row (title, company · city · experience · posted, Apply). Tap the title for details.
// ---------- "Match for you": compare the job's skills with yours (Resume builder skills + courses you started). All in this browser. ----------
const SOFT=new Set(["communication","english","hindi","tamil","kannada","telugu","marathi","bengali","malayalam","gujarati"]);
const SKN=s=>String(s||"").toLowerCase().replace(/c\s*sharp/g,"c#").replace(/^js$/,"javascript").replace(/^ts$/,"typescript").replace(/^(node|nodejs)$/,"node.js").replace(/^golang$/,"go").replace(/^ml$/,"machine learning").replace(/^k8s$/,"kubernetes").replace(/^ms excel$/,"excel").replace(/^powerbi$/,"power bi").replace(/\s+/g," ").trim();
// skills a started course gives you, in the words job posts use
const COURSE_SKILLS={csqa:["C#",".NET","Selenium","Playwright","Git","Postman","SQL","Jenkins"],testing:["Selenium","Java","Postman","SQL","Git","Jenkins"],aitest:["Python","Machine Learning"],sql:["SQL"],java:["Java","Git"],python:["Python"],frontend:["JavaScript","TypeScript","React","Angular","Git"],fullstack:["JavaScript","React","Node.js","SQL","Git"],cloud:["AWS","Azure","GCP","Linux"],devops:["Linux","Docker","Kubernetes","Jenkins","Git","AWS"],ds:["Python","SQL","Machine Learning","Excel"],data:["SQL","Excel","Power BI","Tableau","Python"],github:["Git"],dsa:["Java","C++","Python"],c:["C++","Embedded C"],ai:["Python","Machine Learning"]};
// where to learn a missing skill on this site
const SKILL_COURSE={"c#":"csqa",".net":"csqa",selenium:"testing",playwright:"csqa",postman:"testing",cypress:"testing",sql:"sql",java:"java",python:"python",javascript:"frontend",typescript:"frontend",react:"frontend",angular:"frontend","node.js":"fullstack",aws:"cloud",azure:"cloud",gcp:"cloud",linux:"devops",docker:"devops",kubernetes:"devops",jenkins:"devops",git:"github","machine learning":"ds",excel:"data","power bi":"data",tableau:"data","c++":"dsa"};
function mySkills(){const r=jget(RSK,{}),out=new Map(),add=x=>{const k=SKN(x);if(k&&!SOFT.has(k)&&k.length<=30)out.set(k,String(x).trim())};
 String(r.skills||"").split(/[,\n;]/).forEach(add);
 if(r.useCourses!==false&&typeof startedCourses==="function")startedCourses().forEach(k=>(COURSE_SKILLS[k]||[]).forEach(add));return out}
function opFit(o,M){const js=(Array.isArray(o.skills)?o.skills:[]).filter(x=>!SOFT.has(SKN(x)));if(!M.size||!js.length)return null;
 const have=js.filter(x=>M.has(SKN(x))),miss=js.filter(x=>!M.has(SKN(x)));return {pc:Math.round(have.length*100/js.length),have,miss}}
const fitHtml=(f,short)=>{if(!f)return "";const c=f.pc>=67?"hi":f.pc>=34?"mid":"lo";
 const n=f.have.length+f.miss.length;
 return short?`<span class="opfit ${c}">You have ${f.have.length} of ${n} skills</span>`
 :`<p class="opfitd"><b>Match for you: ${f.have.length} of ${n} skills</b>${f.have.length?` · You have: ${f.have.map(x=>esc(x)).join(", ")}`:""}${f.miss.length?` · To learn: ${f.miss.map(x=>{const k=SKILL_COURSE[SKN(x)];return k&&SYL[k]?`<a href="#${esc(k)}">${esc(x)}</a>`:esc(x)}).join(", ")}`:""}</p>`};
let MYSK=new Map();
function drawSkills(){const n=document.getElementById("hskn"),l=document.getElementById("hskl");if(!n||!l)return;const r=jget(RSK,{}),own=new Set(String(r.skills||"").split(/[,\n]/).map(SKN).filter(Boolean));
 n.textContent=MYSK.size?`${MYSK.size} skills from your resume and the courses you started.`:"Add your skills to see how well each opening fits you.";
 l.innerHTML=[...MYSK].map(([k,x])=>own.has(k)?`<span>${esc(x)} <button type="button" class="linkbtn" data-skx="${esc(k)}" aria-label="Remove ${esc(x)}">✕</button></span>`:`<span title="From a course you started">${esc(x)}</span>`).join("")}
function opCard(o,L,open){const ap=L.some(a=>a.oid===o.id),left=o.closes?dayDiff(dkey(),o.closes):null,did="opd-"+o.id;
 const due=left===null?"":left===0?"Closes today":left<=14?`Closes in ${left} day${left>1?"s":""}`:"Closes "+fmtDay(o.closes);
 const rep=`${REPO}/issues/new?title=${encodeURIComponent("Problem with opening: "+clip(o.role,80)+" at "+clip(o.company,60))}&body=${encodeURIComponent(`Opening id: ${o.id}\nLink: ${o.link}\n\nWhat is wrong? (closed, asks for money, fake, wrong details ...)\n\n`)}`;
 const fit=opFit(o,MYSK),sk=(Array.isArray(o.skills)?o.skills:[]).slice(0,6),when=o.source==="careers"?(isDate(o.posted)?`Posted ${ago(o.posted)}`:`Listed ${ago(o.added)}`):`Shared ${ago(o.added)}`;
 return `<article class="opc${open?" open":""}" data-oid="${esc(o.id)}"><div class="oprow"><div class="opmain">
 <h3><button type="button" class="optitle" aria-expanded="${!!open}" aria-controls="${esc(did)}">${esc(clip(o.role,120))}<span class="opchev" aria-hidden="true"></span></button></h3>
 <p class="opfacts">${`<span class="opco">${esc(clip(o.company,120))}</span><span>${esc(clip(o.city||"",60))}</span>${o.exp?`<span>${o.exp==="Not stated"?"Experience not stated":esc(clip(o.exp,40))}</span>`:""}${o.pay?`<span>${esc(clip(o.pay,60))}</span>`:""}${fitHtml(fit,true)}<span class="opwhen">${esc(when)}</span>${due?`<span class="opdue${left!==null&&left<=3?" soon":""}">${esc(due)}</span>`:""}${o.source!=="careers"?`<span class="opchk">✓ Checked</span>`:""}${ap?`<span class="opmark">✓ Applied</span>`:""}`.replace(/<\/span><span/g,"</span> <span")}</p></div>
 <a class="opapply" href="${U(o.link)}" data-ext="1" target="_blank" rel="noopener noreferrer" aria-label="Apply for ${esc(clip(o.role,80))} at ${esc(clip(o.company,60))} on the company site">Apply <span aria-hidden="true">↗</span></a></div>
 <div class="opd" id="${esc(did)}"${open?"":" hidden"}>
 ${sk.length?`<p class="opsk">${sk.map(s=>`<span>${esc(clip(s,30))}</span>`).join("")}</p>`:""}
 ${fitHtml(fit,false)}
 <p class="optrust ${o.source==="careers"?"src":""}">${o.source==="careers"?`From ${esc(clip(o.company,60))}'s official careers page`:`✓ Checked by a volunteer${o.by&&/^[A-Za-z0-9-]{1,39}$/.test(o.by)?` (shared by ${esc(o.by)})`:""} · the link goes to the company`}</p>
 <div class="opbtns"><button type="button" class="${ap?"optrack on":"optrack ghost"}" data-oid="${esc(o.id)}" aria-pressed="${ap}">${ap?"✓ Tracking":"I applied"}</button>
 <a class="opfoot" href="${U(rep)}" data-ext="1" target="_blank" rel="noopener noreferrer">Report a problem</a></div>
 ${ap?`<p class="opnote">Added to <a href="#me">My applications</a>. You'll get a reminder to follow up after 7 days.</p>`:""}</div></article>`}
// Mix companies: one company shows again only after 3 others when possible, so a big company cannot fill the page. Otherwise the order stays.
function opSpread(list){const out=[],rest=list.slice();while(rest.length){let i=-1;for(let w=3;w>0&&i<0;w--){const near=out.slice(-w).map(o=>o.company);i=rest.findIndex(o=>!near.includes(o.company))}if(i<0)i=0;out.push(rest.splice(i,1)[0])}return out}
const opNewest=(a,b)=>String(b.posted||b.added).localeCompare(String(a.posted||a.added));
const HIRE_PAGE=20;
function renderHire(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 let f=hirePrefs(),shown=HIRE_PAGE,ready=typeof FEED!=="undefined",qt=0;const opened=new Set(),openCo=new Set();let ALL=null,AK="";const getAll=()=>{const k=[typeof OPENINGS==="object"&&OPENINGS&&Array.isArray(OPENINGS.items)?OPENINGS.items.length:0,feedOk()?FEED.items.length:0,dkey()].join();if(!ALL||k!==AK){ALL=openings();AK=k}return ALL};const rs=rsLoad(),resOk=!!(rs.name.trim()&&rs.email.trim());
 const F=typeof FIELDS!=="undefined"?FIELDS:[];
 const save=()=>{const {q,...keep}=f;jset(HIREK,keep)};
 const trust=()=>{const el=document.getElementById("htrust");if(!el)return;const n=feedOk()?FEED.items.length:0,c=feedOk()?+FEED.companies||0:0;
  el.innerHTML=n?`<span aria-hidden="true">✓</span> Updated every morning from the official careers pages of <b>${c} companies</b>. Last update: ${esc(fmtDay(String(FEED.updated).slice(0,10)))}.`:ready?`<span aria-hidden="true">✓</span> Openings from company careers pages are added every morning. Openings shared by people show after a volunteer checks them.`:"Loading today's openings …"};
 // Group by company: a company with 3+ openings shows its best 2, then one line "23 more jobs at Bosch". Not when sorting by newest,
 // searching or choosing one company: then every opening is a row.
 const rowsHtml=(list,L,tn)=>{const grp=f.sort!=="new"&&!f.co&&!f.q,per=new Map();list.forEach(o=>per.set(o.company,(per.get(o.company)||0)+1));
  const seen=new Map(),out=[];let rows=0,total=0;
  for(const o of list){const k=o.company,i=seen.get(k)||0;seen.set(k,i+1);const n=per.get(k);
   if(grp&&n>=GROUP_AT&&i>=GROUP_SHOW)continue;total++;if(rows<shown){out.push(opCard(o,L,opened.has(o.id)));rows++}
   if(grp&&n>=GROUP_AT&&i===GROUP_SHOW-1){const op=openCo.has(k),rest=list.filter(x=>x.company===k).slice(GROUP_SHOW);total+=op?rest.length:0;
    if(rows<=shown&&out.length){if(op)rest.forEach(x=>{out.push(opCard(x,L,opened.has(x.id)));rows++});
     const w=rest.length===1?tn[2]:tn[1].toLowerCase();
     out.push(`<div class="opgrp${op?" on":""}"><button type="button" class="opgrpb" data-co="${esc(k)}" aria-expanded="${op}">${op?`Show fewer from ${esc(k)}`:`${rest.length} more ${esc(w)} at ${esc(k)}`}<span class="opchev" aria-hidden="true"></span></button>${op?"":`<button type="button" class="linkbtn opgrpo" data-co="${esc(k)}">Only ${esc(k)}</button>`}</div>`)}}}
  return `<div class="oprows">${out.join("")}</div>`+(total>shown?`<div class="opmorebar"><span class="hint">Showing ${Math.min(shown,rows)} of ${total}</span><button type="button" class="ghost opmore" aria-label="More openings (${total-shown} not shown yet)">More</button></div>`:total>HIRE_PAGE?`<p class="hint opall">All shown.</p>`:"")};
 // City and Company lists come from today's openings, with counts.
 const fillLists=all=>{const cs=document.getElementById("hcity"),co=document.getElementById("hco");if(!cs||!co)return;
  const cc=opCounts(all,f,"city"),ct=all.filter(o=>opMatch(o,{...f,city:""})).length;if(f.city&&!cc.some(x=>x[0]===f.city))cc.push([f.city,0]);
  cs.innerHTML=`<option value="">All cities (${ct})</option>`+cc.map(([k,n])=>`<option value="${esc(k)}"${k===f.city?" selected":""}>${esc(k==="Delhi NCR"?"Delhi NCR, Gurugram, Noida":k)} (${n})</option>`).join("");
  const kc=opCounts(all,f,"co"),kt=all.filter(o=>opMatch(o,{...f,co:""})).length;if(f.co&&!kc.some(x=>x[0]===f.co))kc.push([f.co,0]);
  co.innerHTML=`<option value="">All companies (${kc.length})</option>`+kc.map(([k,n])=>`<option value="${esc(k)}"${k===f.co?" selected":""}>${esc(k)} (${n})</option>`).join("");co.dataset.total=kt;
  const ns=document.getElementById("hnsw"),nn=all.filter(o=>opMatch(o,{...f,exp:"any"})&&!Number.isInteger(o.min)).length;ns.hidden=f.exp==="any";
  document.getElementById("hns").checked=!!f.ns;document.getElementById("hnsn").textContent=`(${nn})`};
 const draw=keep=>{if(!document.getElementById("oplist"))return;MYSK=mySkills();drawSkills();if(!keep)shown=HIRE_PAGE;const L=appsLoad(),all=getAll(),m=all.filter(o=>opMatch(o,f)),list=f.sort==="new"?m.slice().sort(opNewest):f.sort==="skills"?m.map(o=>[o,opFit(o,MYSK)]).sort((a,b)=>((b[1]?b[1].have.length:-1)-(a[1]?a[1].have.length:-1))||((b[1]?b[1].pc:-1)-(a[1]?a[1].pc:-1))||opNewest(a[0],b[0])).map(x=>x[0]):opSpread(m),tn=OPTYPES.find(x=>x[0]===f.t);
  document.querySelectorAll("#hiretabs [data-t]").forEach(b=>{const k=b.dataset.t,n=all.filter(o=>opMatch(o,{...f,t:k})).length;b.setAttribute("aria-pressed",String(k===f.t));b.querySelector("small").textContent=ready?String(n):""});
  const filt=f.field||f.city||f.exp!=="any"||f.q||f.co;document.getElementById("hclear").hidden=!filt;
  const nco=new Set(list.map(o=>o.company)).size;document.getElementById("hcount").textContent=!ready?"":list.length?`${list.length} ${list.length===1?tn[2]:tn[1].toLowerCase()}${nco>1?` from ${nco} companies`:""}${filt?" match your filters":""}`:"";
  fillLists(all);
  const pc=document.getElementById("hprog");pc.hidden=!f.prog;if(f.prog)pc.querySelector("b").textContent=progName(f.prog);
  document.getElementById("oplist").innerHTML=!ready?`<p class="hint">Loading today's openings …</p>`:list.length?rowsHtml(list,L,tn):
   `<div class="opempty"><b>${all.some(o=>o.type===f.t)?`No ${esc(tn[1].toLowerCase())} match these filters.`:`No ${esc(tn[1].toLowerCase())} listed right now.`}</b>
   <p>${all.some(o=>o.type===f.t)?"Try fewer filters, or":"New openings are added every morning. Meanwhile,"} use the search buttons below: they open the big job sites with your choices filled in.</p>${filt&&all.some(o=>o.type===f.t)?`<p><button type="button" class="opclear">Clear filters</button></p>`:""}
   <p><a class="ilink" href="#share-opening">Saw an opening? Share it →</a></p></div>`;
  document.getElementById("oplinks").innerHTML=hireLinks(f).map(siteCard).join("");
  document.getElementById("hl-title").textContent=f.t==="free"?"Find freelance work":"Search more sites";
  const ap=document.getElementById("hs-app");if(ap)ap.textContent=`${appsWeek(L)} of ${APPLY_GOAL}`;
  const myb=document.getElementById("hmyapps");if(myb){const due=L.filter(a=>a.status==="applied"&&!a.fu&&dayDiff(a.date)>=7).length;myb.innerHTML=L.length?`${L.length} tracked${due?` · <b>${due} need${due===1?"s":""} a follow-up</b>`:""}`:"Nothing tracked yet. Tap “I applied” on an opening, or add one yourself."}
  trust();markDead(document.getElementById("oplinks"))};
 v.innerHTML=`<section class="hirehero"><div class="hhwrap"><div><h2 class="pgtitle">Get hired</h2><p class="hhsub">Jobs, internships and freelance work for every field and every stage: students, freshers and experienced people. Apply on the company's own page, and track every application in one place.</p><p class="hhguide"><a class="guidebtn" href="#help:jobs">▶ How to use this page (video)</a></p>
  <p class="htrust" id="htrust" aria-live="polite"></p></div>
 <div class="hstrip" aria-label="Your job hunt this week"><a href="#resume"><b>${resOk?"Done":"Not yet"}</b><span>Resume</span></a><a href="#interview"><b>${Math.min(weekSum("i"),99)} of ${IV_GOAL}</b><span>Mock interviews this week</span></a><a href="#me"><b id="hs-app">0 of ${APPLY_GOAL}</b><span>Applied this week</span></a></div></div></section>
 <details class="hhow"><summary>Where do these openings come from?</summary><ul>
  <li><b>Company careers pages.</b> Every morning we read the job lists that companies publish on their own careers pages, and keep the ones in India or remote from India. “Apply on company site” opens the company's own page.</li>
  <li><b>Shared by people, checked by volunteers.</b> Anyone can share an opening; a volunteer opens the link and checks it before it shows here.</li>
  <li><b>Never pay to apply.</b> We skip any opening that asks for a fee or deposit. Real employers never charge you. If you see one, tap “Report a problem”.</li>
  <li><b>Not copied from LinkedIn, Naukri or social media.</b> Use the search buttons below for those sites.</li></ul></details>
 <div class="hiregrid"><aside class="hfilters" aria-label="Filters"><h3 class="hfh">Filters</h3>
  <label class="rf"><span>Search <small class="opt">(filters as you type)</small></span><input id="hq" type="search" maxlength="60" autocomplete="off" placeholder="Role or company"></label>
  <label class="rf"><span>Field</span><select id="hfield"><option value="">Any field</option>${F.map(([k,l])=>`<option value="${esc(k)}"${k===f.field?" selected":""}>${esc(l)}</option>`).join("")}</select></label>
  <label class="rf"><span>City</span><select id="hcity"><option value="">All cities</option></select></label>
  <label class="rf"><span>Experience</span><select id="hexp">${EXPS.map(([k,l])=>`<option value="${k}"${k===f.exp?" selected":""}>${esc(l)}</option>`).join("")}</select></label>
  <label class="rf"><span>Company</span><select id="hco"><option value="">All companies</option></select></label>
  <label class="rchk hns" id="hnsw" hidden><input type="checkbox" id="hns"><span>Also show jobs that don't say the experience <span id="hnsn"></span></span></label>
  <button type="button" class="ghost hclear" id="hclear" hidden>Clear filters</button>
  <p class="hprog" id="hprog" hidden>Searches use: <b></b> <button type="button" class="linkbtn" id="hprogx" aria-label="Stop using this job program for searches">✕</button></p>
  <p class="hint">Saved in this browser for next time.</p>
  <div class="hskills" id="hskills"><h3 class="hfh">Your skills</h3><p class="hint" id="hskn"></p><p class="opsk" id="hskl"></p>
   <label class="rf"><span>Add skills <small class="opt">(comma between)</small></span><input id="hskadd" maxlength="120" autocomplete="off" placeholder="For example C#, Selenium, SQL"></label>
   <p class="hint">Each opening then shows how many of its skills you have. Also used in your <a href="#resume">Resume builder</a>.</p></div></aside>
 <div class="hmain"><div class="hmhead"><div class="segb" id="hiretabs" role="group" aria-label="Type of opening">${OPTYPES.map(([k,l])=>`<button type="button" data-t="${k}" aria-pressed="${k===f.t}">${l} <small class="tcount"></small></button>`).join("")}</div><span class="hint" id="hcount" aria-live="polite"></span><label class="hsort">Sort <select id="hsort"><option value="best"${f.sort==="best"?" selected":""}>Best match</option><option value="new"${f.sort==="new"?" selected":""}>Newest first</option><option value="skills"${f.sort==="skills"?" selected":""}>Best for my skills</option></select></label></div>
  <div class="oplist" id="oplist"></div>
  <section class="block hlinks"><h3 class="sec" id="hl-title">Search more sites</h3><p class="sub">Every link opens the official site in a new tab after a short safety note. Apply only on the company's own page.</p><div class="grid" id="oplinks"></div></section></div>
 <aside class="hrail"><section class="hcard"><h3>Get ready first</h3><a class="hrow" href="#resume"><span><b>Resume builder</b><small>${resOk?"Saved in this browser":"An ATS-friendly PDF or Word file"}</small></span><span aria-hidden="true">→</span></a><a class="hrow" href="#interview"><span><b>Mock interview</b><small>Relaxed timer for students</small></span><span aria-hidden="true">→</span></a><a class="hrow" href="#apply"><span><b>Where to apply</b><small>Official job and internship sites</small></span><span aria-hidden="true">→</span></a></section>
  <a class="hcard hlink" href="#me"><h3>My applications</h3><span id="hmyapps"></span></a>
  <section class="hcard hsafe"><h3>Real jobs never ask you to pay</h3><p>No training fee, joining fee, laptop fee or deposit. If an opening asks for money, do not pay: report it.</p><a class="see" href="#apply">How to spot job scams</a></section>
  <a class="hcard hlink hshare" href="#share-opening"><h3>Saw an opening?</h3><span>Share it in 2 minutes. A volunteer checks it before it shows here.</span></a></aside></div>`;
 v.querySelectorAll("#hiretabs [data-t]").forEach(b=>b.onclick=()=>{f.t=b.dataset.t;save();draw()});
 document.getElementById("hfield").onchange=e=>{f.field=e.target.value;if(f.prog&&typeof PROG_FIELD!=="undefined"&&PROG_FIELD[f.prog]!==f.field)f.prog="";save();draw()};
 [["hcity","city"],["hexp","exp"],["hco","co"]].forEach(([id,k])=>document.getElementById(id).onchange=e=>{f[k]=e.target.value;save();draw()});
 document.getElementById("hns").onchange=e=>{f.ns=e.target.checked;save();draw()};
 document.getElementById("hskadd").addEventListener("keydown",e=>{if(e.key!=="Enter")return;e.preventDefault();const t=e.target.value.split(/[,;]/).map(x=>x.trim().replace(/[<>]/g,"").slice(0,30)).filter(Boolean);if(!t.length)return;
  const r=jget(RSK,{}),cur=String(r.skills||"").split(/[,\n]/).map(x=>x.trim()).filter(Boolean),have=new Set(cur.map(SKN));t.forEach(x=>{if(!have.has(SKN(x))){cur.push(x);have.add(SKN(x))}});r.skills=cur.join(", ").slice(0,600);jset(RSK,r);e.target.value="";draw(true)});
 document.getElementById("hskl").addEventListener("click",e=>{const b=e.target.closest("[data-skx]");if(!b)return;const r=jget(RSK,{}),k=b.dataset.skx;r.skills=String(r.skills||"").split(/[,\n]/).map(x=>x.trim()).filter(x=>x&&SKN(x)!==k).join(", ");jset(RSK,r);draw(true)});
 document.getElementById("hq").addEventListener("input",e=>{clearTimeout(qt);qt=setTimeout(()=>{f.q=e.target.value.trim().slice(0,60);draw()},200)});
 document.getElementById("hsort").onchange=e=>{f.sort=["new","skills"].includes(e.target.value)?e.target.value:"best";save();draw()};
 document.getElementById("hprogx").onclick=()=>{f.prog="";save();draw();document.getElementById("hfield").focus()};
 const clearAll=()=>{f.field="";f.city="";f.exp="any";f.q="";f.prog="";f.co="";f.ns=true;["hfield","hcity"].forEach(id=>document.getElementById(id).value="");document.getElementById("hexp").value="any";document.getElementById("hq").value="";save();draw();document.getElementById("hq").focus()};
 document.getElementById("hclear").onclick=clearAll;
 v.querySelector("#oplist").addEventListener("click",e=>{if(e.target.closest(".opclear")){clearAll();return}const more=e.target.closest(".opmore");if(more){const from=shown;shown+=HIRE_PAGE;draw(true);const c=v.querySelectorAll("#oplist .opc")[from];if(c){const a=c.querySelector(".optitle");if(a)a.focus()}return}
  const gb=e.target.closest(".opgrpb");if(gb){const k=gb.dataset.co,on=!openCo.has(k);on?openCo.add(k):openCo.delete(k);const top=gb.getBoundingClientRect().top;draw(true);
   const nb=[...v.querySelectorAll(".opgrpb")].find(x=>x.dataset.co===k);if(nb){if(!on)scrollBy(0,nb.getBoundingClientRect().top-top);nb.focus({preventScroll:true})}return}
  const go=e.target.closest(".opgrpo");if(go){f.co=go.dataset.co;save();draw();const h=document.getElementById("hco");h.focus({preventScroll:true});document.querySelector(".hmhead").scrollIntoView({block:"start"});return}
  const tg=e.target.closest(".optitle");if(tg){const c=tg.closest(".opc"),id=c.dataset.oid,on=tg.getAttribute("aria-expanded")!=="true";tg.setAttribute("aria-expanded",String(on));c.classList.toggle("open",on);c.querySelector(".opd").hidden=!on;on?opened.add(id):opened.delete(id);return}
  const b=e.target.closest(".optrack");if(!b)return;const o=openings().find(x=>x.id===b.dataset.oid);if(!o)return;
  opened.add(o.id);const L=appsLoad(),i=L.findIndex(a=>a.oid===o.id);if(i>=0)L.splice(i,1);else L.push(appClean({id:appNew(),role:o.role,company:o.company,link:o.link,type:o.type,oid:o.id,date:dkey(),status:"applied"}));
  appsSave(L);const y=scrollY;draw(true);scrollTo(0,y);const nb=v.querySelector(`.optrack[data-oid="${o.id}"]`);if(nb)nb.focus({preventScroll:true})});
 draw();if(!ready)loadFeed(()=>{ready=true;ALL=null;draw()})}

// ---------- 7. Share an opening: a short form that becomes a pre-filled GitHub issue (or the Google Form, if set) ----------
const SH_SEEN=["LinkedIn post","Instagram","WhatsApp or Telegram group","Company careers page","College placement cell","Newspaper or job fair","Other"];
function renderShare(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const fld=(id,lab,opt,attrs,hint)=>`<label class="rf" for="${id}"><span>${lab}${opt?` <small class="opt">(${opt})</small>`:""}</span>${hint?`<small class="rfh">${hint}</small>`:""}<input id="${id}" ${attrs}></label>`;
 v.innerHTML=`<h2 class="pgtitle">Share an opening</h2><p class="hdesc">Saw a job, internship or freelance gig on LinkedIn, Instagram, WhatsApp or a company site? Share it here. A volunteer checks it, then it shows on Get hired for everyone.</p>
 <div class="shgrid"><form class="block shform" id="shform" novalidate>
  <fieldset class="rf shtype"><legend>1. Type</legend><div class="segb" role="group">${OPTYPES.map(([k,,s],i)=>`<label><input type="radio" name="shtype" value="${k}"${i?"":" checked"}><span>${esc(s[0].toUpperCase()+s.slice(1))}</span></label>`).join("")}</div></fieldset>
  ${fld("sh-role","2. Role","",'maxlength="120" autocomplete="off" placeholder="Junior Data Analyst" required')}
  ${fld("sh-co","3. Company","",'maxlength="120" autocomplete="off" placeholder="Company name" required')}
  ${fld("sh-city","4. City","",'maxlength="60" autocomplete="off" placeholder="Bengaluru, or Remote" required')}
  <label class="rf" for="sh-exp"><span>5. Experience needed</span><select id="sh-exp">${["Fresher","0–1 year","1–3 years","3+ years"].map(x=>`<option>${x}</option>`).join("")}</select></label>
  ${fld("sh-pay","6. Pay or stipend","if shown",'maxlength="60" autocomplete="off" placeholder="₹3–4 LPA or ₹10,000 a month"')}
  ${fld("sh-sk","7. Skills asked","",'maxlength="160" autocomplete="off" placeholder="SQL, Excel, Power BI"')}
  ${fld("sh-close","8. Last date to apply","if shown",'type="date"')}
  ${fld("sh-link","9. Apply link","",'type="url" maxlength="300" autocomplete="off" placeholder="https://" required',"The company's own page or form is best.")}
  <label class="rf" for="sh-seen"><span>10. Where did you see it?</span><select id="sh-seen">${SH_SEEN.map(x=>`<option>${esc(x)}</option>`).join("")}</select></label>
  ${fld("sh-post","11. Link to the post","optional",'type="url" maxlength="300" autocomplete="off" placeholder="https://"',"Helps the volunteer check it faster.")}
  ${fld("sh-by","12. Your GitHub name or first name","optional",'maxlength="39" autocomplete="off"',"Shown as “Shared by …”. Never add a phone number or email.")}
  <label class="rchk shok"><input type="checkbox" id="sh-ok"> I checked: this opening does not ask for any fee, and I have not added anyone's phone number or personal email.</label>
  <button type="button" id="sh-go">${SHARE_FORM?"Open the share form":"Send for checking"}</button><p class="tst" id="sh-st" role="status" aria-live="polite"></p></form>
 <aside class="hcard shnext"><h3>What happens next</h3><ol class="shsteps"><li>${SHARE_FORM?"The form sends your share to a private list.":"GitHub opens with your details filled in. Press <b>Create</b> (a free GitHub account is needed)."}</li><li>A volunteer opens the link and checks the company, the date and that nothing asks for money.</li><li>Once approved, it shows on Get hired with your name, if you gave one.</li></ol>
 <p class="hint">Share 10 openings that get approved and you can become a checker. See <a class="see" href="${REPO}/blob/main/CONTRIBUTING.md" data-ext="1" target="_blank" rel="noopener noreferrer">how to help</a>.</p></aside></div>`;
 const g=id=>document.getElementById(id),st=g("sh-st");
 g("sh-go").onclick=()=>{const val=id=>g(id).value.trim(),type=(v.querySelector("input[name=shtype]:checked")||{}).value||"job";
  const role=val("sh-role"),co=val("sh-co"),city=val("sh-city"),link=val("sh-link"),post=val("sh-post"),by=val("sh-by"),cl=val("sh-close");
  const bad=(id,m)=>{st.textContent=m;g(id).focus();return false};
  if(!role)return bad("sh-role","Add the role.");if(!co)return bad("sh-co","Add the company name.");if(!city)return bad("sh-city","Add the city, or write Remote.");
  if(!okUrl(link))return bad("sh-link","Add the apply link. It must start with https://");if(post&&!okUrl(post))return bad("sh-post","The post link must start with https:// (or leave it empty).");
  if(cl&&(!isDate(cl)||dayDiff(dkey(),cl)<0))return bad("sh-close","The last date has already passed.");
  if(/@|\+?\d[\d\s-]{8,}/.test(by))return bad("sh-by","Use only a GitHub name or first name. No email or phone number.");
  if(!g("sh-ok").checked)return bad("sh-ok","Please tick the check box after checking the opening.");
  if(SHARE_FORM&&okUrl(SHARE_FORM)){leaveSite(SHARE_FORM);st.textContent="Opening the share form …";return}
  const T=OPTYPES.find(x=>x[0]===type)[2],L=[["Type",T],["Role",role],["Company",co],["City",city],["Experience",val("sh-exp")],["Pay or stipend",val("sh-pay")||"not shown"],["Skills",val("sh-sk")||"not shown"],["Last date",cl||"not shown"],["Apply link",link],["Seen on",val("sh-seen")],["Post link",post||"none"],["Shared by",by||"anonymous"]];
  const body=L.map(([a,b])=>`**${a}:** ${clip(b,300).replace(/[\r\n]+/g," ")}`).join("\n")+"\n\n- [x] No fee is asked. No personal phone numbers or emails added.\n\n<!-- Volunteers: open the apply link, check the company, the date and that nothing asks for money, then add it to js/data/openings.js. -->";
  const url=`${REPO}/issues/new?title=${encodeURIComponent(`Opening: ${clip(role,80)} at ${clip(co,60)}`)}&body=${encodeURIComponent(body)}`;
  st.textContent="Opening GitHub with your details filled in. Press Create there to send it.";leaveSite(url)}}

// ---------- 8. Practice band: start a mock interview from the Practice page, questions by course, this week ----------
let ivAuto=false;
const PBQ=["placement","python","java","sql","dsa","data","fullstack","testing","embedded","cad","structural","powerev"];
// Companies with their own practice papers (ids of js/co/companies.js; tools/check.js keeps this list in step).
const PB_CO=[["tcs","TCS"],["infosys","Infosys"],["wipro","Wipro"],["accenture","Accenture"],["cognizant","Cognizant"],["capgemini","Capgemini"],["hcltech","HCLTech"],["techm","Tech Mahindra"],["ltimindtree","LTIMindtree"],["ibm","IBM"],["deloitte","Deloitte"],["zoho","Zoho"],["amazon","Amazon"],["microsoft","Microsoft"]];
const coRep=slugs=>{const S=new Set(slugs);return (typeof RP!=="undefined"?RP.q:[]).filter(r=>(r.co||[]).some(c=>S.has(coSlug(c))))};
// Companies the weekly update added (data/companies-auto.json), loaded when the Practice page opens.
let PB_AUTO=[],pbAutoP=null;
const pbAll=()=>PB_CO.concat(PB_AUTO);
const pbSlugs=id=>{const c=pbAll().find(x=>x[0]===id);return c?[id,coSlug(c[1])]:[id]};
function pbLoadAuto(){if(!pbAutoP)pbAutoP=(typeof fetch==="function"&&location.protocol!=="file:"?fetch("data/companies-auto.json",{cache:"no-cache"}).then(r=>r.ok?r.json():[]):Promise.resolve([])).then(L=>{
  const have=new Set(PB_CO.map(c=>c[0]));PB_AUTO=(Array.isArray(L)?L:[]).filter(c=>c&&/^[a-z0-9]{2,40}$/.test(c.id||"")&&typeof c.name==="string"&&!have.has(c.id)).map(c=>[c.id,c.name.slice(0,60)]).sort((a,b)=>a[1].localeCompare(b[1]))}).catch(()=>{PB_AUTO=[]});
 return pbAutoP}
function practiceBand(){const pref=jget(IVK,{}),k=hasOwn(SYL,pref.k)?pref.k:(lastPick.course&&hasOwn(SYL,lastPick.course)?lastPick.course:"placement");
 const lvl=pref.lvl==="exp"?"exp":"student",pace=["relaxed","real","none"].includes(pref.pace)?pref.pace:"relaxed",qs=PBQ.filter(c=>hasOwn(SYL,c)&&hasOwn(QB,c)&&Array.isArray(QB[c].full)&&QB[c].full.length);
 const qk=qs.includes(pref.qk)?pref.qk:(qs.includes(k)?k:qs[0]);
 const d3=typeof DSA300!=="undefined"?Object.values(DSA300).flat():[],d3n=d3.filter(r=>done["dsa300::"+r[0]]).length;
 const by=pref.by==="company"?"company":"subject",co=PB_CO.some(c=>c[0]===pref.co)?pref.co:"tcs",qby=pref.qby==="company"?"company":"course";
 return `<div class="prband"><section class="prcard pr-iv"><h3>🎤 Mock interview</h3>
 <div class="rf"><span id="pb-by">Practise by</span><div class="segb" role="group" aria-labelledby="pb-by"><button type="button" data-by="subject" aria-pressed="${by==="subject"}">Subject</button><button type="button" data-by="company" aria-pressed="${by==="company"}">Company</button></div></div>
 <div id="pb-co"${by==="company"?"":" hidden"}><p class="sub">See how the company hires, then take each round like the real test, with a timer. New questions every time.</p>
 <label class="rf"><span>Company</span><select id="pb-cosel">${PB_CO.map(([id,n])=>`<option value="${id}"${id===co?" selected":""}>${esc(n)}</option>`).join("")}</select></label>
 <div class="pbgo"><a class="btn-main" id="pb-cogo" href="#interview:${co}">Practise ${esc(PB_CO.find(c=>c[0]===co)[1])} rounds</a></div><p class="pbrep" id="pb-corep"></p>
 <p class="hint">Another company? <a class="ilink" href="#interview:company">Find any company →</a></p></div>
 <div id="pb-sub"${by==="subject"?"":" hidden"}><p class="sub">Questions for your course, read aloud, one at a time, with a timer. Answer out loud. Nothing is sent anywhere.</p>
 <label class="rf"><span>Course</span><select id="pb-k">${GROUPS.map(g=>`<optgroup label="${esc(g)}">${ORDER.filter(c=>SYL[c].group===g).map(c=>`<option value="${esc(c)}"${c===k?" selected":""}>${esc(SYL[c].name)}</option>`).join("")}</optgroup>`).join("")}</select></label>
 <div class="rf"><span id="pb-lv">I am a</span><div class="segb" role="group" aria-labelledby="pb-lv"><button type="button" data-lvl="student" aria-pressed="${lvl==="student"}">Student or fresher</button><button type="button" data-lvl="exp" aria-pressed="${lvl==="exp"}">Working (1–3 years)</button></div></div>
 <div class="rf"><span id="pb-pc">Timer</span><div class="segb" role="group" aria-labelledby="pb-pc"><button type="button" data-pace="relaxed" aria-pressed="${pace==="relaxed"}">Relaxed</button><button type="button" data-pace="real" aria-pressed="${pace==="real"}">Real interview</button><button type="button" data-pace="none" aria-pressed="${pace==="none"}">No timer</button></div><small class="rfh" id="pb-hint"></small></div>
 <div class="pbgo"><button type="button" id="pb-go">Start mock interview</button></div></div></section>
 <div class="prside"><section class="prcard"><h3>Interview questions</h3>
 <div class="segb pbqby" role="group" aria-label="Show questions by"><button type="button" data-qby="course" aria-pressed="${qby==="course"}">By course</button><button type="button" data-qby="company" aria-pressed="${qby==="company"}">By company</button></div>
 <div id="pb-qc"${qby==="course"?"":" hidden"}><div class="segb wraps" role="group" aria-label="Course">${qs.map(c=>`<button type="button" data-qk="${esc(c)}" aria-pressed="${c===qk}">${esc(SYL[c].short)}</button>`).join("")}</div><div id="pb-q"></div></div>
 <div id="pb-qo"${qby==="company"?"":" hidden"}><div class="segb wraps" role="group" aria-label="Company">${PB_CO.filter(([id])=>coRep(pbSlugs(id)).length).map(([id,n])=>`<button type="button" data-qco="${id}" aria-pressed="${id===co}">${esc(n)}</button>`).join("")}</div><div id="pb-qco"></div></div></section>
 <section class="prcard"><h3>This week</h3><div class="prweek"><div><b>${Math.min(weekSum("i"),99)}/${IV_GOAL}</b><span>mock interviews</span></div><div><b>${weekSum("q")}</b><span>questions answered</span></div><div><b>${d3n}/${d3.length||300}</b><span>DSA problems solved</span></div></div></section></div></div>`}
function wirePracticeBand(){const v=document.getElementById("view"),g=id=>document.getElementById(id);if(!g("pb-go"))return;
 const P=()=>jget(IVK,{}),put=o=>{const p=P();Object.assign(p,o);jset(IVK,p)};
 const coName=id=>(pbAll().find(c=>c[0]===id)||[id,id])[1];
 const showCoRep=id=>{const n=coRep(pbSlugs(id)).length;g("pb-corep").innerHTML=n?`<a class="ilink" href="#asked:${esc(pbSlugs(id)[1]||id)}">💬 ${n} questions people reported from real ${esc(coName(id))} interviews →</a>`:""};
 const pickCo=id=>{if(!pbAll().some(c=>c[0]===id))return;put({co:id});const a=g("pb-cogo");a.href="#interview:"+id;a.textContent=`Practise ${coName(id)} rounds`;showCoRep(id)};
 v.querySelectorAll(".prband [data-by]").forEach(b=>b.onclick=()=>{const c=b.dataset.by==="company";v.querySelectorAll(".prband [data-by]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));put({by:c?"company":"subject"});g("pb-co").hidden=!c;g("pb-sub").hidden=c});
 g("pb-cosel").onchange=e=>pickCo(e.target.value);showCoRep(g("pb-cosel").value);
 const showQco=id=>{const L=coRep(pbSlugs(id)).sort((a,b)=>(b.s||[]).length-(a.s||[]).length);
  g("pb-qco").innerHTML=`<ol class="qlist pbql">${L.slice(0,6).map(r=>`<li>${esc(r.q)}</li>`).join("")}</ol><p class="pbrep"><a class="ilink" href="#asked:${esc(pbSlugs(id)[1]||id)}">All ${L.length} questions from ${esc(coName(id))} interviews →</a></p><p class="pbrep"><a class="ilink" href="#interview:${esc(id)}">Practise ${esc(coName(id))}'s rounds →</a></p>`};
 v.querySelectorAll(".prband [data-qby]").forEach(b=>b.onclick=()=>{const c=b.dataset.qby==="company";v.querySelectorAll(".prband [data-qby]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));put({qby:c?"company":"course"});g("pb-qc").hidden=c;g("pb-qo").hidden=!c});
 v.querySelectorAll(".prband [data-qco]").forEach(b=>b.onclick=()=>{v.querySelectorAll(".prband [data-qco]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showQco(b.dataset.qco)});
 {const c=v.querySelector(".prband [data-qco][aria-pressed=true]")||v.querySelector(".prband [data-qco]");if(c){c.setAttribute("aria-pressed","true");showQco(c.dataset.qco)}}
 pbLoadAuto().then(()=>{const sel=g("pb-cosel");if(!sel||!sel.isConnected||!PB_AUTO.length)return;const want=P().co;
  sel.insertAdjacentHTML("beforeend",`<optgroup label="Added recently">${PB_AUTO.map(([id,n])=>`<option value="${esc(id)}">${esc(n)}</option>`).join("")}</optgroup>`);
  if(PB_AUTO.some(c=>c[0]===want)){sel.value=want;pickCo(want)}
  const box=v.querySelector("#pb-qo .segb");PB_AUTO.filter(([id])=>coRep(pbSlugs(id)).length).forEach(([id,n])=>{const b=document.createElement("button");b.type="button";b.dataset.qco=id;b.setAttribute("aria-pressed","false");b.textContent=n;
   b.onclick=()=>{v.querySelectorAll(".prband [data-qco]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showQco(id)};box&&box.appendChild(b)})});
 const HINT={relaxed:"3 minutes a question, 7 minutes to explain a coding question.",real:"2 minutes a question, 5 for coding: like a real interview.",none:"Take your time. The clock counts up."};
 const seg=(attr,key)=>v.querySelectorAll(`.prband [data-${attr}]`).forEach(b=>b.onclick=()=>{v.querySelectorAll(`.prband [data-${attr}]`).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));put({[key]:b.dataset[attr]});if(key==="pace")g("pb-hint").textContent=HINT[b.dataset[attr]]||""});
 seg("lvl","lvl");seg("pace","pace");g("pb-hint").textContent=HINT[(v.querySelector(".prband [data-pace][aria-pressed=true]")||{dataset:{pace:"relaxed"}}).dataset.pace];
 g("pb-k").onchange=e=>{if(hasOwn(SYL,e.target.value))put({k:e.target.value})};
 g("pb-go").onclick=()=>{const k=g("pb-k").value;if(!hasOwn(SYL,k))return;put({k});ivAuto=true;location.hash="interview"};
 const showQ=c=>{const F=(QB[c].full||[]).slice(0,6),n=["full","prog","tasks"].reduce((s,x)=>s+(Array.isArray(QB[c][x])?QB[c][x].length:0),0);
  g("pb-q").innerHTML=`<ol class="qlist pbql">${F.map(qItem).join("")}</ol><a class="ilink" href="#${esc(c)}:questions">All ${n} interview items for ${esc(SYL[c].short)} →</a>`;markDead(g("pb-q"))};
 v.querySelectorAll(".prband [data-qk]").forEach(b=>b.onclick=()=>{v.querySelectorAll(".prband [data-qk]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));put({qk:b.dataset.qk});showQ(b.dataset.qk)});
 const cur=v.querySelector(".prband [data-qk][aria-pressed=true]");if(cur)showQ(cur.dataset.qk)}

function renderTool(k){stopTool();if(k==="search")renderSearch();else if(k==="resume")renderResume();else if(k==="interview")renderInterview();else if(k==="me")renderMe();else if(k==="apply")renderApply();else if(k==="get-hired")renderHire();else if(k==="share-opening")renderShare();else if(k==="contribute")renderContribute();else if(k==="review")renderReview();else if(k==="daily")renderDaily();else if(k==="asked")renderAsked("")}
// ---------- Review: spaced practice on the topics you ticked (questions come back after 1, 3, 7, 14, then 30 days) ----------
const RVK="sti-review-v1",RV_GAP=[1,3,7,14,30];
const rvDay=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const rvQ=q=>Array.isArray(q)?`${esc(q[0])}${/^https:\/\//i.test(q[1]||"")?` <a class="ilink" href="${U(q[1])}" data-ext="1" target="_blank" rel="noopener noreferrer">solve on ${esc(host(q[1]))} ↗</a>`:""}`:esc(q);
function reviewCards(){const out=[],seen=new Set(Object.keys(jget(RVK,{})).map(id=>id.slice(0,id.lastIndexOf("::"))));ORDER.forEach(k=>{const Q=(typeof QBANK!=="undefined"&&QBANK[k]&&QBANK[k].topics)||{};SYL[k].levels.forEach((L,li)=>L.modules.forEach((m,mi)=>m.topics.forEach(t=>{const n=split(t)[0];if(!done[tk(k,n)]&&!seen.has(k+"::"+n))return;(Q[n]||[]).forEach((q,qi)=>out.push({id:k+"::"+n+"::"+qi,k,n,q,h:"#"+k+":"+li+":"+mi}))})))});return out}
function reviewDue(){const S=jget(RVK,{}),t=rvDay();return reviewCards().filter(c=>{const x=S[c.id];return !x||x.d<=t})}
function renderReview(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-ai)");
 const all=reviewCards(),S=jget(RVK,{}),t=rvDay(),due=all.filter(c=>{const x=S[c.id];return !x||x.d<=t}),know=all.filter(c=>S[c.id]&&S[c.id].s>0).length;
 const list=due.slice(0,10);
 v.innerHTML=`<h2 class="pgtitle">Review what you learnt</h2>
 <p class="hdesc">Questions from the topics you ticked. Answer out loud first, then mark it. <b>Again</b> brings it back tomorrow; <b>I knew it</b> waits longer (3, 7, 14, then 30 days). Saved only in this browser.</p>
 <p class="rvst"><b>${due.length}</b> due today · <b>${know}</b> of ${all.length} known</p>
 ${!all.length?`<p class="hdesc">Tick a few topics in any course first; their practice questions will appear here.</p><p><a class="btn-main" href="#courses">Open courses</a></p>`
 :!list.length?`<p class="hdesc">Nothing due today. Well done. Come back tomorrow.</p>`
 :`<ol class="rvlist">${list.map(c=>`<li class="rvc" data-id="${esc(c.id)}"><small>${esc(SYL[c.k].short)} · ${esc(c.n)}</small><p>${rvQ(c.q)}</p><div class="rvb"><button type="button" class="rvbtn" data-rv="0">Again</button><button type="button" class="rvbtn rvyes" data-rv="1">I knew it</button><a class="ilink" href="${esc(c.h)}">Learn it again →</a></div></li>`).join("")}</ol>${due.length>10?`<p class="hdesc">${due.length-10} more after these.</p>`:""}`}`;
 v.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{const li=b.closest(".rvc"),id=li.dataset.id,S=jget(RVK,{}),x=S[id]||{s:0};
  x.s=b.dataset.rv==="1"?Math.min((x.s||0)+1,RV_GAP.length-1):0;x.d=rvDay()+RV_GAP[x.s];S[id]=x;jset(RVK,S);logAct("q");
  li.classList.add("rvdone");li.querySelector(".rvb").innerHTML=`<span class="rvok">${x.s?"Next time in "+RV_GAP[x.s]+" days":"Back tomorrow"}</span>`;
  if(!v.querySelector(".rvc:not(.rvdone)"))setTimeout(()=>{if(location.hash==="#review")renderReview()},700)})} // skip the redraw if they already left

// ---------- Today's 5 questions: reviews due first, then new questions from the course you are on ----------
// One short session a day keeps the streak. The list is fixed for the day, so a reload shows the same five.
const DYK="sti-daily-v1",DY_N=5,DY_GOALS=[7,14,30];
const dyTopics=k=>{const o=[];SYL[k].levels.forEach((L,li)=>L.modules.forEach((m,mi)=>m.topics.forEach(t=>o.push({n:split(t)[0],h:"#"+k+":"+li+":"+mi}))));return o};
function dyCourse(){const D=jget(DYK,{});if(hasOwn(SYL,D.k))return D.k;let last="";try{last=localStorage.getItem("sti-last-course")||""}catch(e){}
 if(hasOwn(SYL,last))return last;const st=ORDER.find(k=>counts(k)[0]>0);if(st)return st;
 const own=typeof courseOwn==="function"?courseOwn():[];return own[0]||(hasOwn(SYL,"placement")?"placement":ORDER[0])}
// New questions: start at the first topic you have not ticked, skip ones you already practised.
function dyNew(k,skip,n){const Q=(typeof QBANK!=="undefined"&&QBANK[k]&&QBANK[k].topics)||{},S=jget(RVK,{}),T=dyTopics(k),out=[];
 let i=T.findIndex(t=>!done[tk(k,t.n)]);if(i<0)i=0;
 for(let s=0;s<T.length&&out.length<n;s++){const t=T[(i+s)%T.length];(Q[t.n]||[]).forEach((q,qi)=>{const id=k+"::"+t.n+"::"+qi;if(out.length<n&&!S[id]&&!skip.has(id))out.push({id,k,n:t.n,q,h:t.h})})}
 return out}
function dyToday(more){const D=jget(DYK,{}),t=rvDay(),k=dyCourse();
 if(!more&&D.day===t&&D.k===k&&Array.isArray(D.ids)&&D.ids.length){const all=new Map();reviewCards().forEach(c=>all.set(c.id,c));dyNew(k,new Set(),999).forEach(c=>all.has(c.id)||all.set(c.id,c));
  const L=D.ids.map(id=>all.get(id)).filter(Boolean);if(L.length)return L}
 const due=reviewDue().filter(c=>!(more&&D.day===t&&(D.ids||[]).includes(c.id))).slice(0,DY_N),skip=new Set(due.map(c=>c.id).concat(more&&D.day===t?D.ids||[]:[]));
 const L=due.concat(dyNew(k,skip,DY_N-due.length));D.day=t;D.k=k;D.ids=L.map(c=>c.id);jset(DYK,D);return L}
function dyDoneToday(){const a=actData().d[dkey()];return a?+a.q||0:0}
function dailyTile(){const t=dyDoneToday(),s=streakOf(actData().d),due=reviewDue().length,k=dyCourse();
 return `<section class="hsec hdaily"><a class="dytile" href="#daily"><span class="dyic" aria-hidden="true">✅</span><span class="dytx"><b>${t>=DY_N?"Today's 5 done. 5 more?":"Today's 5 questions"}</b><small>${esc(SYL[k].short)}${due?` · ${due} review${due>1?"s":""} due`:""}${s?` · 🔥 ${s}-day streak`:" · about 10 minutes"}</small></span><span class="dygo" aria-hidden="true">${t>=DY_N?"→":"Start →"}</span></a></section>`}
function renderDaily(more){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-ai)");
 const D=jget(DYK,{}),k=dyCourse(),L=dyToday(more),s=streakOf(actData().d),goal=DY_GOALS.includes(+D.goal)?+D.goal:0,t=dyDoneToday();
 v.innerHTML=`<h2 class="pgtitle">Today's 5 questions</h2>
 <p class="hdesc">About 10 minutes. Say each answer out loud first, then mark it. Questions you mark come back for review (1, 3, 7, 14, then 30 days). Doing one set a day keeps your streak. Saved only in this browser.</p>
 <div class="dybar"><label class="rf"><span>Course</span><select id="dy-k">${GROUPS.map(g=>`<optgroup label="${esc(g)}">${ORDER.filter(c=>SYL[c].group===g).map(c=>`<option value="${esc(c)}"${c===k?" selected":""}>${esc(SYL[c].name)}</option>`).join("")}</optgroup>`).join("")}</select></label>
 <p class="rvst">${s?`🔥 <b>${s}</b>-day streak`:"Start a streak today"}${goal?` · goal <b>${Math.min(s,goal)}/${goal}</b> days`:""} · <b>${Math.min(t,99)}</b> answered today</p></div>
 ${goal?"":`<div class="dygoal"><span id="dy-gl">Pick a goal and stick to it:</span><div class="segb" role="group" aria-labelledby="dy-gl">${DY_GOALS.map(g=>`<button type="button" data-goal="${g}" aria-pressed="false">${g} days</button>`).join("")}</div></div>`}
 ${L.length?(()=>{const dueSet=reviewDueIds();return `<ol class="rvlist">${L.map(c=>`<li class="rvc" data-id="${esc(c.id)}"><small>${esc(SYL[c.k].short)} · ${esc(c.n)}${dueSet.has(c.id)?" · review":""}</small><p>${rvQ(c.q)}</p><div class="rvb"><button type="button" class="rvbtn" data-rv="0">Again</button><button type="button" class="rvbtn rvyes" data-rv="1">I knew it</button><a class="ilink" href="${esc(c.h)}">Learn it →</a></div></li>`).join("")}</ol>`})()
 :`<p class="hdesc">This course has no practice questions yet. Pick another course above.</p>`}
 <p class="dymore" id="dy-more" hidden>Done for today. <button type="button" id="dy-again">5 more questions</button> <a class="ilink" href="#${esc(k)}">Open the course →</a></p>`;
 const g=id=>document.getElementById(id),fin=()=>{if(!v.querySelector(".rvc:not(.rvdone)"))g("dy-more").hidden=false};
 g("dy-k").onchange=e=>{if(!hasOwn(SYL,e.target.value))return;const D=jget(DYK,{});D.k=e.target.value;D.ids=[];jset(DYK,D);renderDaily()};
 v.querySelectorAll("[data-goal]").forEach(b=>b.onclick=()=>{const D=jget(DYK,{});D.goal=+b.dataset.goal;jset(DYK,D);renderDaily()});
 v.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{const li=b.closest(".rvc"),id=li.dataset.id,S=jget(RVK,{}),x=S[id]||{s:0};
  x.s=b.dataset.rv==="1"?Math.min((x.s||0)+1,RV_GAP.length-1):0;x.d=rvDay()+RV_GAP[x.s];S[id]=x;jset(RVK,S);logAct("q");
  li.classList.add("rvdone");li.querySelector(".rvb").innerHTML=`<span class="rvok">${x.s?"Next time in "+RV_GAP[x.s]+" days":"Back tomorrow"}</span>`;fin()});
 g("dy-again").onclick=()=>renderDaily(true);fin()}
const reviewDueIds=()=>new Set(reviewDue().map(c=>c.id));

// ---------- Asked in real interviews: every reported question, by kind of job and by company ----------
const ASK_G=[["qa","Testing and QA jobs"],["fresher","Freshers at IT companies"],["core","Core branches (ECE, EEE, Mech, Civil)"],["role","Other jobs"]];
function renderAsked(f){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const Q=RP.q,cos=new Map();Q.forEach(r=>(r.co||[]).forEach(c=>{const k=coSlug(c);if(!cos.has(k))cos.set(k,[c,0]);cos.get(k)[1]++}));
 const coList=[...cos].sort((a,b)=>b[1][1]-a[1][1]||a[1][0].localeCompare(b[1][0]));
 let g=ASK_G.some(x=>x[0]===f)?f:"",co=!g&&cos.has(f)?f:"",qs="";
 const SV=Object.values(RP.src),nfh=SV.filter(x=>x[2]===1).length,npg=SV.length-nfh;
 v.innerHTML=`<h2 class="pgtitle">Asked in real interviews</h2>
 <p class="hdesc">${Q.length} questions from ${nfh} interview reports that students and working people shared online (mostly 2024 to 2026)${npg?`, plus ${npg} pages on test patterns`:""}. We read each report, wrote the question in our own words, filled in half questions from the context (marked "completed by us"), fixed wrong answers, removed repeats and put each one under the right course and topic. Companies change their rounds often, so your invite email is final.</p>
 <div class="askf"><div class="segb wraps" role="group" aria-label="Kind of job"><button type="button" data-ag="" aria-pressed="${!g}">All</button>${ASK_G.map(([k,l])=>`<button type="button" data-ag="${k}" aria-pressed="${g===k}">${esc(l)}</button>`).join("")}</div>
 <div class="askrow"><label class="rf"><span>Company</span><select id="ask-co"><option value="">Every company</option>${coList.map(([k,[n,c]])=>`<option value="${esc(k)}"${k===co?" selected":""}>${esc(n)} (${c})</option>`).join("")}</select></label>
 <label class="rf"><span>Find a question</span><input type="search" id="ask-q" placeholder="For example: waits, joins, OOP" maxlength="60" autocomplete="off"></label></div></div>
 <div id="ask-pat"></div><p class="rvst" id="ask-n" aria-live="polite"></p><div id="ask-list"></div>
 <p class="hint">Want to practise a company's full test? <a class="ilink" href="#interview:company">Company practice papers →</a> · Say your answers out loud in a <a class="ilink" href="#interview">mock interview →</a></p>`;
 const draw=()=>{const t=qs.toLowerCase().trim(),L=Q.filter(r=>(!g||r.g===g)&&(!co||(r.co||[]).some(c=>coSlug(c)===co))&&(!t||(r.q+" "+(r.t||"")+" "+(r.co||[]).join(" ")).toLowerCase().includes(t)));
  const by=new Map();L.forEach(r=>{if(!by.has(r.c))by.set(r.c,[]);by.get(r.c).push(r)});
  document.getElementById("ask-n").textContent=`${L.length} question${L.length===1?"":"s"}`;
  const CUT=12,list=document.getElementById("ask-list");
  list.innerHTML=L.length?[...by].sort((a,b)=>b[1].length-a[1].length).map(([k,rs])=>{rs.sort((a,b)=>(b.s||[]).length-(a.s||[]).length);const more=rs.length-CUT;
   return `<section class="block"><h3 class="sec">${hasOwn(SYL,k)?`<a href="#${esc(k)}:questions">${esc(SYL[k].name)}</a>`:esc(k)} <span class="qcount">${rs.length}</span></h3><ol class="qlist big">${rs.slice(0,CUT).map(r=>repItem(r,true)).join("")}</ol>${more>0?`<p><button type="button" class="linkbtn" data-askmore="${esc(k)}">Show ${more} more ${esc(SYL[k]?SYL[k].short:k)} questions</button></p>`:""}</section>`}).join(""):`<p class="hdesc">No question matches. Try a shorter word or pick "Every company".</p>`;
  list.querySelectorAll("[data-askmore]").forEach(b=>b.onclick=()=>{const rs=by.get(b.dataset.askmore)||[],ol=b.closest("section").querySelector("ol");ol.insertAdjacentHTML("beforeend",rs.slice(CUT).map(r=>repItem(r,true)).join(""));const f=ol.children[CUT];b.parentNode.remove();if(f){f.tabIndex=-1;f.focus()}});
  const P=(RP.pat||[]).filter(p=>co?coSlug(p.co)===co:false);
  document.getElementById("ask-pat").innerHTML=P.length?`<section class="block askpat"><h3 class="sec">How the rounds went, as people reported</h3><ul>${P.map(p=>`<li>${esc(p.t)}${p.yr?` <small>(${esc(String(p.yr))})</small>`:""}${(p.s||[]).map((id,i)=>RP.src[id]?` <a href="${U(RP.src[id][1])}" target="_blank" rel="noopener noreferrer" title="${esc(RP.src[id][0])}">[${i+1}]</a>`:"").join("")}</li>`).join("")}</ul></section>`:""};
 v.querySelectorAll("[data-ag]").forEach(b=>b.onclick=()=>{g=b.dataset.ag;co="";document.getElementById("ask-co").value="";v.querySelectorAll("[data-ag]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));draw()});
 document.getElementById("ask-co").onchange=e=>{co=cos.has(e.target.value)?e.target.value:"";if(co){g="";v.querySelectorAll("[data-ag]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.ag==="")))}draw()};
 document.getElementById("ask-q").oninput=e=>{qs=e.target.value.slice(0,60);draw()};draw()}

// ---------- What's new: shown once per update, closes with OK ----------
// Help: five video guides with voice. The first one also shows once as "What's new".
const GUIDES=[
 {id:"overview",mb:"6.7",t:"Start here: Vamsi and Pujitha explain",len:"80 sec",s:"A short chat that explains the whole site.",d:"Pujitha has finished her degree and does not know where to start. Vamsi shows her: job programs, free courses, self-checks, mock interviews and daily job openings. With voice."},
 {id:"program",mb:"3.1",t:"A job program, start to self-check",len:"73 sec",s:"Pick a job, start phase 1, learn, tick, self-check.",d:"Real taps on the site: open Job programs, pick Data Analyst, choose your pace, start phase 1, open a course, watch a topic video, practise, tick it and take the module self-check. With voice."},
 {id:"jobs",mb:"2.0",t:"Find jobs and search",len:"56 sec",s:"Filter openings, apply safely, track, search.",d:"Real taps on the site: filter openings by field, city and experience, read an opening, apply on the official page, track it, and search any course or topic. With voice."},
 {id:"practice",mb:"2.1",t:"Practice and mock interview",len:"50 sec",s:"Mock interview, question sets, coding problems.",d:"Real taps on the site: set up a mock interview, answer out loud and rate yourself, see what to revise, open a question set and tick coding problems. With voice."},
 {id:"tools",mb:"2.7",t:"The free tools",len:"51 sec",s:"Resume, where to apply, progress, save file.",d:"Real taps on the site: build a resume and download it as PDF or Word, find official places to apply, see your progress and save it as a file. With voice."}];
const guideSrc=g=>"media/guide-"+g.id;
const NEWS={v:"2026-12-03-voice",title:"New: video guides with voice",
 items:[["🧭","Find my job program","#programs"],["📚","New: Data Engineering and Customer-facing Engineering","#courses"],["🎯","Jobs and internships","#get-hired"]]};
// The offline single file has no media folder, so it plays the videos from the live site.
const newsBase=()=>(typeof document!=="undefined"&&location.protocol==="file:"&&!document.querySelector("script[src]"))?"https://vamsipujitha-lab.github.io/skill-to-income/":"";
function newsDialog(force){if(typeof document==="undefined"||!document.body)return;
 let seen="";try{seen=localStorage.getItem(NEWSK)||""}catch(e){}
 if(!force&&(seen===NEWS.v||(typeof navigator!=="undefined"&&navigator.webdriver)))return;
 let d=document.getElementById("news");if(d)d.remove();d=document.createElement("dialog");d.id="news";d.setAttribute("aria-labelledby","nw-title");
 const B=newsBase(),g0=GUIDES[0];
 d.innerHTML=`<h2 id="nw-title">▶ ${esc(NEWS.title)}</h2>
 <a class="nwposter" href="#help:${g0.id}" data-nw="1" aria-label="Watch: ${esc(g0.t)}, ${g0.len}"><img src="${esc(B+guideSrc(g0))}.jpg" alt="" width="540" height="960"></a>
 <p class="sub">${esc(g0.d)}</p>
 <ul class="nwl nwlinks">${NEWS.items.map(([i,t,h])=>`<li><span aria-hidden="true">${i}</span><a href="${esc(h)}" data-nw="1">${esc(t)}</a></li>`).join("")}</ul>
 <h3 class="nwgh">All guides (also under Help ? at the top)</h3>
 <ul class="nwg" role="list">${GUIDES.map(g=>`<li><a class="nwgb" href="#help:${g.id}" data-nw="1"><img src="${esc(B+guideSrc(g))}.jpg" alt="" width="54" height="96" loading="lazy"><span><b>${esc(g.t)}</b><small>${g.len} · ${esc(g.s)}</small></span></a></li>`).join("")}</ul>
 <button type="button" class="nwx" id="nwx" aria-label="Close">✕</button>
 <form method="dialog" class="nwfoot"><button type="submit" id="nwok" autofocus>OK</button></form>`;
 document.body.appendChild(d);const mark=()=>{try{localStorage.setItem(NEWSK,NEWS.v)}catch(e){}};
 // Close by itself as well, so OK works even where a browser has no <dialog> support (old phones, in-app browsers).
 const shut=()=>{mark();try{if(d.open&&typeof d.close==="function"){d.close();return}}catch(e){}d.remove()};
 d.addEventListener("close",()=>{mark();d.remove()});d.querySelectorAll("[data-nw]").forEach(a=>a.addEventListener("click",shut));
 [d.querySelector("#nwok"),d.querySelector("#nwx")].forEach(b=>b.addEventListener("click",e=>{e.preventDefault();shut()}));
 d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()}});
 if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");d.scrollTop=0}

// ---------- Help page: the five video guides, played large ----------
function renderHelp(pick){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const g=GUIDES.find(x=>x.id===(pick==="course"?"program":pick))||GUIDES[0],B=newsBase();document.title="Help: "+g.t+" | Skill to Income Academy";
 v.innerHTML=`<h2 class="pgtitle">Help: video guides</h2><p class="hdesc">Short videos with voice that show how to use the site. Pick one below.</p>
 <div class="hlp"><div class="hlpv"><video id="hlpvid" controls playsinline preload="metadata" poster="${esc(B+guideSrc(g))}.jpg" aria-label="Video: ${esc(g.t)}, ${g.len}"><source src="${esc(B+guideSrc(g))}.mp4" type="video/mp4"></video></div>
 <div class="hlpi"><h3>${esc(g.t)} <small>${g.len}</small></h3><p>${esc(g.d)}</p>
 <p class="hlpdl"><a class="btn" href="${esc(B+guideSrc(g))}.mp4" download="skill-to-income-${esc(g.id)}.mp4">⬇ Download video (${g.mb} MB)</a><span>Share it on WhatsApp and it plays inside the chat. iPhone: the video opens, then tap Share → Save Video.</span></p>
 <ul class="nwg hlpg" role="list">${GUIDES.map(x=>`<li><a class="nwgb" href="#help:${x.id}"${x.id===g.id?' aria-current="true"':""}><img src="${esc(B+guideSrc(x))}.jpg" alt="" width="54" height="96" loading="lazy"><span><b>${esc(x.t)}</b><small>${x.len} · ${esc(x.s)}</small></span></a></li>`).join("")}</ul>
 <p class="hlpmore">Still stuck? Every page also has a <b>“How to use this page”</b> link, and the <b>?</b> button at the top always brings you here.</p></div></div>
 <section class="rights" aria-labelledby="rights-t"><h3 id="rights-t">Videos, AI and your rights</h3><ul>
 <li>These help videos are made by Skill to Income Academy. You are free to download and share them.</li>
 <li>Course videos belong to their creators. We only link to them. A video's <b>📥 Download</b> button opens it in your YouTube app, where YouTube's own Download button saves it, under YouTube's rules. We never copy or store anyone's video.</li>
 <li><b>🤖 Ask AI</b> opens your own free AI. We use no API key, and we never see your question or the answer. AI can be wrong: check with the video or the official docs.</li>
 <li>ChatGPT, Claude, Perplexity, Gemini and YouTube are trademarks of their owners. We are not linked to them; their names only show where a button goes.</li>
 <li>Your notes, ticks and scores stay in your browser. Use <b>Save progress</b> to keep a copy.</li></ul></section>`;
 const vid=document.getElementById("hlpvid");toolCleanup=()=>{try{vid.pause()}catch(e){}};
 if(pick){const pr=vid.play();if(pr&&pr.catch)pr.catch(()=>{})}}
