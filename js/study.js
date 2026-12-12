// Study helpers on every topic: Download (in the YouTube app), Ask AI (the student's own free AI) and My notes.
// Safe rules: no API keys, no login, nothing sent to us. We only link to videos; we never copy or store them.
// Notes, AI choice and "asked" counts stay in this browser and go into the Save progress file.
const NOTES_KEY="sti-notes-v1",ASKED_KEY="sti-asked-v1",AIPREF_KEY="sti-ai-v1",NOTE_MAX=3000,Q_MAX=1500;
const stGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v&&typeof v==="object"&&!Array.isArray(v)?v:d}catch(e){return d}};
const stSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const notesAll=()=>stGet(NOTES_KEY,{}),askedAll=()=>stGet(ASKED_KEY,{});
const aiPref=()=>Object.assign({ai:"chatgpt",lang:"English",intent:"explain"},stGet(AIPREF_KEY,{}));
// Names only, no logos: they say where a button goes. We are not linked to these companies.
const AIS=[["chatgpt","ChatGPT","Opens with your question typed",q=>"https://chatgpt.com/?q="+encodeURIComponent(q)],
 ["claude","Claude","Opens with your question typed",q=>"https://claude.ai/new?q="+encodeURIComponent(q)],
 ["perplexity","Perplexity","Shows its sources. Best for the latest info",q=>"https://www.perplexity.ai/search?q="+encodeURIComponent(q)],
 ["gemini","Gemini","Copies your question. Paste it there",()=>"https://gemini.google.com/app"]];
const INTENTS=[["explain","Explain simply"],["quiz","Quiz me"],["practice","Practice (hints only)"],["interview","Interview questions"],["doubt","My doubt"]];
const ALANGS=["English","Simple English","Hindi","Telugu","Kannada","Tamil"];
const modKey=(k,m)=>"mod::"+k+"::"+m.name;
const modLabel=m=>`${m.name} (full course)`;
const modAbout=m=>`the whole module "${m.name}" (topics: ${m.topics.map(t=>split(t)[0]).join(", ")})`.slice(0,400);
const isYT=u=>/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(u||"");
// A removed video is skipped, or swapped for the replacement the weekly link check found (same rule as the video buttons).
const liveYT=u=>{if(!isYT(u))return null;if(typeof DEAD==="function"&&DEAD(u)){const r=typeof REPL==="function"&&REPL(u);return r?r.u:null}return u};
// Weak topics: topics marked "Not yet" in the latest self-check of a module that is not passed yet.
function weakOf(k){const out=[];Object.entries(ckAll()).forEach(([id,r])=>{if((!k||id.startsWith(k+"::"))&&r&&!ckPass(r)&&Array.isArray(r.w))r.w.forEach(t=>{if(typeof t==="string"&&!out.includes(t))out.push(t)})});return out.slice(0,6)}
function doneIn(k){const o=[];SYL[k].levels.forEach(L=>L.modules.forEach(m=>m.topics.forEach(t=>{const a=split(t)[0];if(done[tk(k,a)])o.push(a)})));return o}
function aiQuestion(k,topic,intent,lang,doubt){const tq=/^the whole module /.test(topic)?topic:`"${topic}"`;
 const fin=doneIn(k).filter(a=>a!==topic).slice(-3),weak=weakOf(k);
 const who=`I am an engineering student learning ${SYL[k].name}. ${fin.length?`I have finished: ${fin.join(", ")}.`:"I am just starting."}${weak.length?` I was weak in: ${weak.join(", ")}.`:""}`;
 const L=lang==="English"?"":lang==="Simple English"?" Use very simple English.":` Explain in ${lang}, but keep technical words and code in English.`;
 const T={explain:`Explain ${tq} simply, with 3 short examples and one common mistake.`,
  quiz:`Quiz me on ${tq}: ask 5 questions one at a time, wait for my answer, then tell me if I am right and why.`,
  practice:`Give me 3 small practice tasks on ${tq}, easy to hard. Give hints only, never the full answer, unless I ask for it.`,
  interview:`List the 5 most common fresher interview questions on ${tq}, each with a short model answer.`,
  doubt:`I am studying ${tq}. My doubt: ${doubt||"(type your doubt here)"}\nAnswer step by step.`,
  revise:`Make a 20-minute revision for me on what I studied this week: ${topic}. First 5 key points, then 8 quick questions, weak areas first.`};
 return `${who}\n${T[intent]||T.explain}${L}\nIf any fact may have changed, tell me to check the official website.`.slice(0,Q_MAX)}
// One shared dialog; a bottom sheet on phones.
function stDialog(label,html,ret){let d=document.getElementById("stdlg");if(d){try{d.close()}catch(e){}d.remove()}
 d=document.createElement("dialog");d.id="stdlg";d.setAttribute("aria-label",label);d.innerHTML=`<div class="sthead"><h2>${esc(label)}</h2><button type="button" class="stx" aria-label="Close">×</button></div>${html}`;
 document.body.appendChild(d);d.querySelector(".stx").onclick=()=>d.close();
 d.addEventListener("click",e=>{if(e.target===d)d.close()});
 d.addEventListener("close",()=>{d.remove();if(ret&&document.body.contains(ret))ret.focus()});
 addEventListener("hashchange",()=>{if(d.open)d.close()},{once:true});
 if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");return d}
function stToast(msg){document.querySelectorAll(".sttoast").forEach(x=>x.remove());const t=document.createElement("div");t.className="sttoast";t.setAttribute("role","status");t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),3500)}
// ---- Download: the student's own YouTube app does it ----
function stDownload(k,a,m,ret,full){const own=a&&!full?ownVids(k,a,m.name):{},mv=MODV[k+"::"+m.name]||{},ch=[];
 const add=(lab,u0)=>{const u=liveYT(u0);if(u&&!ch.some(x=>x[1]===u))ch.push([lab,u])};
 [["English","en"],["Hindi","hi"]].forEach(([lab,l])=>{const x=[].concat(own[l]||[]).map(v=>liveYT(v.u)).find(Boolean);if(x)add(lab,x)});
 if(!ch.length)[["English","en"],["Hindi","hi"]].forEach(([lab,l])=>add(lab,mv[l]&&mv[l].u));
 const name=a||m.name,search=!ch.length;
 if(search)ch.push(["","https://www.youtube.com/results?search_query="+encodeURIComponent(`${name} ${SYL[k].short||SYL[k].name} tutorial`)]);
 stDialog(full||!a?"Download the full course video":"Download this video",`<p>Videos are downloaded in your own <b>YouTube app</b>, with YouTube's free Download button. Then you can watch without internet.</p>
  <ol class="stol"><li>Tap <b>Open in YouTube</b>${ch.length>1?" (English or Hindi)":""}.</li><li>${search?"Pick a video, then under it":"Under the video"}, tap <b>Download</b>.</li><li>Choose <b>360p</b> to save data.${full||!a?" A full course is long, so download it on Wi-Fi.":""}</li></ol>
  <p class="stfine">Downloads work in the YouTube phone app and usually last 48 hours offline, then renew when you are online. On a laptop, use your phone.</p>
  <p class="strow">${ch.map(([lab,u])=>`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Open in YouTube${lab?` (${lab})`:""}</a>`).join("")}</p>
  <p class="stfine">This site does not copy or store any video. Each video belongs to its creator, and YouTube allows downloads only in its own app.</p>`,ret)}
// ---- Ask AI ----
function stAsk(k,topic,ret,force,nid,title){const P=aiPref();if(force)P.intent=force;let doubt="",first=true;
 const draw=()=>{const intents=force==="revise"?[["revise","Revise my week"]]:INTENTS,q=aiQuestion(k,topic,P.intent,P.lang,doubt);
  const fin=doneIn(k).filter(a=>a!==topic).slice(-3),weak=weakOf(k);
  const html=`<p class="stlab">What do you want?</p><div class="stchips">${intents.map(([v,l])=>`<button type="button" class="stchip" data-in="${v}" aria-pressed="${P.intent===v}">${l}</button>`).join("")}</div>
  ${P.intent==="doubt"?`<label class="stlab" for="stdb">Type your doubt</label><textarea id="stdb" maxlength="400" rows="2" placeholder="Example: why does my list change when I change its copy?">${esc(doubt)}</textarea>`:""}
  <label class="stlab" for="stlg">Answer language</label><select id="stlg">${ALANGS.map(l=>`<option${l===P.lang?" selected":""}>${l}</option>`).join("")}</select>
  <div class="stctx"><div><span>Course</span>${esc(SYL[k].name)}</div><div><span>Finished</span>${esc(fin.join(", ")||"nothing yet")}</div><div><span>Weak in</span>${esc(weak.join(", ")||"none")}</div></div>
  <label class="stlab" for="stq">Your question (you can edit it)</label><textarea id="stq" maxlength="${Q_MAX}" rows="6">${esc(q)}</textarea><p class="stcnt" id="stqc">${q.length} / ${Q_MAX}</p>
  <p class="stlab">Send to your own free AI</p><div class="stais">${AIS.map(([id,n,d,u])=>`<a class="stai${P.ai===id?" pick":""}" data-ai="${id}" href="${esc(u(q))}" target="_blank" rel="noopener noreferrer"><b>${n}</b><small>${d}</small></a>`).join("")}</div>
  <p class="stfine">It uses your own free account. We never see your question or the answer, and we add no name, phone number or college. AI can be wrong: check with the video or the official docs.</p>
  ${force==="revise"?"":`<p class="stfine">Got a useful answer? Keep it in <button type="button" class="ghost sm" id="stton">📝 My notes</button></p>`}`;
  let d=document.getElementById("stdlg");
  if(first){d=stDialog(force==="revise"?"Ask AI: revise my week":`Ask AI: ${title||topic}`,html,ret);first=false}
  else{[...d.children].forEach(c=>{if(!c.classList.contains("sthead"))c.remove()});d.insertAdjacentHTML("beforeend",html)}
  const ta=d.querySelector("#stq"),sync=()=>{d.querySelector("#stqc").textContent=ta.value.length+" / "+Q_MAX;d.querySelectorAll("[data-ai]").forEach(x=>{const a=AIS.find(y=>y[0]===x.dataset.ai);x.href=a[3](ta.value)})};
  ta.oninput=sync;
  d.querySelectorAll("[data-in]").forEach(b=>b.onclick=()=>{P.intent=b.dataset.in;stSet(AIPREF_KEY,P);draw();const nb=d.querySelector(`[data-in="${P.intent}"]`);if(nb)nb.focus()});
  d.querySelector("#stlg").onchange=e=>{P.lang=e.target.value;stSet(AIPREF_KEY,P);draw();d.querySelector("#stlg").focus()};
  const db=d.querySelector("#stdb");if(db)db.oninput=()=>{doubt=db.value;ta.value=aiQuestion(k,topic,"doubt",P.lang,doubt);sync()};
  const tn=d.querySelector("#stton");if(tn)tn.onclick=()=>{d.close();const id2=nid||tk(k,topic),nb=[...document.querySelectorAll("#levels [data-nid]")].find(x=>x.dataset.nid===id2);stNotes(k,topic,nb||ret,nid,title)};
  d.querySelectorAll("[data-ai]").forEach(x=>x.addEventListener("click",async e=>{P.ai=x.dataset.ai;stSet(AIPREF_KEY,P);
   if(force!=="revise"){const A=askedAll(),id=nid||tk(k,topic);A[id]=Math.min(99,(A[id]||0)+1);stSet(ASKED_KEY,A)}
   if(x.dataset.ai==="gemini"){try{await navigator.clipboard.writeText(ta.value);stToast("Question copied. Paste it in Gemini.")}catch(err){e.preventDefault();ta.select();stToast("Copy did not work. Your question is selected: copy it, then open Gemini.")}}}));
 };draw()}
// ---- My notes ----
function stNotes(k,topic,ret,nid,title){const id=nid||tk(k,topic),N=notesAll(),cur=N[id]?N[id].t:"";
 const d=stDialog(`My notes: ${title||topic}`,`<p class="stfine">Paste the useful part of an AI answer, or write your own. Saved only in this browser, and included in Save progress.</p>
  <label class="stlab" for="stnt">Notes</label><textarea id="stnt" maxlength="${NOTE_MAX}" rows="8" placeholder="Example: list.append(x) adds one item at the end.">${esc(cur)}</textarea><p class="stcnt" id="stnc">${cur.length} / ${NOTE_MAX}</p>
  <p class="strow"><button type="button" class="btn" id="stns">Save notes</button>${cur?`<button type="button" class="ghost sm" id="stnd">Delete notes</button>`:""}</p>`,ret);
 const t=d.querySelector("#stnt");t.oninput=()=>d.querySelector("#stnc").textContent=t.value.length+" / "+NOTE_MAX;
 const put=v=>{const A=notesAll();if(v)A[id]={t:v.slice(0,NOTE_MAX),at:new Date().toISOString().slice(0,10)};else delete A[id];stSet(NOTES_KEY,A);
  document.querySelectorAll("#levels [data-nid]").forEach(b=>{if(b.dataset.nid===id)b.innerHTML=stNoteLabel(id)})};
 d.querySelector("#stns").onclick=()=>{const v=t.value.trim();put(v);d.close();stToast(v?"Notes saved in this browser.":"Notes removed.")};
 const del=d.querySelector("#stnd");if(del)del.onclick=()=>{put("");d.close();stToast("Notes removed.")}}
const stNoteLabel=id=>`📝 Notes${notesAll()[id]?` <b class="stn">1</b>`:""}`;
// Buttons for a module's full-course video (One full course mode).
function studyModActs(k,m){const id=modKey(k,m),n=askedAll()[id]||0;
 return `<div class="stacts stmod"><button type="button" class="stbtn" data-sm="dl" aria-label="Download the full course video for ${esc(m.name)} in the YouTube app">📥 Download</button><button type="button" class="stbtn ai" data-sm="ai" aria-label="Ask AI about the whole module ${esc(m.name)}">🤖 Ask AI</button><button type="button" class="stbtn" data-sm="note" data-nid="${esc(id)}" aria-label="My notes for the full course ${esc(m.name)}">${stNoteLabel(id)}</button></div>
 ${n>=3?`<p class="stnudge">You asked AI ${n} times about this module. <button type="button" class="linkbtn" data-sm="quiz">Quiz me on the module</button> or take the self-check.</p>`:""}`}
// "See it step by step": our own lessons (learn/<name>/, same tab, ✓ once finished) and free visual lessons made by others
// (Algo Lab, VisuAlgo), credited and opened on their own sites.
const SITE_URL="https://vamsipujitha-lab.github.io/skill-to-income/";
function lessonsDone(){try{return JSON.parse(localStorage.getItem("sti-lessons")||"{}")||{}}catch(e){return {}}}
function topicRoute(id){const [k,a]=id.split("::");let r=k;(SYL[k]?SYL[k].levels:[]).forEach((L,i)=>L.modules.forEach((m,j)=>{if(m.topics.some(t=>split(t)[0]===a))r=k+":"+i+":"+j}));return r}
function visRow(id){const L=typeof VISUAL!=="undefined"&&VISUAL[id];if(!L||!L.length)return "";const seen={},own=lessonsDone();
 const base=typeof location!=="undefined"&&location.protocol==="file:"?SITE_URL:"";
 return `<p class="stvis"><span aria-hidden="true">👁</span> See it step by step: ${L.map(([n,u])=>{
  if(!/^https:/.test(u)){const slug=u.split("/")[1],ok=own[slug]&&own[slug].done;
   return `<a class="stown" href="${esc(base+u+"?from="+encodeURIComponent(topicRoute(id)))}">${ok?"✓ ":"▶ "}${esc(n)}${ok?" (done)":""}</a>`}
  seen[n]=(seen[n]||0)+1;return `<a href="${esc(u)}" data-ext="1" target="_blank" rel="noopener noreferrer">${esc(n)}${seen[n]>1?" (part "+seen[n]+")":""}</a>`}).join(" · ")}</p>`}
// "Practise it in your browser": free interactive exercises by others (SQLBolt), opened on their own site.
function tryRow(id){const L=typeof TRYIT!=="undefined"&&TRYIT[id];if(!L||!L.length)return "";
 return `<p class="stvis"><span aria-hidden="true">⌨️</span> Practise it in your browser: ${L.map(([n,u])=>`<a href="${esc(u)}" data-ext="1" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join(" · ")}</p>`}
// Buttons under a topic (called from renderLevels).
function studyActs(k,a){const id=tk(k,a),n=askedAll()[id]||0;
 return `<div class="stacts"><button type="button" class="stbtn" data-st="dl" aria-label="Download a video for ${esc(a)} in the YouTube app">📥 Download</button><button type="button" class="stbtn ai" data-st="ai" aria-label="Ask AI about ${esc(a)}">🤖 Ask AI</button><button type="button" class="stbtn" data-st="note" data-nid="${esc(id)}" aria-label="My notes for ${esc(a)}">${stNoteLabel(id)}</button><a class="stsug" href="${esc(suggestUrl(k,a))}" data-ext="1" target="_blank" rel="noopener noreferrer">✏️ Suggest a better video</a></div>
 ${visRow(id)}${tryRow(id)}${n>=3&&!done[id]?`<p class="stnudge">You asked AI ${n} times about this. <button type="button" class="linkbtn" data-st="quiz">Quiz me now</button> or take the module self-check.</p>`:""}`}
function studyWire(box,k){const byName=new Map();SYL[k].levels.forEach(L=>L.modules.forEach(m=>m.topics.forEach(t=>byName.set(split(t)[0],m))));
 box.querySelectorAll("[data-st]").forEach(b=>b.addEventListener("click",()=>{const li=b.closest("li.topic");if(!li)return;const a=li.dataset.tid.slice(k.length+2),m=byName.get(a);if(!m)return;
  const s=b.dataset.st;if(s==="dl")stDownload(k,a,m,b,lmode(k)==="full"&&hasFull(k,m));else if(s==="ai")stAsk(k,a,b);else if(s==="quiz")stAsk(k,a,b,"quiz");else stNotes(k,a,b)}));
 box.querySelectorAll("[data-sm]").forEach(b=>b.addEventListener("click",()=>{const md=b.closest("details.mod");if(!md)return;const [i,j]=md.id.slice(2).split("-").map(Number),m=SYL[k].levels[i]&&SYL[k].levels[i].modules[j];if(!m)return;
  const s=b.dataset.sm,id=modKey(k,m);if(s==="dl")stDownload(k,null,m,b,true);else if(s==="ai"||s==="quiz")stAsk(k,modAbout(m),b,s==="quiz"?"quiz":null,id,modLabel(m));else stNotes(k,modAbout(m),b,id,modLabel(m))}))}
// ---- Me page: notes, revise, hard topics, download ----
function studyMeStat(){return `<div><b>${Object.keys(notesAll()).length}</b><span>notes saved</span></div>`}
function noteRows(){const N=notesAll(),o=[];ORDER.forEach(k=>SYL[k].levels.forEach(L=>L.modules.forEach(m=>{const mk=modKey(k,m);if(N[mk])o.push([k,modLabel(m),N[mk]]);m.topics.forEach(t=>{const a=split(t)[0],id=tk(k,a);if(N[id])o.push([k,a,N[id]])})})));return o}
function studyMe(){const rows=noteRows(),A=askedAll();
 const hard=Object.entries(A).filter(([id,n])=>n>=3&&!done[id]).map(([id,n])=>{if(id.startsWith("mod::")){const k=id.split("::")[1];return SYL[k]?[k,id.slice(k.length+7)+" (full course)",n]:null}const k=id.split("::")[0];return SYL[k]?[k,id.slice(k.length+2),n]:null}).filter(Boolean).slice(0,6);
 const wk=recentCourse();
 return `<section class="block" id="mystudy"><h3 class="sec">My notes and AI help</h3>
  ${wk?`<div class="strev"><p><b>Revise my week.</b> One question to your own AI from the topics you ticked in ${esc(SYL[wk].name)}, weak topics first.</p><button type="button" class="btn" id="strevb" data-k="${esc(wk)}">🤖 Revise my week</button></div>`:""}
  ${hard.length?`<p class="stlab">Topics you found hard</p><ul class="sthard">${hard.map(([k,a,n])=>`<li><span><b>${esc(a)}</b> <small>${esc(SYL[k].short||SYL[k].name)} · asked AI ${n} times</small></span><a class="see" href="#${esc(k)}">Open →</a></li>`).join("")}</ul>`:""}
  ${rows.length?`<p class="stlab">My notes (${rows.length})</p><div class="stnotes">${rows.map(([k,a,v])=>`<details><summary><b>${esc(a)}</b> <small>${esc(SYL[k].short||SYL[k].name)} · ${esc(v.at||"")}</small></summary><p>${esc(v.t)}</p></details>`).join("")}</div>
   <p class="strow"><button type="button" class="btn" id="stdltxt">⬇ Download my notes (TXT)</button><button type="button" class="ghost sm" id="stdlpdf">Print or save as PDF</button></p><p class="stfine">Made in this browser. Nothing is uploaded.</p>`
   :`<p class="hint">No notes yet. Use <b>📝 Notes</b> under any topic to keep the useful part of a video or an AI answer.</p>`}</section>`}
function recentCourse(){let best=null,bn=0;ORDER.forEach(k=>{const n=doneIn(k).length;if(n>bn){bn=n;best=k}});return best}
function notesText(){const o=["SKILL TO INCOME ACADEMY - MY STUDY NOTES",`Saved ${new Date().toISOString().slice(0,10)}. Videos belong to their creators; links only.`,""];let last="";
 noteRows().forEach(([k,a,v])=>{if(k!==last){o.push("","== "+SYL[k].name+" ==");last=k}o.push("","-- "+a+(v.at?" ("+v.at+")":""),v.t)});
 const W=weakOf();if(W.length)o.push("","== Topics to revise ==",...W.map(x=>"- "+x));return o.join("\r\n")}
function studyWireMe(v){const r=v.querySelector("#strevb");if(r)r.onclick=()=>{const k=r.dataset.k,t=doneIn(k).slice(-8).join(", ")||SYL[k].name;stAsk(k,t,r,"revise")};
 const tx=v.querySelector("#stdltxt");if(tx)tx.onclick=async()=>{const s=await saveFile("skill-to-income-notes.txt",notesText(),"text/plain");stToast(s==="saved"?"Notes downloaded.":"Download did not start. Try again.")};
 const pd=v.querySelector("#stdlpdf");if(pd)pd.onclick=()=>{const w=document.createElement("div");w.id="stprint";w.innerHTML=`<h1>My study notes</h1>${noteRows().map(([k,a,n])=>`<h2>${esc(a)} <small>(${esc(SYL[k].name)})</small></h2><p>${esc(n.t)}</p>`).join("")}`;
  document.body.appendChild(w);document.body.classList.add("stprinting");const done2=()=>{document.body.classList.remove("stprinting");w.remove();removeEventListener("afterprint",done2)};addEventListener("afterprint",done2);window.print();setTimeout(done2,60000)}}
// ---- Save / load progress file ----
function studySaveData(){const N=notesAll(),A=askedAll(),o={};if(Object.keys(N).length)o.notes=N;if(Object.keys(A).length)o.asked=A;return o}
function studyLoad(data,ids0){let n=0;const ids=new Set(ids0);ORDER.forEach(k=>SYL[k].levels.forEach(L=>L.modules.forEach(m=>ids.add(modKey(k,m)))));if(data.notes&&typeof data.notes==="object"&&!Array.isArray(data.notes)){const cur=notesAll();
  Object.entries(data.notes).forEach(([id,v])=>{if(ids.has(id)&&v&&typeof v.t==="string"&&v.t.trim()&&!cur[id]){cur[id]={t:v.t.slice(0,NOTE_MAX),at:typeof v.at==="string"?v.at.slice(0,10):""};n++}});stSet(NOTES_KEY,cur)}
 if(data.asked&&typeof data.asked==="object"&&!Array.isArray(data.asked)){const cur=askedAll();Object.entries(data.asked).forEach(([id,v])=>{if(ids.has(id)&&Number.isInteger(v)&&v>0&&v<100)cur[id]=Math.max(cur[id]||0,v)});stSet(ASKED_KEY,cur)}
 return n}
// ---- Help improve this site (contributors) ----
const GH_REPO="https://github.com/vamsipujitha-lab/skill-to-income";
const suggestUrl=(k,a)=>`${GH_REPO}/issues/new?template=add-video.md&title=${encodeURIComponent(`Video: ${SYL[k].name} › ${a}`.slice(0,200))}`;
function renderContribute(){const v=document.getElementById("view");v.style.setProperty("--c","var(--l-place)");document.title="Help improve this site | Skill to Income Academy";
 const forms=[["broken-link.md","🔗 A link or video is not working"],["add-video.md","▶ Suggest a better free video"],["add-question.md","❓ Add practice or interview questions"],["content-fix.md","✍️ Something is wrong or outdated"]];
 v.innerHTML=`<h2 class="pgtitle">🙌 Help improve this site</h2><p class="hdesc">This site is free and open source. Students and teachers improve it: a better video, a missing question, a broken link. Every merged change shows your name on the <a href="${GH_REPO}/blob/main/CONTRIBUTORS.md" data-ext="1" target="_blank" rel="noopener noreferrer">thank-you list</a>.</p>
 <div class="ctgrid">
 <section class="ctcard"><h3>1. Tell us (no coding, 1 minute)</h3><p>Pick a form on GitHub. You need a free GitHub account.</p><ul class="ctlist">${forms.map(([f,l])=>`<li><a href="${GH_REPO}/issues/new?template=${f}" data-ext="1" target="_blank" rel="noopener noreferrer">${l}</a></li>`).join("")}</ul><p class="stfine">Under every topic there is also a <b>✏️ Suggest a better video</b> link that fills in the course and topic for you.</p></section>
 <section class="ctcard"><h3>2. Your first pull request (5 minutes, in the browser)</h3><ol class="ctsteps"><li>Pick a task: a topic that needs an English or Hindi video, or more practice questions.</li><li>Open the short file <b>community-videos.js</b> on GitHub and tap the <b>✏️ pencil</b> (Edit).</li><li>Add one line: course, topic and the YouTube video id.</li><li>Tap <b>Commit changes</b> → <b>Propose changes</b> → <b>Create pull request</b>. GitHub makes your copy for you.</li><li>The robot checks it. We review within 1–2 days.</li></ol>
  <p class="strow"><a class="btn" href="${GH_REPO}/blob/main/FIRST-PR.md" data-ext="1" target="_blank" rel="noopener noreferrer">Step-by-step guide</a><a class="ghostlink" href="${GH_REPO}/blob/main/GOOD-FIRST-ISSUES.md" data-ext="1" target="_blank" rel="noopener noreferrer">Pick a task</a></p></section>
 <section class="ctcard"><h3>3. For coders</h3><p>Fork the project, change the data or the code, run <code>node tools/check.js</code>, and open a pull request.</p><p class="strow"><a class="ghostlink" href="${GH_REPO}/blob/main/CONTRIBUTING.md" data-ext="1" target="_blank" rel="noopener noreferrer">Contributing guide</a></p></section>
 </div>
 <section class="ctwhy"><h3>Why help?</h3><ul><li><b>Your first open-source contribution</b>: put the pull request link on your resume and LinkedIn.</li><li><b>Learn Git and GitHub for real</b>: our free <a href="#github">Git and GitHub course</a> teaches every step.</li><li><b>Help other students</b> find free, good videos in English and Hindi.</li></ul>
 <p class="stfine">Rules: only free videos and links, no promotion of any institute or paid course, and be kind. Questions only, never answers.</p></section>`}
