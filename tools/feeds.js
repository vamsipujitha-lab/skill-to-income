// Daily openings for the Get hired page, straight from companies' official careers pages.
// Reads the public job lists that hiring systems publish for each company (tools/feed-sources.js),
// keeps openings in India (or remote from India), sorts each into a field of work, works out the experience asked,
// and writes js/data/feed.js plus a report in status/feed-report.md. Runs every morning (.github/workflows/jobs.yml).
//   node tools/feeds.js            fetch and write
//   node tools/feeds.js --dry      fetch and print a summary, write nothing
// Nothing here logs in, scrapes pages or collects personal data: only the job lists the companies publish for job boards.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/data/fields.js"), "utf8").replace(/^const /gm, "var "), ctx);
const { FIELDS, fieldOf, JOB_SAFETY, placeLabel, unpackFeed } = ctx;
const SOURCES = require("./feed-sources.js");
// Limits: up to 60 openings per company and 3000 in all (about 400 KB packed, under 120 KB as sent to phones).
const PER_COMPANY = 60, TOTAL = 3000, MAX_AGE_DAYS = 120, TIMEOUT = 25000;
const TECH = new Set(["it", "data", "core"]);

// ---------- small helpers ----------
const today = () => new Date().toISOString().slice(0, 10);
const day = v => { const d = typeof v === "number" ? new Date(v) : new Date(String(v || "")); return isNaN(d) ? "" : d.toISOString().slice(0, 10); };
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'", rsquo: "'", lsquo: "'", ndash: "–", mdash: "—", hellip: "…", rdquo: '"', ldquo: '"' };
const decode = s => String(s || "").replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (m, e) => e[0] === "#" ? (() => { const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1); return n > 0 && n < 0x10ffff ? String.fromCodePoint(n) : ""; })() : (ENT[e.toLowerCase()] ?? m));
// HTML to plain text (Greenhouse sends HTML that is itself HTML-escaped).
const text = s => decode(decode(String(s || "")).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const clean = (s, n) => text(s).replace(/[<>]/g, "").slice(0, n).trim();
const slug = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const okLink = u => /^https:\/\/[^\s"'<>]{3,300}$/i.test(u || "");

// ---------- India, city and remote ----------
const CITY = [["Bengaluru", /\b(bengaluru|bangalore)\b/i], ["Mumbai", /\b(mumbai|bombay|navi mumbai|thane)\b/i], ["Delhi NCR", /\b(new delhi|delhi|ncr)\b/i], ["Gurugram", /\b(gurugram|gurgaon)\b/i], ["Noida", /\bnoida\b/i],
  ["Hyderabad", /\b(hyderabad|secunderabad)\b/i], ["Chennai", /\bchennai\b/i], ["Pune", /\bpune\b/i], ["Kolkata", /\b(kolkata|calcutta)\b/i], ["Ahmedabad", /\bahmedabad\b/i], ["Kochi", /\b(kochi|cochin)\b/i],
  ["Coimbatore", /\bcoimbatore\b/i], ["Jaipur", /\bjaipur\b/i], ["Indore", /\bindore\b/i], ["Chandigarh", /\b(chandigarh|mohali)\b/i], ["Bhubaneswar", /\bbhubaneswar\b/i], ["Visakhapatnam", /\b(visakhapatnam|vizag)\b/i],
  ["Thiruvananthapuram", /\b(thiruvananthapuram|trivandrum)\b/i], ["Mysuru", /\b(mysuru|mysore)\b/i], ["Nagpur", /\bnagpur\b/i], ["Lucknow", /\blucknow\b/i], ["Vadodara", /\b(vadodara|baroda)\b/i], ["Surat", /\bsurat\b/i],
  ["Goa", /\bgoa\b/i], ["Hosur", /\bhosur\b/i], ["Vijayawada", /\bvijayawada\b/i], ["Madurai", /\bmadurai\b/i], ["Nashik", /\bnashik\b/i], ["Bhopal", /\bbhopal\b/i], ["Patna", /\bpatna\b/i]];
// Only the word "India" or a country code field counts: "IN" in an address can be the US state Indiana.
const INDIA = /\bindia\b/i;
// Every Indian city an opening names, in the order the company wrote them.
function cityList(locs) {
  const all = (locs || []).filter(Boolean).map(String).join(" | ");
  return CITY.map(([c, r]) => [c, all.search(r)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
function where(locs, remote, country) {
  const all = (locs || []).filter(Boolean).map(String).join(" | "), cities = cityList(locs);
  const india = cities.length > 0 || INDIA.test(all) || /^(in|ind)$/i.test(country || "");
  if (!india) return null; // only openings in India, or remote openings that name India
  return placeLabel(cities, remote);
}

// ---------- experience, type, skills ----------
const SENIOR = /\b(senior|sr\.?|lead|principal|staff|manager|head|director|architect|vp|vice president|chief|avp)\b/i;
const ENTRY = /\b(intern|internship|trainee|apprentice|apprenticeship|fresher|freshers|graduate|new grad|campus|entry[- ]level|early career)\b/i;
const JUNIOR = /\b(junior|jr\.?)\b/i;
// "2+ years", "2-4 years", "minimum 3 years", "3 to 5 yrs of experience": the first number near "experience".
const YEARS = /(?:(?:minimum|min\.?|at least|atleast)\s*)?(\d{1,2})\s*(?:\+|plus|(?:-|–|to)\s*(\d{1,2}))?\s*\+?\s*(?:years?|yrs?)\b(?:[^.]{0,40}?\bexperience)?/i;
// Experience shown on the card. Only the company's own words count as years; a title alone never makes a manager a "fresher".
const MID = /\b(assistant manager|asst\.? manager|deputy manager|team lead(er)?|shift lead(er)?|supervisor|specialist ii|analyst ii|engineer ii|ii|iii)\b/i;
function experience(title, desc, level) {
  const t = String(title || "").replace(/[_/]+/g, " "), lv = String(level || "").toLowerCase(), senior = SENIOR.test(t) || MID.test(t);
  if (/\bintern(ship)?s?\b/i.test(t) || lv === "internship") return { min: 0, exp: "Internship" };
  if (ENTRY.test(t) && !senior) return { min: 0, exp: "Fresher" };
  // Use "N years" only when the word "experience" is close to it (not "founded 20 years ago").
  const d = String(desc || ""); let y = null;
  for (const mm of d.matchAll(new RegExp(YEARS.source, "gi"))) { const win = d.slice(Math.max(0, mm.index - 60), mm.index + mm[0].length + 60);
    if (/experience|\bexp\b/i.test(win)) { y = mm; break; } }
  if (y) { const a = +y[1], b = y[2] ? +y[2] : null;
    if (a <= 15 && (!b || (b >= a && b <= 25)) && !(senior && a === 0 && !b)) return { min: a, exp: a === 0 && b ? `0–${b} years` : b ? `${a}–${b} years` : `${a}+ years` }; }
  if (MID.test(t)) return { min: null, exp: "Not stated" };
  if (SENIOR.test(t)) return { min: 5, exp: "Senior role" };
  if (JUNIOR.test(t)) return { min: 0, exp: "Junior role" };
  if (lv === "entry level") return { min: 0, exp: "Entry level" };
  if (lv === "associate") return { min: 1, exp: "Associate level" };
  if (lv.includes("mid-senior")) return { min: 3, exp: "Mid-senior level" };
  if (lv.includes("director") || lv.includes("executive")) return { min: 10, exp: "Senior role" };
  return { min: null, exp: "Not stated" };
}
// Job titles as people read them: no job codes, system prefixes or underscores.
function niceTitle(raw) {
  let t = clean(raw, 160);
  t = t.replace(/\s*\(\s*R-?\d{3,}\s*\)|\bR-\d{4,}\b|\bREQ[-_ ]?\d{3,}\b|\bJR\d{4,}\b/gi, " ");
  t = t.replace(/^(?:IN_|BGSW_)+/, "").replace(/^(?:[A-Z]{2,6}_)+(?=[A-Za-z])/, "").replace(/_IN$/, "");
  if (t.includes(":")) t = [...new Set(t.split(":").map(x => x.trim()).filter(Boolean))].join(" - ");
  t = t.replace(/_+/g, " ").replace(/^(19|20)\d\d\s+/, "").replace(/\s*-\s*-\s*/g, " - ").replace(/\s{2,}/g, " ").replace(/^[\s\-–|,.]+|[\s\-–|,]+$/g, "").trim();
  if (t && t === t.toLowerCase()) t = t.replace(/\b[a-z]/g, c => c.toUpperCase());
  return t.slice(0, 120).trim();
}
// Test or placeholder postings that are not real jobs.
const NOT_A_JOB = /\[test\]|\btest (req|posting|job)\b|do not apply|general application|general interest|talent (pool|community|network)|future opportunit|expression of interest|evergreen|open application/i;
function kind(title, emp) {
  const s = `${title} ${emp || ""}`;
  if (/\bintern(ship)?\b/i.test(s)) return "intern";
  if (/\b(contract|contractor|freelanc\w*|temporary|temp|part[- ]?time|gig|consultant \(contract\))\b/i.test(String(emp || "")) || /\b(freelance|part[- ]?time|contract)\b/i.test(title)) return "free";
  return "job";
}
const SKILLS = ["Python", "Java", "JavaScript", "TypeScript", "React", "Node.js", "Angular", "SQL", "Excel", "Power BI", "Tableau", "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Linux", "Git", "C++", "C#", ".NET", "Go", "Kotlin", "Swift", "Flutter",
  "Android", "iOS", "Selenium", "Playwright", "Appium", "Jenkins", "Postman", "REST Assured", "TestNG", "Cypress", "JMeter", "Machine Learning", "Spark", "Salesforce", "SAP", "Tally", "GST", "AutoCAD", "SolidWorks", "CATIA", "MATLAB", "PLC", "Embedded C", "Verilog", "Figma", "Photoshop", "SEO", "Google Ads", "CRM",
  "Communication", "Hindi", "English", "Kannada", "Tamil", "Telugu", "Marathi", "Bengali"];
const SKRE = SKILLS.map(s => [s, new RegExp("(^|[^a-z0-9+#.])" + s.replace(/[.+#]/g, m => "\\" + m) + "(?![a-z0-9+#])", "i")]);
function skills(title, desc) { const out = []; for (const src of [title, desc]) for (const [s, r] of SKRE) { if (out.length >= 5) break; if (!out.includes(s) && r.test(src || "")) out.push(s); } return out; }
// Never list an opening that asks the candidate for money, or that shows a phone number or email (rules in js/data/fields.js).
const MONEY = JOB_SAFETY.money, CONTACT = JOB_SAFETY.contact;
const PROG = [["data", /\bdata analyst|\bmis\b|business intelligence|bi (developer|analyst)/i], ["ds", /data scien/i], ["aiml", /\b(machine learning|ml|ai|genai|llm)\b.*\b(engineer|developer|scientist)/i], ["devops", /devops|sre|site reliability|cloud (engineer|ops)|platform engineer/i],
  ["cyber", /security|cyber|soc analyst|penetration/i], ["sdetcs", /\b(qa|sdet|test(ing)?|automation)\b.*(c#|\.net)|(c#|\.net).*\b(qa|sdet|test(ing)?|automation)\b/i], ["sdet", /\b(qa|sdet|test(ing)?|quality assurance)\b/i], ["mobile", /\b(android|ios|mobile|flutter|react native)\b/i], ["fullstack", /full[ -]?stack|front[ -]?end|web developer/i],
  ["sde", /\b(software|backend|back-end|sde|developer|programmer)\b/i], ["ece", /embedded|firmware|vlsi|asic|fpga|electronics|hardware|pcb/i], ["eee", /electrical|power (systems|electronics)|plc|scada|ev\b/i], ["mech", /mechanical|cad|cae|design engineer|automotive|manufacturing/i],
  ["civil", /\bcivil|structural|site engineer|construction|bim/i]];
const progOf = (title, field) => { if (!["it", "data", "core"].includes(field)) return ""; const h = PROG.find(([, r]) => r.test(title)); return h ? h[0] : ""; };
const inr = s => /₹|\binr\b|\blpa\b|\blakh/i.test(String(s || ""));

// ---------- one reader per hiring system: each returns plain rows ----------
async function get(url) {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), TIMEOUT);
  try { const r = await fetch(url, { signal: ac.signal, headers: { Accept: "application/json", "User-Agent": "skill-to-income-jobs (+https://vamsipujitha-lab.github.io/skill-to-income/)" } });
    if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); } finally { clearTimeout(t); }
}
// The name a hiring system shows for a board, to check that a trial board belongs to the company we think it does.
const NAME = {
  async greenhouse(b) { const j = await get(`https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(b)}`); return typeof j.name === "string" ? j.name : ""; },
};
const READ = {
  async greenhouse(b) { const j = await get(`https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(b)}/jobs?content=true`);
    return (j.jobs || []).map(x => ({ ext: x.id, title: x.title, url: x.absolute_url, locs: [x.location && x.location.name, ...(x.offices || []).map(o => o.location || o.name)],
      remote: /remote/i.test((x.location && x.location.name) || ""), posted: x.first_published || x.updated_at, desc: text(x.content).slice(0, 6000), emp: (x.metadata || []).map(m => m && m.value).filter(v => typeof v === "string").join(" ") })); },
  async lever(b) { const j = await get(`https://api.lever.co/v0/postings/${encodeURIComponent(b)}?mode=json`);
    return (Array.isArray(j) ? j : []).map(x => { const c = x.categories || {}, s = x.salaryRange;
      return { ext: x.id, title: x.text, url: x.hostedUrl, locs: [c.location, ...(c.allLocations || [])], country: x.country, remote: x.workplaceType === "remote", posted: x.createdAt, emp: c.commitment,
        desc: [x.descriptionPlain, x.additionalPlain, ...(x.lists || []).map(l => `${l.text}: ${text(l.content)}`)].join(" ").slice(0, 6000),
        pay: s && s.currency === "INR" && s.min ? `₹${Math.round(s.min / 1e5 * 10) / 10}–${Math.round((s.max || s.min) / 1e5 * 10) / 10} LPA` : "" }; }); },
  async ashby(b) { const j = await get(`https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(b)}?includeCompensation=true`);
    return (j.jobs || []).filter(x => x.isListed !== false).map(x => { const a = x.address && x.address.postalAddress || {}, comp = x.compensation && x.compensation.compensationTierSummary;
      return { ext: x.id, title: x.title, url: x.jobUrl, locs: [x.location, a.addressLocality, a.addressCountry, ...(x.secondaryLocations || []).map(l => [l.location, l.address && l.address.postalAddress && l.address.postalAddress.addressCountry].join(" "))],
        remote: !!x.isRemote, posted: x.publishedAt, emp: x.employmentType, desc: String(x.descriptionPlain || "").slice(0, 6000), pay: inr(comp) ? comp : "" }; }); },
  async smartrecruiters(b) { const out = [];
    for (let off = 0; off < 400; off += 100) { const j = await get(`https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(b)}/postings?country=in&limit=100&offset=${off}`);
      const c = j.content || []; c.forEach(x => { const l = x.location || {};
        out.push({ ext: x.id, title: x.name, url: `https://jobs.smartrecruiters.com/${encodeURIComponent(b)}/${encodeURIComponent(x.id)}`, locs: [l.fullLocation, l.city, l.region], country: l.country, remote: !!l.remote,
          posted: x.releasedDate, org: x.company && x.company.name, emp: x.typeOfEmployment && x.typeOfEmployment.label, level: x.experienceLevel && x.experienceLevel.label, desc: "" }); });
      if (c.length < 100) break; }
    return out; },
  async workable(b) { const j = await get(`https://apply.workable.com/api/v1/widget/accounts/${encodeURIComponent(b)}`);
    return (j.jobs || []).map(x => ({ org: j.name, ext: x.shortcode || x.code || x.id, title: x.title, url: x.url || x.shortlink || x.application_url, locs: [x.city, x.state, x.country, ...(x.locations || []).map(l => [l.city, l.region, l.country].join(" "))],
      country: x.countryCode || (x.locations && x.locations[0] && x.locations[0].countryCode), remote: !!x.telecommuting, posted: x.published_on || x.created_at, emp: x.employment_type, desc: "" })); }
};

// ---------- one plain row -> one opening (or null) ----------
function toOpening(r, src, now) {
  const title = niceTitle(r.title), link = String(r.url || "").trim();
  if (!title || !okLink(link) || NOT_A_JOB.test(String(r.title || ""))) return null;
  const city = where(r.locs || [], r.remote, r.country); if (!city) return null; const cities = cityList(r.locs);
  const desc = String(r.desc || "");
  if (MONEY.test(title + " " + desc) || CONTACT.test(title)) return null;
  const posted = day(r.posted); if (posted && (new Date(now) - new Date(posted)) / 864e5 > MAX_AGE_DAYS) return null;
  const field = fieldOf(title), ex = experience(title, desc, r.level);
  const id = (`${src.ats.slice(0, 2)}-${slug(src.board).slice(0, 20)}-${slug(String(r.ext)).slice(0, 30)}`).replace(/-+$/, "");
  return { id, type: kind(title, r.emp), role: title, company: src.name, city, cities, exp: ex.exp, min: ex.min, pay: clean(r.pay, 60), skills: skills(title, desc),
    field, program: progOf(title, field), link, closes: "", added: now, posted: posted || "", source: "careers" };
}
// The same rules as tools/check.js, so the daily list always passes the check: one odd opening is skipped, never the whole list.
const FKEYS = new Set(FIELDS.map(f => f[0]));
function valid(o) {
  const txt = v => typeof v === "string" && v.trim() && v.length <= 120;
  return /^[a-z0-9-]{3,60}$/.test(o.id) && ["job", "intern", "free"].includes(o.type) && txt(o.role) && txt(o.company) && txt(o.city) && txt(o.exp)
    && (o.min === null || (Number.isInteger(o.min) && o.min >= 0 && o.min <= 15)) && typeof o.pay === "string" && o.pay.length <= 60
    && Array.isArray(o.skills) && o.skills.length <= 6 && o.skills.every(x => typeof x === "string" && x.length <= 30) && FKEYS.has(o.field) && okLink(o.link)
    && (o.cities === undefined || (Array.isArray(o.cities) && o.cities.length <= 30 && o.cities.every(c => typeof c === "string" && /^[A-Za-z .()-]{2,30}$/.test(c)))) && /^\d{4}-\d{2}-\d{2}$/.test(o.added) && (!o.posted || /^\d{4}-\d{2}-\d{2}$/.test(o.posted))
    && !MONEY.test([o.role, o.company, o.pay, o.skills.join(" ")].join(" ")) && !CONTACT.test([o.role, o.company, o.city, o.pay].join(" "));
}
// Join two place labels made by where(): "Pune" + "Bengaluru +1" -> "Pune +2".
function joinCities(a, b) {
  const parse = l => { const remote = /^Remote \(India\)$| or remote$/.test(l), base = l.replace(/ or remote$/, ""); if (base === "Remote (India)") return { first: [], n: 0, remote };
    const m = /^(.*) \+(\d+)$/.exec(base); return m ? { first: [m[1]], n: 1 + +m[2], remote } : { first: [base], n: 1, remote }; };
  const x = parse(a), y = parse(b), firsts = [...new Set([...x.first, ...y.first])], n = x.n + y.n - (x.first.length + y.first.length - firsts.length), remote = x.remote || y.remote;
  if (!firsts.length) return "Remote (India)";
  return (n > 1 ? `${firsts[0]} +${n - 1}` : firsts[0]) + (remote ? " or remote" : "");
}
// Keep the most useful openings per company: entry-level first, then the newest.
// IT, data and core engineering first (the site teaches these), then entry-level first, then the newest.
const rank = o => (o.min === null ? 2.5 : Math.min(o.min, 10)) * 1000 + (TECH.has(o.field) ? 0 : 3000) - (o.posted ? Date.parse(o.posted) / 864e5 : 0) / 1000;

async function run(opts = {}) {
  const now = opts.now || today(), sources = opts.sources || [...SOURCES, ...(SOURCES.TRY || []).map(s => ({ ...s, try: true }))], read = opts.read || READ;
  const prev = {}; try { const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(root, "js/data/feed.js"), "utf8").replace(/^const /m, "var "), c);
    (c.FEED ? unpackFeed(c.FEED) : []).forEach(o => { if (o && o.id && /^\d{4}-\d{2}-\d{2}$/.test(o.added)) prev[o.id] = o.added; }); } catch (e) {}
  const report = [], items = [], seen = new Set();
  const bad = sources.filter(s => !s || !s.name || !READ[s.ats] || !/^[A-Za-z0-9._-]{1,80}$/.test(s.board || ""));
  bad.forEach(s => report.push({ name: (s && s.name) || "?", ats: s && s.ats, ok: false, note: "bad entry in tools/feed-sources.js" }));
  const good = sources.filter(s => !bad.includes(s));
  for (let i = 0; i < good.length; i += 8) {
    await Promise.all(good.slice(i, i + 8).map(async src => {
      try { const rows = await read[src.ats](src.board); let kept = [], skipped = 0, onBoard = "";
        // For a trial board, note the name its hiring system gives it, so a board that belongs to another company is easy to spot.
        if (src.try) { try { onBoard = clean(NAME[src.ats] ? await NAME[src.ats](src.board) : ((rows.find(r => r.org) || {}).org || ""), 60); } catch (e) {} }
        const same = {}; let merged = 0;
        for (const r of rows) { const o = toOpening(r, src, now); if (!o) continue; if (!valid(o)) { skipped++; continue; }
          // The same job posted again for another city is one card: "Pune +2" instead of three cards.
          const key = (o.company + "|" + o.role).toLowerCase(); if (seen.has(o.id)) continue; seen.add(o.id);
          if (same[key]) { const a = same[key], u = [...new Set([...(a.cities || []), ...(o.cities || [])])].slice(0, 30);
            a.city = u.length ? placeLabel(u, / or remote$|^Remote/.test(a.city) || / or remote$|^Remote/.test(o.city)) : joinCities(a.city, o.city); a.cities = u; merged++; continue; }
          same[key] = o; seen.add(key); if (prev[o.id]) o.added = prev[o.id]; kept.push(o); }
        kept.sort((a, b) => rank(a) - rank(b)); const n = kept.length; kept = kept.slice(0, PER_COMPANY); if (!src.try) items.push(...kept); // trial boards are only checked
        report.push({ name: src.name, ats: src.ats, board: src.board, try: !!src.try, onBoard, ok: true, all: rows.length, india: n + merged, kept: kept.length, fresh: kept.filter(o => o.type === "intern" || o.min === 0).length, skipped });
      } catch (e) { report.push({ name: src.name, ats: src.ats, board: src.board, try: !!src.try, ok: false, note: String(e && e.message || e).slice(0, 80) }); }
    }));
  }
  items.sort((a, b) => rank(a) - rank(b)); const out = items.slice(0, TOTAL).sort((a, b) => a.company.localeCompare(b.company) || a.role.localeCompare(b.role) || a.id.localeCompare(b.id));
  report.sort((a, b) => a.name.localeCompare(b.name));
  return { items: out, report, now };
}
// Pack the list (see unpackFeed in js/data/fields.js): about half the size of plain objects, so more openings fit.
function feedFile(res, stamp) {
  const lcp = (arr, cut) => { if (!arr.length) return ""; let p = arr[0]; for (const x of arr) while (!x.startsWith(p)) p = p.slice(0, -1); return p.slice(0, p.lastIndexOf(cut) + 1); };
  const base = Date.parse(stamp.slice(0, 10) + "T00:00:00Z"), ago = d => d ? Math.max(0, Math.round((base - Date.parse(d + "T00:00:00Z")) / 864e5)) : null;
  const tab = () => { const list = [], at = new Map(); return { list, i(v) { const k = JSON.stringify(v); if (!at.has(k)) { at.set(k, list.length); list.push(v); } return at.get(k); } }; };
  const city = tab(), exp = tab(), skill = tab(), names = [...new Set(res.items.map(o => o.company))];
  const co = names.map(n => { const L = res.items.filter(o => o.company === n); return [n, lcp(L.map(o => o.link), "/"), lcp(L.map(o => o.id), "-")]; }), ci = new Map(names.map((n, i) => [n, i]));
  const rows = res.items.map(o => { const c = co[ci.get(o.company)], r = [ci.get(o.company), ["job", "intern", "free"].indexOf(o.type), o.role, (o.cities || []).map(x => city.i(x)), /^Remote|or remote$/.test(o.city) ? 1 : 0,
    exp.i([o.exp, Number.isInteger(o.min) ? o.min : null]), o.field, (o.skills || []).map(x => skill.i(x)), o.link.slice(c[1].length), o.id.slice(c[2].length), ago(o.added), ago(o.posted)];
    if (o.pay) r.push(o.pay); return JSON.stringify(r); });
  return `// Openings from companies' official careers pages, made by tools/feeds.js every morning. Do not edit by hand:\n// add or fix companies in tools/feed-sources.js instead. Checked openings shared by people are in openings.js.\n// Packed to stay small: unpackFeed() in js/data/fields.js turns it into FEED.items.\n` +
    `const FEED={v:2,updated:${JSON.stringify(stamp)},companies:${names.length},\nco:${JSON.stringify(co)},\nt:${JSON.stringify({ city: city.list, exp: exp.list, skill: skill.list })},\nrows:[\n${rows.join(",\n")}\n]};\n`;
}
function reportFile(res, stamp) {
  const main = res.report.filter(r => !r.try), tr = res.report.filter(r => r.try), ok = main.filter(r => r.ok), no = main.filter(r => !r.ok);
  const tOk = tr.filter(r => r.ok && r.india > 0), tEmpty = tr.filter(r => r.ok && !r.india), tNo = tr.filter(r => !r.ok), it = res.items.filter(o => TECH.has(o.field)).length;
  const row = r => `| ${r.name} | ${r.ats} | ${r.all} | ${r.india} | ${r.kept} | ${r.fresh || 0} | ${r.skipped || 0} |`, head = "| Company | System | Openings listed | In India | Shown | For freshers | Skipped for safety |\n|---|---|---|---|---|---|---|\n";
  return `# Daily openings report\n\nUpdated ${stamp}. ${res.items.length} openings from ${new Set(res.items.map(o => o.company)).size} companies (${it} in IT, data and core engineering).\n\n` +
    head + ok.map(row).join("\n") + "\n\n" +
    (no.length ? `## Not working (fix or remove in tools/feed-sources.js)\n\n${no.map(r => `- ${r.name} (${r.ats}): ${r.note}`).join("\n")}\n\n` : "All companies in the main list worked.\n\n") +
    (tr.length ? `## Trial boards (tools/feed-sources.js, TRY list)\n\nThese are checked every day. Move the ones that worked to the main list; remove the rest.\n\n` +
      (tOk.length ? `### Worked, with openings in India (${tOk.length})\n\n| Board | Name on the board | System | In India | Shown | For freshers |\n|---|---|---|---|---|---|\n${tOk.map(r => `| ${r.board} | ${r.onBoard || "(not given)"} | ${r.ats} | ${r.india} | ${r.kept} | ${r.fresh || 0} |`).join("\n")}\n\n` : "") +
      (tEmpty.length ? `### Worked, but no openings in India today (${tEmpty.length})\n\n${tEmpty.map(r => r.board + " (" + r.ats + ")").join(", ")}\n\n` : "") +
      (tNo.length ? `### Not found (${tNo.length})\n\n${tNo.map(r => r.board + " (" + r.ats + ")").join(", ")}\n` : "") : "");
}
module.exports = { run, joinCities, cityList, placeLabel, toOpening, experience, niceTitle, where, kind, skills, feedFile, reportFile, READ, text };
if (require.main === module) {
  run().then(res => { const stamp = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC", ok = res.report.filter(r => r.ok).length;
    console.log(`${res.items.length} openings from ${ok} of ${res.report.length} companies`); res.report.filter(r => !r.ok).forEach(r => console.log("  not working:", r.name, r.ats, r.note));
    if (process.argv.includes("--dry")) return;
    // Safety: if almost every company failed (for example the network was down), keep yesterday's list.
    if (ok < Math.max(1, Math.floor(res.report.length / 4)) && res.items.length === 0) { console.log("Too many failures: kept the previous list."); fs.writeFileSync(path.join(root, "status/feed-report.md"), reportFile(res, stamp)); return; }
    fs.writeFileSync(path.join(root, "js/data/feed.js"), feedFile(res, stamp));
    fs.mkdirSync(path.join(root, "status"), { recursive: true }); fs.writeFileSync(path.join(root, "status/feed-report.md"), reportFile(res, stamp));
  }).catch(e => { console.error("Daily openings failed: " + e.message); process.exit(1); });
}
