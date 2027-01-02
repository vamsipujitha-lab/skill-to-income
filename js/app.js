// App logic: rendering, routing, progress. Data comes from js/data/*.js (loaded first).
const EARN=[
 ["uTest","Bug finding, test cases","Paid per accepted bug; India supported; pays twice a month","https://www.utest.com"],
 ["Test IO","Bug finding on apps","Bugs pay up to $50; paid monthly","https://test.io/become-a-tester"],
 ["Testlio","Managed project testing","Hourly projects (e.g. $18/hr listings); some India projects","https://testlio.com"],
 ["UserTesting","Use a website and talk aloud","About $10 for a 20-minute test","https://www.usertesting.com"],
 ["Userlytics","Website and app feedback","$5–$90 per study","https://www.userlytics.com"],
 ["Trymata","Website and app feedback","Pays by PayPal; open in India","https://trymata.com"]];
const TOOLS=[
 ["Claude","Chat","Writing, analysis, coding, long documents.","https://claude.ai"],
 ["ChatGPT","Chat","General chat, images, voice.","https://chatgpt.com"],
 ["Gemini","Chat","Google's assistant; works with Gmail and Docs.","https://gemini.google.com"],
 ["Microsoft Copilot","Chat","Microsoft's assistant; works with Office.","https://copilot.microsoft.com"],
 ["Perplexity","Search","Answers with sources from the web.","https://www.perplexity.ai"],
 ["NotebookLM","Study","Upload notes and PDFs, ask questions, get audio summaries.","https://notebooklm.google.com"],
 ["Google AI Studio","Build","Try Gemini models and get an API key.","https://aistudio.google.com"],
 ["Hugging Face","Build","Open-source models, datasets and free demos.","https://huggingface.co"],
 ["GitHub Copilot","Code","AI help inside your code editor.","https://github.com/features/copilot"],
 ["n8n","Automate","Build automation workflows with AI steps.","https://n8n.io"],
 ["Canva","Design","Posters, thumbnails and slides with AI help.","https://www.canva.com"],
 ["Claude Academy","Learn","Free Claude courses with certificates.","https://academy.claude.com"]];
const GROUPS=["Interview preparation","Earn and AI tools","Testing and quality","AI","Programming languages","App and web development","Careers","Electronics (ECE)","Electrical (EEE)","Mechanical","Civil"];
// Branch filter for the Job Programs tab. "all" shows every program.
const BRANCHES=[["all","All branches"],["cse","CSE / IT"],["ece","ECE"],["eee","EEE"],["mech","Mechanical"],["civil","Civil"]];
let branch="all";try{const b=localStorage.getItem("sti-branch");if(BRANCHES.some(x=>x[0]===b))branch=b}catch(e){}
const inBranch=p=>branch==="all"||(PROGRAMS[p].branch||[]).includes(branch);
// Programs in picker order: with a branch chosen, that branch's own programs come first.
const progOrder=()=>branch==="all"?PORDER:[...PORDER].sort((a,b)=>((PROGRAMS[a].branch||[])[0]===branch?0:1)-((PROGRAMS[b].branch||[])[0]===branch?0:1));
const ORDER=GROUPS.flatMap(g=>Object.keys(SYL).filter(k=>SYL[k].group===g)).concat(Object.keys(SYL).filter(k=>!GROUPS.includes(SYL[k].group)));
const KEY="sti-progress-v2";
let done={};try{done=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){done={}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Every outside link goes through U(): only http(s) addresses, escaped for the href attribute.
const U=u=>/^https?:\/\//i.test(u||"")?esc(u):"#";
const tk=(k,name)=>k+"::"+name;
const split=t=>{const i=t.indexOf("|");return [t.slice(0,i),t.slice(i+1)]};
function counts(k,lv){let d=0,n=0;(lv?[lv]:SYL[k].levels).forEach(L=>L.modules.forEach(m=>m.topics.forEach(t=>{n++;if(done[tk(k,split(t)[0])])d++})));return [d,n]}
// Picker: two tabs. "Job Programs" lists the 8 programs; "Courses" lists all courses (Placement Preparation first).
// Each tab remembers the last item opened in it, so switching tabs goes back to where the learner was.
const lastPick={job:null,course:null};
// Course fits the chosen branch: made for it, or useful for every branch.
const cInBranch=k=>branch==="all"||(SYL[k].branch||[]).includes(branch)||(SYL[k].branch||[]).includes("any");
const brName=id=>(BRANCHES.find(x=>x[0]===id)||[id,id])[1];
// Courses in picker order for the chosen branch: its own courses first, then the ones for every branch.
const courseOwn=()=>ORDER.filter(k=>(SYL[k].branch||[]).includes(branch)).sort((a,b)=>((SYL[a].branch||[])[0]===branch?0:1)-((SYL[b].branch||[])[0]===branch?0:1));
const courseAny=()=>ORDER.filter(k=>(SYL[k].branch||[]).includes("any"));
// Main navigation (v26). The top bar (desktop) and the tab bar (phones) link to the main sections;
// nav() marks the current section and writes the breadcrumb. Programs, courses and tools each have their own page.
const SECTIONS={programs:["#programs","Job programs"],courses:["#courses","Courses"],practice:["#practice","Practice"],hire:["#get-hired","Get hired"],me:["#me","Me"],tools:["#free-tools","Free tools"],search:["#search","Search"]};
const setBranch=v=>{branch=BRANCHES.some(x=>x[0]===v)?v:"all";try{localStorage.setItem("sti-branch",branch)}catch(e){}};
const isPage=k=>k==="home"||k==="programs"||k==="courses"||k==="free-tools"||k==="get-hired";
// Which menu item a page belongs to: mock interview is part of Practice; resume, where to apply and sharing are part of Get hired.
const HIRE_TOOLS=["get-hired","resume","apply","share-opening"];
function secOf(cur){if(cur.startsWith("job-")||cur==="programs"||cur==="map-qa"||cur==="pmap")return "programs";if(cur==="cmap")return "courses";if(SYL[cur]||cur==="courses")return "courses";
 if(cur==="practice"||cur==="interview")return "practice";if(HIRE_TOOLS.includes(cur))return "hire";if(cur==="me")return "me";if(cur==="search")return "search";
 if(cur==="free-tools")return "tools";if(cur==="help")return "help";if(cur==="contribute")return "contribute";return "home"}
function nav(cur){const isJob=cur.startsWith("job-");if(SYL[cur]||isJob)lastPick[isJob?"job":"course"]=cur;
 const sec=secOf(cur);
 document.querySelectorAll("[data-nav]").forEach(a=>{if(a.dataset.nav===sec)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 const it=[["#home","Home"]];
 if(sec!=="home"&&hasOwn(SECTIONS,sec))it.push(SECTIONS[sec].slice());
 if(isJob&&PROGRAMS[cur.slice(4)])it.push(["",PROGRAMS[cur.slice(4)].name]);
 else if(SYL[cur])it.push(["",SYL[cur].name]);
 else if(isTool(cur)&&!["search","me","get-hired"].includes(cur))it.push(["",FREETOOLS[cur].name]);
 else if(cur==="help")it.push(["","Help"]);
 if(it.length&&it[it.length-1][0]===`#${cur}`)it[it.length-1][0]=""; // the page itself is not a link
 const wide=isPage(cur);["view","crumbs"].forEach(id=>{const el=document.getElementById(id);if(el)el.classList.toggle("wide",wide)});
 const cr=document.getElementById("crumbs");if(!cr)return;
 if(cur==="home"||it.length<2){cr.hidden=true;cr.innerHTML="";return}
 cr.hidden=false;cr.innerHTML=`<nav aria-label="Breadcrumb"><ol>${it.map(([h,l],i)=>i===it.length-1&&!h?`<li aria-current="page">${esc(l)}</li>`:`<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ol></nav>`}
// Pages that list things. Branch chips filter them; the chosen branch is remembered.
const HOMETOOLS=[["get-hired","🎯","Jobs and internships","Checked openings, plus LinkedIn, Naukri and Indeed searches for your role and city."],["resume","📄","Resume builder","An ATS-friendly resume as PDF or Word."],
 ["interview","🎤","Mock interview","Questions read aloud, at your pace. Explain your answers out loud."],["me","🏆","My progress","Streaks, badges, weekly goals and every application you track."],
 ["practice","🧩","Practice hub","300 DSA problems, interview questions and practice sites."],["apply","💼","Where to apply","Official job and internship sites, plus scam warnings."],
 ["share-opening","📣","Share an opening","Saw a job post? Share it; a volunteer checks it for everyone."],["search","🔎","Search everything","Find any course, topic, question or certificate."],["contribute","🙌","Help improve this site","Add a free video or a question. Your first open-source contribution."]];
const HOME_TOOLS=["resume","interview","get-hired","me"];
function branchChips(label){return `<div class="bchips" role="group" aria-label="${esc(label||"Your branch")}">${BRANCHES.map(([id,lab])=>`<button type="button" class="bchip" data-br="${id}" aria-pressed="${id===branch}">${esc(id==="all"?"All branches":lab)}</button>`).join("")}</div>`}
function bindChips(redraw){document.querySelectorAll("#view .bchip").forEach(b=>b.addEventListener("click",()=>{setBranch(b.dataset.br);redraw();
 const f=document.querySelector(`#view .bchip[data-br="${branch}"]`);if(f)f.focus({preventScroll:true})}))}
const pCourses=p=>new Set(PROGRAMS[p].phases.flatMap(ph=>ph.courses)).size;
// A job program drawn as a metro line: its phases are stops, and the line ends at the job.
const lineRow=p=>{if(p==="qa"){const P=PROGRAMS.sdet;return `<a class="mline" href="${QA_CARD.href}" style="--lc:${esc(P.color)}"><span class="mtxt"><b>${esc(QA_CARD.name)}</b><small>${esc(P.role||"")}</small></span>
 <span class="mtrack" aria-hidden="true">${P.phases.map(()=>"<i></i>").join("")}<i class="mend"></i></span><span class="mmeta">${QA_CARD.meta}</span></a>`}
 const P=PROGRAMS[p];return `<a class="mline" href="#job-${esc(p)}" style="--lc:${esc(P.color)}"><span class="mtxt"><b>${esc(P.name)}</b><small>${esc(P.role||"")}</small></span>
 <span class="mtrack" aria-hidden="true">${P.phases.map(()=>"<i></i>").join("")}<i class="mend"></i></span><span class="mmeta">${P.phases.length} stages, ${pCourses(p)} courses</span></a>`};
const ctile=k=>{const S=SYL[k],[d,n]=counts(k),pc=n?Math.round(d*100/n):0;
 return `<a class="ctile" href="#${esc(k)}" style="--lc:${esc(S.color)}"><b>${esc(S.name)}</b><small>${S.days} days, ${esc(S.perDay)} a day${d?`, ${pc}% done`:""}</small>${d?`<span class="hbar" aria-hidden="true"><i style="width:${pc}%"></i></span>`:""}</a>`};
const toolTiles=(only)=>`<ul class="ttiles${only?" t4":""}">${HOMETOOLS.filter(t=>!only||only.includes(t[0])).map(([k,i,n,d])=>`<li><a href="#${k}"><span class="tti" aria-hidden="true">${i}</span><b>${esc(n)}</b><small>${esc(d)}</small></a></li>`).join("")}</ul>`;
// Hero map: six lines (colours of real programs) run into one "Your job" station. Drawn once, then still.
function heroMap(){const L=[["#6fb2ef",40,-30],["#3cc2b6",95,-18],["#6cc070",150,-6],["#c2d45a",235,6],["#9a90f0",300,18],["#f07a90",360,30]],TX=500,TY=210;let s="",st="";
 L.forEach(([c,y0,o],i)=>{const yt=TY+o,x1=40+i*38,x2=x1+Math.abs(y0-yt);
  s+=`<path d="M-10 ${y0} H${x1} L${x2} ${yt} H${TX}" pathLength="1" stroke="${c}" style="--d:${(i*0.12).toFixed(2)}s"/>`;
  st+=`<circle cx="${Math.max(14,x1-22)}" cy="${y0}" r="6.5" stroke="${c}"/><circle cx="${Math.round((x1+x2)/2)}" cy="${Math.round((y0+yt)/2)}" r="6.5" stroke="${c}"/>`});
 return `<svg class="hmap" viewBox="0 0 600 420" role="img" aria-label="Six coloured lines, one for each kind of job, meeting at one station: your job"><g class="hm-lines">${s}</g><g class="hm-stops">${st}</g>
 <g class="hm-term"><rect x="${TX-6}" y="${TY-46}" width="30" height="92" rx="15"/><text x="${TX+34}" y="${TY-6}">Your</text><text x="${TX+34}" y="${TY+18}">job</text></g></svg>`}
// Home: a short tour of the site. Each program is one compact tile; the Job programs page has the full lines.
const POPULAR=["data","python","java","sql","dsa","fullstack","embedded","placement"];
const pShort=p=>PROGRAMS[p].name.replace(/\s*\(.*\)$/,"");
// The Java and C# QA programs are one program with a language choice inside the map (Java, C# or Python), so lists show ONE card.
// Their own addresses (#job-sdet, #job-sdetcs) keep working for old and shared links.
const QA_PAIR=["sdet","sdetcs"],QA_CARD={name:"QA Automation / SDET: Java, C# or Python",href:"#map-qa",meta:"3 language tracks, pick inside"};
const qaOne=lists=>{const at=lists.findIndex(l=>l.some(p=>QA_PAIR.includes(p)));return lists.map((l,i)=>{const j=l.findIndex(p=>QA_PAIR.includes(p)),o=l.filter(p=>!QA_PAIR.includes(p));if(i===at)o.splice(j,0,"qa");return o})};
const progCount=()=>PORDER.length-1;
// Courses used anywhere on the QA map (trunk, any language track, shared steps), e.g. Python for the Python track.
let QA_COURSES=null;const qaCourses=()=>{if(QA_COURSES)return QA_COURSES;const s=new Set(),add=x=>{if(x&&x.c)s.add(x.c);if(x&&x.by)Object.values(x.by).forEach(add)};
 if(typeof QAMAP==="object"&&QAMAP){(QAMAP.trunk||[]).forEach(add);Object.values(QAMAP.branches||QAMAP.langs||{}).forEach(L=>(L.steps||[]).forEach(add));(QAMAP.join||[]).forEach(add)}return QA_COURSES=s};
// Home: one clear next step for a returning learner (from this browser's ticks, the last course opened and lesson progress).
const LESSONS_N=105, LESSON_PICKS=[["llm-next-token","How an LLM writes, one token at a time","--l-ai"],["sd-caching","Caching: hits, misses and expiry","--l-web"],["git-pull-requests","Pull requests and code review","--l-place"],["auto-wait","Auto-waiting: why sleeps make tests flaky","--l-data"],["binary-search","Binary search: halve it every time","--l-web"],["devsecops-pipeline","CI/CD with security checks","--l-ai"]];
// New since your last visit: remember the topic count of each started course; on the next visit show what grew.
function newSince(){let seen={};try{seen=JSON.parse(localStorage.getItem("sti-seen-topics")||"{}")||{}}catch(e){}
 const now={},grew=[];ORDER.forEach(k=>{const n=counts(k)[1];now[k]=n;if(counts(k)[0]>0&&seen[k]&&n>seen[k])grew.push([k,n-seen[k]])});
 if(!seen.__at||Date.now()-Date.parse(seen.__at)>6*3600e3){now.__at=new Date().toISOString();try{localStorage.setItem("sti-seen-topics",JSON.stringify(now))}catch(e){}}
 else if(!grew.length)return "";
 return grew.length?`<p class="hnew">✨ New since your last visit: ${grew.map(([k,d])=>`<a href="#${esc(k)}">${d} new topic${d>1?"s":""} in ${esc(SYL[k].short)}</a>`).join(" · ")}</p>`:""}
function continueCard(){
 let last="";try{last=localStorage.getItem("sti-last-course")||""}catch(e){}
 const started=ORDER.filter(k=>{const [d,n]=counts(k);return d>0&&d<n});
 if(SYL[last]&&!started.includes(last)){const [d,n]=counts(last);if(d<n)started.unshift(last)}else if(SYL[last])started.sort((a,b)=>(b===last)-(a===last));
 let les=null;try{const L=JSON.parse(localStorage.getItem("sti-lessons")||"{}")||{};les=Object.keys(L).find(id=>id!=="lang"&&id!=="rate"&&L[id]&&L[id].step>0&&!L[id].done)||null}catch(e){}
 if(!started.length&&!les)return "";
 const row=k=>{const [d,n]=counts(k),pc=Math.round(d*100/n);return `<a class="ctile" href="#${esc(k)}" style="--lc:${esc(SYL[k].color)}"><b>${esc(SYL[k].name)}</b><small>${pc}% done · ${d} of ${n} topics</small><span class="hbar" aria-hidden="true"><i style="width:${pc}%"></i></span></a>`};
 return `<section class="hsec hcont"><div class="hhead"><h2>Continue where you left off</h2><a class="more" href="#me">My progress</a></div>${newSince()}
  <div class="cgrid">${started.slice(0,3).map(row).join("")}${(()=>{const n=typeof reviewDue==="function"?reviewDue().length:0;return n?`<a class="ctile" href="#review" style="--lc:var(--l-ai)"><b>Review: ${n} questions due</b><small>Quick practice on topics you ticked</small></a>`:""})()}${les?`<a class="ctile" href="learn/${esc(les)}/" style="--lc:var(--gold)"><b>Your animated lesson</b><small>Pick up at the step where you stopped</small></a>`:""}</div></section>`}
function renderHome(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const progs=qaOne([branch==="all"?PORDER:progOrder().filter(inBranch)])[0];
 const bn=branch==="all"?"":` for ${brName(branch)}`;
 v.innerHTML=`<section class="hero" aria-labelledby="hero-h"><div class="wrap hgrid2">
  <div class="htext"><h2 id="hero-h">Pick a job. Follow the line.</h2>
   <p class="hsub">Free roadmaps that take engineering students from the first course to the first offer, with English and Hindi videos, real projects and practice.</p>
   <p class="hask" id="hask">I study</p>${branchChips("I study")}
   <p class="hcta"><a class="btn-main" href="#programs">Find my job program</a><a class="btn-line btn-hire" href="#get-hired"><span aria-hidden="true">🎯</span> Find jobs and internships</a></p>
   <p class="hvid"><a href="#help:overview">▶ How this site works (video with voice)</a></p>
   <ul class="hfacts"><li><b>${progCount()}</b> job programs</li><li><b>${ORDER.length}</b> courses</li><li><b>${LESSONS_N}</b> animated lessons</li><li><b>${typeof DSA300!=="undefined"?Object.values(DSA300).flat().length:300}</b> DSA problems</li><li>Free, no login</li></ul></div>
  <div class="hart">${heroMap()}</div></div></section>
${typeof dailyTile==="function"?dailyTile():""}${continueCard()}
 <section class="hsec"><div class="hhead"><h2>Job programs${esc(bn)}</h2><a class="more" href="#programs">Open Job programs</a></div>
  <p class="hdesc">Each program is a full roadmap for one job: the right courses in the right order. Pick one to see its plan.</p>
  <div class="ptiles">${progs.map(p=>p==="qa"?`<a class="ptile" href="${QA_CARD.href}" style="--lc:${esc(PROGRAMS.sdet.color)}"><b>${esc(QA_CARD.name)}</b><small>${QA_CARD.meta}</small></a>`:`<a class="ptile" href="#job-${esc(p)}" style="--lc:${esc(PROGRAMS[p].color)}"><b>${esc(pShort(p))}</b><small>${PROGRAMS[p].phases.length} stages · ${pCourses(p)} courses</small></a>`).join("")}</div></section>
 <section class="hsec"><div class="hhead"><h2>Popular courses</h2><a class="more" href="#courses">See all ${ORDER.length} courses</a></div>
  <p class="hdesc">One skill at a time, from basic to job-ready.</p><div class="cgrid">${POPULAR.filter(isCourse).map(ctile).join("")}</div></section>
 <section class="hsec"><div class="hhead"><h2>Animated lessons with voice</h2><a class="more" href="learn/">See all ${LESSONS_N} lessons</a></div>
  <p class="hdesc">Short step-by-step lessons where the picture moves. Press ▶ Listen and each step is read aloud.</p>
  <div class="cgrid">${LESSON_PICKS.map(([id,t,c])=>`<a class="ctile" href="learn/${esc(id)}/" style="--lc:var(${c})"><b>${esc(t)}</b><small>Animated lesson · ▶ Listen</small></a>`).join("")}</div></section>
 <section class="hsec"><div class="hhead"><h2>Free tools to get hired</h2><a class="more" href="#free-tools">All free tools</a></div><p class="hdesc">No login. Nothing you type leaves your browser.</p>${toolTiles(HOME_TOOLS)}</section>
 <section class="hsec"><h2>How it works</h2><ol class="hsteps h4">
  <li><b>Choose a job</b><span>Pick a job program for your branch, or a single course if you want one skill.</span></li>
  <li><b>Learn and tick</b><span>Watch the free videos, build the projects and tick each topic as you finish it.</span></li>
  <li><b>Practise</b><span>Mock interviews, DSA problems and interview questions for every branch.</span></li>
  <li><b>Apply and track</b><span>Make your resume, apply to checked openings and follow up on each one.</span></li></ol></section>`;
 bindChips(renderHome)}
function renderPrograms(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-web)");
 const own0=branch==="all"?PORDER:PORDER.filter(p=>(PROGRAMS[p].branch||[])[0]===branch),also0=branch==="all"?[]:PORDER.filter(p=>!own0.includes(p)&&inBranch(p)),[own,also,rest]=qaOne([own0,also0,PORDER.filter(p=>!own0.includes(p)&&!also0.includes(p))]);
 v.innerHTML=`<h2 class="pgtitle">Job programs</h2><p class="hdesc">Pick the job you want. Each program is a 1 or 2 year plan that joins the right courses in the right order.</p>
 <a class="fm-promo" href="#map-qa"><b>New: every program as a map</b><span>Every program now opens as a map: stations, your progress and finish date. Use the Map | List switch at the top to change. Start with QA Automation: pick Java, C# or Python.</span></a>
 ${branchChips()}
 ${branch==="all"?`<div class="mlines">${own.map(lineRow).join("")}</div>`:`<h3 class="lsub">Made for ${esc(brName(branch))}</h3><div class="mlines">${own.map(lineRow).join("")}</div>
  ${also.length?`<h3 class="lsub">Also open to ${esc(brName(branch))} students</h3><div class="mlines">${also.map(lineRow).join("")}</div>`:""}
  ${rest.length?`<details class="lmore"><summary>Other programs (${rest.length})</summary><div class="mlines">${rest.map(lineRow).join("")}</div></details>`:""}`}`;
 bindChips(renderPrograms)}
function renderCourses(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-data)");
 const sec=(t,ks)=>ks.length?`<section class="cgroup"><h3 class="lsub">${esc(t)}</h3><div class="cgrid">${ks.map(ctile).join("")}</div></section>`:"";
 const body=branch==="all"?GROUPS.map(g=>sec(g,ORDER.filter(k=>SYL[k].group===g))).join("")+sec("More",ORDER.filter(k=>!GROUPS.includes(SYL[k].group)))
  :sec(`${brName(branch)} courses`,courseOwn())+sec("Useful for every branch",courseAny())+(()=>{const r=ORDER.filter(k=>!cInBranch(k));return r.length?`<details class="lmore"><summary>Other courses (${r.length})</summary>${sec("",r)}</details>`:""})();
 v.innerHTML=`<h2 class="pgtitle">Courses</h2><p class="hdesc">${ORDER.length} A to Z courses. Each has a roadmap with free videos, projects and practice questions. Also: <a class="ilink" href="learn/">${LESSONS_N} animated lessons with voice →</a></p>
 <a class="fm-promo" href="#cmap:testing"><b>New: every course as a map</b><span>Every course now opens as a map, from start to job-ready, with your progress and finish date. Use the Map | List switch at the top to change.</span></a>
 ${branchChips()}<label class="cfind"><span class="vh">Find a course</span><input type="search" id="cfind" placeholder="Find a course, for example Python" autocomplete="off" maxlength="60"></label>
 <div id="clist">${body}</div><p class="hdesc" id="cnone" hidden>No course matches. Try a shorter word, or use Search for topics.</p>`;
 bindChips(renderCourses);
 const inp=document.getElementById("cfind");inp.addEventListener("input",()=>{const q=inp.value.trim().toLowerCase();let any=false;
  document.querySelectorAll("#clist details").forEach(d=>{if(q)d.open=true});
  document.querySelectorAll("#clist .ctile").forEach(a=>{const hit=!q||a.textContent.toLowerCase().includes(q);a.hidden=!hit;if(hit)any=true});
  document.querySelectorAll("#clist .cgroup").forEach(g=>{g.hidden=![...g.querySelectorAll(".ctile")].some(a=>!a.hidden)});
  document.getElementById("cnone").hidden=any})}
function renderToolsPage(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 v.innerHTML=`<h2 class="pgtitle">Free tools</h2><p class="hdesc">Everything here is free. No login, and nothing you type leaves your browser.</p><p><a class="guidebtn" href="#help:tools">▶ Watch: the free tools (video)</a></p>${toolTiles()}`}
// Links the scheduled checker found broken (js/data/link-status.js). Missing file = nothing marked.
const LS=(typeof LINK_STATUS!=="undefined"&&LINK_STATUS)||{checked:null,broken:{}};
const DEAD=u=>!!(u&&LS.broken&&LS.broken[u]);
// Replacement videos picked by the scheduled check for removed videos. Only plain YouTube watch links are used.
const REPL=u=>{const r=u&&LS.replaced&&Object.prototype.hasOwnProperty.call(LS.replaced,u)&&LS.replaced[u];return r&&/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(r.u)&&!DEAD(r.u)?r:null};
function markDead(root){if(!root)return;root.querySelectorAll("a[href]").forEach(a=>{if(a.classList.contains("vid")||a.dataset.dead||!DEAD(a.getAttribute("href")))return;a.dataset.dead="1";a.classList.add("dead");a.title="This link stopped working. A replacement is coming.";a.insertAdjacentHTML("beforeend",' <span class="deadtag">link not working</span>')})}
// Official video courses (Google, Microsoft, Anthropic, MIT, NPTEL...): outside sites, so they open after the leave-site warning.
const OV=(typeof OFFV!=="undefined"&&OFFV)||{};
const offVids=(k,m)=>{const L=OV[k+"::"+m.name]||[];return L.length?`<div class="course offv"><span class="rl">Official free course</span><span class="ovl">${L.map(([t,u,by,note])=>`<span class="ovi"><a class="xlink" href="${U(u)}" data-ext="1" target="_blank" rel="noopener noreferrer">▶ ${esc(t)} <span aria-hidden="true">↗</span><span class="sr">(outside site: ${esc(host(u))})</span></a><small>${esc(by)}. ${esc(note)}</small></span>`).join("")}</span></div>`:""};
// Videos. A module's videos are shown once at the top of the module; a topic shows only its own extra video.
// No chosen video yet -> a YouTube search link (never an empty "being checked" box).
const LANGS=[["en","EN","English"],["hi","हिन्दी","Hindi"]];
function vchip(x,lab,search){
 if(x&&DEAD(x.u)){const r=REPL(x.u);
  if(r)return `<a class="vid repl" href="${U(r.u)}" target="_blank" rel="noopener noreferrer" title="${esc(`The earlier video${x.t?` "${x.t}"`:""} was removed from YouTube, so it was replaced with this one${r.on?` on ${r.on}`:""}. If the earlier video comes back, it will be shown again.`)}"><span class="lang">${lab}</span><span class="vt">▶ ${esc(r.t||"Video")}${r.len?" · "+esc(r.len):""}</span><span class="ch">${esc(r.ch||"")}</span><span class="newtag">New video · earlier one removed</span></a>`;
  x=null}
 if(!x)return `<a class="vid srch" href="https://www.youtube.com/results?search_query=${encodeURIComponent(search.trim())}" target="_blank" rel="noopener noreferrer"><span class="lang">${lab}</span>Search YouTube</a>`;
 return `<a class="vid" href="${U(x.u)}" target="_blank" rel="noopener noreferrer" title="${esc(x.ch)}"><span class="lang">${lab}</span><span class="vt">▶ ${esc(x.t)}${x.len?" · "+esc(x.len):""}</span><span class="ch">${esc(x.ch)}</span></a>`}
function modVids(k,m){const v=MODV[k+"::"+m.name]||{};
 return LANGS.map(([l,lab,word])=>vchip(v[l],lab,`${m.name} ${SYL[k].short} ${l==="hi"?"in Hindi":"tutorial"}`)).join("")}
// Two ways to learn a module that has a full-course video: topic by topic (default) or one full course. The choice is
// remembered per course in this browser; ticks do not change. Modules without a full-course video are topic by topic.
const LMODE_KEY="sti-learn-v1";
const lmodeAll=()=>{try{const o=JSON.parse(localStorage.getItem(LMODE_KEY)||"{}");return o&&typeof o==="object"&&!Array.isArray(o)?o:{}}catch(e){return {}}};
const lmode=k=>lmodeAll()[k]==="full"?"full":"topic";
const setLmode=(k,m)=>{const o=lmodeAll();if(m==="full")o[k]="full";else delete o[k];try{localStorage.setItem(LMODE_KEY,JSON.stringify(o))}catch(e){}};
const hasFull=(k,m)=>{const v=MODV[k+"::"+m.name]||{};return LANGS.some(([l])=>v[l]&&v[l].u)};
const anyFull=k=>SYL[k].levels.some(L=>L.modules.some(m=>hasFull(k,m)));
// Topic-by-topic videos: the topic's own videos, else (when its module has a full video) that video, which teaches it.
function topicRow(k,a,m,mode){const hf=hasFull(k,m);if(hf&&mode==="full")return "";
 const own=ownVids(k,a,m.name),mine=!!(own.en||own.hi);
 if(hf&&!mine&&!(TOPL[tk(k,a)]||[]).length)return `<div class="vids"><span class="vlab">Taught in the full course video</span>${modVids(k,m)}</div>`;
 const tv=topicVids(k,a,m.name);return tv?`<div class="vids">${hf&&mine?`<span class="vlab">Video for this topic</span>`:""}${tv}</div>`:""}
// A topic's own videos, minus any that are the same as its module's video (already shown at the top of the module).
const ownVids=(k,name,mname)=>{const v=VIDEOS[tk(k,name)]||{},mv=(mname&&MODV[k+"::"+mname])||{},o={};LANGS.forEach(([l])=>{const a=[].concat(v[l]||[]).filter(x=>x&&!(mv[l]&&mv[l].u===x.u));if(a.length)o[l]=a});return o};
// Every topic gets something to click: its own videos, else its practice links, else a YouTube search (EN + Hindi).
function topicVids(k,name,mname){const v=ownVids(k,name,mname),q=l=>`${name} ${SYL[k].short} ${l==="hi"?"in Hindi":"tutorial"}`;
 const own=LANGS.flatMap(([l,lab])=>[].concat(v[l]||[]).map(x=>vchip(x,lab,q(l)))).join("");
 if(own||(TOPL[tk(k,name)]||[]).length)return own;
 return LANGS.map(([l,lab])=>vchip(null,lab,q(l))).join("")}
// How well each course is covered by videos: a topic's own video, else its module's video, else a YouTube search.
function coverage(k){let own=0,mod=0,none=0;SYL[k].levels.forEach(L=>L.modules.forEach(m=>{const mv=MODV[k+"::"+m.name]||{};
 m.topics.forEach(t=>{const v=ownVids(k,split(t)[0],m.name);if(v.en||v.hi)own++;else if(mv.en||mv.hi)mod++;else none++})}));return {own,mod,none}}
function coverageLine(k){const c=coverage(k),n=c.own+c.mod+c.none;
 if(!c.own&&!c.mod)return `<p class="forwho cover"><b>Videos:</b> being chosen for this course. Each topic has a YouTube search button for now; the free course links are ready.</p>`;
 return `<p class="forwho cover"><b>Videos:</b> ${c.own} of ${n} topics have their own video${c.mod?`, ${c.mod} use the module's video`:""}${c.none?`, ${c.none} ${c.none===1?"shows":"show"} a YouTube search for now`:""}.</p>`}
let query="",ctab="roadmap";
// "Free and flexible" note: top of every course Roadmap tab and every job program page (English + Hindi).
const FREE_NOTE=`<div class="freenote"><p><b>Free and flexible.</b> Every video and course linked here is free. Use this roadmap as your foundation, and change the order or skip what you already know. We are not paid by any institute and do not promote anyone: every link is here only because it is free and useful.</p><details class="hi" lang="hi"><summary>हिन्दी में पढ़ें</summary><p><b>मुफ़्त और लचीला।</b> यहाँ दिए गए सभी वीडियो और कोर्स मुफ़्त हैं। इस रोडमैप को अपनी नींव मानें; अपनी सुविधा से क्रम बदलें या जो पहले से आता है उसे छोड़ दें। हम किसी संस्थान से पैसे नहीं लेते और किसी का प्रचार नहीं करते: हर लिंक सिर्फ़ इसलिए है क्योंकि वह मुफ़्त और उपयोगी है।</p></details></div>`;
// ---- Links to practice: internal targets ("#dsa:1:0", "#testing:projects", "#practice:sd") or outside sites ----
const CTABS=["roadmap","problems","questions","projects","certs","next","hub"];
const PR=(typeof PRACTICE!=="undefined"&&PRACTICE)||{sections:[]},TL=(typeof TASKLINKS!=="undefined"&&TASKLINKS)||{},CP=(typeof COURSE_PRACTICE!=="undefined"&&COURSE_PRACTICE)||{},QB=(typeof QBANK!=="undefined"&&QBANK)||{},TOPL=(typeof TOPICLINKS!=="undefined"&&TOPICLINKS)||{},MODPAT=(typeof DSA_MODPAT!=="undefined"&&DSA_MODPAT)||{};
const planRows=()=>((PR.sections.find(x=>x.plan)||{}).plan)||[];
// An internal target is valid only if it names a real course/level/module/tab or practice section.
// Only names the site defines count as a course or program (never built-in names like "constructor").
const isCourse=k=>Object.prototype.hasOwnProperty.call(SYL,k),isProg=p=>Object.prototype.hasOwnProperty.call(PROGRAMS,p);
function validTarget(t){const m=/^#([a-z0-9-]+)(?::([a-z0-9]+))?(?::(\d+))?$/.exec(t||"");if(!m)return false;const [,k,a,b]=m;
 if(k==="practice")return !a||PR.sections.some(s=>s.id===a);
 if(k==="help")return !a||GUIDES.some(g=>g.id===a);
 if(k==="interview")return (!a||ivSubOk(a))&&b===undefined;
 if(isTool(k)||isPage(k))return !a;
 if(k.startsWith("job-"))return isProg(k.slice(4))&&(!a||a==="list")&&b===undefined;
 if(k==="pmap")return !!a&&isProg(a)&&b===undefined;if(k==="cmap")return !!a&&isCourse(a)&&b===undefined;if(k==="map-qa")return (!a||["java","cs","py"].includes(a))&&b===undefined;
 if(!isCourse(k))return false;const S=SYL[k];if(!a)return true;
 if(/^\d+$/.test(a)){const L=S.levels[+a];return !!L&&(b===undefined||!!L.modules[+b])}
 if(a==="problems")return k==="dsa"&&(b===undefined||+b<planRows().length);
 return (CTABS.includes(a)||a==="list")&&b===undefined}
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return ""}};
// One link chip. Outside sites get data-ext so the leave-site warning opens first.
function linkChip([label,t]){if(/^(lab|learn)\/[a-z0-9\/-]*$/.test(t||""))return `<a class="ilink" href="${esc(t)}">${esc(label)} <span aria-hidden="true">→</span></a>`;if(/^https:\/\//i.test(t||""))return `<a class="xlink" href="${U(t)}" data-ext="1" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span><span class="sr">(outside site: ${esc(host(t))})</span></a>`;
 return validTarget(t)?`<a class="ilink" href="${esc(t)}">${esc(label)} <span aria-hidden="true">→</span></a>`:""}
function siteCard([name,u,note]){return `<div class="card xcard"><a href="${U(u)}" data-ext="1" target="_blank" rel="noopener noreferrer">${esc(name)} <span aria-hidden="true">↗</span></a><span class="xhost">${esc(host(u))}</span>${note?`<p>${esc(note)}</p>`:""}</div>`}
// Leave-site warning: one dialog for the whole page, filled with textContent (never HTML from data).
let leaveOK=false;
function leaveSite(url){if(!/^https:\/\//i.test(url))return;const open=()=>{const w=window.open(url,"_blank","noopener,noreferrer");if(w)w.opener=null};
 if(leaveOK)return open();
 let d=document.getElementById("leave");
 if(!d||typeof d.showModal!=="function"){if(confirm(`You are leaving Skill to Income Academy to open ${host(url)}.\nThis site is not run by us. Never pay or share passwords or OTPs because a site asks. Continue?`))open();return}
 d.querySelector("#lv-host").textContent=host(url);d.dataset.url=url;d.querySelector("#lv-again").checked=false;d.showModal()}
function leaveDialog(){if(document.getElementById("leave"))return;
 const d=document.createElement("dialog");d.id="leave";d.setAttribute("aria-labelledby","lv-title");
 d.innerHTML=`<h3 id="lv-title">You are leaving this site</h3><p>This opens <b id="lv-host"></b> in a new tab. It is <b>not run by Skill to Income Academy</b>, so we do not control its content, ads or sign-ups.</p><ul><li>Use only the free parts; paying is your choice.</li><li>Never share passwords, OTPs, Aadhaar or bank details because a site asks.</li><li>Come back here to tick your progress.</li></ul><label class="lvagain"><input type="checkbox" id="lv-again"> Don't warn me again on this visit</label><div class="lvbtns"><button type="button" class="ghost" id="lv-stay" autofocus>Stay here</button><button type="button" id="lv-go">Open site ↗</button></div>`;
 document.body.appendChild(d);
 d.querySelector("#lv-stay").onclick=()=>d.close();
 d.querySelector("#lv-go").onclick=()=>{const u=d.dataset.url||"";if(d.querySelector("#lv-again").checked)leaveOK=true;d.close();if(/^https:\/\//i.test(u)){const w=window.open(u,"_blank","noopener,noreferrer");if(w)w.opener=null}};
 d.addEventListener("click",e=>{if(e.target===d)d.close()})}
// Save a generated file. Inside the claude.ai viewer the "downloads" capability is used; elsewhere a normal download.
async function saveFile(name,text,type){
 try{if(window.claude&&typeof window.claude.use==="function"){const dl=await Promise.race([window.claude.use("downloads"),new Promise(r=>setTimeout(()=>r(null),3000))]);
  if(dl){try{await dl.save({filename:name,data:text});return "saved"}catch(e){return e&&e.code==="declined"?"declined":"failed"}}}}catch(e){}
 try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.rel="noopener";document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return "saved"}catch(e){return "failed"}}
// Roadmap as plain text (roadmap only: no videos or links). [x] = ticked on this device.
const NL="\r\n",LINE="=".repeat(60);
const tickMark=id=>done[id]?"[x]":"[ ]";
function courseText(k){const S=SYL[k],[d,n]=counts(k),o=[];
 o.push(LINE,"SKILL TO INCOME ACADEMY - COURSE ROADMAP",S.name,LINE,`${S.days} days | ${S.perDay} per day | ${S.levels.length} levels | ${n} topics`,`Who it's for: ${S.forWho}`,`Certificate: ${S.cert}`,`Your progress on this device: ${d} of ${n} topics done (${new Date().toISOString().slice(0,10)})`,"","You will be able to:",...(S.outcome||[]).map(x=>"  - "+x),"");
 S.levels.forEach((L,i)=>{o.push(`LEVEL ${i+1}: ${L.name}  (${L.days})`,`Goal: ${L.goal}`);
  L.modules.forEach(m=>{o.push(`  Module: ${m.name}  (free course: ${m.course[0]})`);m.topics.forEach(t=>{const [a,b]=split(t);o.push(`    ${tickMark(tk(k,a))} ${a} - ${b}`)})});o.push("")});
 if(S.next)o.push("After this course:",...S.next.map(x=>"  - "+x),"");
 o.push("Free and flexible: change the order or skip what you already know. Every video and course on the site is free. We are not paid by any institute and do not promote anyone.");return o.join(NL)}
function programText(pk){const P=PROGRAMS[pk],o=[],pl=planOf(P);
 o.push(LINE,"SKILL TO INCOME ACADEMY - JOB PROGRAM ROADMAP",P.name,LINE,`Plan: ${PLANS[pl].lab}`,`The job: ${P.role}`,`Who it's for: ${P.forWho}`,`Who hires: ${P.hires}`,"");
 P.phases.forEach((ph,i)=>{o.push(`PHASE ${i+1}: ${ph.name}  (${ph[pl]})`);
  if(ph.pick)o.push(`  Note: ${ph.pick}`);
  if(ph.guide){const C=guideCalc(ph.guide,ph[pl]);o.push(`  How to study this phase: about ${hrsTxt(C.tot)} in ${ph[pl]} = about ${perDayTxt(C.tot/C.days)} a day`);C.rows.forEach(r=>o.push(`    - ${r.w}: ${WAY[r.way]||r.way}, ${r.h?hrsTxt(r.h)+(NOTE[r.way]||""):"-"}${r.h&&!NOCOUNT[r.way]?", about "+perDayTxt(r.h/C.days)+" a day":""}`));o.push(`    Tip: ${ph.guide.tip}`,`    Practice: ${ph.guide.practice.map(x=>x[0]).join("; ")}`)}
  o.push("  Courses:");ph.courses.forEach(c=>{const S=SYL[c],[a,b]=pcounts(c,ph),ix=partIdx(ph,c);o.push(`    - ${S.name}${isPart(ph,c)?` (levels ${lvLabel(ix)} of ${S.levels.length})`:""}: ${pdays(c,ph)} days, ${ix.length} levels (${a}/${b} topics done)${altOf(ph,c)?"  [choose one: "+altOf(ph,c).map(x=>SYL[x].short).join(" or ")+"]":""}`);partIdx(ph,c).forEach(j=>{const L=S.levels[j];o.push(`        Level ${j+1}: ${L.name} (${L.days})`)})});
  o.push("  Also do in this phase:");ph.tasks.forEach((t,j)=>o.push(`    ${tickMark(`job-${pk}::${i}::${j}`)} ${t}`));o.push(`  Milestone: ${ph.milestone}`,"")});
 o.push("Typical interview rounds:",...P.interview.map((r,i)=>`  ${i+1}. ${r}`),"","No course can honestly guarantee a job. Finish every phase and milestone to be ready for this role's tests and interviews.");return o.join(NL)}
function dlButton(kind,key){return `<div class="dlrow"><button type="button" class="ghost sm" id="dl" data-kind="${kind}" data-key="${esc(key)}">⬇ Download roadmap (.txt)</button><a class="guidebtn" href="#help:program">▶ How to use this page (video)</a><span class="status" id="dlst" aria-live="polite"></span></div>`}
function wireDownload(){const b=document.getElementById("dl");if(!b)return;b.onclick=async()=>{const k=b.dataset.key,isP=b.dataset.kind==="job";
 const text="﻿"+(isP?programText(k):courseText(k)),name=`skill-to-income-${isP?"program-"+k:k}-roadmap.txt`,st=document.getElementById("dlst");
 const r=await saveFile(name,text,"text/plain;charset=utf-8");st.textContent=r==="saved"?"Roadmap file ready: check your Downloads.":r==="declined"?"Download cancelled.":"Download is not allowed here. Open the site in a normal browser tab."}}
// Alternative courses in a phase (e.g. Java or Python): a learner does one, so totals count the one with more progress.
const altOf=(ph,c)=>(ph.alt||[]).find(g=>g.includes(c))||null;
// A phase can use only some levels of a course (1-based): parts:{testing:[1,2]} = levels 1 to 2,
// parts:{placement:[[1,1],[3,5]]} = levels 1 and 3 to 5. No entry = the whole course.
function partIdx(ph,c){const n=SYL[c].levels.length,p=ph.parts&&Object.prototype.hasOwnProperty.call(ph.parts,c)?ph.parts[c]:null;
 const rs=!Array.isArray(p)?[[1,n]]:Array.isArray(p[0])?p:[p],o=new Set();
 rs.forEach(r=>{if(!Array.isArray(r))return;const a=Math.max(1,r[0]|0),b=Math.min(n,r[1]|0);for(let k=a;k<=b;k++)o.add(k-1)});
 return o.size?[...o].sort((x,y)=>x-y):[...Array(n).keys()]}
const isPart=(ph,c)=>partIdx(ph,c).length<SYL[c].levels.length;
// "1–2", "1, 3–5": level numbers for labels
function lvLabel(ix){const out=[];let a=null,b=null;ix.forEach(i=>{const k=i+1;if(a!==null&&k===b+1)b=k;else{if(a!==null)out.push(a===b?a:a+"–"+b);a=b=k}});if(a!==null)out.push(a===b?a:a+"–"+b);return out.join(", ")}
const lvDays=L=>{const m=(L.days||"").match(/\d+/g)||[];return m.length?+m[m.length-1]-(+m[0])+1:0};
function pcounts(c,ph){let d=0,n=0;partIdx(ph,c).forEach(i=>{const [x,y]=counts(c,SYL[c].levels[i]);d+=x;n+=y});return [d,n]}
function pdays(c,ph){return partIdx(ph,c).reduce((s,i)=>s+lvDays(SYL[c].levels[i]),0)}
function phaseCourses(ph){const out=[];ph.courses.forEach(c=>{const g=altOf(ph,c);if(!g)return out.push(c);const best=g.reduce((x,y)=>pcounts(y,ph)[0]>pcounts(x,ph)[0]?y:x,g[0]);if(!out.includes(best))out.push(best)});return out}
// "Put your work on GitHub": shown on every course (except the Git and GitHub course itself, which teaches it).
const KIND={c:"programs",cpp:"programs",java:"programs",python:"programs",sql:"queries",dsa:"solutions",frontend:"projects",fullstack:"projects",android:"apps",ios:"apps",testing:"test frameworks and bug reports",ai:"notebooks and apps",claude:"prompts and apps",data:"analyses and dashboards",devops:"scripts and pipelines",cyber:"lab write-ups",trading:"journals and backtests",placement:"resume and notes",tools:"prompts and workflows",aivideo:"scripts, prompts and finished videos",sap:"notes, test scripts and ABAP code"};
const ghKind=k=>KIND[k]||"projects, files and notes";
function githubTip(k){if(k==="github")return "";return `<div class="ghtip"><b>Put your work on GitHub.</b> Save your ${esc(ghKind(k))} from this course in a GitHub repository and add the link to your resume. You learn Git while you learn this course. <a class="ilink" href="#github">How: Git and GitHub course →</a></div>`}
function githubSteps(k){if(k==="github")return "";return `<section class="block ghsteps"><h3 class="sec">Put your work on GitHub</h3><p class="sub">Recruiters open your GitHub before they call you. Keep everything from this course in one public repository, in small steps.</p>
 <ol class="hsteps"><li>Create a repository named like <code>${esc(SYL[k].short.toLowerCase().replace(/[^a-z0-9]+/g,"-"))}-learning</code>, with a README and a .gitignore.</li><li>Make one folder per level (level-1, level-2 …) and add your ${esc(ghKind(k))} there as you finish each topic.</li><li>Commit after every topic with a clear message, for example "Level 2: binary search on answer".</li><li>Give each capstone project its own repository with a README: what it does, screenshots, how to run it, what you learnt.</li><li>Pin your best 3 repositories on your GitHub profile and put the links on your resume and LinkedIn.</li></ol>
 <div class="tlinks"><a class="ilink" href="#github:0">Git basics →</a><a class="ilink" href="#github:2">Using GitHub →</a><a class="ilink" href="#github:2:0">Profile README and GitHub Pages →</a></div></section>`}
// Scroll so the target sits below everything stuck to the top (menu bar, and the level jump bar on course pages).
function scrollToEl(el){if(!el)return;const nav=(document.getElementById("nav")||{}).offsetHeight||0;const jb=el.closest&&el.closest("#levels")&&document.querySelector(".jumpbar");
 const y=el.getBoundingClientRect().top+scrollY-nav-(jb?jb.offsetHeight+6:0)-10;scrollTo({top:Math.max(0,y),behavior:"auto"})}
function render(k){
 const S=SYL[k],v=document.getElementById("view");v.style.setProperty("--c",S.color);
 const [d,n]=counts(k),mods=S.levels.reduce((a,L)=>a+L.modules.length,0);
 let h=`<div class="eyebrow">${esc(S.group||"")} · Course ${ORDER.indexOf(k)+1} of ${ORDER.length} · Basic to advanced</div><h2>${esc(S.name)}</h2>${(()=>{const ps0=PORDER.filter(p=>PROGRAMS[p].phases.some(ph=>ph.courses.includes(k))),ps=QA_PAIR.every(q=>ps0.includes(q))?qaOne([ps0])[0]:!ps0.some(q=>QA_PAIR.includes(q))&&qaCourses().has(k)?ps0.concat("qa"):ps0;return ps.length?`<div class="partof"><span>Part of these job programs:</span>${ps.map(p=>p==="qa"?`<a href="${QA_CARD.href}" style="--pc:${PROGRAMS.sdet.color}">${esc(QA_CARD.name)}</a>`:`<a href="#job-${p}" style="--pc:${PROGRAMS[p].color}">${esc(PROGRAMS[p].name)}</a>`).join("")}</div>`:""})()}
 <div class="over"><div class="panel"><h3>You will be able to</h3><ul>${(S.outcome||[]).map(o=>`<li>${esc(o)}</li>`).join("")}</ul><p class="forwho"><b>Who it's for:</b> ${esc(S.forWho)}</p></div>
 <div class="panel"><div class="facts"><div class="fact"><b>${S.days}</b><span>days</span></div><div class="fact"><b>${esc(S.perDay)}</b><span>per day</span></div><div class="fact"><b>${S.levels.length}</b><span>levels · ${mods} modules</span></div><div class="fact"><b>${n}</b><span>topics</span></div></div><p class="forwho"><b>Certificate:</b> ${esc(S.cert)}</p>${coverageLine(k)}</div></div>`;
 h+=dlButton("course",k);
 if(S.note)h+=`<div class="note">${S.note}</div>`;
 const top=h;h=FREE_NOTE+(anyFull(k)?`<div class="howstudy"><b>How to study this course:</b> in each module, pick <b>one</b> way to learn: topic by topic, or one full course. Then do the practice questions and tick the topic. You never need both.</div>`:"")+githubTip(k)+`<h3 class="sec linehead">Your progress line</h3><div class="mapwrap" aria-label="Levels and your progress"><div class="map">${mapStops(k)}</div></div>
 <div class="overall"><div class="bar"><i id="bar" style="width:${n?d/n*100:0}%"></i></div><span id="ptext">${d} of ${n} topics done</span></div>
 <div class="controw"><button type="button" id="cont">${d?"Continue where you left off →":"Start the first topic →"}</button><span class="status" id="contst"></span></div>
 ${week1(k,d,n)}
 ${readyBox(courseProg(k),"You're halfway. Ready to apply?","Start applying while you finish the course: openings, your resume and an application tracker.","readyap",!(n&&d*2>=n))}
 <div class="tools-row"><input class="search" id="q" type="search" placeholder="Search topics, e.g. RSI, locators, RAG" value="${esc(query)}" aria-label="Search topics"></div>
 <p class="hint">Tap a module to open it. One module stays open at a time.</p><div id="levels"></div>`;
 const P={roadmap:h},T=[["roadmap","Roadmap",n+" topics"]];h="";
 if(k==="dsa"&&planRows().length&&typeof DSA300!=="undefined"){const all=Object.values(DSA300).flat().length;P.problems=`<section class="block"><h3 class="sec">300 problems by pattern</h3><p class="sub">The best way to learn DSA: after each module, solve its pattern's problems here, easy first. Tick each one you solve yourself. Your ticks are shared with the Practice hub.</p>${dsaPlan(planRows())}</section>`;T.push(["problems","300 problems",all+" problems"])}
 if(S.earn){h=""; h+=`<section class="block"><h3 class="sec">Get paid to test</h3><p class="sub">Real sites that pay testers. UI feedback sites (UserTesting, Userlytics, Trymata) pay you to use a site and speak your thoughts; bug sites (uTest, Test IO, Testlio) pay for bugs you find. Expect $50–$150 a month at first. Never pay any site to join.</p><div class="tablewrap"><table><thead><tr><th>Site</th><th>Work</th><th>Pay (from public listings)</th></tr></thead><tbody>${EARN.map(e=>`<tr><td><a href="${U(e[3])}" target="_blank" rel="noopener noreferrer">${esc(e[0])}</a></td><td>${esc(e[1])}</td><td>${esc(e[2])}</td></tr>`).join("")}</tbody></table></div></section>`;P.earn=h}
 if(S.hub){h=""; h+=`<section class="block"><h3 class="sec">Open any AI tool</h3><p class="sub">Write your question once, copy it, then open a tool and paste. Tools open in a new tab.</p><textarea id="ask" aria-label="Your question" placeholder="Example: Explain RSI in simple words with an example."></textarea><div class="tools-row" style="margin-top:8px"><button type="button" id="copy">Copy question</button><span class="status" id="st" aria-live="polite"></span></div><div class="grid">${TOOLS.map(t=>`<div class="card"><span class="cat">${esc(t[1])}</span><h4>${esc(t[0])}</h4><p>${esc(t[2])}</p><a href="${U(t[3])}" target="_blank" rel="noopener noreferrer">Open ${esc(t[0])} →</a></div>`).join("")}</div></section>`;P.hub=h;T.push(["hub","AI tools",TOOLS.length+" tools"])}
 {const qh=courseQs(k);if(qh.html){P.questions=qh.html;T.push(["questions","Interview",qh.n+" items"])}}
 h=githubSteps(k); const caps=CAP[k]||[];if(caps.length)h+=`<section class="block"><h3 class="sec">Capstone projects</h3><p class="sub">Build these after the matching levels. Together they use every major concept in this course. Each starts from a real GitHub repo; fork it and push your own version.</p><div class="caps">${caps.map(c=>`<article class="cap"><div class="caphead"><span class="lvl">${esc(c.lv)}</span><h4>${esc(c.t)}</h4></div><p>${esc(c.b)}</p><div class="concepts">${c.c.map(x=>`<span class="concept">${esc(x)}</span>`).join("")}</div><details class="capsteps"><summary>How to build it · ${c.s.length} steps</summary><ol class="hsteps">${c.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></details><div class="caprepo">Repo to fork or study: <a href="${U(c.r[1])}" target="_blank" rel="noopener noreferrer">${esc(c.r[0])}</a>${c.r2?` · <a href="${U(c.r2[1])}" target="_blank" rel="noopener noreferrer">${esc(c.r2[0])}</a>`:""}</div></article>`).join("")}</div></section>`;
 if((CP[k]||[]).length&&!P.questions)h+=`<section class="block"><h3 class="sec">Free practice sites</h3><p class="sub">Outside websites for extra practice. Each opens in a new tab after a short safety note.</p><div class="grid">${CP[k].map(siteCard).join("")}</div></section>`;
 if((S.repos||[]).length)h+=`<section class="block"><h3 class="sec">GitHub repos for this line</h3><p class="sub">Fork a repo to get your own copy, then practise in it.</p><div class="grid">${(S.repos||[]).map(r=>`<div class="card"><a class="mono" href="${U(r[1])}" target="_blank" rel="noopener noreferrer">${esc(r[0])}</a><p>${esc(r[2])}</p></div>`).join("")}</div></section>`;
 h+=`<section class="block"><h3 class="sec">More project ideas</h3><p class="sub">Huge free collections when you want extra practice.</p><div class="grid">${IDEAS.map(r=>`<div class="card"><a class="mono" href="${U(r[1])}" target="_blank" rel="noopener noreferrer">${esc(r[0])}</a><p>${esc(r[2])}</p></div>`).join("")}</div></section>`;
 if(h)T.push(["projects","Projects",caps.length+" capstones"]);P.projects=h;h="";
 const cs=CERTS[k]||[];if(cs.length){const L=(x,t)=>x?`<a href="${U(x)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`:esc(t);
 h+=`<section class="block" id="certs"><h3 class="sec">Certifications, study material and practice papers</h3><p class="sub">Take these after the course. Each card shows who issues it, the free study material and where to find official sample papers.</p>
 <div class="note">Use only official sample papers and genuine practice tests. Never use "exam dumps": they break exam rules and can get a certificate cancelled. Fees, exam codes and dates change, so check the official page before you book.</div>
 ${["Free","India","Intl","Co"].map(t=>{const g=cs.filter(x=>x.type===t);return g.length?`<h4 class="ctype">${CERT_TYPES[t]}</h4><div class="certs">${g.map(x=>`<article class="cert"><div class="certtop"><h5>${L(x.link,x.name)}</h5><span class="cfee">${esc(x.f)}</span></div><div class="cmeta">${esc(x.by)} · ${esc(x.lvl)}</div>${x.note?`<p class="cnote">${esc(x.note)}</p>`:""}<dl><dt>Study material</dt><dd>${L(x.m[1],x.m[0])}</dd><dt>Practice papers</dt><dd>${L(x.p[1],x.p[0])}</dd></dl></article>`).join("")}</div>`:""}).join("")}</section>`}
 if(h){T.push(["certs","Certificates",cs.length+" options"]);P.certs=h;h=""}
 if(S.next)h+=`<section class="block"><h3 class="sec">After this course, learn next</h3><p class="sub">Good next steps once you finish every level and capstone.</p><div class="nextlist">${S.next.map(x=>`<span>${esc(x)}</span>`).join("")}</div></section>`;
 h=(P.earn||"")+h;if(h){P.next=h;T.push(["next","What next",S.earn?"+ get paid":"after the course"])}
 if(T.length>4&&P.certs&&P.next){P.certs+=P.next;T.pop()} // keep at most 4 tabs so they fit a phone
 if(T.length>4&&P.certs&&P.projects){const i=T.findIndex(t=>t[0]==="certs"),j=T.findIndex(t=>t[0]==="projects");P.projects+=P.certs;T[j][2]+=" + certificates";T.splice(i,1)}
 {const into={next:"certs",certs:"projects"};let g=0;while(!T.some(t=>t[0]===ctab)&&into[ctab]&&g++<3)ctab=into[ctab]} // a merged tab opens the tab that now holds it
 if(!T.some(t=>t[0]===ctab))ctab="roadmap";
 v.innerHTML=top+`<div class="ctabs" role="tablist" aria-label="Course sections">${T.map(([id,lab,sub])=>`<button type="button" role="tab" class="ctab" data-ct="${id}" aria-selected="${id===ctab}">${lab}${sub?`<small>${esc(sub)}</small>`:""}</button>`).join("")}</div>`+
  T.map(([id])=>`<div class="cpanel" data-cp="${id}" ${id===ctab?"":"hidden"}>${P[id]}</div>`).join("");
 renderLevels(k);markDead(v);wireDownload();wireDsaPlan();
 v.querySelectorAll("[data-jump]").forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.dataset.jump);if(t)scrollToEl(t)});
 document.getElementById("cont").onclick=()=>{const nx=nextTopic(k),st=document.getElementById("contst");if(!nx){st.textContent="Every topic is ticked. Well done! Check the Projects tab next.";return}
  if(query){query="";document.getElementById("q").value="";renderLevels(k)}openModule(nx.L,nx.M,nx.id)};
 v.querySelectorAll(".ctab").forEach(b=>b.onclick=()=>{ctab=b.dataset.ct;v.querySelectorAll(".ctab").forEach(x=>x.setAttribute("aria-selected",x===b));v.querySelectorAll(".cpanel").forEach(x=>x.hidden=x.dataset.cp!==ctab);
  const tb=v.querySelector(".ctabs");if(tb.getBoundingClientRect().top<0)tb.scrollIntoView()});
 const q=document.getElementById("q");let qt;q.addEventListener("input",()=>{clearTimeout(qt);qt=setTimeout(()=>{query=q.value;renderLevels(k)},150)});
 v.querySelector(".mapwrap").onclick=e=>{const b=e.target.closest("[data-go]");if(!b)return;const i=+b.dataset.go;if(query){query="";document.getElementById("q").value="";renderLevels(k)}openModule(i,0)};
 if(S.hub){const ta=document.getElementById("ask");document.getElementById("copy").onclick=()=>{const st=document.getElementById("st");if(!ta.value.trim()){st.textContent="Type a question first.";return}navigator.clipboard.writeText(ta.value).then(()=>st.textContent="Copied. Open a tool and paste.").catch(()=>{ta.select();st.textContent="Press Ctrl+C (or long-press → Copy)."})}}
}
// Progress line: done levels are filled, the first unfinished level is marked "You are here".
function mapStops(k){const S=SYL[k];let here=-1;const c=S.levels.map(L=>counts(k,L));here=c.findIndex(([a,b])=>a<b);
 return S.levels.map((L,i)=>{const [a,b]=c[i],cls=a===b?"full":i===here?"here":a?"part":"";return `<button type="button" class="stop ${cls}" data-go="${i}" aria-label="Level ${i+1}: ${esc(L.name)}, ${a} of ${b} done${i===here?", you are here":""}"><span class="pin"></span>${i===here?`<span class="youare">You are here</span>`:""}<span class="ln">Level ${i+1} · ${a}/${b}</span><span class="nm">${esc(L.name)}</span><span class="dy">${esc(L.days)}</span></button>`}).join("")}
function nextTopic(k){const S=SYL[k];for(let i=0;i<S.levels.length;i++)for(let j=0;j<S.levels[i].modules.length;j++)for(const t of S.levels[i].modules[j].topics){const id=tk(k,split(t)[0]);if(!done[id])return {L:i,M:j,id}}return null}
// Open one module (closing the others) and scroll to it, or to one topic inside it.
function openModule(L,M,topicId){const d=document.getElementById(`m-${L}-${M}`)||document.querySelector(`#lv-${L} details.mod`);if(!d)return false;
 document.querySelectorAll("#levels details.mod[open]").forEach(o=>{if(o!==d)o.open=false});d.open=true;
 let el=d;if(topicId){const li=[...d.querySelectorAll("li.topic")].find(x=>x.dataset.tid===topicId);if(li){el=li;li.classList.add("flash");setTimeout(()=>li.classList.remove("flash"),2200)}}
 requestAnimationFrame(()=>scrollToEl(el));return true}
// Practice questions (no answers): plain text, or [text, link] that opens the problem on an outside site.
function qItem(q){if(Array.isArray(q)){const [t,u]=q;if(/^https:\/\//i.test(u||""))return `<li><a href="${U(u)}" data-ext="1" target="_blank" rel="noopener noreferrer">${esc(t)} <span aria-hidden="true">↗</span></a> <span class="qhost">solve on ${esc(host(u))}</span></li>`;return `<li>${esc(t)}</li>`}return `<li>${esc(q)}</li>`}
function qOwn(o,key){return o&&typeof o==="object"&&Object.prototype.hasOwnProperty.call(o,key)?o[key]:null}
const qNorm=q=>String(Array.isArray(q)?q[0]:q).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function topicQs(k,name){const c=qOwn(QB,k),L0=c&&qOwn(c.topics,name),R=repFor(k,name),RN=new Set(R.map(r=>qNorm(r.q))),L=(Array.isArray(L0)?L0:[]).filter(q=>!RN.has(qNorm(q)));if(!L.length&&!R.length)return "";
 return `<details class="tq"><summary>Practice questions (${L.length+R.length})${R.length?` · <span class="rpn">💬 ${R.length} asked in real interviews</span>`:""}</summary><ol class="qlist">${R.map(r=>repItem(r,false)).join("")}${L.map(qItem).join("")}</ol><p class="qnote">Try each one yourself first. Links open the problem on a free practice site.${R.length?" 💬 marks questions people reported from real interviews.":""}</p></details>`}
// ---------- Module self-check: the module's practice questions, one at a time, answered honestly ----------
const CKK="sti-check-v1";
const ckAll=()=>{try{const v=JSON.parse(localStorage.getItem(CKK)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch(e){return {}}};
const ckSet=(id,r)=>{const a=ckAll();a[id]=r;try{localStorage.setItem(CKK,JSON.stringify(a))}catch(e){}};
const ckPass=r=>r&&r.t>0&&r.s/r.t>=0.8;
function ckQs(k,m){const c=qOwn(QB,k),out=[];if(!c||!c.topics)return out;
 for(const t of m.topics){const name=split(t)[0],L=qOwn(c.topics,name);if(!Array.isArray(L))continue;
  L.slice(0,2).forEach(q=>{const txt=Array.isArray(q)?q[0]:q;if(typeof txt==="string"&&txt.trim())out.push([name,txt])})}
 return out.slice(0,10)}
function ckRow(k,i,j,m){const n=ckQs(k,m).length;if(n<3)return "";const r=ckAll()[k+"::"+m.name];
 return `<div class="selfck"><button type="button" class="selfbtn" data-ck="${i}-${j}">✅ Self-check this module <small>(${n} questions)</small></button>${r?`<span class="cklast ${ckPass(r)?"ok":""}">Last score ${r.s}/${r.t}${r.d?" · "+esc(r.d):""}${ckPass(r)?" · passed":""}</span>`:`<span class="cklast">Finished the topics? Test yourself.</span>`}</div>`}
function selfCheck(k,i,j){const m=SYL[k].levels[i].modules[j],Q=ckQs(k,m),id=k+"::"+m.name;if(Q.length<3)return;
 let d=document.getElementById("ckdlg");if(d)d.remove();d=document.createElement("dialog");d.id="ckdlg";d.setAttribute("aria-labelledby","ck-t");document.body.appendChild(d);
 let n=0,yes=0;const miss=[];
 const ask=()=>{const [tn,q]=Q[n];d.innerHTML=`<p class="ckp">Question ${n+1} of ${Q.length}<span class="ckbar"><i style="width:${n/Q.length*100}%"></i></span></p><h2 id="ck-t">Self-check: ${esc(m.name)}</h2>
  <p class="cktopic">${esc(tn)}</p><p class="ckq">${esc(q)}</p><p class="cknote">Answer out loud or on paper first. Then be honest with yourself:</p>
  <div class="ckbtns"><button type="button" class="ckyes" data-a="1">✓ I can answer it</button><button type="button" class="ckno" data-a="0">✗ Not yet</button></div>
  <form method="dialog"><button type="submit" class="ghost sm">Stop</button></form>`;
  d.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{if(b.dataset.a==="1")yes++;else if(!miss.includes(tn))miss.push(tn);n++;n<Q.length?ask():end()});d.querySelector(".ckyes").focus()};
 const end=()=>{const pc=Math.round(yes/Q.length*100),pass=yes/Q.length>=0.8,today=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"});
  ckSet(id,{s:yes,t:Q.length,d:today,w:miss.slice(0,10)});
  d.innerHTML=`<h2 id="ck-t">${pass?"🎉 Passed":"Good try"}: ${yes} of ${Q.length} (${pc}%)</h2>
  <p>${pass?"You know this module well. Tick any topics you have not ticked yet, then move on to the next module.":"Revise these topics, then try again. 80% or more counts as passed."}</p>
  ${miss.length?`<p class="ckrevh">Revise:</p><ul class="ckrev">${miss.map(t=>`<li><button type="button" class="linkbtn" data-rev="${esc(tk(k,t))}">${esc(t)}</button></li>`).join("")}</ul>`:""}
  <div class="ckbtns"><button type="button" data-again="1">Try again</button><form method="dialog"><button type="submit" class="ghost">Close</button></form></div>`;
  d.querySelector("[data-again]").onclick=()=>{n=0;yes=0;miss.length=0;ask()};
  d.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>{revise=b.dataset.rev;d.close()});};
 let revise="";
 d.addEventListener("close",()=>{d.remove();if(!document.getElementById("levels"))return;renderLevels(k);const nm=document.getElementById(`m-${i}-${j}`);if(!nm)return;nm.open=true;
  const li=revise&&[...nm.querySelectorAll("li.topic")].find(x=>x.dataset.tid===revise);
  if(li){scrollToEl(li);li.classList.add("flash");setTimeout(()=>li.classList.remove("flash"),2000);const cb=li.querySelector("input");if(cb)cb.focus({preventScroll:true})}
  else{const b=nm.querySelector(".selfbtn");if(b)b.focus({preventScroll:true})}});
 const away=()=>{if(d.open)d.close()};addEventListener("hashchange",away,{once:true});
 ask();if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","")}
// Your first week: the first 7 days of the course, spread the way the level's days are planned. Open until you tick something.
function week1(k,d,n){if(!n||d>=n)return "";const S=SYL[k],days=[];let day=0;
 for(let li=0;li<S.levels.length&&day<7;li++){const L=S.levels[li],T=[];L.modules.forEach((m,mi)=>m.topics.forEach(t=>T.push({a:split(t)[0],h:`#${k}:${li}:${mi}`})));
  const D=Math.max(1,lvDays(L)||T.length),by=[];T.forEach((t,j)=>{const x=Math.floor(j*D/T.length);(by[x]=by[x]||[]).push(t)});
  let prev=null;for(let i=0;i<D&&day<7;i++,day++){if(by[i]){days.push({t:by[i],more:false});prev=by[i][by[i].length-1]}else days.push({t:[prev],more:true})}}
 const row=(x,i)=>`<li><b>Day ${i+1}</b> ${x.more?"Keep going with ":""}${x.t.map(t=>`<a href="${esc(t.h)}" class="${done[tk(k,t.a)]?"w1d":""}">${esc(t.a)}</a>`).join(", ")}${x.more?", then do its practice questions without notes":""}</li>`;
 return `<details class="week1"${d?"":" open"}><summary>Your first week · ${esc(S.perDay)} a day</summary><ol class="w1list">${days.map(row).join("")}</ol>
 <p class="hint">After each day, do <a href="#daily">Today's 5 questions</a>: it keeps your streak and brings old topics back for review. The first week is the hardest, so keep the daily time small and do not skip a day.</p></details>`}
// ---------- Asked in real interviews: questions people reported, rewritten in our words (js/data/reported.js) ----------
const RP=(typeof REPORTED!=="undefined"&&REPORTED&&Array.isArray(REPORTED.q))?REPORTED:{src:{},q:[],pat:[]};
const coSlug=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
const repFor=(k,t)=>RP.q.filter(r=>r.c===k&&(t===undefined||r.t===t));
const repYears=r=>{const y=(r.yr||[]).slice().sort();return y.length?(y[0]===y[y.length-1]?String(y[0]):y[0]+"–"+y[y.length-1]):""};
function repMeta(r){const n=(r.s||[]).length,src=(r.s||[]).map((id,i)=>{const x=RP.src[id];return x?`<a href="${U(x[1])}" target="_blank" rel="noopener noreferrer" title="${esc(x[0])}">${i+1}</a>`:""}).filter(Boolean).join(" ");
 return `<span class="rpmeta"><span class="rpn">💬 Reported ${n>1?n+" times":"once"}</span>${(r.co||[]).length?` · ${esc(r.co.join(", "))}`:""}${repYears(r)?` · ${repYears(r)}`:""}${r.r?` · ${esc(r.r)}`:""}${r.st==="r"?` · <span class="rprec" title="The report had only part of this question. We completed it from the context.">completed by us</span>`:""}${src?` · sources ${src}`:""}</span>`}
const repItem=(r,where)=>`<li class="rpq"><span class="rpt">${esc(r.q)}</span>${repMeta(r)}${where&&hasOwn(SYL,r.c)?`<span class="rpwhere"><a class="ilink" href="${esc(repHref(r))}">${esc(SYL[r.c].short)}${r.t?" › "+esc(r.t):""} →</a></span>`:""}</li>`;
let TOPHREF=null; // "course::topic" -> "#course:level:module", built once
function repHref(r){if(!r.t)return "#"+r.c+":questions";if(!TOPHREF){TOPHREF=new Map();ORDER.forEach(k=>SYL[k].levels.forEach((L,i)=>L.modules.forEach((m,j)=>m.topics.forEach(t=>{const n=k+"::"+split(t)[0];if(!TOPHREF.has(n))TOPHREF.set(n,`#${k}:${i}:${j}`)}))))}
 return TOPHREF.get(r.c+"::"+r.t)||"#"+r.c}
const REP_NOTE=`<p class="qnote">People shared these after real interviews. We rewrote each one in our own words and checked it; where a report had only half a question, we completed it and say so. Tap a source number to read the original report.</p>`;
function courseQs(k){const c=qOwn(QB,k);if(!c)return {html:"",n:0};const arr=x=>Array.isArray(x)?x:[];const F=arr(c.full),PG=arr(c.prog),TK=arr(c.tasks),tp=c.topics&&typeof c.topics==="object"?c.topics:{};
 let tn=0;for(const t of Object.keys(tp))if(Array.isArray(tp[t]))tn+=tp[t].length;
 const RQ=repFor(k);if(!F.length&&!PG.length&&!TK.length&&!RQ.length)return {html:"",n:0};
 const sec=(id,title,sub,L)=>L.length?`<section class="block" id="${id}"><h3 class="sec">${title} <span class="qcount">${L.length}</span></h3><p class="sub">${sub}</p><ol class="qlist big">${L.map(qItem).join("")}</ol></section>`:"";
 let h=`<nav class="qjump" aria-label="Jump to">${[["iq-asked","Asked in real interviews",RQ],["iq-prog","Programs",PG],["iq-tasks","Practical tasks",TK],["iq-full","Questions",F]].filter(x=>x[2].length).map(([id,l,L])=>`<a class="ilink" href="#${esc(k)}:questions" data-jump="${id}">${l} · ${L.length}</a>`).join("")}</nav>`;
 if(RQ.length)h+=`<section class="block" id="iq-asked"><h3 class="sec">Asked in real interviews <span class="qcount">${RQ.length}</span></h3>${REP_NOTE}${(()=>{const L=RQ.slice().sort((a,b)=>(b.s||[]).length-(a.s||[]).length);return `<ol class="qlist big">${L.slice(0,12).map(r=>repItem(r,true)).join("")}</ol>${L.length>12?`<details class="rpmore"><summary>Show ${L.length-12} more</summary><ol class="qlist big" start="13">${L.slice(12).map(r=>repItem(r,true)).join("")}</ol></details>`:""}`})()}<p><a class="ilink" href="#asked">All questions people reported, by company →</a></p></section>`;
 h+=sec("iq-prog","Common interview programs","Programs and problems that interviewers often ask you to write for this course. Write each one yourself before you look anything up. Links open the problem on a free practice site where you can write and run your code.",PG);
 h+=sec("iq-tasks","Practical tasks asked in interviews","Hands-on tasks from real interviews and first jobs: debug this, design that, explain your work. Do them on your own machine or a free practice site.",TK);
 h+=sec("iq-full","Interview questions for the whole course","These mix topics from across the course, like a real interview. There are no answers on purpose: say or write your answer first, then check it with the course material.",F);
 if(tn)h+=`<p class="hint">Every topic in the Roadmap tab also has its own "Practice questions" list (${tn} questions in this course). Some programs here also appear there: the topic list is for learning, this tab is for revising everything before an interview.</p>`;
 if((CP[k]||[]).length)h+=`<section class="block"><h3 class="sec">Free practice sites</h3><p class="sub">Outside websites for extra practice. Each opens in a new tab after a short safety note.</p><div class="grid">${CP[k].map(siteCard).join("")}</div></section>`;
 return {html:h,n:F.length+PG.length+TK.length+RQ.length}}
function renderLevels(k){
 const S=SYL[k],qq=query.trim().toLowerCase(),box=document.getElementById("levels"),mode=lmode(k);let any=false;
 box.innerHTML=S.levels.map((L,i)=>{
  const mods=L.modules.map((m,j)=>{
   const tops=m.topics.map(split).filter(([a,b])=>!qq||(a+" "+b+" "+m.name).toLowerCase().includes(qq));
   if(!tops.length)return "";any=true;
   const md=m.topics.filter(t=>done[tk(k,split(t)[0])]).length;
   return `<details class="mod" id="m-${i}-${j}" ${qq?"open":""}><summary><span class="chev"></span><span class="mn">${esc(m.name)}</span><span class="cnt">${md}/${m.topics.length} topics${(()=>{const r=ckAll()[k+"::"+m.name];return r?` · ${ckPass(r)?"✅":"📝"} ${r.s}/${r.t}`:""})()}</span></summary><div class="modbody">
   ${(()=>{const hf=hasFull(k,m),full=hf&&mode==="full",n=m.topics.length;
    return (hf?`<div class="lmode"><span class="lmq" id="lmq-${i}-${j}">How do you want to learn?</span><div class="lsw" role="group" aria-labelledby="lmq-${i}-${j}"><button type="button" data-lmode="topic" aria-pressed="${!full}">Topic by topic</button><button type="button" data-lmode="full" aria-pressed="${full}">One full course</button></div><p class="lhint">${full?"One teacher from start to end. Good for complete beginners.":"A video for each topic, then practice. Good if you are busy or already know some."}</p></div>`:"")+
    (full?`<div class="lfull"><div class="lfh">One video for the complete course · covers all ${n} topic${n>1?"s":""} below</div><span class="vids">${modVids(k,m)}</span>${studyModActs(k,m)}<p class="lhint">Watch it from start to end, and tick each topic below as the teacher covers it. Want a separate video for one topic? Switch to Topic by topic anytime: your ticks stay.</p></div>`:"")})()}
   <div class="modres"><div class="course"><span class="rl">Free course</span><span>Prefer a full online course? <a href="${U(m.course[1])}" target="_blank" rel="noopener noreferrer">${esc(m.course[0])} →</a></span></div>${offVids(k,m)}${k==="dsa"&&MODPAT[m.name]?`<div class="course"><span class="rl">Practise</span><span class="tlinks">${MODPAT[m.name].map(p=>{const i=planRows().findIndex(r=>r[0]===p),[a,b]=d3count(p);return i<0?"":`<a class="ilink" href="#dsa:problems:${i}">${esc(p)} · ${a}/${b} →</a>`}).join("")}</span></div>`:""}</div>
   <ul class="topics">${tops.map(([a,b])=>{const id=tk(k,a),on=!!done[id];return `<li class="topic ${on?"done":""}" data-tid="${esc(id)}"><input type="checkbox" aria-label="Done: ${esc(a)}" data-id="${esc(id)}" ${on?"checked":""}><div><div class="tname">${esc(a)}</div><div class="tdesc">${esc(b)}</div>${(TOPL[id]||[]).length?`<div class="tlinks">${TOPL[id].map(linkChip).join("")}</div>`:""}${topicQs(k,a)}${studyActs(k,a)}</div>${topicRow(k,a,m,mode)}</li>`}).join("")}</ul>${qq?"":ckRow(k,i,j,m)}</div></details>`}).join("");
  if(!mods)return "";const [a,b]=counts(k,L);
  return `<section class="level ${a===b?"full":""}" id="lv-${i}"><span class="pin"></span><div class="lv-head"><div class="ln">Level ${i+1} · ${esc(L.days)}</div><h3>${esc(L.name)}</h3><p>${esc(L.goal)}</p></div>${mods}</section>`}).join("");
 if(!any)box.innerHTML=`<div class="empty">No topic matches “${esc(query)}”. Try a shorter word.</div>`;
 // Jump bar: one chip per level with its % done; it stays at the top while you scroll the levels.
 if(any&&!qq&&S.levels.length>2){const pc=L=>{let d=0,n=0;L.modules.forEach(m=>m.topics.forEach(t=>{n++;if(done[tk(k,split(t)[0])])d++}));return n?Math.round(d*100/n):0};
  box.insertAdjacentHTML("afterbegin",`<nav class="jumpbar" aria-label="Jump to a level">${S.levels.map((L,i)=>`<button type="button" data-jl="${i}" title="${esc(L.name)}">L${i+1}<small>${pc(L)}%</small></button>`).join("")}</nav>`);
  const jbar=box.querySelector(".jumpbar"),stick=()=>[".topbar","nav.lines"].reduce((h,q)=>{const e=document.querySelector(q);return e&&getComputedStyle(e).position==="sticky"&&e.offsetParent!==null?h+e.offsetHeight:h},0),zf=()=>+getComputedStyle(document.documentElement).getPropertyValue("--zoom")||1;
  jbar.style.top=(stick()/zf())+"px";
  box.querySelectorAll("[data-jl]").forEach(b=>b.onclick=()=>{const el=document.getElementById("lv-"+b.dataset.jl);if(!el)return;scrollTo({top:el.getBoundingClientRect().top+scrollY-stick()-jbar.offsetHeight*zf()-8,behavior:"smooth"})})}
 markDead(box);
 // One module open at a time (search results stay open so all matches show).
 box.querySelectorAll("details.mod").forEach(d=>d.addEventListener("toggle",()=>{if(!d.open||query.trim())return;
  box.querySelectorAll("details.mod[open]").forEach(o=>{if(o!==d)o.open=false});
  const sm=d.querySelector("summary"),top=sm.getBoundingClientRect().top,nav=(document.getElementById("nav")||{}).offsetHeight||0;
  if(top<nav||top>innerHeight)sm.scrollIntoView({block:"start"}),scrollBy(0,-nav-8)}));
 box.querySelectorAll(".selfbtn").forEach(b=>b.addEventListener("click",()=>{const [i,j]=b.dataset.ck.split("-").map(Number);selfCheck(k,i,j)}));
 studyWire(box,k);
 box.querySelectorAll("input[type=checkbox]").forEach(cb=>cb.addEventListener("change",()=>{if(cb.checked)done[cb.dataset.id]=1;else delete done[cb.dataset.id];save();
  cb.closest("li").classList.toggle("done",cb.checked);refresh(k)}));
 // Topic by topic / One full course: re-draw with this module still open and the pressed button focused.
 box.querySelectorAll(".lsw button").forEach(b=>b.addEventListener("click",()=>{const md=b.closest("details.mod"),id=md.id,want=b.dataset.lmode;if(lmode(k)===want)return;
  const top=b.getBoundingClientRect().top;setLmode(k,want);renderLevels(k);const nm=document.getElementById(id);if(!nm)return;nm.open=true;
  const nb=nm.querySelector(`.lsw button[data-lmode="${want}"]`);if(nb){scrollBy(0,nb.getBoundingClientRect().top-top);nb.focus({preventScroll:true})}}));
}
function refresh(k){const [d,n]=counts(k);document.getElementById("bar").style.width=(n?d/n*100:0)+"%";document.getElementById("ptext").textContent=`${d} of ${n} topics done`;
 const ra=document.getElementById("readyap");if(ra)ra.hidden=!(n&&d*2>=n);
 const mp=document.querySelector(".map");if(mp)mp.innerHTML=mapStops(k);
 const cb=document.getElementById("cont");if(cb)cb.textContent=d?"Continue where you left off →":"Start the first topic →";
 SYL[k].levels.forEach((L,i)=>{const [a,b]=counts(k,L);const lv=document.getElementById("lv-"+i);if(lv)lv.classList.toggle("full",a===b)});
 const byName=new Map();SYL[k].levels.forEach(L=>L.modules.forEach(x=>byName.set(x.name,x)));
 document.querySelectorAll("#levels details.mod").forEach(dm=>{const m=byName.get(dm.querySelector(".mn").textContent);if(m){const md=m.topics.filter(t=>done[tk(k,split(t)[0])]).length;dm.querySelector(".cnt").textContent=`${md}/${m.topics.length} topics`}});
}
let plan="two";try{const x=localStorage.getItem("sti-plan");plan=x==="one"||x==="pro"?x:"two"}catch(e){}
// Plans: 2-year, 1-year and (only for programs where every phase has "pro") a 16-week plan for working people.
const PLANS={two:{btn:"2-year plan (from 1st/2nd year)",lab:"2-year plan",n:24,unit:"months"},one:{btn:"1-year fast track",lab:"1-year fast track",n:12,unit:"months"},pro:{btn:"16-week plan (working testers)",lab:"16-week plan for working testers",n:16,unit:"weeks"}};
const hasPro=P=>P.phases.every(ph=>ph.pro);
const planOf=P=>plan==="pro"&&!hasPro(P)?"two":plan;
// Phase progress = ticked topics of its courses (alternatives: the one in use) + ticked tasks.
function phaseProgress(pk,ph,i){let a=0,b=0;phaseCourses(ph).forEach(c=>{const [x,y]=pcounts(c,ph);a+=x;b+=y});ph.tasks.forEach((t,j)=>{b++;if(done[`job-${pk}::${i}::${j}`])a++});return [a,b]}
// "How to study this phase": order, side-by-side work and time. Hours come from the course data (level days × hours a day);
// time a day = those hours spread over this phase in the plan the student picked, so it always matches the plan.
const WAY={first:"Start here",then:"Next, in order",side:"Side by side",last:"Last",skip:"Skip if you already test",opt:"Optional",alt:"Or this one instead"};
const NOCOUNT={skip:1,opt:1,alt:1},NOTE={skip:" (freshers)",opt:" (optional)",alt:" (if you pick it)"};
function specHours(sp){let h=0;String(sp||"").split(";").filter(Boolean).forEach(x=>{const [c,r]=x.split(":"),S=SYL[c];if(!S||!r)return;
 r.split(",").forEach(q=>{const [a,b]=q.split("-").map(Number);for(let l=a;l<=(b||a);l++){const L=S.levels[l-1];if(L)h+=lvDays(L)*parseFloat(S.perDay)*(/min/.test(S.perDay)?1/60:1)}})});return h}
function phaseDays(s){const m=/(Months?|Weeks?) (\d+)(?:–(\d+))?/.exec(s||"");if(!m)return 0;const n=+(m[3]||m[2])-(+m[2])+1;return /Week/.test(m[1])?n*7:n*30}
const perDayTxt=h=>h<0.92?`${Math.max(5,Math.round(h*60/5)*5)} min`:`${Math.round(h*2)/2} ${Math.round(h*2)/2===1?"hr":"hrs"}`;
const hrsTxt=h=>`${Math.round(h)} hrs`;
function guideCalc(g,when){const days=phaseDays(when);let tot=0;const rows=g.rows.map(([w,t,way,sp])=>{const h=specHours(sp);if(!NOCOUNT[way])tot+=h;return {w,t,way,h}});return {days,tot,rows}}
function guideBox(g,when,pl){if(!g)return "";const C=guideCalc(g,when);
 return `<details class="pguide" ${pl==="pro"?"open":""}><summary>How to study this phase: order, time and practice</summary>
 <p class="gsum"><b>This phase: about ${hrsTxt(C.tot)} of study in ${esc(when.replace(/^.*\((.*)\)$/,"$1"))} = about ${perDayTxt(C.tot/C.days)} a day</b> on the ${esc(PLANS[pl].lab)}.</p>
 <div class="tablewrap"><table class="gtable"><thead><tr><th>What</th><th>How</th><th>Hours</th><th>Average a day</th></tr></thead><tbody>${C.rows.map(r=>`<tr class="g-${esc(r.way)}"><td>${validTarget(r.t)?`<a href="${esc(r.t)}">${esc(r.w)}</a>`:esc(r.w)}</td><td><span class="gway">${esc(WAY[r.way]||r.way)}</span></td><td>${r.h?hrsTxt(r.h)+(NOTE[r.way]||""):"—"}</td><td>${r.h&&!NOCOUNT[r.way]?perDayTxt(r.h/C.days):"—"}</td></tr>`).join("")}</tbody></table></div>
 <p class="gtip">${esc(g.tip)}</p><p class="hint">Hours come from the courses (for example, a level of 10 days at 2 hr a day is 20 hrs). A course page shows its own pace; here the plan you picked spreads the same hours over this phase. Do the "Start here" part first: on those days it takes most of your time.</p>
 <p class="gph">Practice for this phase</p><div class="tlinks">${g.practice.map(linkChip).filter(Boolean).join("")}</div></details>`}
function renderProgram(pk){const P=PROGRAMS[pk],v=document.getElementById("view"),pl=planOf(P),PL=PLANS[pl];v.style.setProperty("--c",P.color);
 const lv=new Map();P.phases.forEach(ph=>phaseCourses(ph).forEach(c=>{if(!lv.has(c))lv.set(c,new Set());partIdx(ph,c).forEach(i=>lv.get(c).add(i))}));
 const allC=[...lv.keys()];let td=0,tn=0;lv.forEach((s,c)=>s.forEach(i=>{const [a,b]=counts(c,SYL[c].levels[i]);td+=a;tn+=b}));
 const tasks=P.phases.flatMap((ph,i)=>ph.tasks.map((t,j)=>`job-${pk}::${i}::${j}`));const tdn=tasks.filter(t=>done[t]).length;
 const hrs=[...lv].reduce((a,[c,s])=>a+[...s].reduce((d,i)=>d+lvDays(SYL[c].levels[i]),0)*parseFloat(SYL[c].perDay)*(/min/.test(SYL[c].perDay)?1/60:1),0);
 const pp=P.phases.map((ph,i)=>phaseProgress(pk,ph,i)),here=pp.findIndex(([a,b])=>a<b);
 const card=(c,ph)=>{const S=SYL[c],[a,b]=pcounts(c,ph),g=altOf(ph,c),pt=isPart(ph,c),ix=partIdx(ph,c),f=ix[0]+1,nl=ix.length,last=S.levels[ix[nl-1]];
  return `<a class="pcourse" href="#${esc(c)}${pt?":"+(f-1):""}" style="--pc:${S.color}">${g?`<span class="palt">Choose one: ${g.map(x=>esc(SYL[x].short)).join(" or ")}</span>`:""}<span class="pct">${esc(S.name)}</span>${pt?`<span class="ppart">${nl>1?"Levels":"Level"} ${lvLabel(ix)} of ${S.levels.length}: ${esc(S.levels[f-1].name)}${nl>1?` → ${esc(last.name)}`:""}</span>`:""}<span class="pcm">${pdays(c,ph)} days · ${nl} level${nl>1?"s":""} · ${b} topics</span><span class="pbar"><i style="width:${b?a/b*100:0}%"></i></span><span class="pcm">${a}/${b} done · ${pt?`open level ${f}`:"open course"} →</span></a>`};
 const taskLinks=t=>{const ls=(TL[t]||[]).map(linkChip).filter(Boolean);return ls.length?`<div class="tlinks">${ls.join("")}</div>`:""};
 let h=`<div class="eyebrow">Job-oriented program · ${PL.lab}</div><h2>${esc(P.name)}</h2>${dlButton("job",pk)}
 <div class="over"><div class="panel"><h3>The job</h3><p class="forwho" style="margin-top:0">${esc(P.role)}</p><p class="forwho"><b>Who it's for:</b> ${esc(P.forWho)}</p><p class="forwho"><b>Who hires:</b> ${esc(P.hires)}</p>${(P.branch||[]).length?`<p class="forwho"><b>Best for:</b> ${P.branch.map(b=>esc((BRANCHES.find(x=>x[0]===b)||[b,b])[1])).join(", ")} students</p>`:""}</div>
 <div class="panel"><div class="facts"><div class="fact"><b>${PL.n}</b><span>${PL.unit}</span></div><div class="fact"><b>${allC.length}</b><span>linked courses</span></div><div class="fact"><b>~${Math.round(hrs/(pl==="pro"?16:PL.n*4))}</b><span>hours per week</span></div><div class="fact"><b>${tn}</b><span>topics</span></div></div>
 <div class="plantoggle" role="group" aria-label="Plan length">${Object.keys(PLANS).filter(k=>k!=="pro"||hasPro(P)).map(k=>`<button type="button" class="${pl===k?"":"ghost"}" data-plan="${k}" aria-pressed="${pl===k}">${PLANS[k].btn}</button>`).join("")}</div>${pl==="pro"?`<p class="hint">For people already working in testing: about ${Math.round(hrs/16/7*2)/2} hours a day, every day. Skip topics you already use at work.</p>`:""}</div></div>
 ${FREE_NOTE}<div class="howstudy"><b>How to study:</b> open each course below. In every module you can learn topic by topic or with one full-course video. Pick one way, do the practice questions and tick the topics.</div><div class="note">No course can honestly guarantee a job. Finish every phase and milestone and you will be ready for this role's online tests and interviews.</div>
 <h3 class="sec linehead" style="margin-top:22px">Your progress line</h3>
 <div class="mapwrap" aria-label="Phases and your progress"><div class="map">${P.phases.map((ph,i)=>{const [a,b]=pp[i],cls=a===b?"full":i===here?"here":a?"part":"";return `<button type="button" class="stop ${cls}" data-ph="${i}" aria-label="Phase ${i+1}: ${esc(ph.name)}, ${b?Math.round(a/b*100):0}% done${i===here?", you are here":""}"><span class="pin"></span>${i===here?`<span class="youare">You are here</span>`:""}<span class="ln">Phase ${i+1} · ${b?Math.round(a/b*100):0}%</span><span class="nm">${esc(ph.name)}</span><span class="dy">${esc(ph[pl])}</span></button>`}).join("")}<button type="button" class="stop goal ${here<0?"full":""}" data-ph="end"><span class="pin"></span><span class="ln">Goal</span><span class="nm">Interview-ready</span><span class="dy">Placements</span></button></div></div>
 <div class="overall"><div class="bar"><i style="width:${tn+tasks.length?(td+tdn)/(tn+tasks.length)*100:0}%"></i></div><span>${td} of ${tn} course topics · ${tdn} of ${tasks.length} program tasks done</span></div>
 <div class="controw"><button type="button" id="contp">${here<0?"All phases done: go to interview practice →":here===0&&!pp[0][0]?"Start phase 1 →":`Continue: phase ${here+1} →`}</button><a class="ilink" href="#practice">Practice and interview hub →</a></div>
 <h3 class="sec" style="margin-top:22px">How the courses connect</h3>
 <div class="flowwrap"><ol class="flow">${P.phases.map((ph,i)=>`<li><span class="fwhen">${esc(ph[pl])}</span><span class="fname">${i+1}. ${esc(ph.name)}</span><span class="fcs">${ph.courses.map(c=>{const ix=partIdx(ph,c),pt=isPart(ph,c);return `<a href="#${esc(c)}${pt?":"+ix[0]:""}" style="--pc:${SYL[c].color}">${esc(SYL[c].short)}${pt?` <small>L${lvLabel(ix)}</small>`:""}</a>`}).join("")}</span></li>`).join("")}<li class="fend"><span class="fwhen">Goal</span><span class="fname">Interview-ready</span><span class="fcs"><a href="#placement" style="--pc:${SYL.placement.color}">Placements</a></span></li></ol></div>
 <div id="phases">${P.phases.map((ph,i)=>`<section class="level ${pp[i][0]===pp[i][1]?"full":""}" id="ph-${i}"><span class="pin"></span><div class="lv-head"><div class="ln">Phase ${i+1} · ${esc(ph[pl])} · ${pp[i][1]?Math.round(pp[i][0]/pp[i][1]*100):0}% done</div><h3>${esc(ph.name)}</h3></div>
  ${ph.pick?`<p class="pick">${esc(ph.pick)}</p>`:""}${guideBox(ph.guide,ph[pl],pl)}<div class="pcourses">${ph.courses.map(c=>card(c,ph)).join("")}</div>
  <h4 class="pgtitle">Also do in this phase</h4><p class="hint">The courses above teach the skills. These tasks are the proof that you can use them: projects, practice and certificates. Tick a task when it is done; the links under it open the matching course part or a practice site.</p><ul class="topics ptasks">${ph.tasks.map((t,j)=>{const id=`job-${pk}::${i}::${j}`;return `<li class="topic ${done[id]?"done":""}"><input type="checkbox" id="t-${i}-${j}" data-id="${esc(id)}" ${done[id]?"checked":""}><div><label class="tname" for="t-${i}-${j}">${esc(t)}</label>${taskLinks(t)}</div></li>`}).join("")}</ul>
  <div class="milestone"><b>Milestone:</b> ${esc(ph.milestone)}</div></section>`).join("")}</div>
 <section class="block"><h3 class="sec">Typical interview rounds for this role</h3><ol class="rounds">${P.interview.map(r=>`<li>${esc(r)}</li>`).join("")}</ol><p class="sub">Prepare for each round with the <a class="see" href="#placement">Placement Preparation</a> course and the <a class="see" href="#practice">Practice and interview hub</a>.</p></section>
 ${readyBox(pk,"Ready to apply?",`See openings that fit ${P.name.replace(/\s*\(.*\)$/,"")}, build your resume, and track every application.`)}`;
 v.innerHTML=h;markDead(v);wireDownload();
 v.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{plan=PLANS[b.dataset.plan]?b.dataset.plan:"two";try{localStorage.setItem("sti-plan",plan)}catch(e){};renderProgram(pk)});
 v.querySelector(".mapwrap").onclick=e=>{const b=e.target.closest("[data-ph]");if(!b)return;scrollToEl(b.dataset.ph==="end"?v.querySelector(".rounds"):document.getElementById("ph-"+b.dataset.ph))};
 document.getElementById("contp").onclick=()=>{if(here<0){location.hash="practice";return}scrollToEl(document.getElementById("ph-"+here))};
 v.querySelectorAll(".ptasks input").forEach(cb=>cb.addEventListener("change",()=>{if(cb.checked)done[cb.dataset.id]=1;else delete done[cb.dataset.id];const yy=scrollY;save();renderProgram(pk);scrollTo(0,yy)}));ensureSwitch()}
// "Ready to apply?": at the end of every job program, and on a course once half of its topics are ticked.
// The link opens Get hired with that job program chosen in its filter.
const readyBox=(prog,title,text,id,hide)=>`<a class="readyap" href="#get-hired" data-role="${esc(prog||"")}"${id?` id="${id}"`:""}${hide?" hidden":""}><span><b>${esc(title)}</b><small>${esc(text)}</small></span><span class="readybtn">Go to Get hired <span aria-hidden="true">→</span></span></a>`;
const courseProg=k=>{const l=lastPick.job&&lastPick.job.slice(4);if(l&&isProg(l)&&PROGRAMS[l].phases.some(ph=>ph.courses.includes(k)))return l;return PORDER.find(p=>PROGRAMS[p].phases.some(ph=>ph.courses.includes(k)))||""};
if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a.readyap");if(a)setHireRole(a.dataset.role)},true);
// Practice and interview hub (#practice): internal question lists + outside practice sites behind the leave-site warning.
function renderPractice(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");
 const list=(arr,ord)=>`<${ord?"ol":"ul"} class="qlist">${arr.map(x=>`<li>${esc(x)}</li>`).join("")}</${ord?"ol":"ul"}>`;
 let h=`<div class="eyebrow">Interview preparation · for every job program</div><h2>Practice</h2><p class="lead2">Mock interviews, interview questions for every course, and the full practice hub below. No sign-up; nothing is recorded.</p><p><a class="guidebtn" href="#help:practice">▶ How to use this page (video)</a></p>
 <p class="prrv"><a class="btn-main" href="#review">🔁 Review what you learnt${(()=>{const n=typeof reviewDue==="function"?reviewDue().length:0;return n?` (${n} due)`:""})()}</a> <a class="ilink" href="learn/">Animated lessons with voice →</a></p>
 ${practiceBand()}<h3 class="pgtitle prhubt" id="pr-hub">Practice and interview hub</h3><p class="lead2">${esc(PR.intro||"")}</p>
 <nav class="prjump" aria-label="Sections">${PR.sections.map(s=>`<a class="ilink" href="#practice:${esc(s.id)}">${esc(s.title.split(":")[0])}</a>`).join("")}</nav>`;
 PR.sections.forEach(s=>{h+=`<section class="block prsec" id="pr-${esc(s.id)}"><h3 class="sec">${esc(s.title)}</h3><p class="sub">${esc(s.sub)}</p>`;
  if(s.plan)h+=dsaPlan(s.plan);
  if(s.routine)h+=`<h4 class="pgtitle">Your weekly routine</h4>${list(s.routine)}`;
  if(s.concepts)h+=`<h4 class="pgtitle">Concepts to learn first</h4>${list(s.concepts)}`;
  if(s.questions)h+=`<h4 class="pgtitle">Practice questions (answer out loud, then check)</h4>${list(s.questions,true)}`;
  if(s.groups)s.groups.forEach(([g,qs])=>{h+=`<h4 class="pgtitle">${esc(g)}</h4>${list(qs,true)}`});
  if((s.inside||[]).length)h+=`<h4 class="pgtitle">On this site</h4><div class="tlinks">${s.inside.map(linkChip).join("")}</div>`;
  if((s.outside||[]).length)h+=`<h4 class="pgtitle">Free outside sites</h4><div class="grid">${s.outside.map(siteCard).join("")}</div>`;
  h+=`</section>`});
 v.innerHTML=h;markDead(v);wireDsaPlan();wirePracticeBand()}
// 300-problem plan: one row per pattern; open it to see its problems, tick them, open each on LeetCode.
const D3=(typeof DSA300!=="undefined"&&DSA300)||{};
const d3id=slug=>"dsa300::"+slug;
const d3count=pat=>{const L=D3[pat]||[];return [L.filter(r=>done[d3id(r[0])]).length,L.length]};
function dsaPlan(plan){const all=Object.values(D3).flat(),dn=all.filter(r=>done[d3id(r[0])]).length;
 if(!all.length)return "";
 return `<div class="overall"><div class="bar"><i id="d3bar" style="width:${dn/all.length*100}%"></i></div><span id="d3txt">${dn} of ${all.length} problems solved</span></div>
 <p class="hint">Tap a pattern to see its problems. Tick each one when you solve it yourself. Problems open on LeetCode (free account; no Premium needed).</p>
 <div class="d3list">${plan.map(([pat],i)=>{const L=D3[pat]||[],[a,b]=d3count(pat),e=L.filter(r=>r[3]==="Easy").length,m=L.filter(r=>r[3]==="Medium").length,hd=b-e-m;
  return `<details class="d3pat" data-pat="${esc(pat)}"><summary><span class="chev"></span><span class="d3name">${esc(pat)}</span><span class="d3mix"><b class="dE">${e} easy</b> <b class="dM">${m} medium</b>${hd?` <b class="dH">${hd} hard</b>`:""}</span><span class="d3cnt">${a}/${b}</span></summary>
  <ol class="d3probs">${L.map(([slug,num,title,dif])=>{const id=d3id(slug),on=!!done[id];return `<li class="${on?"done":""}"><input type="checkbox" id="p-${esc(slug)}" data-id="${esc(id)}" ${on?"checked":""} aria-label="Solved: ${esc(title)}"><a class="d3title" href="https://leetcode.com/problems/${esc(slug)}/" data-ext="1" target="_blank" rel="noopener noreferrer" title="LeetCode problem ${num}">${esc(title)}</a><span class="d3dif d${esc(dif[0])}">${esc(dif)}</span><a class="d3vid" href="https://www.youtube.com/results?search_query=${encodeURIComponent("leetcode "+num+" "+title+" solution")}" target="_blank" rel="noopener noreferrer" title="Find a video solution on YouTube">▶ Solution</a></li>`}).join("")}</ol></details>`}).join("")}</div>`}
function wireDsaPlan(){const box=document.querySelector(".d3list");if(!box)return;
 box.addEventListener("change",e=>{const cb=e.target;if(!cb.matches||!cb.matches("input[data-id]"))return;
  if(cb.checked)done[cb.dataset.id]=1;else delete done[cb.dataset.id];save();cb.closest("li").classList.toggle("done",cb.checked);
  const d=cb.closest("details"),[a,b]=d3count(d.dataset.pat);d.querySelector(".d3cnt").textContent=`${a}/${b}`;
  const all=Object.values(D3).flat(),dn=all.filter(r=>done[d3id(r[0])]).length;document.getElementById("d3bar").style.width=dn/all.length*100+"%";document.getElementById("d3txt").textContent=`${dn} of ${all.length} problems solved`});
 box.querySelectorAll("details.d3pat").forEach(d=>d.addEventListener("toggle",()=>{if(!d.open)return;box.querySelectorAll("details.d3pat[open]").forEach(o=>{if(o!==d)o.open=false});
  const t=d.getBoundingClientRect().top,nav=(document.getElementById("nav")||{}).offsetHeight||0;if(t<nav)scrollToEl(d)}))}
// Save / load progress as a small file, to move it to another phone or browser. Nothing goes to any server.
// A loaded file only adds ticks the site knows (unknown or changed topics are skipped), and never removes any.
function knownIds(){const ids=new Set();ORDER.forEach(k=>SYL[k].levels.forEach(L=>L.modules.forEach(m=>m.topics.forEach(t=>ids.add(tk(k,split(t)[0]))))));
 PORDER.forEach(p=>PROGRAMS[p].phases.forEach((ph,i)=>ph.tasks.forEach((t,j)=>ids.add(`job-${p}::${i}::${j}`))));Object.values((typeof DSA300!=="undefined"&&DSA300)||{}).flat().forEach(r=>ids.add("dsa300::"+r[0]));return ids}
function progressBox(){const box=document.getElementById("progio");if(!box)return;
 box.innerHTML=`<button type="button" class="ghost sm" id="psave" title="Download your ticks as a small file">Save progress</button><button type="button" class="ghost sm" id="popen" title="Open a progress file saved on another device">Load progress</button><input type="file" id="pload" accept=".json,application/json" hidden><span class="status" id="pst" aria-live="polite">Moves your ticks to another phone or browser.</span>`;
 document.getElementById("popen").onclick=()=>document.getElementById("pload").click();
 const st=document.getElementById("pst");
 document.getElementById("psave").onclick=()=>{const apps=appsLoad(),n=Object.keys(done).length;if(!n&&!apps.length&&!Object.keys(ckAll()).length&&!Object.keys(studySaveData()).length){st.textContent="Nothing ticked, tracked or noted yet.";return}
  saveFile("skill-to-income-progress.json",JSON.stringify({site:"skill-to-income",version:1,saved:new Date().toISOString().slice(0,10),plan,progress:done,...(apps.length?{apps}:{}),...(Object.keys(ckAll()).length?{checks:ckAll()}:{}),...studySaveData()}),"application/json")
   .then(r=>{st.textContent=r==="saved"?`Saved ${n} ticks. Open this file on your other device with "Load".`:r==="declined"?"Save cancelled.":"Saving files is not allowed here. Open the site in a normal browser tab."})};
 document.getElementById("pload").onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f)return;
  if(f.size>512*1024){st.textContent="That file is too big to be a progress file.";return}
  f.text().then(txt=>{const data=JSON.parse(txt);if(!data||data.site!=="skill-to-income"||typeof data.progress!=="object"||Array.isArray(data.progress))throw 0;
   const ids=knownIds();let added=0,skipped=0;Object.keys(data.progress).forEach(id=>{if(!data.progress[id])return;if(!ids.has(id)){skipped++;return}if(!done[id]){done[id]=1;added++}});
   if(data.checks&&typeof data.checks==="object"&&!Array.isArray(data.checks)){const mods=new Set();ORDER.forEach(k=>SYL[k].levels.forEach(L=>L.modules.forEach(m=>mods.add(k+"::"+m.name))));const cur=ckAll();
    Object.entries(data.checks).forEach(([id,r])=>{if(mods.has(id)&&r&&Number.isInteger(r.s)&&Number.isInteger(r.t)&&r.t>0&&r.t<=10&&r.s>=0&&r.s<=r.t&&!cur[id])cur[id]={s:r.s,t:r.t,d:typeof r.d==="string"?r.d.slice(0,12):"",...(Array.isArray(r.w)?{w:r.w.filter(x=>typeof x==="string").slice(0,10).map(x=>x.slice(0,120))}:{})}});try{localStorage.setItem(CKK,JSON.stringify(cur))}catch(x){}}
   if(data.plan==="one"||data.plan==="two"||data.plan==="pro"){plan=data.plan;try{localStorage.setItem("sti-plan",plan)}catch(x){}}
   // Applications from the file are added if this browser does not have them yet (matched by id); nothing is removed.
   const nn=studyLoad(data,ids);
   let ap=0;if(Array.isArray(data.apps)){const L=appsLoad(),have=new Set(L.map(x=>x.id));data.apps.slice(0,300).forEach(x=>{const c=appClean(x);if(c&&!have.has(c.id)){L.push(c);have.add(c.id);ap++}});if(ap)appsSave(L)}
   save();route();st.textContent=`Loaded: ${added} new ${added===1?"tick":"ticks"} added${ap?`, ${ap} application${ap===1?"":"s"} added`:""}${nn?`, ${nn} note${nn===1?"":"s"} added`:""}${skipped?`, ${skipped} skipped (topics changed since you saved)`:""}.`})
  .catch(()=>{st.textContent="This is not a progress file from this site."})}}
// Map or list (Dec 2026): program and course pages open on the map; the switch at the top changes it and is remembered.
const VIEWK="sti-view-v1";
// Small line icons drawn in SVG (emoji look different on every phone and on Windows).
const VICON={map:'<svg class="vic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
 list:'<svg class="vic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/></svg>'};
const viewAll=()=>{try{const o=JSON.parse(localStorage.getItem(VIEWK)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return {}}};
const viewPref=w=>viewAll()[w]==="list"?"list":"map";
// The switch is remembered for the page it belongs to, so any redraw of that page (pace, ticks, plan, language)
// puts it back: every map and list renderer calls ensureSwitch() at its end.
let vswNow=null;
function ensureSwitch(){if(!vswNow||document.querySelector("#view > .vsw"))return;const h=(location.hash||"").slice(1);
 if(h!==vswNow.key&&h!==vswNow.key+":list")return;const cur=h.endsWith(":list")||viewPref(vswNow.w)!=="map"?"list":"map";viewSwitch(vswNow.w,vswNow.key,cur)}
function viewSwitch(w,key,cur){const v=document.getElementById("view");if(!v||!v.insertAdjacentHTML)return;vswNow={w,key};if(v.querySelector(":scope > .vsw"))v.querySelector(":scope > .vsw").remove();
 v.insertAdjacentHTML("afterbegin",`<nav class="vsw" aria-label="How to show this ${w==="job"?"program":"course"}"><a href="#${esc(key)}" data-view="map"${cur==="map"?' aria-current="page"':""}>${VICON.map}Map</a><a href="#${esc(key)}:list" data-view="list"${cur==="list"?' aria-current="page"':""}>${VICON.list}List</a></nav>`);
 v.querySelectorAll(".vsw a").forEach(x=>x.addEventListener("click",e=>{const o=viewAll();o[w]=x.dataset.view;try{localStorage.setItem(VIEWK,JSON.stringify(o))}catch(er){}
  if(location.hash===x.getAttribute("href")){e.preventDefault();route();scrollTo(0,0);const f=document.querySelector(".vsw a[aria-current]");if(f)f.focus()}}))}
// Address: #course | #course:L | #course:L:M | #course:tab | #job-x | #practice | #practice:section.
// Returns true when it scrolled to a target (so the page is not sent back to the top).
function route(){vswNow=null;let raw="";try{raw=decodeURIComponent((location.hash||"").slice(1))}catch(e){raw=""}
 const m=/^([a-z0-9-]+)(?::([a-z0-9]+))?(?::(\d+))?$/.exec(raw)||[],key=m[1]||"",a=m[2],b=m[3];query="";ctab="roadmap";
 stopTool();drawToolbar(key);
 if(key==="help"){nav("help");renderHelp(a&&GUIDES.some(g=>g.id===a)?a:"");return false}
 if(key==="interview"&&a&&ivSubOk(a)&&b===undefined){nav(key);renderInterview(a);return false}
 if(key==="asked"&&a&&typeof renderAsked==="function"){nav(key);renderAsked(a);return false}
 if(isTool(key)&&!a){nav(key);renderTool(key);return false}
 if(key==="programs"&&!a){nav(key);renderPrograms();return false}
 if(key==="courses"&&!a){nav(key);renderCourses();return false}
 if(key==="free-tools"&&!a){nav(key);renderToolsPage();return false}
 if(key==="practice"){nav("practice");renderPractice();const el=a&&document.getElementById("pr-"+a);if(el){scrollToEl(el);return true}return false}
 if(key==="map-qa"&&typeof renderQAMap==="function"){nav(key);renderQAMap(a);return false}
 if(key==="pmap"&&a&&isProg(a)&&typeof renderMap==="function"){nav(key);renderMap("pmap",a);return false}
 if(key==="cmap"&&a&&isCourse(a)&&typeof renderMap==="function"){nav(key);renderMap("cmap",a);return false}
 if(key.startsWith("job-")&&isProg(key.slice(4))){const pk=key.slice(4);nav(key);
  if(a!=="list"&&viewPref("job")==="map"&&typeof renderMap==="function"){if(pk==="sdet"||pk==="sdetcs")renderQAMap(pk==="sdet"?"java":"cs");else renderMap("pmap",pk)}else renderProgram(pk);
  viewSwitch("job",key,a==="list"||viewPref("job")!=="map"?"list":"map");return false}
 if(!isCourse(key)){nav("home");renderHome();
  // A wrong or old link: say so, and clean the address so a refresh or a shared copy opens home without the bad part.
  if(raw&&key!=="home"){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
   const v=document.getElementById("view"),n=document.createElement("p");n.className="nfnote";n.setAttribute("role","status");
   n.textContent="That link is old or not right, so we opened the home page. Use the menu or search to find what you need.";const hh=v.querySelector("#hero-h");if(hh)hh.before(n);else v.prepend(n)}
  return false}
 if(a&&CTABS.includes(a))ctab=a;
 if(!a&&viewPref("course")==="map"&&typeof renderMap==="function"){nav(key);renderMap("cmap",key);viewSwitch("course",key,"map");try{localStorage.setItem("sti-last-course",key)}catch(e){}return false}
 nav(key);render(key);try{localStorage.setItem("sti-last-course",key)}catch(e){}
 if(!a||a==="list")viewSwitch("course",key,"list");
 if(a&&/^\d+$/.test(a)&&SYL[key].levels[+a]){const L=+a,M=b&&SYL[key].levels[L].modules[+b]?+b:0;openModule(L,M);return true}
 if(ctab==="problems"&&b!==undefined){const d=document.querySelectorAll(".cpanel[data-cp=problems] details.d3pat")[+b];if(d){d.open=true;scrollToEl(d);return true}}
 if(ctab!=="roadmap"){scrollToEl(document.querySelector(".ctabs"));return true}
 return false}
// Copy protection (deterrent only: a public website can never be fully protected).
// Blocks right-click, copy/cut, drag, and Save / Print / View-source / Select-all shortcuts outside form fields.
(()=>{if(typeof document.addEventListener!=="function")return; // not in a browser (tools/check.js, links.js)
 const inField=e=>!!(e.target&&e.target.closest&&e.target.closest("input,textarea,select,[contenteditable]"));
 const stop=e=>{if(!inField(e)){e.preventDefault();return false}};
 ["contextmenu","copy","cut","dragstart","selectstart"].forEach(t=>document.addEventListener(t,stop));
 document.addEventListener("keydown",e=>{const k=(e.key||"").toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(mod&&k==="p"&&document.body.classList.contains("printok"))return;
  if(mod&&["s","p","u"].includes(k)){e.preventDefault();return}
  if(mod&&["c","x","a"].includes(k)&&!inField(e))e.preventDefault()});
 addEventListener("beforeprint",()=>{if(!document.body.classList.contains("printok"))document.body.classList.add("noprint")})})();
{const fw=document.querySelector("footer .wrap");if(fw&&LS.checked){const b=Object.keys(LS.broken||{}),r=b.filter(u=>REPL(u)).length,n=b.length-r;fw.insertAdjacentHTML("beforeend",` Links last checked automatically on ${esc(LS.checked)}${r?`; ${r} removed video${r>1?"s":""} replaced with new one${r>1?"s":""}`:""}${n?`; ${n} not working, being replaced`:b.length?"":"; all working"}.`)}}
// Outside links marked data-ext open only after the leave-site warning (one listener for the whole page).
if(typeof document.addEventListener==="function"){document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[data-ext]");if(!a||e.defaultPrevented||e.button>0)return;e.preventDefault();leaveSite(a.getAttribute("href"))});leaveDialog()}
addEventListener("hashchange",()=>{if(!route())scrollTo(0,0)});progressBox();route();
// New version check (Dec 2026): when a newer version of the site is live, show a bar with a Reload button.
// It reads the version in the live index.html (site.js?v=...) without the browser cache. Checks: soon after
// opening, every 15 minutes while open, and when the student comes back to the tab. Nothing is sent anywhere.
(()=>{if(typeof document==="undefined"||typeof fetch!=="function"||!document.body)return;
 const me=[...document.scripts].map(s=>(s.src||"").match(/site\.js\?v=([0-9a-f]+)/)).find(Boolean);if(!me||location.protocol==="file:")return;
 const cur=me[1];let last=0,shown=false;
 const bar=v=>{if(shown||document.getElementById("upd"))return;shown=true;const d=document.createElement("div");d.id="upd";d.setAttribute("role","status");
  d.innerHTML=`<span><b>A new version of the site is ready.</b> Reload to get the latest courses and fixes. Your ticks stay.</span><button type="button" id="updgo">Reload now</button><button type="button" id="updx" class="ghost" aria-label="Later">Later</button>`;
  document.body.appendChild(d);document.getElementById("updgo").onclick=()=>{location.reload()};
  document.getElementById("updx").onclick=()=>{d.remove()}};
 const check=()=>{const now=Date.now();if(shown||now-last<60000||navigator.onLine===false)return;last=now;
  fetch("index.html?check="+now,{cache:"no-store"}).then(r=>r.ok?r.text():"").then(t=>{const m=t.match(/site\.js\?v=([0-9a-f]+)/);if(m&&m[1]!==cur)bar(m[1])}).catch(()=>{})};
 setTimeout(check,8000);setInterval(check,15*60000);
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")check()});
 addEventListener("online",check);
 window.__stiUpdateCheck=()=>{last=0;check()}})();
// "What's new": once per update; the footer link opens it again.
{const fb=document.querySelector("footer .fbmore");if(fb){fb.insertAdjacentHTML("beforeend",`<a href="#help" id="newsopen">▶ Help videos</a><a href="#contribute">🙌 Help improve this site</a>`)}}
newsDialog(false);
