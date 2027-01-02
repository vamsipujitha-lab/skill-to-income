// Built by tools/bundle.js from js/co/*.js. Do not edit: edit those files.
(function(){
/* ---- js/co/gen.js ---- */
// Question generators for company practice: every call makes a NEW question with fresh numbers, so a student who
// takes the same company again gets a new paper. Each generator returns {q, code?, ans, wrong:[3], why, topic}.
// Answers are worked out here in code (never typed by hand), and tools/check.js runs every generator many times.
const CG = (() => {
const ri = (a, b) => { try { const x = new Uint32Array(1); crypto.getRandomValues(x); return a + x[0] % (b - a + 1) } catch (e) { return a + Math.floor(Math.random() * (b - a + 1)) } };
const ch = a => a[ri(0, a.length - 1)];
const shuf = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = ri(0, i); [b[i], b[j]] = [b[j], b[i]] } return b };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (p, q) => { const g = gcd(p, q); return q / g === 1 ? String(p / g) : (p / g) + "/" + (q / g) };
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
const C = (n, r) => r < 0 || r > n ? 0 : Math.round(fact(n) / (fact(r) * fact(n - r)));
const rs = n => "₹" + n.toLocaleString("en-IN");
const th = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
// three distinct wrong answers near x (plus any likely mistakes given first)
function near(x, likely) {
  const out = [], seen = new Set([String(x)]);
  const add = v => { if (v == null || (typeof v === "number" && (!isFinite(v) || (x >= 0 && v < 0)))) return; const k = String(v); if (!seen.has(k) && out.length < 3) { seen.add(k); out.push(v) } };
  (likely || []).forEach(add);
  const step = typeof x === "number" ? Math.max(1, Math.round(Math.abs(x) * 0.1)) : 1;
  for (let i = 1; out.length < 3 && i < 40; i++) { add(x + step * i * (i % 2 ? 1 : -1)); add(x + i); add(x - i) }
  return out;
}
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MALE = ["Arjun", "Ravi", "Kiran", "Rahul", "Vikram", "Suresh", "Anil", "Manoj", "Deepak", "Nikhil", "Rohit", "Sanjay"];
const FEMALE = ["Priya", "Anita", "Kavya", "Meera", "Divya", "Sneha", "Pooja", "Lakshmi", "Asha", "Neha", "Ritu", "Swathi"];
const NOUNS = [["pens", "books", "bags", "boxes"], ["cats", "dogs", "birds", "animals"], ["roses", "flowers", "plants", "trees"], ["doctors", "teachers", "singers", "dancers"], ["cars", "buses", "trains", "vehicles"], ["apples", "fruits", "seeds", "stones"], ["chairs", "tables", "desks", "lamps"], ["phones", "laptops", "screens", "devices"]];

// ---------------- Quantitative aptitude ----------------
const QUANT = [
 [1, "Percentages", () => { let p, n; do { p = ch([5, 10, 12, 15, 20, 25, 30, 40, 45, 60, 75]); n = ri(4, 80) * 25 } while (p * n % 100); const a = p * n / 100;
  return { q: `What is ${p}% of ${n}?`, ans: a, wrong: near(a, [a * 10, n - a]), why: `${p}% of ${n} = ${p} × ${n} ÷ 100 = ${a}.` } }],
 [1, "Percentages", () => { const a = ch([10, 20, 25, 30, 40, 50]), net = a * a / 100;
  return { q: `A price goes up by ${a}% and then comes down by ${a}%. What is the overall change?`, ans: `${net}% decrease`, wrong: ["No change", `${net}% increase`, `${2 * a}% decrease`], why: `Up ${a}% then down ${a}%: net change = −(${a} × ${a}) ÷ 100 = −${net}%.` } }],
 [1, "Profit and loss", () => { const p = ch([5, 8, 10, 12, 15, 20, 25, 30]), loss = ri(0, 3) === 0, cp = ri(3, 60) * 100, sp = cp * (100 + (loss ? -p : p)) / 100;
  return { q: `An item is bought for ${rs(cp)} and sold for ${rs(sp)}. What is the ${loss ? "loss" : "profit"} percent?`, ans: `${p}%`, wrong: [`${p + 5}%`, `${Math.max(1, p - 3)}%`, `${Math.round(p * 100 / (100 + p))}%`].filter(x => x !== `${p}%`).concat([`${p * 2}%`]).slice(0, 3), why: `${loss ? "Loss" : "Profit"} = ${rs(Math.abs(sp - cp))}. Percent = ${Math.abs(sp - cp)} ÷ ${cp} × 100 = ${p}%.` } }],
 [1, "Profit and loss", () => { const mp = ri(5, 90) * 100, d = ch([10, 15, 20, 25, 30, 40]), sp = mp * (100 - d) / 100;
  return { q: `The marked price of a shirt is ${rs(mp)}. The shop gives a ${d}% discount. What is the selling price?`, ans: rs(sp), wrong: near(sp, [mp - d, mp * d / 100]).map(rs), why: `Discount = ${d}% of ${mp} = ${mp - sp}. Selling price = ${mp} − ${mp - sp} = ${sp}.` } }],
 [2, "Profit and loss", () => { const d1 = ch([10, 20, 30]), d2 = ch([10, 20, 30, 40]), e = d1 + d2 - d1 * d2 / 100;
  return { q: `Two discounts of ${d1}% and ${d2}% are given one after the other. What single discount is the same?`, ans: `${e}%`, wrong: [`${d1 + d2}%`, `${e + 2}%`, `${Math.abs(d1 - d2) || 5}%`], why: `Single discount = a + b − ab/100 = ${d1} + ${d2} − ${d1 * d2 / 100} = ${e}%.` } }],
 [1, "Simple interest", () => { const p = ri(5, 60) * 1000, r = ri(4, 12), t = ri(2, 6), si = p * r * t / 100;
  return { q: `Find the simple interest on ${rs(p)} at ${r}% a year for ${t} years.`, ans: rs(si), wrong: near(si, [p * r / 100, si + p * r / 100]).map(rs), why: `SI = P × R × T ÷ 100 = ${p} × ${r} × ${t} ÷ 100 = ${si}.` } }],
 [1, "Simple interest", () => { const p = ri(4, 50) * 500, r = ri(3, 15), t = ri(2, 8), si = p * r * t / 100;
  return { q: `A sum of ${rs(p)} earns ${rs(si)} simple interest in ${t} years. What is the rate per year?`, ans: `${r}%`, wrong: near(r, [r * t, r + 1]).map(x => x + "%"), why: `R = SI × 100 ÷ (P × T) = ${si} × 100 ÷ (${p} × ${t}) = ${r}%.` } }],
 [2, "Compound interest", () => { const p = ri(1, 8) * 10000, r = ch([5, 10, 20]), a = p * (100 + r) * (100 + r) / 10000, ci = a - p, si = p * r * 2 / 100;
  return { q: `Find the compound interest on ${rs(p)} at ${r}% a year for 2 years (added every year).`, ans: rs(ci), wrong: near(ci, [si, a, ci + 100]).map(rs), why: `Amount = ${p} × (1 + ${r}/100)² = ${a}. CI = ${a} − ${p} = ${ci}.` } }],
 [2, "Compound interest", () => { const p = ri(1, 9) * 10000, r = ch([5, 10, 20]), d = p * r * r / 10000;
  return { q: `What is the difference between compound and simple interest on ${rs(p)} for 2 years at ${r}% a year?`, ans: rs(d), wrong: near(d, [d * 2, p * r / 100]).map(rs), why: `For 2 years, CI − SI = P × (R/100)² = ${p} × (${r}/100)² = ${d}.` } }],
 [1, "Ratio", () => { let a, b; do { a = ri(1, 9); b = ri(1, 9) } while (a === b || gcd(a, b) > 1); const k = ri(2, 30) * 10, t = (a + b) * k, big = Math.max(a, b) * k;
  return { q: `${rs(t)} is shared between two friends in the ratio ${a} : ${b}. How much does the one with the larger share get?`, ans: rs(big), wrong: near(big, [Math.min(a, b) * k, t / 2]).map(rs), why: `Total parts = ${a + b}. One part = ${t} ÷ ${a + b} = ${k}. Larger share = ${Math.max(a, b)} × ${k} = ${big}.` } }],
 [1, "Averages", () => { const n = ri(5, 9), A = ri(20, 60), B = ri(A - 8, A + 8), x = n * A - (n - 1) * B; if (x <= 0 || A === B) return null;
  return { q: `The average of ${n} numbers is ${A}. When one number is removed, the average of the rest is ${B}. What number was removed?`, ans: x, wrong: near(x, [A - B, n * A]), why: `Total = ${n} × ${A} = ${n * A}. Rest = ${n - 1} × ${B} = ${(n - 1) * B}. Removed = ${n * A} − ${(n - 1) * B} = ${x}.` } }],
 [1, "Averages", () => { const n = ri(8, 40), s = n * n;
  return { q: `What is the sum of the first ${n} odd numbers (1 + 3 + 5 + ...)?`, ans: s, wrong: near(s, [n * (n + 1) / 2, n * (n + 1), (n - 1) * (n - 1)]), why: `The sum of the first n odd numbers is n². ${n}² = ${s}.` } }],
 [1, "Speed and distance", () => { const v = ri(2, 10) * 18, m = v * 5 / 18;
  return { q: `A car moves at ${v} km/h. What is its speed in metres per second?`, ans: `${m} m/s`, wrong: near(m, [v * 18 / 5, m + 5]).map(x => (Math.round(x * 10) / 10) + " m/s"), why: `km/h × 5/18 = m/s. ${v} × 5/18 = ${m}.` } }],
 [1, "Trains", () => { const v = ri(2, 6) * 18, s = v * 5 / 18, t = ri(6, 30), L = s * t;
  return { q: `A train ${L} m long runs at ${v} km/h. How long does it take to pass a pole?`, ans: `${t} seconds`, wrong: near(t, [t * 2, Math.round(L / v)]).map(x => x + " seconds"), why: `Speed = ${v} × 5/18 = ${s} m/s. Time = length ÷ speed = ${L} ÷ ${s} = ${t} s.` } }],
 [2, "Trains", () => { const v = ri(2, 6) * 18, s = v * 5 / 18, t = ri(15, 45), tot = s * t, L1 = ri(Math.round(tot * .3), Math.round(tot * .6)), L2 = tot - L1;
  return { q: `A train ${L1} m long runs at ${v} km/h. How long does it take to cross a platform ${L2} m long?`, ans: `${t} seconds`, wrong: near(t, [Math.round(L1 / s), Math.round(L2 / s)]).map(x => x + " seconds"), why: `It must cover ${L1} + ${L2} = ${tot} m at ${s} m/s: ${tot} ÷ ${s} = ${t} s.` } }],
 [2, "Trains", () => { let v1, v2; do { v1 = ri(3, 9) * 9; v2 = ri(3, 9) * 9 } while ((v1 + v2) % 18); const s = (v1 + v2) * 5 / 18, t = ri(6, 20), tot = s * t, L1 = ri(Math.round(tot * .3), Math.round(tot * .6)), L2 = tot - L1;
  return { q: `Two trains ${L1} m and ${L2} m long run towards each other at ${v1} km/h and ${v2} km/h. How long do they take to cross each other?`, ans: `${t} seconds`, wrong: near(t, [Math.round(tot / (Math.abs(v1 - v2) * 5 / 18 || 1)), t * 2]).map(x => x + " seconds"), why: `Opposite directions: add speeds. ${v1 + v2} km/h = ${s} m/s. Distance = ${tot} m. Time = ${tot} ÷ ${s} = ${t} s.` } }],
 [1, "Boats and streams", () => { const u = ri(6, 20), w = ri(1, u - 2), D = u + w, U = u - w;
  return { q: `A boat goes ${D} km/h downstream and ${U} km/h upstream. What is its speed in still water?`, ans: `${u} km/h`, wrong: near(u, [w, D - U, D]).map(x => x + " km/h"), why: `Still-water speed = (down + up) ÷ 2 = (${D} + ${U}) ÷ 2 = ${u}.` } }],
 [1, "Time and work", () => { const [a, b, t] = ch([[10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 12, 4], [18, 36, 12], [4, 12, 3], [20, 5, 4], [30, 60, 20], [15, 30, 10], [24, 8, 6], [40, 10, 8], [36, 12, 9], [21, 42, 14], [28, 21, 12], [45, 30, 18]]);
  const A = ch(MALE), B = ch(FEMALE.concat(MALE).filter(x => x !== A));
  return { q: `${A} can finish a job in ${a} days and ${B} in ${b} days. Working together, how many days will they take?`, ans: `${t} days`, wrong: near(t, [(a + b) / 2, Math.abs(a - b)]).map(x => x + " days"), why: `In one day they do 1/${a} + 1/${b} of the job. Together: (${a} × ${b}) ÷ (${a} + ${b}) = ${t} days.` } }],
 [2, "Pipes and cisterns", () => { const [a, b, t] = ch([[3, 6, 6], [4, 12, 6], [6, 9, 18], [4, 6, 12], [10, 15, 30], [8, 12, 24], [12, 20, 30], [6, 10, 15], [2, 3, 6], [20, 30, 60], [5, 20, 20 / 3]].filter(x => Number.isInteger(x[2])));
  return { q: `Pipe A fills a tank in ${a} hours. Pipe B empties it in ${b} hours. If both are open, how long will the empty tank take to fill?`, ans: `${t} hours`, wrong: near(t, [a * b / (a + b), b - a]).map(x => (Math.round(x * 10) / 10) + " hours"), why: `Net per hour = 1/${a} − 1/${b}. Time = (${a} × ${b}) ÷ (${b} − ${a}) = ${t} hours.` } }],
 [1, "HCF and LCM", () => { let p, q; do { p = ri(2, 9); q = ri(2, 9) } while (p === q || gcd(p, q) > 1); const h = ri(2, 15), x = h * p, y = h * q, lcm = h * p * q, askH = ri(0, 1);
  return askH ? { q: `What is the HCF of ${x} and ${y}?`, ans: h, wrong: near(h, [p, q, lcm]), why: `${x} = ${h} × ${p} and ${y} = ${h} × ${q}; ${p} and ${q} share no factor, so the HCF is ${h}.` }
   : { q: `What is the LCM of ${x} and ${y}?`, ans: lcm, wrong: near(lcm, [x * y, h, lcm * 2]), why: `LCM = HCF × ${p} × ${q} = ${h} × ${p} × ${q} = ${lcm}.` } }],
 [2, "HCF and LCM", () => { let p, q; do { p = ri(2, 9); q = ri(2, 9) } while (p === q || gcd(p, q) > 1); const h = ri(2, 12), x = h * p, y = h * q, l = h * p * q;
  return { q: `The HCF of two numbers is ${h} and their LCM is ${l}. One number is ${x}. What is the other?`, ans: y, wrong: near(y, [l / h, x + h]), why: `HCF × LCM = product of the numbers. Other = ${h} × ${l} ÷ ${x} = ${y}.` } }],
 [2, "Ages", () => { for (let tries = 0; tries < 60; tries++) { let a = ri(1, 6), b = ri(a + 1, 9); if (gcd(a, b) > 1) continue; const k = ri(3, 8), n = ri(3, 12), x = a * k + n, y = b * k + n, g = gcd(x, y); if (g < 2 || x / g > 20) continue;
   const A = ch(MALE), B = ch(FEMALE);
   return { q: `The ages of ${A} and ${B} are in the ratio ${a} : ${b}. After ${n} years the ratio will be ${x / g} : ${y / g}. What is ${A}'s age now?`, ans: `${a * k} years`, wrong: near(a * k, [b * k, a * k + n, k]).map(v => v + " years"), why: `Let the ages be ${a}k and ${b}k. (${a}k + ${n}) : (${b}k + ${n}) = ${x / g} : ${y / g} gives k = ${k}. Age = ${a} × ${k} = ${a * k}.` } } return null }],
 [2, "Mixtures", () => { const p1 = ri(2, 6) * 10, p2 = p1 + ri(2, 6) * 10, p = ri(p1 + 1, p2 - 1), x = p2 - p, y = p - p1, g = gcd(x, y);
  return { q: `Rice at ${rs(p1)}/kg is mixed with rice at ${rs(p2)}/kg to get a mix worth ${rs(p)}/kg. In what ratio are they mixed (cheaper : costlier)?`, ans: `${x / g} : ${y / g}`, wrong: [`${y / g} : ${x / g}`, `${p1 / gcd(p1, p2)} : ${p2 / gcd(p1, p2)}`, `1 : 1`].filter(s => s !== `${x / g} : ${y / g}`).concat([`${x / g + 1} : ${y / g}`]).slice(0, 3), why: `Rule of mixture: cheaper : costlier = (${p2} − ${p}) : (${p} − ${p1}) = ${x} : ${y}${g > 1 ? " = " + x / g + " : " + y / g : ""}.` } }],
 [1, "Probability", () => { const s = ri(2, 12), c = 6 - Math.abs(s - 7);
  return { q: `Two dice are thrown. What is the probability that the sum is ${s}?`, ans: fr(c, 36), wrong: [fr(c + 1, 36), fr(Math.max(1, c - 1) + 6, 36), fr(1, 6), fr(c, 12)].filter(v => v !== fr(c, 36)).slice(0, 3), why: `There are 36 outcomes. ${c} of them add up to ${s}, so the probability is ${c}/36 = ${fr(c, 36)}.` } }],
 [2, "Probability", () => { const r = ri(3, 8), b = ri(2, 7), n = r + b, p = fr(C(r, 2), C(n, 2));
  return { q: `A bag has ${r} red and ${b} blue balls. Two balls are taken out at random. What is the probability that both are red?`, ans: p, wrong: [fr(r * r, n * n), fr(r, n), fr(C(b, 2), C(n, 2)), fr(r * b, C(n, 2))].filter(v => v !== p).slice(0, 3), why: `Ways to pick 2 red = C(${r},2) = ${C(r, 2)}. All ways = C(${n},2) = ${C(n, 2)}. Probability = ${fr(C(r, 2), C(n, 2))}.` } }],
 [2, "Permutations", () => { const w = ch(["APPLE", "BANANA", "LETTER", "SCHOOL", "COFFEE", "MISSION", "BALLOON", "PEPPER", "TOMATO", "MATHS", "LOGIC", "TRAIN", "PLANT", "CHAIR", "GARDEN"]);
  const cnt = {}; [...w].forEach(c => cnt[c] = (cnt[c] || 0) + 1); const rep = Object.values(cnt).filter(v => v > 1), v = fact(w.length) / rep.reduce((s, x) => s * fact(x), 1);
  return { q: `In how many different ways can the letters of the word ${w} be arranged?`, ans: v, wrong: near(v, [fact(w.length), v / 2, v * 2]), why: rep.length ? `${w.length}! ÷ (${rep.map(x => x + "!").join(" × ")}) for the repeated letters = ${v}.` : `All ${w.length} letters are different: ${w.length}! = ${v}.` } }],
 [1, "Combinations", () => { const m = ri(4, 8), f = ri(3, 7), x = ri(1, 3), y = ri(1, 3), v = C(m, x) * C(f, y);
  return { q: `A committee of ${x} men and ${y} women is to be chosen from ${m} men and ${f} women. In how many ways can this be done?`, ans: v, wrong: near(v, [C(m + f, x + y), C(m, x) + C(f, y)]), why: `C(${m},${x}) × C(${f},${y}) = ${C(m, x)} × ${C(f, y)} = ${v}.` } }],
 [1, "Number system", () => { const a = ri(2, 9), n = ri(10, 99), cyc = []; let d = a % 10; while (!cyc.includes(d)) { cyc.push(d); d = d * a % 10 } const u = cyc[(n - 1) % cyc.length];
  return { q: `What is the unit digit of ${a}^${n} (${a} to the power ${n})?`, ans: u, wrong: near(u, [a % 10, (u + 2) % 10, (u + 5) % 10]).map(x => ((x % 10) + 10) % 10).filter((x, i, s) => x !== u && s.indexOf(x) === i).concat([(u + 1) % 10, (u + 3) % 10, (u + 7) % 10].filter(x => x !== u)).filter((x, i, s) => s.indexOf(x) === i).slice(0, 3), why: `Unit digits of powers of ${a} repeat: ${cyc.join(", ")}. ${n} falls at place ${(n - 1) % cyc.length + 1} of this cycle, so the unit digit is ${u}.` } }],
 [1, "Number system", () => { const d = ri(3, 13), q = ri(20, 900), r = ri(0, d - 1), n = d * q + r;
  return { q: `What is the remainder when ${n} is divided by ${d}?`, ans: r, wrong: near(r, [(r + 1) % d, d - r]), why: `${n} = ${d} × ${q} + ${r}.` } }],
 [1, "Equations", () => { const x = ri(10, 99), y = ri(1, x - 1);
  return { q: `The sum of two numbers is ${x + y} and their difference is ${x - y}. What is the larger number?`, ans: x, wrong: near(x, [y, x + y, (x + y) / 2]), why: `Larger = (sum + difference) ÷ 2 = (${x + y} + ${x - y}) ÷ 2 = ${x}.` } }],
 [2, "Data interpretation", () => { const yrs = [2021, 2022, 2023, 2024, 2025], v = [ri(10, 40) * 20]; for (let i = 1; i < 5; i++) { const g = ch([-10, 5, 10, 20, 25]); v.push(v[i - 1] * (100 + g) / 100) } if (!v.every(Number.isInteger)) return null;
  const i = ri(1, 4), g = (v[i] - v[i - 1]) * 100 / v[i - 1], tbl = yrs.map((y, j) => `${y}: ${v[j]} units`).join("\n");
  return { q: `A factory made these numbers of machines:\n${tbl}\nBy what percent did production change from ${yrs[i - 1]} to ${yrs[i]}?`, ans: `${g > 0 ? "Up " : "Down "}${Math.abs(g)}%`, wrong: [`${g > 0 ? "Down " : "Up "}${Math.abs(g)}%`, `${g > 0 ? "Up " : "Down "}${Math.abs(g) + 5}%`, `${g > 0 ? "Up " : "Down "}${Math.round(Math.abs(v[i] - v[i - 1]) * 100 / v[i])}%`].filter((s, k, a) => s !== `${g > 0 ? "Up " : "Down "}${Math.abs(g)}%` && a.indexOf(s) === k).concat([`Up ${Math.abs(g) + 10}%`]).slice(0, 3), why: `Change = ${v[i]} − ${v[i - 1]} = ${v[i] - v[i - 1]}. Percent = ${v[i] - v[i - 1]} ÷ ${v[i - 1]} × 100 = ${g}%.` } }],
 [2, "Clocks", () => { const h = ri(1, 11), m = ri(0, 29) * 2; let a = Math.abs(30 * h - 5.5 * m); if (a > 180) a = 360 - a;
  return { q: `What is the smaller angle between the hour hand and the minute hand at ${h}:${String(m).padStart(2, "0")}?`, ans: `${a}°`, wrong: near(a, [Math.abs(30 * h - 6 * m) % 360, 360 - a, a + 15]).filter(x => x <= 360).map(x => x + "°"), why: `Angle = |30 × hours − 5.5 × minutes| = |${30 * h} − ${5.5 * m}| = ${Math.abs(30 * h - 5.5 * m)}°${Math.abs(30 * h - 5.5 * m) > 180 ? "; the smaller side is 360 − that = " + a + "°" : ""}.` } }],
 [1, "Calendar", () => { const d = ri(0, 6), n = ri(20, 400), e = (d + n) % 7;
  return { q: `Today is ${DAYS[d]}. What day of the week will it be after ${n} days?`, ans: DAYS[e], wrong: shuf(DAYS.filter(x => x !== DAYS[e])).slice(0, 3), why: `${n} ÷ 7 leaves remainder ${n % 7}. ${DAYS[d]} + ${n % 7} days = ${DAYS[e]}.` } }],
 [1, "Average speed", () => { const [a, b, s] = ch([[40, 60, 48], [30, 60, 40], [60, 90, 72], [20, 30, 24], [10, 15, 12], [36, 45, 40], [30, 70, 42], [40, 10, 16], [60, 40, 48], [45, 90, 60]]);
  return { q: `A man drives to a town at ${a} km/h and comes back by the same road at ${b} km/h. What is his average speed for the whole trip?`, ans: `${s} km/h`, wrong: near(s, [(a + b) / 2, Math.abs(a - b)]).map(x => x + " km/h"), why: `Same distance both ways: average = 2ab ÷ (a + b) = 2 × ${a} × ${b} ÷ ${a + b} = ${s}.` } }],
 [2, "Percentages", () => { const p = ch([35, 40, 45, 42, 38]), T = ri(10, 90) * 100, M = T * (100 - 2 * p) / 100; if (!Number.isInteger(M)) return null;
  return { q: `In an election between two people, one got ${p}% of the votes and lost by ${M} votes. How many votes were cast in all?`, ans: T, wrong: near(T, [M * 100 / p, M * 2, T / 2]).map(Math.round), why: `The gap is ${100 - p}% − ${p}% = ${100 - 2 * p}% of the votes = ${M}. Total = ${M} × 100 ÷ ${100 - 2 * p} = ${T}.` } }],
 [2, "Partnership", () => { const x = ri(2, 9) * 1000, y = ri(2, 9) * 1000, t1 = ri(4, 12), t2 = ri(4, 12), a = x * t1, b = y * t2, g = gcd(a, b), P = ri(2, 20) * ((a + b) / g) * 10, A = P * a / (a + b);
  return { q: `A puts in ${rs(x)} for ${t1} months and B puts in ${rs(y)} for ${t2} months. The profit is ${rs(P)}. What is A's share?`, ans: rs(A), wrong: near(A, [P * x / (x + y), P - A, P / 2]).map(v => rs(Math.round(v))), why: `Share ratio = ${x} × ${t1} : ${y} × ${t2} = ${a / g} : ${b / g}. A gets ${a / g}/${(a + b) / g} of ${P} = ${A}.` } }],
];

// ---------------- Logical reasoning ----------------
function series() {
  const t = ri(0, 7); let s, nx, why;
  if (t === 0) { const a = ri(2, 40), d = ri(3, 15); s = [0, 1, 2, 3, 4].map(i => a + d * i); nx = a + 5 * d; why = `It adds ${d} each time.` }
  else if (t === 1) { const a = ri(1, 5), r = ch([2, 3]); s = [0, 1, 2, 3, 4].map(i => a * r ** i); nx = a * r ** 5; why = `Each number is ${r} times the one before.` }
  else if (t === 2) { const c = ri(-3, 5), b = ri(1, 6); s = [0, 1, 2, 3, 4].map(i => (b + i) ** 2 + c); nx = (b + 5) ** 2 + c; why = `They are squares ${c ? (c > 0 ? "plus " + c : "minus " + (-c)) : ""}: ${b}², ${b + 1}², ... so next is ${b + 5}²${c ? (c > 0 ? " + " + c : " − " + (-c)) : ""}.` }
  else if (t === 3) { const a = ri(1, 20), d = ri(1, 4); s = [a]; let g = d; for (let i = 1; i < 5; i++) { s.push(s[i - 1] + g); g += d } nx = s[4] + g; why = `The gaps grow by ${d}: ${s.slice(1).map((v, i) => v - s[i]).join(", ")}, then ${g}.` }
  else if (t === 4) { const a = ri(1, 6), m = ri(2, 3), c = ri(1, 3); s = [a]; for (let i = 1; i < 5; i++) s.push(s[i - 1] * m + c); nx = s[4] * m + c; why = `Each number × ${m} + ${c}.` }
  else if (t === 5) { const a = ri(1, 5), b = ri(1, 5); s = [a, b]; for (let i = 2; i < 5; i++) s.push(s[i - 1] + s[i - 2]); nx = s[4] + s[3]; why = `Each number is the sum of the two before it.` }
  else if (t === 6) { const b = ri(1, 4); s = [0, 1, 2, 3, 4].map(i => (b + i) ** 3); nx = (b + 5) ** 3; why = `They are cubes: ${b}³, ${b + 1}³, ... next is ${b + 5}³.` }
  else { const a = ri(10, 50), p = ri(4, 9), m = ri(1, 3); s = [a]; for (let i = 1; i < 5; i++) s.push(s[i - 1] + (i % 2 ? p : -m)); nx = s[4] + p; why = `It goes +${p}, −${m}, +${p}, −${m}, so next is +${p}.` }
  return { q: `What comes next in the series?\n${s.join(", ")}, ?`, ans: nx, wrong: near(nx, [nx + 1, s[4] + (s[4] - s[3]), nx - 2]), why };
}
const L = i => String.fromCharCode(65 + i);
const code = (w, k) => [...w].map(c => L(((c.charCodeAt(0) - 65 + k) % 26 + 26) % 26)).join("");
const REL = [
 g => { const A = ch(MALE), B = ch(FEMALE), Cc = ch(MALE.filter(x => x !== A)); return [`${A} is the brother of ${B}. ${B} is the daughter of ${Cc}. How is ${A} related to ${Cc}?`, "Son", ["Brother", "Nephew", "Father"]] },
 g => { const A = ch(FEMALE); return [`Pointing to a man, ${A} says, "His mother is the only daughter of my mother." How is the man related to ${A}?`, "Son", ["Brother", "Nephew", "Husband"]] },
 g => { const A = ch(FEMALE), B = ch(MALE), Cc = ch(MALE.filter(x => x !== B)); return [`${A} is the mother of ${B}. ${Cc} is the father of ${A}. How is ${Cc} related to ${B}?`, "Grandfather", ["Father", "Uncle", "Brother"]] },
 g => { const A = ch(MALE), B = ch(MALE.filter(x => x !== A)); return [`${A}'s father is ${B}'s brother. How is ${B} related to ${A}?`, "Uncle", ["Father", "Brother", "Cousin"]] },
 g => { const A = ch(FEMALE), B = ch(MALE), Cc = ch(FEMALE.filter(x => x !== A)); return [`${A} is the wife of ${B}. ${Cc} is ${B}'s sister. How is ${Cc} related to ${A}?`, "Sister-in-law", ["Sister", "Cousin", "Mother-in-law"]] },
 g => { const A = ch(MALE), B = ch(MALE.filter(x => x !== A)), Cc = ch(MALE.filter(x => x !== A && x !== B)), D = ch(FEMALE); return [`${A} is the son of ${B}. ${B} is the son of ${Cc}. ${Cc} is the husband of ${D}. How is ${D} related to ${A}?`, "Grandmother", ["Mother", "Aunt", "Sister"]] },
 g => { const A = ch(MALE); return [`Introducing a woman, ${A} said, "She is the wife of the only son of my father." How is the woman related to ${A}?`, "Wife", ["Sister", "Sister-in-law", "Mother"]] },
 g => { const A = ch(MALE), B = ch(MALE.filter(x => x !== A)), Cc = ch(MALE.filter(x => x !== A && x !== B)), D = ch(FEMALE); return [`${A} and ${B} are brothers. ${Cc} is ${A}'s son. ${D} is ${B}'s daughter. How is ${Cc} related to ${D}?`, "Cousin", ["Brother", "Uncle", "Nephew"]] },
 g => { const A = ch(FEMALE), B = ch(MALE), Cc = ch(FEMALE.filter(x => x !== A)), D = ch(MALE.filter(x => x !== B)); return [`${A} is ${B}'s sister. ${Cc} is ${B}'s mother. ${D} is ${Cc}'s father. How is ${A} related to ${D}?`, "Granddaughter", ["Daughter", "Niece", "Sister"]] },
 g => { const A = ch(MALE), B = ch(MALE.filter(x => x !== A)); return [`${A}'s mother's only brother is ${B}. How is ${B} related to ${A}?`, "Maternal uncle", ["Father", "Cousin", "Paternal uncle"]] },
 g => { const A = ch(MALE), B = ch(MALE.filter(x => x !== A)), Cc = ch(FEMALE); return [`${A} is the father of ${B}. ${B} is the father of ${Cc}. How is ${A} related to ${Cc}?`, "Grandfather", ["Father", "Uncle", "Great-grandfather"]] },
 g => { const A = ch(FEMALE), B = ch(FEMALE.filter(x => x !== A)); return [`${A} is the daughter of ${B}'s only brother. How is ${A} related to ${B}?`, "Niece", ["Daughter", "Sister", "Cousin"]] },
];
const SYLL = [
 ["All {A} are {B}. All {B} are {C}.", "All {A} are {C}.", "Some {C} are {A}.", "Both I and II follow"],
 ["All {A} are {B}. Some {B} are {C}.", "Some {A} are {C}.", "Some {C} are {B}.", "Only II follows"],
 ["No {A} are {B}. All {C} are {B}.", "No {C} are {A}.", "Some {A} are {C}.", "Only I follows"],
 ["Some {A} are {B}. No {B} are {C}.", "Some {A} are not {C}.", "No {A} are {C}.", "Only I follows"],
 ["All {A} are {B}. No {B} are {C}.", "No {A} are {C}.", "Some {C} are {A}.", "Only I follows"],
 ["Some {A} are {B}. Some {B} are {C}.", "Some {A} are {C}.", "No {A} are {C}.", "Either I or II follows"],
 ["All {A} are {B}. All {A} are {C}.", "Some {B} are {C}.", "All {B} are {C}.", "Only I follows"],
 ["No {A} are {B}. No {B} are {C}.", "No {A} are {C}.", "Some {A} are {C}.", "Either I or II follows"],
 ["Some {A} are {B}. All {B} are {C}.", "Some {A} are {C}.", "All {C} are {A}.", "Only I follows"],
 ["All {A} are {B}. Some {C} are not {B}.", "Some {C} are not {A}.", "All {A} are {C}.", "Only I follows"],
];
const SYO = ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows", "Either I or II follows"];
const REASON = [
 [1, "Number series", series], [1, "Number series", series],
 [1, "Letter series", () => { const st = ri(0, 8), k = ri(2, 4), s = [0, 1, 2, 3].map(i => L(st + k * i)); if (st + k * 4 > 25) return null; const a = L(st + k * 4);
  return { q: `What comes next?\n${s.join(", ")}, ?`, ans: a, wrong: near(st + k * 4, [st + k * 4 + 1, st + k * 4 - 1, st + k * 5]).filter(x => x >= 0 && x <= 25).map(L), why: `Each letter moves ${k} places forward in the alphabet.` } }],
 [1, "Letter series", () => { const st = ri(0, 7), s = [0, 1, 2].map(i => L(st + i) + L(25 - st - i)), a = L(st + 3) + L(22 - st);
  return { q: `What comes next?\n${s.join(", ")}, ?`, ans: a, wrong: [L(st + 3) + L(21 - st), L(st + 4) + L(22 - st), L(22 - st) + L(st + 3)], why: `The first letter moves forward one step; the second moves back one step from Z.` } }],
 [1, "Coding-decoding", () => { const ws = shuf(["CAT", "DOG", "SUN", "PEN", "BOOK", "TREE", "MILK", "RAIN", "FISH", "LAMP", "DESK", "KING", "ROSE", "GOLD"]), k = ch([1, 2, 3, 4, -1, -2]), a = code(ws[1], k);
  return { q: `If ${ws[0]} is written as ${code(ws[0], k)} in a code, how is ${ws[1]} written?`, ans: a, wrong: [code(ws[1], k + 1), code(ws[1], -k), [...code(ws[1], k)].reverse().join("")].filter(x => x !== a), why: `Each letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? "s" : ""} ${k > 0 ? "forward" : "back"} in the alphabet.` } }],
 [1, "Coding-decoding", () => { const w = ch(["CODE", "BEST", "GAME", "HELP", "NOTE", "PLAY", "WORK", "TIME", "BLUE", "MIND", "JUMP", "FAIR"]), v = [...w].reduce((s, c) => s + c.charCodeAt(0) - 64, 0);
  return { q: `If A = 1, B = 2, C = 3 and so on, what is the value of ${w} (add the values of its letters)?`, ans: v, wrong: near(v, [v + 1, v - 2, v + 4]), why: `${[...w].map(c => c + " = " + (c.charCodeAt(0) - 64)).join(", ")}. Total = ${v}.` } }],
 [1, "Directions", () => { const [dx, dy, h] = ch([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [9, 12, 15], [12, 9, 15]]), y2 = ri(2, 12), y1 = y2 + dy, east = ri(0, 1), n = ch(MALE.concat(FEMALE));
  const dir = ri(0, 1);
  return dir ? { q: `${n} walks ${y1} km North, turns ${east ? "right" : "left"} and walks ${dx} km, then turns ${east ? "right" : "left"} again and walks ${y2} km. In which direction is ${n} from the starting point?`, ans: east ? "North-East" : "North-West", wrong: east ? ["North-West", "South-East", "East"] : ["North-East", "South-West", "West"], why: `Net: ${dy} km North and ${dx} km ${east ? "East" : "West"}, so ${east ? "North-East" : "North-West"}.` }
   : { q: `${n} walks ${y1} km North, turns ${east ? "right" : "left"} and walks ${dx} km, then turns ${east ? "right" : "left"} again and walks ${y2} km. How far is ${n} from the starting point?`, ans: `${h} km`, wrong: near(h, [y1 + dx + y2, dx + dy, h + 2]).map(x => x + " km"), why: `Net: ${dy} km North and ${dx} km sideways. Distance = √(${dy}² + ${dx}²) = ${h} km.` } }],
 [1, "Blood relations", () => { const [q, a, w] = ch(REL)(); return { q, ans: a, wrong: w, why: `Draw a small family tree from the sentences and read off the relation. Answer: ${a}.` } }],
 [1, "Odd one out", () => { const t = ri(0, 3); let good, bad, rule;
  if (t === 0) { good = shuf([16, 25, 36, 49, 64, 81, 100, 121, 144, 169]).slice(0, 3); bad = ch([18, 27, 50, 63, 80, 99, 120, 140]); rule = "perfect squares" }
  else if (t === 1) { good = shuf([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53]).slice(0, 3); bad = ch([21, 27, 33, 39, 49, 51, 57, 91]); rule = "prime numbers" }
  else if (t === 2) { const m = ri(6, 9); good = shuf([2, 3, 4, 5, 6, 7, 8, 9, 11, 12].map(x => x * m)).slice(0, 3); do { bad = ri(15, 99) } while (bad % m === 0); rule = `multiples of ${m}` }
  else { good = shuf([8, 27, 64, 125, 216, 343]).slice(0, 3); bad = ch([36, 81, 100, 144, 196]); rule = "cubes" }
  return { q: `Which number is the odd one out?\n${shuf(good.concat([bad])).join(", ")}`, ans: bad, wrong: good, why: `The others are ${rule}; ${bad} is not.` } }],
 [1, "Analogy", () => { const f = ch([[x => x * x, "squared"], [x => x * x * x, "cubed"], [x => x * x + 1, "squared plus 1"], [x => 2 * x + 1, "doubled plus 1"], [x => x * (x + 1), "times the next number"], [x => 3 * x, "times 3"]]), xs = shuf([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), [a, c, b] = xs, v = f[0](b);
  return { q: `${a} : ${f[0](a)} and ${c} : ${f[0](c)}. In the same way, ${b} : ?`, ans: v, wrong: near(v, [v + 1, b * b === v ? b * b * b : b * b, v - 2]), why: `In both pairs the second number is the first ${f[1]}. So ${b} gives ${v}.` } }],
 [1, "Ranking", () => { const a = ri(5, 25), b = ri(5, 25), n = ch(MALE.concat(FEMALE));
  return { q: `In a class, ${n} is ${th(a)} from the top and ${th(b)} from the bottom. How many students are in the class?`, ans: a + b - 1, wrong: near(a + b - 1, [a + b, a + b + 1, a + b - 2]), why: `Total = ${a} + ${b} − 1 = ${a + b - 1} (${n} is counted twice).` } }],
 [1, "Syllogism", () => { const [p, c1, c2, a] = ch(SYLL), [A, B, Cc] = shuf(ch(NOUNS)).slice(0, 3), f = s => s.replace(/\{A\}/g, A).replace(/\{B\}/g, B).replace(/\{C\}/g, Cc);
  return { q: `Statements: ${f(p)}\nConclusions: I. ${f(c1)} II. ${f(c2)}\nWhich conclusion follows?`, ans: a, wrong: shuf(SYO.filter(x => x !== a)).slice(0, 3), why: a === "Either I or II follows" ? "I and II cannot both be false and cannot both be true here, so one of them must follow." : `Draw circles (Venn diagram) for the statements. Answer: ${a}.` } }],
 [1, "Alphabet", () => { const m = ri(3, 15), k = ri(2, 9); if (m + k > 26) return null; const a = L(m + k - 1);
  return { q: `Which letter is ${k} places to the right of the ${th(m)} letter of the English alphabet (counting from A)?`, ans: a, wrong: [L(m + k - 2), L(m + k), L(Math.abs(m - k - 1))].filter((x, i, s) => x !== a && s.indexOf(x) === i), why: `The ${th(m)} letter is ${L(m - 1)}; ${k} more gives the ${th(m + k)} letter, ${a}.` } }],
 [2, "Mirror images", () => { const h = ri(1, 11), m = ri(1, 11) * 5, t = (720 - (h * 60 + m)) % 720, H = Math.floor(t / 60) || 12, M = t % 60, f = (a, b) => `${a}:${String(b).padStart(2, "0")}`;
  return { q: `A clock shows ${f(h, m)}. What time does it show in a mirror?`, ans: f(H, M), wrong: [f(12 - h || 12, m), f(H, (M + 30) % 60), f(m / 5 || 12, h * 5 % 60)].filter((x, i, s) => x !== f(H, M) && s.indexOf(x) === i).concat([f(H % 12 + 1, M)]).slice(0, 3), why: `Mirror time = 11:60 − ${f(h, m)} = ${f(H, M)}.` } }],
 [2, "Seating", () => { const p = shuf(["A", "B", "C", "D", "E"]), cl = [`${p[0]} sits at the left end.`]; for (let i = 1; i < 4; i++) cl.push(`${p[i]} sits just to the right of ${p[i - 1]}.`); cl.push(`${p[4]} sits at the right end.`);
  const ask = ri(0, 1);
  return ask ? { q: `Five friends sit in a row facing north.\n${shuf(cl).join(" ")}\nWho sits in the middle?`, ans: p[2], wrong: [p[1], p[3], p[0]], why: `The order from left is ${p.join(", ")}. The middle seat is ${p[2]}.` }
   : { q: `Five friends sit in a row facing north.\n${shuf(cl).join(" ")}\nWho sits second from the right?`, ans: p[3], wrong: [p[1], p[2], p[4]], why: `The order from left is ${p.join(", ")}. Second from the right is ${p[3]}.` } }],
 [2, "Calendar", () => { const MS = [["February", 31], ["March", 59], ["April", 90], ["May", 120], ["June", 151], ["July", 181], ["August", 212]], [mn, off] = ch(MS), d = ri(0, 6), e = (d + off) % 7;
  return { q: `In a year that is not a leap year, 1 January is a ${DAYS[d]}. What day is 1 ${mn}?`, ans: DAYS[e], wrong: [DAYS[(e + 1) % 7], DAYS[(e + 6) % 7], DAYS[(d + off % 7 + 3) % 7]].filter((x, i, s) => x !== DAYS[e] && s.indexOf(x) === i).concat([DAYS[(e + 2) % 7]]).slice(0, 3), why: `From 1 January to 1 ${mn} is ${off} days. ${off} ÷ 7 leaves ${off % 7}, so move ${off % 7} day${off % 7 === 1 ? "" : "s"} on from ${DAYS[d]}: ${DAYS[e]}.` } }],
 [2, "Counting", () => { const a = ri(2, 7); let b; do { b = ri(3, 11) } while (b === a || b % a === 0 || a % b === 0); const N = ri(5, 30) * 10, l = a * b / gcd(a, b), v = Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / l);
  return { q: `How many numbers from 1 to ${N} can be divided exactly by ${a} or by ${b}?`, ans: v, wrong: near(v, [Math.floor(N / a) + Math.floor(N / b), v + Math.floor(N / l) + 1, Math.floor(N / l)]), why: `${Math.floor(N / a)} multiples of ${a} + ${Math.floor(N / b)} of ${b} − ${Math.floor(N / l)} of both (${l}) = ${v}.` } }],
];

// ---------------- Code output (C, pseudocode or Python) ----------------
const S = (st, c, p, py) => st === "pseudo" ? p : st === "py" && py ? py : c;
const PSEUDO = [
 st => { const a = ri(1, 5), b = ri(12, 30), m = ri(2, 5), r = ri(0, m - 1); let s = 0; for (let i = a; i <= b; i++) if (i % m === r) s += i;
  return { code: S(st, `int s = 0;\nfor (int i = ${a}; i <= ${b}; i++) {\n    if (i % ${m} == ${r})\n        s = s + i;\n}\nprintf("%d", s);`, `Integer s = 0\nfor (each i from ${a} to ${b})\n    if (i mod ${m} = ${r})\n        s = s + i\n    end if\nend for\nPrint s`, `s = 0\nfor i in range(${a}, ${b + 1}):\n    if i % ${m} == ${r}:\n        s = s + i\nprint(s)`), ans: s, wrong: near(s, [s + b, s - a]), why: `It adds the numbers from ${a} to ${b} that leave remainder ${r} when divided by ${m}: total ${s}.` } },
 st => { const n = ri(4, 12), up = ri(0, 1), c = up ? n * (n + 1) / 2 : n * (n - 1) / 2;
  return { code: S(st, `int count = 0;\nfor (int i = 1; i <= ${n}; i++)\n    for (int j = ${up ? "i" : "i + 1"}; j <= ${n}; j++)\n        count++;\nprintf("%d", count);`, `Integer count = 0\nfor (each i from 1 to ${n})\n    for (each j from ${up ? "i" : "i + 1"} to ${n})\n        count = count + 1\n    end for\nend for\nPrint count`), ans: c, wrong: near(c, [n * n, up ? n * (n - 1) / 2 : n * (n + 1) / 2]), why: `For each i the inner loop runs ${up ? "n − i + 1" : "n − i"} times. Total = ${c}.` } },
 st => { let n; do { n = ri(102, 9876) } while (n % 10 === 0); const rev = +String(n).split("").reverse().join(""), sum = String(n).split("").reduce((s, d) => s + +d, 0), askR = ri(0, 1);
  return askR ? { code: S(st, `int n = ${n}, r = 0;\nwhile (n > 0) {\n    r = r * 10 + n % 10;\n    n = n / 10;\n}\nprintf("%d", r);`, `Integer n = ${n}, r = 0\nwhile (n > 0)\n    r = r * 10 + (n mod 10)\n    n = n / 10   (whole-number division)\nend while\nPrint r`), ans: rev, wrong: near(rev, [n, sum, Math.floor(rev / 10)]), why: `The loop takes the last digit each time and builds the number backwards: ${rev}.` }
   : { code: S(st, `int n = ${n}, s = 0;\nwhile (n != 0) {\n    s += n % 10;\n    n /= 10;\n}\nprintf("%d", s);`, `Integer n = ${n}, s = 0\nwhile (n is not 0)\n    s = s + (n mod 10)\n    n = n / 10   (whole-number division)\nend while\nPrint s`), ans: sum, wrong: near(sum, [String(n).length, sum + 1, n % 10]), why: `It adds the digits: ${String(n).split("").join(" + ")} = ${sum}.` } },
 st => { const x = ri(20, 99), y = ri(3, 9), a = x % y, b = Math.floor(x / y), r = a * b + y;
  return { code: S(st, `int x = ${x}, y = ${y};\nint a = x % y;\nint b = x / y;\nprintf("%d", a * b + y);`, `Integer x = ${x}, y = ${y}\nInteger a = x mod y\nInteger b = x / y   (whole-number division)\nPrint a * b + y`, `x, y = ${x}, ${y}\na = x % y\nb = x // y\nprint(a * b + y)`), ans: r, wrong: near(r, [Math.round(x / y * a) + y, a + b + y, a * b]), why: `a = ${x} mod ${y} = ${a}; b = ${x} ÷ ${y} (whole part) = ${b}; a × b + y = ${r}.` } },
 st => { const a = ri(2, 30), b = ri(2, 30), d = ri(1, 9);
  return { code: S(st, `int a = ${a}, b = ${b};\na = a + b;\nb = a - b;\na = a - b;\nprintf("%d %d", a + ${d}, b);`, `Integer a = ${a}, b = ${b}\na = a + b\nb = a - b\na = a - b\nPrint a + ${d}, b`), ans: `${b + d} ${a}`, wrong: [`${a + d} ${b}`, `${b} ${a + d}`, `${a + b + d} ${a}`], why: `These three lines swap a and b. Now a = ${b}, b = ${a}. Output: ${b + d} ${a}.` } },
 st => { const x = ri(2, 15);
  return { code: S(st, `int x = ${x};\nint y = x++;\nint z = ++x;\nprintf("%d", x + y + z);`, `Integer x = ${x}\nInteger y = x, then x = x + 1\nx = x + 1, then Integer z = x\nPrint x + y + z`), ans: 3 * x + 4, wrong: near(3 * x + 4, [3 * x + 3, 3 * x + 2, 3 * x + 5]), why: `y gets ${x} (then x becomes ${x + 1}); x becomes ${x + 2} and z gets ${x + 2}. Sum = ${x + 2} + ${x} + ${x + 2} = ${3 * x + 4}.` } },
 st => { const a = ri(5, 31), b = ri(5, 31), op = ch(["&", "|", "^"]), k = ri(1, 3), v = op === "&" ? a & b : op === "|" ? a | b : a ^ b, r = v << k;
  return { code: S(st, `int a = ${a}, b = ${b};\nint c = (a ${op} b) << ${k};\nprintf("%d", c);`, `Integer a = ${a}, b = ${b}\nInteger c = (a ${op === "&" ? "bitwise AND" : op === "|" ? "bitwise OR" : "bitwise XOR"} b), then shift left by ${k}\nPrint c`, `a, b = ${a}, ${b}\nc = (a ${op} b) << ${k}\nprint(c)`), ans: r, wrong: near(r, [v, (op === "&" ? a | b : a & b) << k, v * k]), why: `${a} = ${a.toString(2)}, ${b} = ${b.toString(2)}. a ${op} b = ${v.toString(2)} = ${v}. Shift left by ${k} (× ${2 ** k}) = ${r}.` } },
 st => { const t = ri(0, 2);
  if (t === 0) { const n = ri(123, 98765), r = String(n).split("").reduce((s, d) => s + +d, 0); return { code: S(st, `int f(int n) {\n    if (n == 0) return 0;\n    return n % 10 + f(n / 10);\n}\n// main\nprintf("%d", f(${n}));`, `Function f(Integer n)\n    if (n = 0) return 0\n    return (n mod 10) + f(n / 10)\nEnd function\nPrint f(${n})`, `def f(n):\n    if n == 0:\n        return 0\n    return n % 10 + f(n // 10)\nprint(f(${n}))`), ans: r, wrong: near(r, [String(n).length, r - n % 10, r + 1]), why: `f adds the digits of n: ${r}.` } }
  if (t === 1) { const n = ri(5, 12), fb = [0, 1]; for (let i = 2; i <= n; i++) fb.push(fb[i - 1] + fb[i - 2]); return { code: S(st, `int f(int n) {\n    if (n <= 1) return n;\n    return f(n - 1) + f(n - 2);\n}\n// main\nprintf("%d", f(${n}));`, `Function f(Integer n)\n    if (n <= 1) return n\n    return f(n - 1) + f(n - 2)\nEnd function\nPrint f(${n})`), ans: fb[n], wrong: near(fb[n], [fb[n - 1], fb[n + 1 > n ? n - 2 : 0] + fb[n], fb[n] + 1]), why: `f gives Fibonacci numbers: 0, 1, 1, 2, 3, 5, ... f(${n}) = ${fb[n]}.` } }
  const a = ri(2, 4), b = ri(3, 6), p = a ** b; return { code: S(st, `int p(int a, int b) {\n    if (b == 0) return 1;\n    return a * p(a, b - 1);\n}\n// main\nprintf("%d", p(${a}, ${b}));`, `Function p(Integer a, Integer b)\n    if (b = 0) return 1\n    return a * p(a, b - 1)\nEnd function\nPrint p(${a}, ${b})`), ans: p, wrong: near(p, [a * b, a ** (b - 1), b ** a]), why: `p(a, b) multiplies a by itself b times: ${a}^${b} = ${p}.` } },
 st => { const arr = [0, 0, 0, 0, 0].map(() => ri(1, 9)), pre = arr.slice(); for (let i = 1; i < 5; i++) pre[i] += pre[i - 1]; const k = ri(2, 4);
  return { code: S(st, `int a[5] = {${arr.join(", ")}};\nfor (int i = 1; i < 5; i++)\n    a[i] = a[i] + a[i - 1];\nprintf("%d", a[${k}]);`, `Integer array a = [${arr.join(", ")}]   (positions 0 to 4)\nfor (each i from 1 to 4)\n    a[i] = a[i] + a[i - 1]\nend for\nPrint a[${k}]`, `a = [${arr.join(", ")}]\nfor i in range(1, 5):\n    a[i] = a[i] + a[i - 1]\nprint(a[${k}])`), ans: pre[k], wrong: near(pre[k], [arr[k] + arr[k - 1], pre[k - 1], pre[k] + arr[k]]), why: `Each place becomes the running total: ${pre.join(", ")}. a[${k}] = ${pre[k]}.` } },
 st => { const x = ri(1, 4), brk = [ri(0, 1), ri(0, 1), ri(0, 1), 1], add = [ri(1, 9), ri(1, 9), ri(1, 9), ri(1, 9)]; let c = 0; for (let i = x - 1; i < 4; i++) { c += add[i]; if (brk[i]) break }
  const cs = add.map((v, i) => `    case ${i + 1}: c += ${v};${brk[i] ? " break;" : ""}`).join("\n");
  return { code: `int x = ${x}, c = 0;\nswitch (x) {\n${cs}\n}\nprintf("%d", c);`, ans: c, wrong: near(c, [add[x - 1], add.reduce((s, v) => s + v, 0), c + 1]), why: `It starts at case ${x} and keeps going until a break (fall-through): c = ${c}.` } },
 st => { let a = ri(12, 120), b = ri(12, 120); const g = gcd(a, b);
  return { code: S(st, `int a = ${a}, b = ${b};\nwhile (b != 0) {\n    int t = b;\n    b = a % b;\n    a = t;\n}\nprintf("%d", a);`, `Integer a = ${a}, b = ${b}\nwhile (b is not 0)\n    Integer t = b\n    b = a mod b\n    a = t\nend while\nPrint a`), ans: g, wrong: near(g, [a * b / g, g * 2, Math.abs(a - b)]), why: `This is Euclid's method for the HCF (GCD): HCF(${a}, ${b}) = ${g}.` } },
 st => { const k = ri(1, 20), c = L(k);
  return { code: `char c = 'A' + ${k};\nprintf("%c", c);`, ans: c, wrong: [L(k - 1), L(k + 1), String(65 + k)], why: `'A' is 65. 65 + ${k} = ${65 + k}, which is the letter ${c}.` } },
 st => { const k = ri(6, 20), m = ri(2, 4); let s = 0, last = 0; for (let i = 1; i <= 100; i++) { if (i > k) break; if (i % m === 0) continue; s += i; last = i }
  return { code: S(st, `int s = 0;\nfor (int i = 1; i <= 100; i++) {\n    if (i > ${k}) break;\n    if (i % ${m} == 0) continue;\n    s += i;\n}\nprintf("%d", s);`, `Integer s = 0\nfor (each i from 1 to 100)\n    if (i > ${k}) stop the loop\n    if (i mod ${m} = 0) skip to the next i\n    s = s + i\nend for\nPrint s`, `s = 0\nfor i in range(1, 101):\n    if i > ${k}:\n        break\n    if i % ${m} == 0:\n        continue\n    s += i\nprint(s)`), ans: s, wrong: near(s, [k * (k + 1) / 2, s + k, s - last]), why: `It adds 1 to ${k} but skips multiples of ${m}: ${s}.` } },
 st => { const x = ri(5, 50);
  return { code: S(st, `int x = ${x};\ndo {\n    x = x + 3;\n} while (x < ${Math.max(1, x - ri(1, 4))});\nprintf("%d", x);`, `Integer x = ${x}\nrepeat\n    x = x + 3\nuntil (x >= ${Math.max(1, x - 2)})\nPrint x`), ans: x + 3, wrong: near(x + 3, [x, x + 6, x - 3]), why: `A do-while loop always runs once. x becomes ${x + 3}; the condition is then false, so it stops.` } },
 st => { const v = ri(5, 40), k = ri(1, 9), ref = ri(0, 1);
  return { code: `void f(int ${ref ? "*p" : "p"}) {\n    ${ref ? "*p = *p" : "p = p"} + ${k};\n}\nint main() {\n    int x = ${v};\n    f(${ref ? "&x" : "x"});\n    printf("%d", x);\n}`, ans: ref ? v + k : v, wrong: near(ref ? v + k : v, [ref ? v : v + k, v * k, k]), why: ref ? `f gets the address of x and changes x itself: ${v} + ${k} = ${v + k}.` : `f gets a copy of x. Changing the copy does not change x, so x stays ${v}.` } },
 st => { const m = [0, 1, 2].map(() => [0, 1, 2].map(() => ri(1, 9))), d = ri(0, 1), s = d ? m[0][2] + m[1][1] + m[2][0] : m[0][0] + m[1][1] + m[2][2];
  return { code: S(st, `int m[3][3] = {{${m[0].join(", ")}}, {${m[1].join(", ")}}, {${m[2].join(", ")}}};\nint s = 0;\nfor (int i = 0; i < 3; i++)\n    s += m[i][${d ? "2 - i" : "i"}];\nprintf("%d", s);`, `Integer grid m (3 rows, 3 columns, from 0):\n${m.map(r => "  " + r.join("  ")).join("\n")}\nInteger s = 0\nfor (each i from 0 to 2)\n    s = s + m[i][${d ? "2 - i" : "i"}]\nend for\nPrint s`), ans: s, wrong: near(s, [d ? m[0][0] + m[1][1] + m[2][2] : m[0][2] + m[1][1] + m[2][0], m[0].reduce((a, b) => a + b, 0), s + 1]), why: `It adds the ${d ? "other diagonal (top-right to bottom-left)" : "main diagonal"}: ${s}.` } },
 st => { const a = ri(1, 50), b = ri(1, 50), c = ri(1, 50), mx = Math.max(a, b, c), mn = Math.min(a, b, c), askMax = ri(0, 1);
  return { code: S(st, `int a = ${a}, b = ${b}, c = ${c};\nint m = (a ${askMax ? ">" : "<"} b) ? a : b;\nm = (m ${askMax ? ">" : "<"} c) ? m : c;\nprintf("%d", m);`, `Integer a = ${a}, b = ${b}, c = ${c}\nInteger m = a if a ${askMax ? ">" : "<"} b, else b\nm = m if m ${askMax ? ">" : "<"} c, else c\nPrint m`, `a, b, c = ${a}, ${b}, ${c}\nm = a if a ${askMax ? ">" : "<"} b else b\nm = m if m ${askMax ? ">" : "<"} c else c\nprint(m)`), ans: askMax ? mx : mn, wrong: near(askMax ? mx : mn, [askMax ? mn : mx, a + b + c - mx - mn, c]), why: `It keeps the ${askMax ? "larger" : "smaller"} each time, so it prints the ${askMax ? "largest" : "smallest"}: ${askMax ? mx : mn}.` } },
 st => { const w = ch(["placement", "interview", "education", "algorithm", "computer", "variable", "function", "keyboard", "database", "operating"]), v = [...w].filter(c => "aeiou".includes(c)).length;
  return { code: S(st, `char s[] = "${w}";\nint v = 0;\nfor (int i = 0; s[i] != '\\0'; i++)\n    if (s[i]=='a' || s[i]=='e' || s[i]=='i' || s[i]=='o' || s[i]=='u')\n        v++;\nprintf("%d", v);`, `String s = "${w}"\nInteger v = 0\nfor (each letter ch in s)\n    if (ch is a, e, i, o or u) v = v + 1\nend for\nPrint v`, `s = "${w}"\nv = 0\nfor ch in s:\n    if ch in "aeiou":\n        v += 1\nprint(v)`), ans: v, wrong: near(v, [w.length - v, w.length, v + 1]), why: `It counts vowels in "${w}": ${v}.` } },
];

// ---------------- Computer science calculations ----------------
function bst(keys) { const r = { k: keys[0], l: null, r: null }; keys.slice(1).forEach(k => { let n = r; for (;;) { if (k < n.k) { if (!n.l) { n.l = { k, l: null, r: null }; break } n = n.l } else { if (!n.r) { n.r = { k, l: null, r: null }; break } n = n.r } } }); return r }
const ord = (n, t) => !n ? [] : t === "pre" ? [n.k, ...ord(n.l, t), ...ord(n.r, t)] : t === "in" ? [...ord(n.l, t), n.k, ...ord(n.r, t)] : [...ord(n.l, t), ...ord(n.r, t), n.k];
const TECH = [
 [1, "Number systems", () => { const n = ri(5, 255), b = n.toString(2); return { q: `What is ${n} in binary?`, ans: b, wrong: [(n + 1).toString(2), (n ^ 1 ? n ^ 2 : n + 2).toString(2), b.split("").reverse().join("") === b ? (n + 3).toString(2) : b.split("").reverse().join("")].filter((x, i, s) => x !== b && s.indexOf(x) === i).concat([(n - 1).toString(2)]).slice(0, 3), why: `Divide by 2 and read the remainders bottom-up: ${b}.` } }],
 [1, "Number systems", () => { const n = ri(5, 255), b = n.toString(2); return { q: `What is the binary number ${b} in decimal?`, ans: n, wrong: near(n, [n + 1, n * 2, parseInt(b.split("").reverse().join(""), 2)]), why: `Add the place values (1, 2, 4, 8, ...) where there is a 1: ${n}.` } }],
 [1, "Number systems", () => { const n = ri(16, 255), h = n.toString(16).toUpperCase(); return { q: `What is ${n} in hexadecimal?`, ans: h, wrong: [(n + 1).toString(16).toUpperCase(), (n + 16).toString(16).toUpperCase(), String(n % 100)].filter(x => x !== h), why: `${n} = ${Math.floor(n / 16)} × 16 + ${n % 16}, which is ${h} in hex.` } }],
 [1, "Number systems", () => { const n = ri(1, 100), b = ((256 - n) & 255).toString(2).padStart(8, "0"); return { q: `What is −${n} in 8-bit two's complement?`, ans: b, wrong: [n.toString(2).padStart(8, "0"), ((~n) & 255).toString(2).padStart(8, "0"), "1" + n.toString(2).padStart(7, "0")].filter(x => x !== b), why: `Write ${n} in 8 bits, flip every bit, then add 1: ${b}.` } }],
 [1, "Networks", () => { const p = ri(23, 30), h = 2 ** (32 - p) - 2; return { q: `How many usable host addresses are there in a /${p} IPv4 network?`, ans: h, wrong: near(h, [h + 2, 2 ** (32 - p - 1), h * 2]), why: `2^(32 − ${p}) = ${h + 2} addresses, minus 2 (network and broadcast) = ${h}.` } }],
 [1, "Networks", () => { const o = ri(1, 223), cl = o < 128 ? "Class A" : o < 192 ? "Class B" : "Class C"; if (o === 127) return null; return { q: `An IPv4 address starts with ${o} (for example ${o}.${ri(0, 255)}.${ri(0, 255)}.${ri(1, 254)}). Which class is it?`, ans: cl, wrong: ["Class A", "Class B", "Class C", "Class D"].filter(x => x !== cl), why: `1–126 is Class A, 128–191 is Class B, 192–223 is Class C.` } }],
 [1, "Graphs", () => { const n = ri(4, 20), e = n * (n - 1) / 2; return { q: `How many edges does a complete graph with ${n} vertices have?`, ans: e, wrong: near(e, [n * (n - 1), n - 1, n * n]), why: `Every pair is joined: n(n − 1)/2 = ${n} × ${n - 1} ÷ 2 = ${e}.` } }],
 [1, "Trees", () => { const h = ri(3, 10), m = 2 ** h - 1; return { q: `What is the largest number of nodes in a binary tree with ${h} levels?`, ans: m, wrong: near(m, [2 ** h, 2 ** (h - 1), h * 2]), why: `Level k has up to 2^(k−1) nodes. Total = 2^${h} − 1 = ${m}.` } }],
 [1, "Stacks", () => { const st = [], ops = []; let v = ri(1, 9); for (let i = 0; i < 7; i++) { if (st.length && ri(0, 2) === 0) { st.pop(); ops.push("pop") } else { v += ri(1, 5); st.push(v); ops.push(`push ${v}`) } } if (!st.length) return null; const t = st[st.length - 1];
  return { q: `Start with an empty stack and do: ${ops.join(", ")}. What is on top now?`, ans: t, wrong: near(t, [st[0], v, st.length > 1 ? st[st.length - 2] : t + 1]), why: `Stack from bottom to top: ${st.join(", ")}. Top = ${t}.` } }],
 [1, "Queues", () => { const q = [], ops = []; let v = ri(1, 9); for (let i = 0; i < 7; i++) { if (q.length && ri(0, 2) === 0) { q.shift(); ops.push("dequeue") } else { v += ri(1, 5); q.push(v); ops.push(`enqueue ${v}`) } } if (!q.length) return null; const f = q[0];
  return { q: `Start with an empty queue and do: ${ops.join(", ")}. Which item is at the front?`, ans: f, wrong: near(f, [q[q.length - 1], v, q.length > 1 ? q[1] : f + 1]), why: `Queue from front to back: ${q.join(", ")}. Front = ${f}.` } }],
 [2, "Trees", () => { const keys = shuf([...new Set([0, 0, 0, 0, 0, 0].map(() => ri(10, 99)))]); if (keys.length < 5) return null; const t = bst(keys), pre = ord(t, "pre").join(" "), ino = ord(t, "in").join(" "), post = ord(t, "post").join(" "); if (pre === post) return null;
  return { q: `These keys are put into an empty binary search tree in this order: ${keys.join(", ")}. What is the preorder traversal?`, ans: pre, wrong: [ino, post, keys.slice().reverse().join(" ")].filter((x, i, s) => x !== pre && s.indexOf(x) === i), why: `Preorder visits root, then left subtree, then right subtree: ${pre}.` } }],
 [1, "Complexity", () => { const t = ri(0, 3), n = "n"; const C2 = [[`for (i = 0; i < ${n}; i++)\n    sum += i;`, "O(n)"], [`for (i = 0; i < ${n}; i++)\n    for (j = 0; j < ${n}; j++)\n        sum += i * j;`, "O(n²)"], [`for (i = ${n}; i > 1; i = i / 2)\n    sum += i;`, "O(log n)"], [`for (i = 0; i < ${n}; i++)\n    for (j = 1; j < ${n}; j = j * 2)\n        sum += j;`, "O(n log n)"]][t];
  return { q: `What is the time complexity of this code?`, code: C2[0], ans: C2[1], wrong: ["O(n)", "O(n²)", "O(log n)", "O(n log n)", "O(1)"].filter(x => x !== C2[1]).slice(0, 3), why: ["One loop over n items: O(n).", "A loop inside a loop, both over n: O(n²).", "i halves each time, so the loop runs about log₂ n times.", "n times the outer loop, log n times the inner: O(n log n)."][t] } }],
 [2, "Operating systems", () => { for (let k = 0; k < 40; k++) { const b = [ri(2, 12), ri(2, 12), ri(2, 12)], w = 0 + b[0] + (b[0] + b[1]); if (w % 3) continue;
   return { q: `Three processes arrive at time 0 in the order P1, P2, P3 with burst times ${b.join(", ")} ms. Using FCFS scheduling, what is the average waiting time?`, ans: `${w / 3} ms`, wrong: near(w / 3, [(b[0] + b[1] + b[2]) / 3, w / 3 + b[2] / 3, b[0]]).map(x => (Math.round(x * 100) / 100) + " ms"), why: `Waits: P1 = 0, P2 = ${b[0]}, P3 = ${b[0] + b[1]}. Average = ${w} ÷ 3 = ${w / 3} ms.` } } return null }],
];

// ---------------- SQL on a small table ----------------
const DEPTS = ["CSE", "ECE", "ME", "ISE"], NAMES = MALE.concat(FEMALE);
function table() { const rows = shuf(NAMES).slice(0, 7).map(n => ({ name: n, dept: ch(DEPTS), marks: ri(35, 99) })); return { rows, txt: "Table: Students\nname     | dept | marks\n" + rows.map(r => `${r.name.padEnd(8)} | ${r.dept.padEnd(4)} | ${r.marks}`).join("\n") } }
const SQLG = [
 [1, "SQL", () => { const T = table(), x = ri(50, 80), d = ch(T.rows).dept, v = T.rows.filter(r => r.marks > x && r.dept === d).length;
  return { q: `${T.txt}\nWhat does this query return?`, code: `SELECT COUNT(*) FROM Students\nWHERE marks > ${x} AND dept = '${d}';`, ans: v, wrong: near(v, [T.rows.filter(r => r.marks > x).length, T.rows.filter(r => r.dept === d).length, v + 1]), why: `Rows with dept ${d} and marks above ${x}: ${T.rows.filter(r => r.marks > x && r.dept === d).map(r => r.name).join(", ") || "none"}. Count = ${v}.` } }],
 [1, "SQL", () => { const T = table(), d = ch(T.rows).dept, m = Math.max(...T.rows.filter(r => r.dept === d).map(r => r.marks));
  return { q: `${T.txt}\nWhat does this query return?`, code: `SELECT MAX(marks) FROM Students WHERE dept = '${d}';`, ans: m, wrong: near(m, [Math.max(...T.rows.map(r => r.marks)), Math.min(...T.rows.filter(r => r.dept === d).map(r => r.marks)), m - 1]), why: `Highest marks among ${d} students = ${m}.` } }],
 [2, "SQL", () => { const T = table(), g = {}; T.rows.forEach(r => g[r.dept] = (g[r.dept] || 0) + 1); const v = Object.values(g).filter(c => c > 1).length;
  return { q: `${T.txt}\nHow many rows does this query return?`, code: `SELECT dept, COUNT(*) FROM Students\nGROUP BY dept\nHAVING COUNT(*) > 1;`, ans: v, wrong: near(v, [Object.keys(g).length, 7, v + 1]), why: `Students per dept: ${Object.entries(g).map(([k, c]) => k + " " + c).join(", ")}. Depts with more than 1: ${v}.` } }],
 [2, "SQL", () => { const T = table(), x = ri(45, 85), s = T.rows.filter(r => r.marks >= x).reduce((a, r) => a + r.marks, 0);
  return { q: `${T.txt}\nWhat does this query return?`, code: `SELECT SUM(marks) FROM Students WHERE marks >= ${x};`, ans: s, wrong: near(s, [T.rows.filter(r => r.marks > x).reduce((a, r) => a + r.marks, 0), T.rows.reduce((a, r) => a + r.marks, 0), s + x]), why: `Add marks of rows with marks ${x} or more: ${s}.` } }],
 [1, "SQL", () => { const T = table(), srt = T.rows.slice().sort((a, b) => b.marks - a.marks || a.name.localeCompare(b.name)), k = ri(1, 3), n = srt[k].name;
  return { q: `${T.txt}\nWhat name does this query return?`, code: `SELECT name FROM Students\nORDER BY marks DESC, name\nLIMIT 1 OFFSET ${k};`, ans: n, wrong: [srt[k - 1].name, srt[k + 1].name, srt[srt.length - 1 - k].name].filter((x, i, s) => x !== n && s.indexOf(x) === i), why: `Sorted by marks, highest first: ${srt.map(r => r.name).join(", ")}. Skip ${k}, take 1: ${n}.` } }],
];

// pick a generator from a list and build an item; returns null if it fails (callers retry)
function build(list, opts) {
  const pool = list.filter(g => !opts.hard || g[0] === 2 || ri(0, 2) === 0);
  for (let t = 0; t < 30; t++) {
    const g = ch(pool.length ? pool : list), r = typeof g === "function" ? g(opts.style || "c") : g[2](); if (!r) continue;
    const topic = typeof g === "function" ? (r.code && /printf|switch \(|void f\(|char c = /.test(r.code) ? "C output" : opts.style === "pseudo" ? "Pseudocode" : opts.style === "py" ? "Python output" : "C output") : g[1];
    const isC = r.code && /printf|switch \(|void f\(|char c = /.test(r.code), isPy = r.code && /print\(/.test(r.code) && !isC;
    const q = r.q || (isC ? "What is the output of this C code?" : isPy ? "What does this Python code print?" : opts.style === "pseudo" ? "What does this pseudocode print?" : "What is the output of this C code?");
    const wrong = [...new Set((r.wrong || []).map(String))].filter(w => w !== String(r.ans)).slice(0, 3);
    if (wrong.length < 3 && !opts.fill) continue;
    if (opts.fill && /[A-Za-z]{3,}/.test(String(r.ans).replace(/\b(days?|hours?|seconds?|years?|km\/h|km|m\/s|minutes?|ms)\b/g, ""))) continue;
    const tid = topic + "#" + list.indexOf(g);   // which template made it, so a paper can spread across templates
    if (opts.fill) return { k: "fill", topic, tid, q, code: r.code, ans: String(r.ans), why: r.why };
    const all = shuf([String(r.ans)].concat(wrong));
    return { k: "mcq", topic, tid, q, code: r.code, opts: all, a: all.indexOf(String(r.ans)), why: r.why };
  }
  return null;
}
return { quant: o => build(QUANT, o), reason: o => build(REASON, o), pseudo: o => build(PSEUDO, o), techCalc: o => build(TECH, o), sql: o => build(SQLG, o),
  _all: { QUANT, REASON, PSEUDO, TECH, SQLG }, ri, ch, shuf };
})();

;
/* ---- js/co/coding.js ---- */
// Coding problems for company practice, written by us in the style of fresher coding rounds.
// The site cannot run your code, so each attempt gives a NEW test input: run your program on it (on your laptop or
// any free online compiler) and type what it prints. The site checks it against its own answer (solve below).
// Each problem: id, tier, title, text, sample input (the expected output is worked out by solve), gen() for a fresh input.
const CP = (() => {
const { ri, ch, shuf } = CG;
const arr = (n, a, b) => Array.from({ length: n }, () => ri(a, b));
const nums = s => s.trim().split(/\s+/).map(Number);
const lines = s => s.trim().split("\n").map(x => x.trim());
const W = ["code", "test", "java", "data", "cloud", "mango", "river", "tiger", "pixel", "logic", "stack", "queue", "array", "smart", "green", "light", "train", "plant", "music", "dream", "apple", "brain", "chair", "world", "skill", "learn", "write", "build", "debug", "value"];
const words = n => Array.from({ length: n }, () => ch(W));
const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true };
const P = [
 {id:"second", tier:"easy", title:"Second largest", text:"Given N numbers, print the second largest distinct value. If all numbers are the same, print -1.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"6\n4 9 2 9 7 1", gen:()=>{const n=ri(8,15);return n+"\n"+arr(n,1,99).join(" ")},
  solve:s=>{const a=[...new Set(nums(lines(s)[1]))].sort((x,y)=>y-x);return String(a.length>1?a[1]:-1)}},
 {id:"above-avg", tier:"easy", title:"Above the average", text:"Print how many of the N numbers are strictly greater than their average.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"5\n10 20 30 40 50", gen:()=>{const n=ri(8,15);return n+"\n"+arr(n,1,100).join(" ")},
  solve:s=>{const a=nums(lines(s)[1]),sum=a.reduce((x,y)=>x+y,0);return String(a.filter(x=>x*a.length>sum).length)}},
 {id:"even-odd-pos", tier:"easy", title:"Even places minus odd places", text:"Positions start at 0. Print (sum of numbers at even positions) minus (sum of numbers at odd positions).", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"5\n3 1 4 1 5", gen:()=>{const n=ri(8,16);return n+"\n"+arr(n,1,50).join(" ")},
  solve:s=>{const a=nums(lines(s)[1]);return String(a.reduce((t,x,i)=>t+(i%2?-x:x),0))}},
 {id:"rotate", tier:"easy", title:"Rotate right", text:"Rotate the array to the right by K places and print it on one line, numbers separated by single spaces.", fmt:"Line 1: N K. Line 2: N numbers.",
  sample:"5 2\n1 2 3 4 5", gen:()=>{const n=ri(6,10),k=ri(1,15);return n+" "+k+"\n"+arr(n,1,99).join(" ")},
  solve:s=>{const [n,k]=nums(lines(s)[0]),a=nums(lines(s)[1]),r=k%n;return a.slice(n-r).concat(a.slice(0,n-r)).join(" ")}},
 {id:"mode", tier:"easy", title:"Most frequent number", text:"Print the number that appears most often. If there is a tie, print the smallest of them.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"7\n4 5 4 6 5 7 1", gen:()=>{const n=ri(10,18);return n+"\n"+arr(n,1,9).join(" ")},
  solve:s=>{const c={};nums(lines(s)[1]).forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c));return String(Math.min(...Object.keys(c).filter(k=>c[k]===m).map(Number)))}},
 {id:"dedupe", tier:"easy", title:"Remove repeats", text:"Print the numbers with repeats removed, keeping the first time each number appears. Separate with single spaces.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"8\n3 1 3 2 1 5 2 4", gen:()=>{const n=ri(10,16);return n+"\n"+arr(n,1,12).join(" ")},
  solve:s=>[...new Set(nums(lines(s)[1]))].join(" ")},
 {id:"rev-words", tier:"easy", title:"Reverse each word", text:"Reverse the letters of each word but keep the words in the same order. Print the new sentence.", fmt:"One line: words separated by single spaces.",
  sample:"hello world", gen:()=>words(ri(4,7)).join(" "),
  solve:s=>s.trim().split(" ").map(w=>[...w].reverse().join("")).join(" ")},
 {id:"vowels", tier:"easy", title:"Vowels and consonants", text:"Count vowels (a, e, i, o, u) and consonants in the line (ignore spaces). Print: vowels consonants.", fmt:"One line of small letters and spaces.",
  sample:"learn to code", gen:()=>words(ri(4,7)).join(" "),
  solve:s=>{const t=s.trim().replace(/ /g,""),v=[...t].filter(c=>"aeiou".includes(c)).length;return v+" "+(t.length-v)}},
 {id:"longest-word", tier:"easy", title:"Longest word", text:"Print the longest word. If two are equally long, print the one that comes first.", fmt:"One line: words separated by single spaces.",
  sample:"we write clean code", gen:()=>words(ri(5,8)).map(w=>w.slice(0,ri(2,w.length))).join(" "),
  solve:s=>s.trim().split(" ").reduce((b,w)=>w.length>b.length?w:b,"")},
 {id:"prime-sum", tier:"easy", title:"Sum of primes", text:"Print the sum of all prime numbers from 1 to N.", fmt:"One line: N.",
  sample:"10", gen:()=>String(ri(50,2000)),
  solve:s=>{const n=+s.trim();let t=0;for(let i=2;i<=n;i++)if(isP(i))t+=i;return String(t)}},
 {id:"fib-mod", tier:"easy", title:"Fibonacci number", text:"F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2). Print F(N) mod 1000000007.", fmt:"One line: N.",
  sample:"10", gen:()=>String(ri(50,5000)),
  solve:s=>{const n=+s.trim();let a=1,b=1;for(let i=3;i<=n;i++){const c=(a+b)%1000000007;a=b;b=c}return String(n<=2?1:b)}},
 {id:"zeros", tier:"easy", title:"Zeros at the end of N!", text:"Print how many zeros are at the end of N! (N factorial).", fmt:"One line: N.",
  sample:"25", gen:()=>String(ri(100,100000)),
  solve:s=>{let n=+s.trim(),z=0;while(n){n=Math.floor(n/5);z+=n}return String(z)}},
 {id:"ones", tier:"easy", title:"Count the 1 bits", text:"For each number, count the 1s in its binary form. Print the total over all numbers.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"3\n5 7 8", gen:()=>{const n=ri(6,12);return n+"\n"+arr(n,1,1000).join(" ")},
  solve:s=>String(nums(lines(s)[1]).reduce((t,x)=>t+x.toString(2).split("1").length-1,0))},
 {id:"gcd-all", tier:"easy", title:"HCF of all numbers", text:"Print the HCF (GCD) of all N numbers.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"4\n12 18 24 30", gen:()=>{const n=ri(4,8),g=ri(2,30);return n+"\n"+arr(n,1,20).map(x=>x*g).join(" ")},
  solve:s=>{const g=(a,b)=>b?g(b,a%b):a;return String(nums(lines(s)[1]).reduce(g))}},
 {id:"leaders", tier:"easy", title:"Leaders", text:"A leader is bigger than every number to its right. The last number is always a leader. Print all leaders from left to right.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"6\n16 17 4 3 5 2", gen:()=>{const n=ri(8,14);return n+"\n"+arr(n,1,99).join(" ")},
  solve:s=>{const a=nums(lines(s)[1]),o=[];let m=-Infinity;for(let i=a.length-1;i>=0;i--)if(a[i]>m){o.push(a[i]);m=a[i]}return o.reverse().join(" ")}},
 {id:"missing", tier:"easy", title:"Missing number", text:"The numbers 1 to N are given with one missing, in any order. Print the missing number.", fmt:"Line 1: N. Line 2: N-1 numbers.",
  sample:"5\n3 1 5 2", gen:()=>{const n=ri(10,25),m=ri(1,n);return n+"\n"+shuf(Array.from({length:n},(_,i)=>i+1).filter(x=>x!==m)).join(" ")},
  solve:s=>{const n=+lines(s)[0],a=nums(lines(s)[1]);return String(n*(n+1)/2-a.reduce((x,y)=>x+y,0))}},
 {id:"kadane", tier:"easy-medium", title:"Best run of days", text:"A shop's daily profit or loss is given (loss is negative). Print the largest total over any run of one or more days in a row.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"8\n-2 1 -3 4 -1 2 1 -5", gen:()=>{const n=ri(10,16);return n+"\n"+arr(n,-20,20).join(" ")},
  solve:s=>{let best=-Infinity,cur=0;nums(lines(s)[1]).forEach(x=>{cur=Math.max(x,cur+x);best=Math.max(best,cur)});return String(best)}},
 {id:"pairs", tier:"easy", title:"Pairs with a sum", text:"Count pairs of positions i < j where a[i] + a[j] = K.", fmt:"Line 1: N K. Line 2: N numbers.",
  sample:"5 6\n1 5 3 3 4", gen:()=>{const n=ri(10,16);return n+" "+ri(8,16)+"\n"+arr(n,1,12).join(" ")},
  solve:s=>{const [n,k]=nums(lines(s)[0]),a=nums(lines(s)[1]);let c=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i]+a[j]===k)c++;return String(c)}},
 {id:"compress", tier:"easy", title:"Compress a string", text:"Write each run of the same letter as the letter and its count. Example: aaabbc becomes a3b2c1.", fmt:"One line of small letters.",
  sample:"aaabbc", gen:()=>Array.from({length:ri(5,9)},()=>ch("abcdxyz".split("")).repeat(ri(1,4))).join(""),
  solve:s=>s.trim().replace(/(.)\1*/g,m=>m[0]+m.length)},
 {id:"depth", tier:"easy", title:"Deepest brackets", text:"The line has only ( and ) and is balanced. Print the deepest nesting level.", fmt:"One line of brackets.",
  sample:"(()(()))", gen:()=>{let s="",o=0;const n=ri(8,14);for(let i=0;i<n;i++){if(o&&ri(0,1)){s+=")";o--}else{s+="(";o++}}return s+")".repeat(o)},
  solve:s=>{let d=0,m=0;for(const c of s.trim()){d+=c==="("?1:-1;m=Math.max(m,d)}return String(m)}},
 {id:"armstrong", tier:"easy", title:"Armstrong numbers", text:"An Armstrong number equals the sum of its digits, each raised to the power of the number of digits (153 = 1³ + 5³ + 3³). Every single-digit number counts. Print how many Armstrong numbers there are from A to B, both included.", fmt:"One line: A B.",
  sample:"100 999", gen:()=>{const a=ri(1,500);return a+" "+ri(a+500,99999)},
  solve:s=>{const [a,b]=nums(s);let c=0;for(let i=a;i<=b;i++){const d=String(i),k=d.length;if([...d].reduce((t,x)=>t+(+x)**k,0)===i)c++}return String(c)}},
 {id:"first-unique", tier:"easy", title:"First letter that does not repeat", text:"Print the first letter that appears only once. If there is none, print -1.", fmt:"One line of small letters.",
  sample:"swiss", gen:()=>Array.from({length:ri(8,14)},()=>ch("abcdefgh".split(""))).join(""),
  solve:s=>{const t=s.trim(),c={};[...t].forEach(x=>c[x]=(c[x]||0)+1);const f=[...t].find(x=>c[x]===1);return f||"-1"}},
 {id:"stock", tier:"easy", title:"Buy once, sell once", text:"Prices of a share on N days are given. Buy on one day and sell on a later day. Print the biggest profit, or 0 if no profit is possible.", fmt:"Line 1: N. Line 2: N prices.",
  sample:"6\n7 1 5 3 6 4", gen:()=>{const n=ri(10,16);return n+"\n"+arr(n,10,200).join(" ")},
  solve:s=>{let lo=Infinity,b=0;nums(lines(s)[1]).forEach(p=>{lo=Math.min(lo,p);b=Math.max(b,p-lo)});return String(b)}},
 {id:"digits-sum", tier:"easy", title:"Digit sum until one digit", text:"Add the digits of N again and again until one digit is left. Print it.", fmt:"One line: N.",
  sample:"9875", gen:()=>String(ri(1000,999999999)),
  solve:s=>{let n=s.trim();while(n.length>1)n=String([...n].reduce((t,d)=>t+ +d,0));return n}},
 {id:"pattern", tier:"easy", title:"Number triangle total", text:"Row i of a triangle has the numbers 1 to i (row 1: 1, row 2: 1 2, ...). Print the sum of all numbers in the first N rows.", fmt:"One line: N.",
  sample:"3", gen:()=>String(ri(10,500)),
  solve:s=>{const n=+s.trim();let t=0;for(let i=1;i<=n;i++)t+=i*(i+1)/2;return String(t)}},
 {id:"no-repeat", tier:"medium", title:"Longest part with no repeated letter", text:"Print the length of the longest substring (letters next to each other) that has no repeated letter.", fmt:"One line of small letters.",
  sample:"abcabcbb", gen:()=>Array.from({length:ri(14,22)},()=>ch("abcdefghij".split(""))).join(""),
  solve:s=>{const t=s.trim();let b=0,l=0;const last={};for(let i=0;i<t.length;i++){if(last[t[i]]>=l)l=last[t[i]]+1;last[t[i]]=i;b=Math.max(b,i-l+1)}return String(b)}},
 {id:"islands", tier:"medium", title:"Count islands", text:"A grid has 1 for land and 0 for water. Land cells touching up, down, left or right form one island. Print the number of islands.", fmt:"Line 1: R C. Next R lines: C digits with no spaces.",
  sample:"4 5\n11000\n11001\n00100\n00011", gen:()=>{const r=ri(5,7),c=ri(6,8);return r+" "+c+"\n"+Array.from({length:r},()=>Array.from({length:c},()=>ri(0,9)<4?1:0).join("")).join("\n")},
  solve:s=>{const L=lines(s),[r,c]=nums(L[0]),g=L.slice(1).map(x=>[...x].map(Number));let n=0;const f=(i,j)=>{if(i<0||j<0||i>=r||j>=c||!g[i][j])return;g[i][j]=0;f(i+1,j);f(i-1,j);f(i,j+1);f(i,j-1)};for(let i=0;i<r;i++)for(let j=0;j<c;j++)if(g[i][j]){n++;f(i,j)}return String(n)}},
 {id:"lis", tier:"medium", title:"Longest rising sequence", text:"Print the length of the longest strictly increasing subsequence (numbers in order, not necessarily next to each other).", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"8\n10 9 2 5 3 7 101 18", gen:()=>{const n=ri(10,16);return n+"\n"+arr(n,1,60).join(" ")},
  solve:s=>{const a=nums(lines(s)[1]),d=a.map(()=>1);for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)if(a[j]<a[i])d[i]=Math.max(d[i],d[j]+1);return String(Math.max(...d))}},
 {id:"coin-ways", tier:"medium", title:"Ways to make an amount", text:"Coins of the given values can be used any number of times. Print the number of ways to make the amount (order does not matter).", fmt:"Line 1: N AMOUNT. Line 2: N coin values.",
  sample:"3 5\n1 2 5", gen:()=>{const c=[...new Set(arr(ri(3,4),1,12))].sort((x,y)=>x-y);return c.length+" "+ri(20,80)+"\n"+c.join(" ")},
  solve:s=>{const [,m]=nums(lines(s)[0]),c=nums(lines(s)[1]),d=Array(m+1).fill(0);d[0]=1;c.forEach(x=>{for(let i=x;i<=m;i++)d[i]+=d[i-x]});return String(d[m])}},
 {id:"min-coins", tier:"medium", title:"Fewest coins", text:"Coins of the given values can be used any number of times. Print the fewest coins needed to make the amount, or -1 if it cannot be made.", fmt:"Line 1: N AMOUNT. Line 2: N coin values.",
  sample:"3 11\n1 2 5", gen:()=>{const c=[...new Set(arr(ri(3,4),2,15))].sort((x,y)=>x-y);return c.length+" "+ri(20,90)+"\n"+c.join(" ")},
  solve:s=>{const [,m]=nums(lines(s)[0]),c=nums(lines(s)[1]),d=Array(m+1).fill(Infinity);d[0]=0;for(let i=1;i<=m;i++)c.forEach(x=>{if(x<=i)d[i]=Math.min(d[i],d[i-x]+1)});return String(d[m]===Infinity?-1:d[m])}},
 {id:"merge", tier:"medium", title:"Merge meeting times", text:"Each line is a meeting start and end. Merge meetings that overlap or touch. Print how many meetings are left, then the total time they cover, separated by a space.", fmt:"Line 1: N. Next N lines: start end.",
  sample:"4\n1 3\n2 6\n8 10\n15 18", gen:()=>{const n=ri(6,9);return n+"\n"+Array.from({length:n},()=>{const a=ri(0,60);return a+" "+(a+ri(1,12))}).join("\n")},
  solve:s=>{const L=lines(s).slice(1).map(nums).sort((x,y)=>x[0]-y[0]),m=[];L.forEach(([a,b])=>{if(m.length&&a<=m[m.length-1][1])m[m.length-1][1]=Math.max(m[m.length-1][1],b);else m.push([a,b])});return m.length+" "+m.reduce((t,[a,b])=>t+b-a,0)}},
 {id:"grid-path", tier:"medium", title:"Shortest path in a maze", text:"0 is open, 1 is a wall. Move up, down, left or right. Print the fewest steps from the top-left to the bottom-right, or -1 if there is no way.", fmt:"Line 1: R C. Next R lines: C digits with no spaces.",
  sample:"3 3\n001\n100\n110", gen:()=>{const r=ri(5,7),c=ri(5,7),g=Array.from({length:r},()=>Array.from({length:c},()=>ri(0,9)<3?1:0));g[0][0]=0;g[r-1][c-1]=0;return r+" "+c+"\n"+g.map(x=>x.join("")).join("\n")},
  solve:s=>{const L=lines(s),[r,c]=nums(L[0]),g=L.slice(1).map(x=>[...x].map(Number)),d=g.map(x=>x.map(()=>-1)),q=[[0,0]];d[0][0]=0;while(q.length){const [i,j]=q.shift();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const x=i+a,y=j+b;if(x>=0&&y>=0&&x<r&&y<c&&!g[x][y]&&d[x][y]<0){d[x][y]=d[i][j]+1;q.push([x,y])}})}return String(d[r-1][c-1])}},
 {id:"lcs", tier:"medium", title:"Longest common subsequence", text:"Print the length of the longest sequence of letters that appears in both words in the same order (not necessarily next to each other).", fmt:"Line 1: first word. Line 2: second word.",
  sample:"abcde\nace", gen:()=>Array.from({length:2},()=>Array.from({length:ri(8,12)},()=>ch("abcdef".split(""))).join("")).join("\n"),
  solve:s=>{const [a,b]=lines(s),d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);return String(d[a.length][b.length])}},
 {id:"kth", tier:"medium", title:"K-th largest", text:"Print the K-th largest number (counting repeats: in 5 5 3, the 2nd largest is 5).", fmt:"Line 1: N K. Line 2: N numbers.",
  sample:"6 2\n3 2 1 5 6 4", gen:()=>{const n=ri(10,16);return n+" "+ri(2,6)+"\n"+arr(n,1,99).join(" ")},
  solve:s=>{const [,k]=nums(lines(s)[0]);return String(nums(lines(s)[1]).sort((x,y)=>y-x)[k-1])}},
 {id:"next-greater", tier:"medium", title:"Next bigger number", text:"For each number, print the first number to its right that is bigger, or -1 if there is none.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"5\n4 5 2 25 10", gen:()=>{const n=ri(8,12);return n+"\n"+arr(n,1,50).join(" ")},
  solve:s=>{const a=nums(lines(s)[1]),r=a.map(()=>-1),st=[];a.forEach((x,i)=>{while(st.length&&a[st[st.length-1]]<x)r[st.pop()]=x;st.push(i)});return r.join(" ")}},
 {id:"rain", tier:"medium", title:"Rain water between walls", text:"Wall heights are given from left to right, each 1 unit wide. Print how many units of rain water are trapped between them.", fmt:"Line 1: N. Line 2: N heights.",
  sample:"12\n0 1 0 2 1 0 1 3 2 1 2 1", gen:()=>{const n=ri(10,16);return n+"\n"+arr(n,0,9).join(" ")},
  solve:s=>{const h=nums(lines(s)[1]);let t=0;for(let i=0;i<h.length;i++){const l=Math.max(...h.slice(0,i+1)),r=Math.max(...h.slice(i));t+=Math.min(l,r)-h[i]}return String(t)}},
 {id:"edit", tier:"medium", title:"Fewest edits", text:"You can insert, delete or replace one letter at a time. Print the fewest edits to turn the first word into the second.", fmt:"Line 1: first word. Line 2: second word.",
  sample:"horse\nros", gen:()=>Array.from({length:2},()=>Array.from({length:ri(5,9)},()=>ch("abcdeor".split(""))).join("")).join("\n"),
  solve:s=>{const [a,b]=lines(s),d=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i?(j?0:i):j));for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]:1+Math.min(d[i-1][j],d[i][j-1],d[i-1][j-1]);return String(d[a.length][b.length])}},
 {id:"sub-k", tier:"medium", title:"Runs that add up to K", text:"Count the runs of one or more numbers in a row whose total is exactly K.", fmt:"Line 1: N K. Line 2: N numbers.",
  sample:"5 3\n1 2 1 2 1", gen:()=>{const n=ri(10,16);return n+" "+ri(5,15)+"\n"+arr(n,-3,8).join(" ")},
  solve:s=>{const [n,k]=nums(lines(s)[0]),a=nums(lines(s)[1]);let c=0;for(let i=0;i<n;i++){let t=0;for(let j=i;j<n;j++){t+=a[j];if(t===k)c++}}return String(c)}},
 {id:"platforms", tier:"medium", title:"Platforms at a station", text:"Arrival and departure times of trains are given (as whole minutes after midnight). A train needs a platform from its arrival until its departure, both minutes included. Print the fewest platforms needed.", fmt:"Line 1: N. Line 2: N arrival times. Line 3: N departure times (same order).",
  sample:"6\n540 580 590 660 900 1080\n550 720 680 690 1140 1200", gen:()=>{const n=ri(6,9),a=arr(n,480,1200),d=a.map(x=>x+ri(5,90));return n+"\n"+a.join(" ")+"\n"+d.join(" ")},
  solve:s=>{const L=lines(s),a=nums(L[1]),d=nums(L[2]);let m=0;for(let t=0;t<=1440;t++){let c=0;for(let i=0;i<a.length;i++)if(a[i]<=t&&t<=d[i])c++;m=Math.max(m,c)}return String(m)}},
 {id:"jumps", tier:"medium", title:"Fewest jumps", text:"From position i you can jump forward up to a[i] places. Start at the first position. Print the fewest jumps to reach the last position, or -1 if you cannot.", fmt:"Line 1: N. Line 2: N numbers.",
  sample:"5\n2 3 1 1 4", gen:()=>{const n=ri(8,14);return n+"\n"+arr(n,0,4).join(" ")},
  solve:s=>{const a=nums(lines(s)[1]),n=a.length,d=Array(n).fill(Infinity);d[0]=0;for(let i=0;i<n;i++)if(d[i]<Infinity)for(let j=1;j<=a[i]&&i+j<n;j++)d[i+j]=Math.min(d[i+j],d[i]+1);return String(d[n-1]===Infinity?-1:d[n-1])}},
 {id:"paths", tier:"hard", title:"Paths around blocks", text:"In a grid, 1 is blocked. Move only right or down. Print the number of paths from top-left to bottom-right, mod 1000000007.", fmt:"Line 1: R C. Next R lines: C digits with no spaces.",
  sample:"3 3\n000\n010\n000", gen:()=>{const r=ri(6,9),c=ri(6,9),g=Array.from({length:r},()=>Array.from({length:c},()=>ri(0,9)<2?1:0));g[0][0]=0;g[r-1][c-1]=0;return r+" "+c+"\n"+g.map(x=>x.join("")).join("\n")},
  solve:s=>{const L=lines(s),[r,c]=nums(L[0]),g=L.slice(1).map(x=>[...x].map(Number)),d=g.map(x=>x.map(()=>0));for(let i=0;i<r;i++)for(let j=0;j<c;j++){if(g[i][j]){d[i][j]=0;continue}d[i][j]=i===0&&j===0?1:((i?d[i-1][j]:0)+(j?d[i][j-1]:0))%1000000007}return String(d[r-1][c-1])}},
 {id:"dijkstra", tier:"hard", title:"Cheapest route", text:"Cities 1 to N are joined by two-way roads with a cost. Print the lowest total cost from city 1 to city N, or -1 if there is no route.", fmt:"Line 1: N M. Next M lines: u v cost.",
  sample:"4 5\n1 2 4\n1 3 1\n3 2 2\n2 4 5\n3 4 8", gen:()=>{const n=ri(5,7),m=ri(n+1,n+5),e=[];for(let i=0;i<m;i++){const u=ri(1,n);let v;do{v=ri(1,n)}while(v===u);e.push(u+" "+v+" "+ri(1,20))}return n+" "+m+"\n"+e.join("\n")},
  solve:s=>{const L=lines(s),[n]=nums(L[0]),d=Array(n+1).fill(Infinity),E=L.slice(1).map(nums);d[1]=0;for(let k=0;k<n;k++)E.forEach(([u,v,w])=>{if(d[u]+w<d[v])d[v]=d[u]+w;if(d[v]+w<d[u])d[u]=d[v]+w});return String(d[n]===Infinity?-1:d[n])}},
 {id:"knapsack", tier:"hard", title:"Best bag", text:"Each item has a weight and a value. Pick items (each at most once) with total weight at most W. Print the biggest total value.", fmt:"Line 1: N W. Next N lines: weight value.",
  sample:"4 7\n1 1\n3 4\n4 5\n5 7", gen:()=>{const n=ri(6,9);return n+" "+ri(15,30)+"\n"+Array.from({length:n},()=>ri(2,12)+" "+ri(5,60)).join("\n")},
  solve:s=>{const L=lines(s),[,w]=nums(L[0]),d=Array(w+1).fill(0);L.slice(1).map(nums).forEach(([a,v])=>{for(let c=w;c>=a;c--)d[c]=Math.max(d[c],d[c-a]+v)});return String(d[w])}},
 {id:"palin", tier:"hard", title:"Longest palindrome inside", text:"Print the length of the longest substring that reads the same both ways.", fmt:"One line of small letters.",
  sample:"babad", gen:()=>{const h=Array.from({length:ri(2,4)},()=>ch("abc".split(""))).join("");return Array.from({length:ri(3,6)},()=>ch("abcd".split(""))).join("")+h+[...h].reverse().join("")+Array.from({length:ri(3,6)},()=>ch("abcd".split(""))).join("")},
  solve:s=>{const t=s.trim();let b=1;for(let i=0;i<t.length;i++)for(let j=i;j<t.length;j++){const x=t.slice(i,j+1);if(x.length>b&&x===[...x].reverse().join(""))b=x.length}return String(b)}},
];
P.forEach(p => { p.sampleOut = p.solve(p.sample) });
const TIERS = { easy: ["easy"], "easy-medium": ["easy", "easy-medium", "medium"], medium: ["easy-medium", "medium"], "medium-hard": ["medium", "hard"], "easy-medium-hard": ["easy", "medium", "hard"] };
// pick n problems for a tier mix; seen ids come last so repeats are rare
function pickProblems(tier, n, seen) {
  const want = TIERS[tier] || ["easy"], out = [];
  for (let i = 0; i < n; i++) {
    const t = tier === "easy-medium-hard" ? want[Math.min(i, 2)] : tier === "medium-hard" && i === n - 1 ? "hard" : null;
    const pool = P.filter(p => (t ? p.tier === t : want.includes(p.tier)) && !out.includes(p)), fresh = pool.filter(p => !seen.has(p.id));
    const p = ch(fresh.length ? fresh : pool); if (p) out.push(p);
  }
  return out.map(p => ({ k: "code", id: p.id, title: p.title, text: p.text, fmt: p.fmt, sample: p.sample, sampleOut: p.sampleOut, input: (p.gen()), solve: p.solve, topic: "Coding" })).map(x => Object.assign(x, { ans: x.solve(x.input) }));
}
const norm = s => String(s || "").trim().split("\n").map(l => l.trim().replace(/\s+/g, " ")).filter(Boolean).join("\n");
return { P, pickProblems, norm };
})();

;
/* ---- js/co/banks.js ---- */
// Fixed question banks for company practice, all written by us (nothing copied from real papers).
// MCQ rows: [question, right answer, wrong 1, wrong 2, wrong 3, why]. The order of options is shuffled when shown,
// and questions a student saw recently in this browser are kept back, so each attempt feels new.
const CB = (() => {
const V = {
 "Synonyms": [
  ["Choose the word closest in meaning to ABUNDANT.", "Plentiful", "Scarce", "Hidden", "Costly", "Abundant means more than enough: plentiful."],
  ["Choose the word closest in meaning to BRIEF.", "Short", "Clear", "Rude", "Heavy", "Brief means lasting a short time."],
  ["Choose the word closest in meaning to CANDID.", "Frank", "Shy", "Sweet", "Careful", "Candid means honest and direct."],
  ["Choose the word closest in meaning to DILIGENT.", "Hard-working", "Lazy", "Clever", "Polite", "Diligent means careful and hard-working."],
  ["Choose the word closest in meaning to ELATED.", "Overjoyed", "Tired", "Angry", "Puzzled", "Elated means very happy."],
  ["Choose the word closest in meaning to FRAGILE.", "Easily broken", "Very old", "Rare", "Shiny", "Fragile means easily broken."],
  ["Choose the word closest in meaning to GENUINE.", "Real", "Cheap", "Kind", "Common", "Genuine means real, not fake."],
  ["Choose the word closest in meaning to HOSTILE.", "Unfriendly", "Helpful", "Silent", "Honest", "Hostile means unfriendly or against."],
  ["Choose the word closest in meaning to IMMENSE.", "Huge", "Tiny", "Quick", "Narrow", "Immense means very large."],
  ["Choose the word closest in meaning to JUBILANT.", "Joyful", "Jealous", "Gloomy", "Calm", "Jubilant means full of joy."],
  ["Choose the word closest in meaning to METICULOUS.", "Very careful", "Careless", "Quick", "Noisy", "Meticulous means paying great attention to detail."],
  ["Choose the word closest in meaning to OBSOLETE.", "Out of date", "Brand new", "Useful", "Popular", "Obsolete means no longer used."],
  ["Choose the word closest in meaning to PRUDENT.", "Wise", "Foolish", "Proud", "Fast", "Prudent means showing good judgement."],
  ["Choose the word closest in meaning to RELUCTANT.", "Unwilling", "Eager", "Ready", "Lucky", "Reluctant means not wanting to do something."],
  ["Choose the word closest in meaning to SCRUTINY.", "Close examination", "Quick glance", "Praise", "Doubt", "Scrutiny means looking at something very carefully."],
  ["Choose the word closest in meaning to TRANQUIL.", "Peaceful", "Busy", "Loud", "Dangerous", "Tranquil means calm and quiet."],
  ["Choose the word closest in meaning to VIVID.", "Bright", "Dull", "Faint", "Empty", "Vivid means bright and clear."],
  ["Choose the word closest in meaning to ADEQUATE.", "Enough", "Excellent", "Too little", "Extra", "Adequate means enough for the need."],
  ["Choose the word closest in meaning to COMPREHEND.", "Understand", "Forget", "Repeat", "Compare", "Comprehend means understand."],
  ["Choose the word closest in meaning to CONCISE.", "Short and clear", "Long and detailed", "Confusing", "Loud", "Concise means saying a lot in few words."],
  ["Choose the word closest in meaning to ENHANCE.", "Improve", "Reduce", "Hide", "Copy", "Enhance means make better."],
  ["Choose the word closest in meaning to FEASIBLE.", "Possible", "Impossible", "Costly", "Final", "Feasible means it can be done."],
  ["Choose the word closest in meaning to INEVITABLE.", "Certain to happen", "Unlikely", "Optional", "Sudden", "Inevitable means it cannot be avoided."],
  ["Choose the word closest in meaning to MITIGATE.", "Lessen", "Increase", "Start", "Ignore", "Mitigate means make less severe."],
  ["Choose the word closest in meaning to NOVICE.", "Beginner", "Expert", "Judge", "Leader", "A novice is someone new to a skill."],
  ["Choose the word closest in meaning to OPTIMISTIC.", "Hopeful", "Worried", "Angry", "Careless", "Optimistic means expecting good things."],
  ["Choose the word closest in meaning to RESILIENT.", "Quick to recover", "Easily hurt", "Very slow", "Stubborn", "Resilient means able to recover quickly."],
  ["Choose the word closest in meaning to VERSATILE.", "Able to do many things", "Very strict", "Easily bored", "Old-fashioned", "Versatile means adaptable to many uses."],
  ["Choose the word closest in meaning to EVIDENT.", "Clear", "Hidden", "Doubtful", "Rare", "Evident means easy to see or understand."],
  ["Choose the word closest in meaning to CONSENSUS.", "General agreement", "Strong dispute", "Counting of votes", "Final order", "Consensus means agreement of most people."],
 ],
 "Antonyms": [
  ["Choose the word opposite in meaning to ANCIENT.", "Modern", "Old", "Historic", "Broken", "Ancient means very old; the opposite is modern."],
  ["Choose the word opposite in meaning to ARTIFICIAL.", "Natural", "False", "Made", "Clever", "Artificial means man-made; the opposite is natural."],
  ["Choose the word opposite in meaning to BOLD.", "Timid", "Brave", "Rude", "Strong", "Bold means brave; the opposite is timid."],
  ["Choose the word opposite in meaning to CONCEAL.", "Reveal", "Hide", "Cover", "Keep", "Conceal means hide; the opposite is reveal."],
  ["Choose the word opposite in meaning to EXPAND.", "Shrink", "Grow", "Spread", "Open", "Expand means grow larger; the opposite is shrink."],
  ["Choose the word opposite in meaning to GENEROUS.", "Mean", "Kind", "Rich", "Giving", "Generous means giving freely; the opposite is mean (stingy)."],
  ["Choose the word opposite in meaning to HUMBLE.", "Proud", "Modest", "Simple", "Poor", "Humble means modest; the opposite is proud."],
  ["Choose the word opposite in meaning to IGNORANT.", "Knowledgeable", "Unaware", "Rude", "Silent", "Ignorant means lacking knowledge."],
  ["Choose the word opposite in meaning to LIBERATE.", "Imprison", "Free", "Release", "Save", "Liberate means set free; the opposite is imprison."],
  ["Choose the word opposite in meaning to MAXIMUM.", "Minimum", "Most", "Average", "Total", "The opposite of maximum is minimum."],
  ["Choose the word opposite in meaning to OPTIONAL.", "Compulsory", "Voluntary", "Possible", "Extra", "Optional means you may choose; compulsory means you must."],
  ["Choose the word opposite in meaning to PERMANENT.", "Temporary", "Lasting", "Fixed", "Stable", "Permanent means lasting for ever; the opposite is temporary."],
  ["Choose the word opposite in meaning to RARE.", "Common", "Unusual", "Valuable", "Strange", "Rare means not common."],
  ["Choose the word opposite in meaning to SCARCITY.", "Abundance", "Shortage", "Lack", "Need", "Scarcity means shortage; the opposite is abundance."],
  ["Choose the word opposite in meaning to TRANSPARENT.", "Opaque", "Clear", "Thin", "Bright", "Transparent means see-through; opaque means not see-through."],
  ["Choose the word opposite in meaning to VAGUE.", "Precise", "Unclear", "Dim", "Loose", "Vague means not clear; the opposite is precise."],
  ["Choose the word opposite in meaning to ACCEPT.", "Reject", "Receive", "Agree", "Allow", "The opposite of accept is reject."],
  ["Choose the word opposite in meaning to ASCEND.", "Descend", "Climb", "Rise", "Mount", "Ascend means go up; descend means go down."],
  ["Choose the word opposite in meaning to COMPLEX.", "Simple", "Difficult", "Mixed", "Deep", "Complex means complicated; the opposite is simple."],
  ["Choose the word opposite in meaning to FREQUENT.", "Rare", "Often", "Regular", "Usual", "Frequent means happening often."],
  ["Choose the word opposite in meaning to INFERIOR.", "Superior", "Lower", "Weaker", "Smaller", "Inferior means lower in quality; superior means higher."],
  ["Choose the word opposite in meaning to MODEST.", "Boastful", "Humble", "Quiet", "Shy", "Modest means not boasting."],
  ["Choose the word opposite in meaning to PROSPERITY.", "Poverty", "Wealth", "Success", "Growth", "Prosperity means wealth and success."],
  ["Choose the word opposite in meaning to RIGID.", "Flexible", "Stiff", "Firm", "Strict", "Rigid means stiff; the opposite is flexible."],
  ["Choose the word opposite in meaning to VICTORY.", "Defeat", "Win", "Success", "Prize", "The opposite of victory is defeat."],
 ],
 "Fill in the blank": [
  ["She has been working here ___ 2022.", "since", "for", "from", "by", "Use 'since' with a point in time."],
  ["He has lived in Bengaluru ___ five years.", "for", "since", "from", "at", "Use 'for' with a length of time."],
  ["The meeting is ___ Monday.", "on", "in", "at", "by", "Use 'on' with days."],
  ["The train arrives ___ 6 pm.", "at", "on", "in", "for", "Use 'at' with clock times."],
  ["I was born ___ March.", "in", "on", "at", "by", "Use 'in' with months and years."],
  ["She is ___ honest person.", "an", "a", "the", "no article", "'Honest' starts with a vowel sound (the h is silent), so 'an'."],
  ["He is ___ university student.", "a", "an", "the", "no article", "'University' starts with a 'you' sound, so 'a'."],
  ["Neither the manager nor the team members ___ ready.", "were", "was", "is", "has been", "With neither/nor, the verb agrees with the nearer subject (members, plural)."],
  ["Each of the students ___ a laptop.", "has", "have", "are having", "were having", "'Each' is singular, so 'has'."],
  ["If I ___ you, I would accept the offer.", "were", "was", "am", "had", "In 'if' sentences about unreal situations we use 'were'."],
  ["By the time we reached the hall, the film ___.", "had started", "has started", "starts", "was start", "The earlier of two past actions uses the past perfect."],
  ["She ___ to the office every day.", "goes", "go", "going", "gone", "Third person singular, simple present: goes."],
  ["They ___ cricket when it suddenly started to rain, so the match was stopped.", "were playing", "played", "are playing", "have played", "An action in progress in the past: past continuous."],
  ["I look forward to ___ from you.", "hearing", "hear", "heard", "be hearing", "'Look forward to' is followed by the -ing form."],
  ["He is good ___ solving puzzles.", "at", "in", "on", "for", "We say 'good at' something."],
  ["The results will be announced ___ next week.", "no word needed", "in", "on", "at", "'Next week' needs no preposition."],
  ["This is the ___ book I have ever read.", "best", "better", "good", "most good", "Comparing with all others: superlative 'best'."],
  ["She speaks English ___ than her brother.", "better", "best", "good", "more good", "Comparing two people: 'better'."],
  ["There are ___ mistakes in this report than in the last one.", "fewer", "less", "little", "least", "Use 'fewer' for things you can count."],
  ["The manager, along with his team, ___ attending the event.", "is", "are", "were", "have been", "The subject is 'the manager' (singular); 'along with' does not change it."],
  ["He did not come, ___ he was ill.", "because", "although", "unless", "so that", "The reason is given with 'because'."],
  ["___ it was raining, we went for a walk.", "Although", "Because", "Since", "Unless", "Contrast is shown with 'although'."],
  ["You will not pass ___ you study regularly.", "unless", "if", "because", "although", "'Unless' means 'if not'."],
  ["The work must be finished ___ Friday.", "by", "until", "since", "from", "'By' gives a deadline."],
  ["Please wait ___ I come back.", "until", "by", "since", "for", "'Until' means up to the time that."],
  ["He prefers tea ___ coffee.", "to", "than", "over than", "from", "We say 'prefer A to B'."],
  ["I have ___ finished my project.", "already", "yet", "still", "ever", "'Already' is used in positive present perfect sentences."],
  ["Have you finished your work ___?", "yet", "ago", "ever", "since", "'Yet' is used at the end of questions."],
  ["The new policy will ___ effect from April.", "take", "make", "give", "bring", "The phrase is 'take effect'."],
 ],
 "Error spotting": [
  ["Which part has an error? (A) One of my friend / (B) has moved / (C) to Pune / (D) last month.", "(A) One of my friend", "(B) has moved", "(C) to Pune", "(D) last month", "'One of' needs a plural noun: one of my friends."],
  ["Which part has an error? (A) He did not knew / (B) the answer / (C) to the question / (D) asked in class.", "(A) He did not knew", "(B) the answer", "(C) to the question", "(D) asked in class", "After 'did not' use the base form: did not know."],
  ["Which part has an error? (A) She is more taller / (B) than her sister / (C) but shorter / (D) than her mother.", "(A) She is more taller", "(B) than her sister", "(C) but shorter", "(D) than her mother", "'Taller' is already a comparison; 'more taller' is wrong."],
  ["Which part has an error? (A) Each of the boys / (B) have been given / (C) a new / (D) notebook.", "(B) have been given", "(A) Each of the boys", "(C) a new", "(D) notebook", "'Each' is singular: has been given."],
  ["Which part has an error? (A) I am working / (B) in this company / (C) since 2023 / (D) as a tester.", "(A) I am working", "(B) in this company", "(C) since 2023", "(D) as a tester", "With 'since', use the present perfect: I have been working."],
  ["Which part has an error? (A) He gave me / (B) a good advice / (C) about my / (D) career.", "(B) a good advice", "(A) He gave me", "(C) about my", "(D) career.", "'Advice' cannot be counted: some good advice."],
  ["Which part has an error? (A) The informations / (B) you sent / (C) was very / (D) useful.", "(A) The informations", "(B) you sent", "(C) was very", "(D) useful.", "'Information' has no plural: The information you sent was very useful."],
  ["Which part has an error? (A) Unless you do not / (B) practise daily, / (C) you will not / (D) improve.", "(A) Unless you do not", "(B) practise daily,", "(C) you will not", "(D) improve.", "'Unless' already means 'if not': Unless you practise."],
  ["Which part has an error? (A) Neither of the two / (B) answers / (C) are correct / (D) here.", "(C) are correct", "(A) Neither of the two", "(B) answers", "(D) here.", "'Neither' is singular: is correct."],
  ["Which part has an error? (A) She returned back / (B) from Delhi / (C) late at / (D) night.", "(A) She returned back", "(B) from Delhi", "(C) late at", "(D) night.", "'Returned' already means came back; 'back' is extra."],
  ["Which part has an error? (A) My father / (B) and me / (C) went to / (D) the market.", "(B) and me", "(A) My father", "(C) went to", "(D) the market.", "In the subject use 'I': My father and I went."],
  ["Which part has an error? (A) The number of / (B) students in the class / (C) are increasing / (D) every year.", "(C) are increasing", "(A) The number of", "(B) students in the class", "(D) every year.", "'The number of' is singular: is increasing."],
  ["Which part has an error? (A) Please discuss / (B) about the plan / (C) with your / (D) manager.", "(B) about the plan", "(A) Please discuss", "(C) with your", "(D) manager.", "We 'discuss the plan', not 'discuss about'."],
  ["Which part has an error? (A) He is senior / (B) than me / (C) in the / (D) office.", "(B) than me", "(A) He is senior", "(C) in the", "(D) office.", "'Senior' takes 'to': senior to me."],
  ["Which part has an error? (A) I have seen / (B) this film / (C) yesterday / (D) with friends.", "(A) I have seen", "(B) this film", "(C) yesterday", "(D) with friends.", "With 'yesterday' use the simple past: I saw."],
  ["Which part has an error? (A) The furniture / (B) in the new office / (C) are very / (D) comfortable.", "(C) are very", "(A) The furniture", "(B) in the new office", "(D) comfortable.", "'Furniture' cannot be counted and takes 'is'."],
  ["Which part has an error? (A) If he will come / (B) tomorrow, / (C) we will start / (D) the work.", "(A) If he will come", "(B) tomorrow,", "(C) we will start", "(D) the work.", "In the 'if' part use the present: If he comes."],
 ],
 "Sentence correction": [
  ["Choose the correct sentence.", "She doesn't like coffee.", "She don't like coffee.", "She doesn't likes coffee.", "She not like coffee.", "Third person: does not + base verb."],
  ["Choose the correct sentence.", "I have been waiting for an hour.", "I am waiting since an hour.", "I have been waiting since an hour.", "I waiting for an hour.", "Present perfect continuous with 'for' and a length of time."],
  ["Choose the correct sentence.", "He is one of the best players in the team.", "He is one of the best player in the team.", "He is one of best players in the team.", "He is one of the most best players in the team.", "'One of the best' + plural noun."],
  ["Choose the correct sentence.", "We discussed the problem in detail.", "We discussed about the problem in detail.", "We discussed on the problem in detail.", "We have discuss the problem in detail.", "'Discuss' takes no preposition."],
  ["Choose the correct sentence.", "Hardly had I reached when it began to rain.", "Hardly I had reached when it began to rain.", "Hardly had I reached than it began to rain.", "Hardly I reached then it began to rain.", "'Hardly had ... when' is the correct pattern."],
  ["Choose the correct sentence.", "The children are playing in the garden.", "The childrens are playing in the garden.", "The children is playing in the garden.", "The child are playing in the garden.", "'Children' is already plural and takes 'are'."],
  ["Choose the correct sentence.", "Could you tell me where the station is?", "Could you tell me where is the station?", "Could you tell me where the station is it?", "Could you told me where the station is?", "In an indirect question the verb comes after the subject."],
  ["Choose the correct sentence.", "Everyone must bring their ID card.", "Everyone must brings their ID card.", "Everyone must to bring their ID card.", "Every ones must bring their ID card.", "'Must' + base verb."],
  ["Choose the correct sentence.", "I am looking forward to meeting you.", "I am looking forward to meet you.", "I look forward for meeting you.", "I am looking forward meeting you.", "'Look forward to' + -ing."],
  ["Choose the correct sentence.", "She has already submitted the report.", "She has already submit the report.", "She already has submitting the report.", "She have already submitted the report.", "Present perfect: has + past participle."],
  ["Choose the correct sentence.", "There is less traffic today.", "There is fewer traffic today.", "There are less traffic today.", "There is lesser traffic today.", "'Traffic' cannot be counted, so 'less'."],
  ["Choose the correct sentence.", "He asked me whether I had finished.", "He asked me that whether I had finished.", "He asked me whether had I finished.", "He asked to me whether I had finished.", "Reported question: asked + whether + subject + verb."],
 ],
 "Idioms": [
  ["What does 'to break the ice' mean?", "To start a conversation in a new group", "To break something by mistake", "To feel very cold", "To end a friendship", "Breaking the ice means making people feel relaxed at the start."],
  ["What does 'a piece of cake' mean?", "Something very easy", "A small reward", "A sweet dish", "A small share", "'A piece of cake' means very easy."],
  ["What does 'to hit the nail on the head' mean?", "To say exactly the right thing", "To hurt yourself", "To work very hard", "To make a mistake", "It means to describe the problem exactly."],
  ["What does 'once in a blue moon' mean?", "Very rarely", "Every month", "At night", "Very quickly", "Something that happens very rarely."],
  ["What does 'to burn the midnight oil' mean?", "To work or study late at night", "To waste money", "To cook late", "To be very angry", "It means working late into the night."],
  ["What does 'to get cold feet' mean?", "To become nervous before something", "To feel ill", "To walk in the rain", "To lose interest in sport", "It means losing courage before an event."],
  ["What does 'under the weather' mean?", "Feeling slightly ill", "Very happy", "Outside in the rain", "In trouble with the law", "'Under the weather' means a little unwell."],
  ["What does 'to cut corners' mean?", "To do something badly to save time or money", "To take a short road", "To share costs", "To make shapes", "It means skipping steps that should be done."],
  ["What does 'the ball is in your court' mean?", "It is your turn to decide or act", "You won the game", "You are in trouble", "You must play sports", "The next step is yours."],
  ["What does 'to keep an eye on' mean?", "To watch carefully", "To close one eye", "To ignore", "To admire", "It means to watch or look after."],
  ["What does 'to see eye to eye' mean?", "To agree", "To stare", "To meet in person", "To argue", "It means to agree fully."],
  ["What does 'to call it a day' mean?", "To stop working for now", "To start a holiday", "To give a name to a day", "To phone someone", "It means to stop the work for the day."],
 ],
 "Para jumbles": [
  ["Arrange in the right order. P: Then she checked the test results. Q: Riya opened her laptop. R: Finally, she wrote the bug report. S: She ran the test suite.", "QSPR", "QPSR", "SQPR", "QSRP", "Open laptop (Q), run tests (S), check results (P), write the report (R)."],
  ["Arrange in the right order. P: He applied to five companies. Q: Arjun finished his degree in May. R: Two of them called him for interviews. S: He got an offer in July.", "QPRS", "QRPS", "PQRS", "QPSR", "Degree (Q), apply (P), interviews (R), offer (S)."],
  ["Arrange in the right order. P: Water is poured into the kettle. Q: When the water boils, the tea leaves are added. R: The kettle is switched on. S: The tea is served in cups.", "PRQS", "PQRS", "RPQS", "PRSQ", "Pour water (P), switch on (R), when it boils add leaves (Q), serve (S)."],
  ["Arrange in the right order. P: The customer reported a slow page. Q: The team found a missing database index. R: They added the index. S: The page became fast again.", "PQRS", "QPRS", "PRQS", "PQSR", "Report (P), find the cause (Q), fix (R), result (S)."],
  ["Arrange in the right order. P: Seeds are planted in the soil. Q: The field is ploughed. R: The crop is harvested. S: The plants are watered every week.", "QPSR", "PQSR", "QSPR", "QPRS", "Plough (Q), plant (P), water (S), harvest (R)."],
  ["Arrange in the right order. P: She booked a ticket online. Q: Meera planned a trip to Mysuru. R: On Saturday she took the train. S: She visited the palace and the zoo.", "QPRS", "PQRS", "QRPS", "QPSR", "Plan (Q), book (P), travel (R), visit (S)."],
  ["Arrange in the right order. P: The code was reviewed by a senior. Q: A developer wrote the new feature. R: It was merged and released. S: Review comments were fixed.", "QPSR", "QSPR", "PQSR", "QPRS", "Write (Q), review (P), fix comments (S), release (R)."],
  ["Arrange in the right order. P: People started using phones for payments. Q: Mobile internet became cheap. R: Seeing this, small shops began to show QR codes. S: As a result, cash use in cities went down.", "QPRS", "PQRS", "QRPS", "QPSR", "Cheap data (Q), people pay by phone (P), shops add QR codes (R), less cash (S)."],
 ],
};
// Reading comprehension: short passages we wrote, each with questions.
const RC = [
 ["Many small towns in India now have co-working spaces. A co-working space is an office where people from different companies rent a desk by the day or month. For a young tester or developer, it gives fast internet, power backup and a quiet place to work without moving to a big city. Owners say most of their members work remotely for companies in Bengaluru, Pune or abroad. The main problem is cost: a desk can be expensive for a fresher, so some spaces now offer cheaper student plans.",
  [["What is a co-working space?", "An office where people from different companies rent desks", "A company that hires remote workers", "A training centre for freshers", "A shop that sells internet plans", "The passage defines it as an office where people from different companies rent a desk."],
   ["Who are most members of these spaces, according to owners?", "People who work remotely for companies elsewhere", "Students preparing for exams", "Owners of local shops", "Government employees", "Owners say most members work remotely for companies in big cities or abroad."],
   ["What problem does the passage mention?", "The cost can be high for freshers", "The internet is slow", "There is no power backup", "The spaces are too noisy", "The main problem is cost; some offer cheaper student plans."]]],
 ["Software testing is not only about finding bugs. A good tester first understands what the user needs, then checks whether the product meets that need. Testers write test cases, run them, and report problems clearly so that developers can fix them quickly. Automation helps run the same checks again and again, but it cannot replace thinking. Someone still has to decide what is worth testing and to notice when something feels wrong to a real user.",
  [["According to the passage, what does a good tester do first?", "Understands what the user needs", "Writes automation scripts", "Reports bugs to developers", "Fixes the code", "The passage says a good tester first understands what the user needs."],
   ["What does the passage say about automation?", "It repeats checks but cannot replace thinking", "It replaces manual testers completely", "It is not useful for testing", "It finds every bug", "Automation helps run checks again and again, but it cannot replace thinking."],
   ["What is the main idea of the passage?", "Testing is about understanding users, not only finding bugs", "Automation is the most important skill", "Developers should test their own code", "Bug reports must be long", "The first sentence and the ending carry the main idea."]]],
 ["Solar panels on rooftops are becoming common in Indian homes. The government gives a subsidy that pays for part of the cost, and many families see their electricity bills fall sharply. A rooftop system needs little care: the panels should be cleaned every few weeks because dust reduces the power they make. Most panels last 25 years, so although the first cost is high, a family can save money over time.",
  [["Why should the panels be cleaned every few weeks?", "Dust reduces the power they make", "The subsidy requires it", "They break easily", "Cleaning makes them last 50 years", "Dust reduces the power they make."],
   ["What helps families pay for rooftop solar?", "A government subsidy", "Free panels from companies", "Lower taxes on houses", "Bank loans with no interest", "The government gives a subsidy that pays for part of the cost."],
   ["What can we conclude from the passage?", "Solar costs a lot at first but saves money over time", "Solar panels need a lot of care", "Solar is only for big cities", "Electricity bills go up with solar", "The last sentence says the first cost is high but a family can save money over time."]]],
 ["A good resume for a fresher fits on one page. It starts with a short summary of skills, then lists projects with what the student built and which tools were used. Companies often use software to scan resumes for keywords, so the words in the resume should match the job description, but only where they are true. A plain layout without tables or images is easier for such software to read.",
  [["Why should a resume use words from the job description?", "Software scans resumes for keywords", "It makes the resume longer", "Managers like long words", "It hides missing skills", "Companies often use software to scan resumes for keywords."],
   ["What layout does the passage suggest?", "A plain layout without tables or images", "A colourful two-page design", "A layout full of charts", "A layout with a large photo", "A plain layout is easier for the software to read."],
   ["What warning does the passage give about keywords?", "Use them only where they are true", "Use as many as possible", "Never use keywords", "Put them in a hidden section", "It says the words should match the job description, but only where they are true."]]],
];
// Technical MCQs: computer basics asked in service-company tests.
const T = {
 "Operating systems": [
  ["Which of these is NOT an operating system?", "MySQL", "Linux", "Windows", "Android", "MySQL is a database; the others are operating systems."],
  ["What is a process?", "A program that is running", "A file saved on disk", "A part of the CPU", "A type of memory", "A process is a program in execution."],
  ["What is a deadlock?", "Processes waiting for each other forever", "A process that ends early", "A crash of the hard disk", "A very fast process", "In a deadlock each process holds a resource and waits for another's."],
  ["Which scheduling gives each process a fixed time slice in turn?", "Round Robin", "First Come First Served", "Shortest Job First", "Priority with no time limit", "Round Robin gives each process a time quantum in turn."],
  ["What is virtual memory?", "Using disk space as extra memory", "Memory inside the CPU", "Memory on a graphics card", "Memory that cannot be used", "Virtual memory uses disk to extend RAM."],
  ["What is a thread?", "A small unit of work inside a process", "A cable that joins computers", "A whole program", "A type of file", "A process can have many threads that share its memory."],
  ["What does the kernel do?", "Manages the hardware and core services of the OS", "Shows icons on the desktop", "Edits documents", "Browses the web", "The kernel is the core of the OS."],
  ["What is thrashing?", "The system spends most time swapping pages", "A virus attack", "The CPU overheating", "A very fast disk", "Too many page faults make the system slow."],
  ["Which memory is the fastest?", "CPU registers", "RAM", "Hard disk", "SSD", "Registers are inside the CPU and fastest."],
  ["What is a semaphore used for?", "Controlling access to shared resources", "Storing files", "Speeding up the network", "Drawing graphics", "Semaphores help processes take turns on shared resources."],
 ],
 "DBMS": [
  ["What does a primary key do?", "Identifies each row uniquely", "Links two tables", "Sorts the table", "Encrypts data", "A primary key is unique and not null for each row."],
  ["What does a foreign key do?", "Refers to the primary key of another table", "Makes rows unique", "Deletes duplicate rows", "Stores passwords", "A foreign key links one table to another."],
  ["Which normal form removes partial dependency?", "Second normal form (2NF)", "First normal form (1NF)", "Third normal form (3NF)", "BCNF only", "2NF removes partial dependency on part of a composite key."],
  ["What does ACID stand for in transactions?", "Atomicity, Consistency, Isolation, Durability", "Access, Control, Integrity, Data", "Atomicity, Control, Index, Durability", "Accuracy, Consistency, Isolation, Data", "These are the four properties of a reliable transaction."],
  ["Which SQL command removes all rows but keeps the table?", "TRUNCATE", "DROP", "DELETE TABLE", "REMOVE", "TRUNCATE empties the table; DROP removes the table itself."],
  ["Which clause filters groups after GROUP BY?", "HAVING", "WHERE", "ORDER BY", "LIMIT", "HAVING filters groups; WHERE filters rows before grouping."],
  ["Which JOIN returns only matching rows from both tables?", "INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "CROSS JOIN", "An inner join keeps rows that match on both sides."],
  ["What does an index mainly do?", "Speeds up searching", "Saves disk space", "Removes duplicates", "Backs up data", "An index makes lookups faster, at some cost to writes."],
  ["Which is a NoSQL database?", "MongoDB", "MySQL", "PostgreSQL", "Oracle Database", "MongoDB stores documents, not tables."],
  ["What does 'Atomicity' mean?", "All steps of a transaction happen, or none do", "Data is saved for ever", "Transactions run one at a time", "Data stays correct", "Atomicity means all or nothing."],
  ["Which command is used to change existing rows?", "UPDATE", "ALTER", "MODIFY", "CHANGE", "UPDATE changes data in rows; ALTER changes the table structure."],
  ["What is a view in SQL?", "A saved query that acts like a table", "A copy of the database", "A type of index", "A user account", "A view is a virtual table defined by a query."],
 ],
 "Networks": [
  ["How many layers does the OSI model have?", "7", "4", "5", "6", "Physical, Data link, Network, Transport, Session, Presentation, Application."],
  ["Which protocol gives reliable, ordered delivery?", "TCP", "UDP", "IP", "ICMP", "TCP checks delivery and order; UDP does not."],
  ["What does DNS do?", "Turns names like example.com into IP addresses", "Encrypts web pages", "Assigns MAC addresses", "Blocks viruses", "DNS is like a phone book for the internet."],
  ["Which port does HTTPS use by default?", "443", "80", "21", "25", "HTTP uses 80 and HTTPS uses 443."],
  ["Which device joins different networks and routes packets?", "Router", "Switch", "Hub", "Repeater", "A router forwards packets between networks."],
  ["What does DHCP do?", "Gives IP addresses to devices automatically", "Translates names to addresses", "Sends email", "Checks passwords", "DHCP hands out IP settings."],
  ["Which layer of OSI does IP work at?", "Network layer", "Transport layer", "Data link layer", "Application layer", "IP addressing and routing is the network layer."],
  ["What is a MAC address?", "A hardware address of a network card", "An Apple computer's IP", "A website address", "A type of password", "MAC addresses identify network interfaces."],
  ["Which is faster but does not check delivery?", "UDP", "TCP", "FTP", "SMTP", "UDP is used for video calls and games where speed matters."],
  ["What does a firewall do?", "Allows or blocks network traffic by rules", "Speeds up the internet", "Stores web pages", "Cools the server", "A firewall filters traffic."],
  ["How many bits are in an IPv4 address?", "32", "64", "128", "16", "IPv4 has 32 bits; IPv6 has 128."],
 ],
 "OOP": [
  ["Which is NOT one of the four pillars of OOP?", "Compilation", "Encapsulation", "Inheritance", "Polymorphism", "The four are encapsulation, abstraction, inheritance and polymorphism."],
  ["What is encapsulation?", "Keeping data and methods together and hiding details", "Making many copies of a class", "Running code faster", "Writing code in one file", "Encapsulation bundles data with the methods that use it."],
  ["Method overloading means:", "Same method name with different parameters", "Same method in parent and child", "A method that calls itself", "A method with no body", "Overloading is decided at compile time by the parameters."],
  ["Method overriding means:", "A child class gives its own version of a parent method", "Two methods with different names", "A method with many parameters", "Deleting a method", "Overriding is decided at run time."],
  ["What is a constructor?", "A special method that runs when an object is created", "A method that deletes objects", "A variable in a class", "A type of loop", "It sets up a new object."],
  ["What is an abstract class?", "A class that cannot be created directly and may have unfinished methods", "A class with no methods", "A class that is very small", "A class used only once", "Abstract classes are meant to be extended."],
  ["Which keyword makes one class inherit from another class in Java?", "extends", "implements", "inherits", "super", "class B extends A. A class uses implements for an interface."],
  ["What is polymorphism?", "One name, many forms", "Many classes in one file", "Hiding data", "Copying objects", "The same call can behave differently for different objects."],
  ["What is an interface in Java?", "A set of method signatures a class promises to implement", "A screen design", "A kind of variable", "A loop statement", "A class implements an interface."],
  ["What is an object?", "An instance of a class", "A blueprint", "A function", "A file", "A class is a blueprint; an object is made from it."],
 ],
 "Data structures": [
  ["Which data structure works Last In, First Out?", "Stack", "Queue", "Array", "Tree", "A stack is LIFO."],
  ["Which data structure works First In, First Out?", "Queue", "Stack", "Graph", "Heap", "A queue is FIFO."],
  ["Best-case time to search a sorted array with binary search?", "O(1)", "O(n)", "O(log n)", "O(n²)", "If the middle item is the target, it is found at once."],
  ["Worst-case time of binary search?", "O(log n)", "O(n)", "O(1)", "O(n log n)", "It halves the search space each step."],
  ["Which sort has O(n log n) time in the worst case?", "Merge sort", "Quick sort", "Bubble sort", "Insertion sort", "Merge sort is always O(n log n); quick sort can be O(n²)."],
  ["Which traversal of a binary search tree gives sorted order?", "Inorder", "Preorder", "Postorder", "Level order", "Inorder visits left, root, right."],
  ["What is a linked list?", "Nodes where each points to the next", "A list stored in one block", "A sorted array", "A table of keys", "Each node holds data and a link."],
  ["Which structure is used for breadth-first search?", "Queue", "Stack", "Heap", "Set", "BFS visits level by level using a queue."],
  ["What does a hash table give on average for lookup?", "O(1)", "O(log n)", "O(n)", "O(n²)", "Hashing jumps straight to the bucket."],
  ["Which is a non-linear data structure?", "Tree", "Array", "Stack", "Queue", "Trees and graphs are non-linear."],
  ["A min-heap always keeps which item at the top?", "The smallest", "The largest", "The newest", "The oldest", "In a min-heap the root is the minimum."],
 ],
 "Programming": [
  ["In C, which symbol ends a statement?", ";", ":", ".", ",", "Every C statement ends with a semicolon."],
  ["Which of these is a valid variable name in C?", "total_marks", "2total", "total-marks", "int", "Names cannot start with a digit, contain '-', or be keywords."],
  ["What is the size of a char in C?", "1 byte", "2 bytes", "4 bytes", "Depends on the value", "char is always 1 byte."],
  ["Which keyword makes a variable keep its value between function calls in C?", "static", "const", "extern", "auto", "A static local variable keeps its value."],
  ["What does 'break' do inside a loop?", "Leaves the loop", "Skips to the next turn", "Ends the program", "Restarts the loop", "break exits the loop; continue skips one turn."],
  ["In Java, which is the entry point of a program?", "public static void main(String[] args)", "public void start()", "static int run()", "void begin(String args)", "The JVM starts at main."],
  ["In Python, which type is immutable?", "tuple", "list", "dict", "set", "Tuples cannot be changed after creation."],
  ["What does Python's len('hello') return?", "5", "4", "6", "hello", "There are 5 characters."],
  ["Which loop always runs at least once?", "do-while", "while", "for", "for-each", "do-while checks the condition after the body."],
  ["What is recursion?", "A function calling itself", "A loop inside a loop", "A variable with two names", "A type of array", "Recursion solves a problem by calling itself on smaller parts."],
  ["In Java, which collection does not allow duplicates?", "Set", "List", "ArrayList", "Array", "A Set keeps each value once."],
  ["What does a compiler do?", "Translates the whole source code into machine code", "Runs code line by line only", "Finds bugs automatically", "Designs the user screen", "A compiler translates before running; an interpreter runs line by line."],
 ],
 "Software engineering and testing": [
  ["Which SDLC model finishes each phase before the next begins?", "Waterfall", "Agile", "Spiral", "Scrum", "Waterfall moves step by step."],
  ["In Agile Scrum, what is a sprint?", "A short fixed time to finish planned work", "A long project plan", "A type of bug", "A testing tool", "Sprints are usually 1 to 4 weeks."],
  ["What is regression testing?", "Testing old features again after a change", "Testing only new features", "Testing speed", "Testing by users", "It checks that nothing old broke."],
  ["What is unit testing?", "Testing the smallest parts of code on their own", "Testing the whole system", "Testing by customers", "Testing the network", "Unit tests check single functions or classes."],
  ["Black-box testing means:", "Testing without looking at the code", "Testing the code line by line", "Testing in a dark room", "Testing only security", "The tester checks inputs and outputs."],
  ["What is a test case?", "Steps, data and expected result to check one thing", "A bag for test tools", "A bug report", "A code review", "It says what to do and what should happen."],
  ["Which tool is used for version control?", "Git", "Jira", "Excel", "Selenium", "Git tracks changes to code."],
  ["What is Selenium mainly used for?", "Automating web browser tests", "Designing databases", "Writing documents", "Managing servers", "Selenium drives browsers for testing."],
  ["What does CI in CI/CD stand for?", "Continuous Integration", "Code Inspection", "Central Install", "Customer Interface", "Code is merged and tested often."],
  ["What is the severity of a bug?", "How much harm it does to the product", "How soon it must be fixed", "Who found it", "When it was found", "Severity is impact; priority is urgency."],
 ],
 "Cloud and security": [
  ["Which is a cloud service model?", "SaaS", "LAN", "HTML", "RAM", "IaaS, PaaS and SaaS are the three main models."],
  ["Gmail is an example of:", "Software as a Service (SaaS)", "Infrastructure as a Service", "Platform as a Service", "A local app only", "You use the software over the internet."],
  ["What does phishing mean?", "Tricking people into giving private details", "A fast network", "A backup method", "A programming language", "Fake emails or sites steal passwords."],
  ["What makes a strong password?", "Long, with mixed letters, numbers and symbols", "Your name and birth year", "The word password", "Only numbers", "Length and variety make it hard to guess."],
  ["What does encryption do?", "Turns data into a form only the right key can read", "Deletes old data", "Speeds up the computer", "Copies files", "Encryption protects data in transit and at rest."],
  ["What is two-factor authentication?", "Logging in with two kinds of proof", "Using two passwords", "Two people sharing an account", "Logging in twice a day", "Something you know plus something you have."],
  ["Which company runs AWS?", "Amazon", "Microsoft", "Google", "IBM", "AWS is Amazon Web Services."],
  ["What is malware?", "Software made to harm a computer", "A slow computer", "A broken cable", "A free app", "Viruses, worms and ransomware are malware."],
 ],
 "Office tools": [
  ["In MS Excel, which function adds a range of cells?", "SUM", "ADD", "TOTAL", "PLUS", "=SUM(A1:A10)."],
  ["In Excel, what does =AVERAGE(B2:B6) give?", "The mean of the five cells", "The largest value", "The count of cells", "The total", "AVERAGE returns the mean."],
  ["Which Excel feature finds a value in the first column of a table and returns a value from the same row?", "VLOOKUP", "COUNTIF", "CONCAT", "TRIM", "VLOOKUP looks up vertically."],
  ["In MS Word, which shortcut makes text bold?", "Ctrl + B", "Ctrl + I", "Ctrl + U", "Ctrl + D", "Ctrl + B bold, Ctrl + I italic, Ctrl + U underline."],
  ["Which shortcut undoes the last action in most programs?", "Ctrl + Z", "Ctrl + Y", "Ctrl + X", "Ctrl + A", "Ctrl + Z undo; Ctrl + Y redo."],
  ["In Excel, what does $A$1 mean in a formula?", "An absolute reference that does not change when copied", "A cell with money", "A hidden cell", "A cell with an error", "$ fixes the row and column."],
  ["Which program is used to make slide presentations?", "PowerPoint", "Excel", "Outlook", "Access", "PowerPoint makes slides."],
  ["In Excel, which function counts cells that meet a condition?", "COUNTIF", "COUNT", "SUMIF", "IF", "=COUNTIF(A1:A10, \">50\")."],
 ],
};
// Work-style choices (Amazon-style): our own scenarios; the best answer follows customer focus, ownership and honesty.
const SJT = [
 ["Your feature is ready, but in final testing you notice a rare bug that could show wrong prices to a few customers. The release is today. What do you do?", "Tell your manager, explain the risk, and suggest delaying or fixing it first", "Release it; it affects only a few customers", "Release it and fix the bug quietly next week", "Ask a teammate to decide for you", "Customer impact comes first, and being open about the risk lets the team decide well."],
 ["A teammate is stuck on a task that blocks your work. You know how to fix it. What do you do?", "Offer to help or pair with them, then continue your own work", "Wait until they finish", "Complain to the manager", "Redo their work without telling them", "Helping unblock the team shows ownership and teamwork."],
 ["You made a mistake that caused a test environment to go down for an hour. What do you do?", "Tell the team at once, fix it, and share what will stop it happening again", "Fix it quietly and say nothing", "Blame the tool", "Wait for someone else to notice", "Owning mistakes and preventing repeats builds trust."],
 ["A customer asks for a feature that would take three months. A simple change could solve most of their problem in a week. What do you do?", "Offer the quick change now and discuss the bigger feature later", "Refuse the request", "Start the three-month work at once without checking", "Ignore the request", "Delivering value early while keeping the long-term need in view helps the customer most."],
 ["You are given a task with unclear requirements and a close deadline. What do you do?", "Ask a few focused questions, make reasonable assumptions, write them down and start", "Wait until every detail is clear", "Guess and say nothing about it", "Give the task back", "Bias for action with clear assumptions keeps work moving safely."],
 ["You find a way to make a daily report run in 5 minutes instead of 2 hours. It is not your task. What do you do?", "Share the idea with the owner and offer to help build it", "Keep it to yourself", "Change their code without asking", "Wait for your yearly review to mention it", "Improving things for the team, with the owner's agreement, shows ownership."],
 ["In a meeting, a senior engineer proposes a design you believe has a security flaw. What do you do?", "Politely raise the concern with your reasons and data", "Stay silent because they are senior", "Complain after the meeting to others", "Agree, then build it your own way", "Disagreeing respectfully with facts is expected; once decided, commit."],
 ["Your team decides on an approach you did not prefer, after a fair discussion. What do you do?", "Commit fully and help it succeed", "Keep arguing in every meeting", "Work slowly on it", "Build your own version on the side", "Disagree and commit: once a decision is made, support it."],
 ["You have two urgent tasks and time for only one today. What do you do?", "Check which matters more for the customer, agree it with your manager, and tell the other person", "Do the easier one", "Do both badly", "Do neither and wait", "Prioritise by impact and keep people informed."],
 ["A tool you need is missing, and getting approval will take a week. A free, approved alternative exists. What do you do?", "Use the approved alternative and note it for the team", "Wait a week doing nothing", "Install an unapproved tool", "Tell your manager you cannot work", "Frugality and resourcefulness: work with what is available, within the rules."],
 ["You are asked to learn a new language for a project in two weeks. What do you do?", "Make a short learning plan, practise daily and ask for a code review early", "Say you cannot do it", "Copy code without understanding it", "Wait for training to be arranged", "Learning quickly and asking for feedback early shows a learner's mindset."],
 ["Your manager praises you for work that was mostly done by a teammate. What do you do?", "Say clearly that your teammate did most of it", "Accept the praise quietly", "Change the topic", "Claim it was all yours", "Honesty and giving credit build trust."],
 ["A customer complaint reaches you late on Friday. It is not serious but the customer is upset. What do you do?", "Reply the same day to acknowledge it and give a clear time for the fix", "Wait until Monday to reply", "Forward it to someone else without a note", "Tell the customer it is not your problem", "Quick, clear communication shows customer focus."],
 ["You notice the team's tests often pass even when the feature is broken. What do you do?", "Show an example to the team and propose better checks", "Ignore it because tests are passing", "Delete the tests", "Wait for a bug in production", "High standards: raise quality problems early with evidence."],
];
// Topics for essays and story writing.
const ESSAY = ["The role of technology in rural India", "Should coding be taught in every school?", "Online learning versus classroom learning", "How social media affects young people", "Electric vehicles: the future of transport in India", "Why time management matters for students", "The importance of learning English for jobs", "Work from home: good or bad?", "How artificial intelligence will change jobs", "Saving water in Indian cities", "Digital payments and small shops", "The value of internships for students", "Why reading books still matters", "Cleanliness and public health", "Should students do part-time jobs?", "How to stay healthy while studying", "The importance of cyber security for everyone", "Start-ups and the Indian economy", "Team work versus working alone", "A mistake that taught you something"];
const STORY = ["A student finds a lost wallet at the bus stand", "The day the power went off before an online exam", "A small village gets internet for the first time", "Two friends start a tiny business together", "A tester finds a bug just before a big launch", "A first day at a new job", "A shopkeeper learns to use digital payments", "A team that wins after losing three times", "A girl who teaches her grandmother to use a phone", "An unexpected call from a recruiter"];
const ESSAY_CHECK = ["I stayed on the topic from start to end", "I had an opening, a middle and an ending", "I wrote at least 200 words", "Each paragraph had one main idea", "I read it again and fixed spelling and grammar"];
// Spoken English: read aloud, or listen and repeat.
const SPEAK = ["Please send me the updated report before the meeting tomorrow.", "Our team fixed the login issue and tested it on three browsers.", "I would like to learn more about the projects in your company.", "The train to Mysuru leaves from platform number four at six thirty.", "Customers expect quick answers and clear information.", "She has been working on the payment module for two weeks.", "Could you please explain the steps once again?", "We should back up the data before we update the server.", "Regular practice is the best way to improve your speaking.", "The new feature will be released to all users next month.", "I enjoy solving problems and working with people.", "Water the plants in the morning when the weather is cool.", "Our college organised a hackathon with over two hundred students.", "Testing early saves time and money later.", "Please mute your microphone when you are not speaking.", "The weather report says it will rain heavily this evening.", "I completed an online course on databases last semester.", "Every bug report should have clear steps to reproduce it.", "Thank you for giving me the chance to attend this interview.", "Bengaluru is known as the Silicon Valley of India."];
const SPEAK_Q = ["Describe your home town in four or five sentences.", "What did you do last weekend?", "Tell me about a book or film you liked and why.", "How do you usually prepare for an exam?", "What is your favourite subject and why?", "Describe a day when everything went wrong.", "What would you change about your college?", "Explain how to make tea to someone who has never made it.", "Talk about a person who inspires you.", "What do you want to be doing in three years?"];
// Interview questions we wrote (the site's course questions are added from QB when this runs on the site).
const TALK = {
 hr: ["Tell me about yourself.", "Why do you want to join our company?", "What are your strengths?", "What is one weakness you are working on?", "Where do you see yourself in five years?", "Are you willing to relocate to any city?", "Are you comfortable with night shifts or rotational shifts?", "Why should we hire you?", "What do you know about our company?", "Tell me about a time you worked in a team.", "How do you handle pressure or tight deadlines?", "What motivates you?", "Tell me about a failure and what you learned.", "Do you have any questions for us?", "Why did you choose engineering?", "How do you keep learning new things?", "Describe your ideal workplace.", "What will you do if you get a better offer after joining?", "Are you okay with a service agreement or bond period?", "Tell me about your family background in brief."],
 mr: ["Your project is late and the client is unhappy. What do you do?", "A teammate is not doing their share of work. How do you handle it?", "You disagree with your manager's decision. What do you do?", "How would you explain a technical problem to a non-technical client?", "You are given a task in a technology you do not know. What will you do?", "How do you plan your work when you have many tasks?", "Tell me about a time you took the lead.", "What would you do if you found a mistake in work already sent to the client?", "How do you handle criticism?", "If you had to choose between quality and meeting the deadline, what would you do?", "Describe a situation where you had to convince someone.", "How would you handle a team member from a different culture?"],
 lp: ["Tell me about a time you went beyond what the customer asked for.", "Tell me about a time you took ownership of a problem that was not yours.", "Tell me about a time you made a decision quickly without all the data.", "Tell me about a time you disagreed with your team. What happened?", "Tell me about a time you failed. What did you learn?", "Tell me about a time you simplified something complex.", "Tell me about a time you learned something new very quickly.", "Tell me about a time you set a high standard for yourself or your team.", "Tell me about a time you had to deliver with limited resources.", "Tell me about a time you earned the trust of a difficult person.", "Tell me about a time you dived deep into data to find the cause of a problem.", "Tell me about a time you had to admit a mistake.", "Tell me about a time you helped a teammate grow.", "Tell me about a time you had to choose between two good options."],
 proj: ["Explain your final-year project in two minutes.", "What was your exact role in the project?", "What was the hardest problem in your project and how did you solve it?", "Which technologies did you use and why?", "How did you test your project?", "If you did the project again, what would you change?", "How would your project handle 10 times more users?", "Explain the database design of your project.", "What did you learn from your internship?", "Show me how one feature of your project works, step by step.", "How did you divide work in your project team?", "What bugs did you face and how did you find them?"],
 design: ["Design a URL shortener. What are the main parts?", "Design a parking lot system: what classes would you create?", "How would you design a simple chat app?", "How would you store and search a million products quickly?", "Design an elevator system for a building.", "Design a library management system.", "How would you design a rate limiter for an API?", "How would you design a news feed?", "Design a ticket booking system that stops double booking.", "How would you cache results to make a slow page fast?"],
 growth: ["Tell me about a time you got feedback that was hard to hear. What did you do?", "What is something you taught yourself recently?", "Tell me about a time you changed your mind after learning something new.", "How do you learn from code reviews?", "Tell me about a project that did not go as planned.", "How do you help others in your team learn?", "What do you do when you are stuck on a problem for hours?", "Tell me about a time you asked for help."],
 dbms: ["What is normalisation? Explain 1NF, 2NF and 3NF with an example.", "What is the difference between DELETE, TRUNCATE and DROP?", "Explain ACID properties.", "What is an index and when should you not use one?", "Difference between primary key, unique key and foreign key?", "What are joins? Explain inner and left join.", "Write a query to find the second highest salary.", "What is a transaction?", "What is the difference between SQL and NoSQL databases?", "What is a stored procedure?"],
};
const ALL_TECH = Object.keys(T);
return { V, RC, T, SJT, ESSAY, STORY, ESSAY_CHECK, SPEAK, SPEAK_Q, TALK, ALL_TECH };
})();

;
/* ---- js/co/companies.js ---- */
// Company practice: who each company is and the shape of its fresher hiring rounds (added 22 Dec 2026).
// The patterns are the ones widely reported for 2025-26 drives by students and placement cells; companies change
// them often, so every page says "your invite email is final". All practice questions are our own (see gen.js and
// banks.js): nothing is copied from real papers. Links go only to each company's own careers site.
// Section types: quant, reason, verbal, tech, pseudo (output of code, style c | pseudo | py), sql, coding (problems
// where you type the output for a fresh input), essay, speak (read aloud / repeat), sjt (work-style choices),
// talk (interview questions you answer out loud and rate yourself; src lists the question sets).
// timer: "section" = each section has its own clock and closes at 0; "round" = one clock for the whole round.
const COMPANIES = [
 {id:"tcs",name:"TCS",full:"Tata Consultancy Services",kind:"IT services",hq:"Mumbai",since:1968,
  about:"India's largest IT services company and part of the Tata Group. It builds and runs software for banks, shops, airlines, governments and factories in many countries.",
  work:["IT services: building, testing and running software for clients","Its own products such as TCS BaNCS (banking software) and ignio (AI for IT operations)","TCS iON: online exams and learning (the NQT test itself runs on it)","Cloud, data, AI and cyber security projects"],
  roles:["Ninja (entry role)","Digital (higher role, needs a good Advanced section)","Prime (top role)"],
  careers:"https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring",how:"Register on TCS NextStep, then book the NQT (National Qualifier Test).",
  rounds:[
   {name:"NQT Part A: Foundation",timer:"section",what:"Maths, English and reasoning. No negative marking.",
    sections:[{t:"quant",name:"Numerical ability",n:20,min:25},{t:"verbal",name:"Verbal ability",n:25,min:25},{t:"reason",name:"Reasoning ability",n:20,min:25}]},
   {name:"NQT Part B: Advanced",timer:"section",what:"Harder maths and reasoning, then coding. Needed for Digital and Prime.",
    sections:[{t:"quant",name:"Advanced quantitative and reasoning",n:15,min:25,hard:1,mix:"reason"},{t:"coding",name:"Advanced coding",n:2,min:90,tier:"easy-medium"}]},
   {name:"Technical interview",timer:"round",min:30,what:"Your project, one language (C, Java or Python), DBMS, OS and simple coding logic.",
    sections:[{t:"talk",name:"Technical questions",n:8,src:["proj","c","java","python","dbms"]}]},
   {name:"Managerial and HR interview",timer:"round",min:20,what:"Situations at work, team work, relocation, shifts and why TCS.",
    sections:[{t:"talk",name:"Managerial and HR questions",n:8,src:["mr","hr"]}]}]},
 {id:"infosys",name:"Infosys",full:"Infosys Limited",kind:"IT services",hq:"Bengaluru",since:1981,
  about:"One of India's biggest IT services and consulting companies. New joiners train at its large campus in Mysuru before they join a project.",
  work:["Finacle: banking software used by banks in many countries","Infosys Cobalt (cloud) and Infosys Topaz (AI) services","Building and testing apps for retail, finance, health and energy clients","Infosys Springboard: free learning for students"],
  roles:["Systems Engineer (entry role)","Digital Specialist Engineer (DSE)","Specialist Programmer (SP, strong coders)"],
  careers:"https://www.infosys.com/careers/",how:"Apply on the Infosys careers site or through your college. HackWithInfy can lead to SP and DSE offers.",
  rounds:[
   {name:"Online test (Systems Engineer)",timer:"section",what:"Five timed sections with sectional cut-offs. No negative marking.",
    sections:[{t:"reason",name:"Reasoning ability",n:15,min:25},{t:"quant",name:"Mathematical ability",n:10,min:35,hard:1},{t:"verbal",name:"Verbal ability",n:20,min:20},{t:"pseudo",name:"Pseudocode",n:5,min:10,style:"pseudo"},{t:"reason",name:"Puzzle solving",n:4,min:10,hard:1}]},
   {name:"Coding test (SP and DSE)",timer:"round",min:180,what:"Three problems: easy, medium and hard. Only for the higher roles.",
    sections:[{t:"coding",name:"Coding",n:3,tier:"easy-medium-hard"}]},
   {name:"Technical interview",timer:"round",min:30,what:"Your project, OOP, DBMS, SQL and a small program.",
    sections:[{t:"talk",name:"Technical questions",n:8,src:["proj","java","python","dbms","sql"]}]},
   {name:"HR interview",timer:"round",min:15,what:"About you, your strengths, relocation and night shifts.",
    sections:[{t:"talk",name:"HR questions",n:6,src:["hr"]}]}]},
 {id:"wipro",name:"Wipro",full:"Wipro Limited",kind:"IT services",hq:"Bengaluru",since:1945,
  about:"Started in 1945 as a vegetable oil company and moved into IT in the 1980s. Today it is a large IT services and consulting company.",
  work:["Cloud and AI services (its AI platforms are grouped as Wipro Intelligence)","Data and analytics projects","Engineering services for cars, chips and devices","Testing and support of large business software"],
  roles:["Project Engineer through Elite NTH (entry role)","Turbo (higher role for strong coders)"],
  careers:"https://careers.wipro.com/elite",how:"Elite NTH (National Talent Hunt) is Wipro's fresher test. Apply when it opens on the careers site or through your college.",
  rounds:[
   {name:"Elite NTH online test",timer:"section",what:"Aptitude, a short essay and two coding problems.",
    sections:[{t:"quant",name:"Quantitative ability",n:16,min:16},{t:"reason",name:"Logical ability",n:14,min:14},{t:"verbal",name:"Verbal ability",n:18,min:18},{t:"essay",name:"Written communication (essay)",n:1,min:20},{t:"coding",name:"Online programming",n:2,min:60,tier:"easy"}]},
   {name:"Technical and HR interview",timer:"round",min:30,what:"One combined interview: project, coding basics, then HR questions.",
    sections:[{t:"talk",name:"Technical questions",n:6,src:["proj","c","java","python"]},{t:"talk",name:"HR questions",n:4,src:["hr"]}]}]},
 {id:"accenture",name:"Accenture",full:"Accenture plc",kind:"IT services and consulting",hq:"Dublin, Ireland",since:1989,
  about:"A global consulting and technology company. India has its biggest group of employees, with offices in Bengaluru, Hyderabad, Pune, Chennai and more.",
  work:["Moving companies' systems to the cloud","Building and running apps, SAP and Salesforce projects","Data, AI and cyber security work","Design and digital marketing work for clients"],
  roles:["Associate Software Engineer (ASE)","Advanced ASE (higher role, decided by the coding score)"],
  careers:"https://www.accenture.com/in-en/careers/students-graduates",how:"Apply through your college or the Accenture careers site.",
  rounds:[
   {name:"Cognitive and technical assessment",timer:"section",what:"About 90 questions in 90 minutes: English, reasoning and maths (the cognitive part), then computer basics. This is the main elimination round.",
    sections:[{t:"verbal",name:"English ability",n:17,min:17},{t:"reason",name:"Critical and abstract reasoning",n:18,min:18},{t:"quant",name:"Numerical ability",n:15,min:15},{t:"tech",name:"Technical (computer basics, cloud, networks, MS Office, pseudocode)",n:40,min:40,mix:"pseudo"}]},
   {name:"Coding assessment",timer:"round",min:45,what:"Two problems in one language of your choice.",
    sections:[{t:"coding",name:"Coding",n:2,tier:"easy"}]},
   {name:"Communication assessment",timer:"round",min:30,what:"Spoken English, about 20 tasks: read sentences aloud, listen and repeat, answer briefly.",
    sections:[{t:"speak",name:"Speaking",n:20}]},
   {name:"Interview",timer:"round",min:30,what:"Technical and HR questions together.",
    sections:[{t:"talk",name:"Interview questions",n:8,src:["proj","tech","hr"]}]}]},
 {id:"cognizant",name:"Cognizant",full:"Cognizant Technology Solutions",kind:"IT services",hq:"Teaneck, USA",since:1994,
  about:"An IT services company started in Chennai in 1994. Most of its employees work in India.",
  work:["Software for health care, insurance and banks","Cloud, data and AI projects","Testing and support of client systems","Digital engineering for products"],
  roles:["GenC (entry role)","GenC Pro","GenC Next (higher role for strong coders)"],
  careers:"https://careers.cognizant.com/india-en/",how:"Apply through the GenC drive on the Cognizant careers site or through your college.",
  rounds:[
   {name:"Communication assessment",timer:"round",min:30,what:"Spoken English: reading sentences aloud, repeating, short answers and a short story. The real test has about 60 short tasks in about an hour; this practice has 20 of the longer kinds.",
    sections:[{t:"speak",name:"Speaking",n:20}]},
   {name:"Aptitude assessment",timer:"section",what:"Maths, reasoning and English.",
    sections:[{t:"quant",name:"Numerical ability",n:25,min:35},{t:"reason",name:"Reasoning ability",n:35,min:45},{t:"verbal",name:"Verbal ability",n:20,min:20}]},
   {name:"Technical assessment",timer:"section",what:"Computer basics, SQL and coding.",
    sections:[{t:"tech",name:"Technical MCQs",n:15,min:20},{t:"sql",name:"SQL",n:5,min:15},{t:"coding",name:"Coding",n:2,min:60,tier:"easy-medium"}]},
   {name:"Technical and HR interview",timer:"round",min:30,what:"Your project, one language, SQL, then HR questions.",
    sections:[{t:"talk",name:"Technical questions",n:6,src:["proj","java","python","sql"]},{t:"talk",name:"HR questions",n:3,src:["hr"]}]}]},
 {id:"capgemini",name:"Capgemini",full:"Capgemini",kind:"IT services and consulting",hq:"Paris, France",since:1967,
  about:"A French consulting and technology company with a large team in India (Mumbai, Bengaluru, Pune, Hyderabad, Chennai and more). Fresher hiring is called Exceller.",
  work:["Cloud, data and AI projects","Engineering services for cars, planes and telecom","SAP and other business software","Testing and support of client systems"],
  roles:["Analyst (entry role)","Senior Analyst (higher role)"],
  careers:"https://www.capgemini.com/in-en/careers/career-paths/students-and-graduates/technical-graduates/",how:"Apply through the Capgemini careers site or through your college.",
  rounds:[
   {name:"Exceller online test",timer:"section",what:"Pseudocode and computer basics, English, then quick puzzles. The real test uses mini games; we practise the same thinking with puzzles.",
    sections:[{t:"pseudo",name:"Technical MCQs and pseudocode",n:40,min:40,style:"pseudo",mix:"tech"},{t:"verbal",name:"English communication",n:30,min:30},{t:"reason",name:"Quick puzzles (in place of the games)",n:12,min:20}]},
   {name:"Coding round",timer:"round",min:45,what:"Two coding problems.",
    sections:[{t:"coding",name:"Coding",n:2,tier:"easy"}]},
   {name:"Technical and HR interview",timer:"round",min:30,what:"Project, basics, then HR questions.",
    sections:[{t:"talk",name:"Interview questions",n:8,src:["proj","tech","hr"]}]}]},
 {id:"hcltech",name:"HCLTech",full:"HCL Technologies",kind:"IT services",hq:"Noida",since:1976,
  about:"One of India's big IT companies, started in 1976. It has IT services, engineering services and its own software (HCLSoftware).",
  work:["Engineering and research work for chip, car and medical companies","HCLSoftware products","Cloud and IT support for large companies","Data and AI projects"],
  roles:["Graduate Engineer Trainee / Software Engineer (entry role)","Elite and AMP tracks (higher pay for strong, AI-skilled coders)"],
  careers:"https://www.hcltech.com/careers/campus-hiring",how:"Apply through your college or the HCLTech careers site.",
  rounds:[
   {name:"Online test",timer:"round",min:60,what:"60 questions in 60 minutes, four parts. No negative marking.",
    sections:[{t:"quant",name:"Quantitative aptitude",n:15},{t:"reason",name:"Logical reasoning",n:15},{t:"verbal",name:"Verbal ability",n:15},{t:"tech",name:"Technical",n:15}]},
   {name:"Technical interview",timer:"round",min:30,what:"Data structures, a language, DBMS and your project.",
    sections:[{t:"talk",name:"Technical questions",n:8,src:["proj","c","java","dsa","dbms"]}]},
   {name:"HR interview",timer:"round",min:15,what:"About you and joining details.",
    sections:[{t:"talk",name:"HR questions",n:6,src:["hr"]}]}]},
 {id:"techm",name:"Tech Mahindra",full:"Tech Mahindra",kind:"IT services",hq:"Pune",since:1986,
  about:"Part of the Mahindra Group. Known for telecom and network work, plus IT services for many industries.",
  work:["Telecom and 5G network projects","IT services for banks, factories and shops","Testing and support of client systems","Cloud, data and AI work"],
  roles:["Associate Software Engineer (entry role)"],
  careers:"https://careers.techmahindra.com/",how:"Apply through your college or the Tech Mahindra careers site.",
  rounds:[
   {name:"Online test",timer:"section",what:"Aptitude, then technical questions. Sectional cut-offs.",
    sections:[{t:"quant",name:"Quantitative aptitude",n:15,min:20},{t:"reason",name:"Logical reasoning",n:15,min:20},{t:"verbal",name:"English",n:15,min:15},{t:"tech",name:"Technical",n:15,min:30,mix:"pseudo"}]},
   {name:"Story writing",timer:"round",min:15,what:"Write a short story or paragraph on a topic.",
    sections:[{t:"essay",name:"Story writing",n:1,story:1}]},
   {name:"Technical and HR interview",timer:"round",min:30,what:"Project, basics, then HR questions.",
    sections:[{t:"talk",name:"Interview questions",n:8,src:["proj","tech","hr"]}]}]},
 {id:"ibm",name:"IBM",full:"International Business Machines",kind:"Technology and consulting",hq:"Armonk, USA",since:1911,
  about:"One of the oldest computer companies. IBM India has big teams in Bengaluru, Pune, Hyderabad and other cities.",
  work:["Hybrid cloud and Red Hat software","watsonx: AI and data platform","IBM Consulting projects for clients","Mainframes and servers used by banks"],
  roles:["Associate System Engineer (entry role)","Associate Software Engineer"],
  careers:"https://www.ibm.com/careers",how:"Apply on the IBM careers site (search for India entry-level roles) or through your college.",
  rounds:[
   {name:"Online assessment",timer:"section",what:"Coding, English and quick thinking puzzles.",
    sections:[{t:"coding",name:"Coding",n:2,min:55,tier:"easy-medium"},{t:"verbal",name:"English language",n:15,min:15},{t:"reason",name:"Quick puzzles (in place of the games)",n:12,min:15}]},
   {name:"Technical interview",timer:"round",min:30,what:"Your project, coding, DBMS and cloud basics.",
    sections:[{t:"talk",name:"Technical questions",n:8,src:["proj","tech","dbms"]}]},
   {name:"HR interview",timer:"round",min:15,what:"About you and joining details.",
    sections:[{t:"talk",name:"HR questions",n:6,src:["hr"]}]}]},
 {id:"deloitte",name:"Deloitte",full:"Deloitte (India and US-India offices)",kind:"Consulting",hq:"London, UK (network)",since:1845,
  about:"A large professional services network: audit, tax, consulting and risk. Its India offices hire engineers for technology consulting.",
  work:["Technology consulting: building and testing systems for clients","SAP, Oracle and Salesforce projects","Cyber security and risk work","Data and AI projects"],
  roles:["Analyst (entry role)"],
  careers:"https://www.deloitte.com/ui/en/careers/students.html",how:"Deloitte hires freshers mainly through college drives (often called NLA).",
  rounds:[
   {name:"Online test",timer:"round",min:90,what:"About 65 questions and 2 coding problems in 90 minutes.",
    sections:[{t:"verbal",name:"English",n:13},{t:"reason",name:"Reasoning",n:12},{t:"quant",name:"Maths",n:10},{t:"tech",name:"Technical",n:30,mix:"pseudo"},{t:"coding",name:"Coding",n:2,tier:"easy"}]},
   {name:"Interview",timer:"round",min:30,what:"Technical and HR questions together.",
    sections:[{t:"talk",name:"Interview questions",n:8,src:["proj","tech","hr"]}]}]},
 {id:"ltimindtree",name:"LTM (LTIMindtree)",full:"LTM Limited, earlier called LTIMindtree",kind:"IT services",hq:"Mumbai",since:2022,
  about:"Formed in 2022 when L&T Infotech and Mindtree joined, and renamed LTM in 2026. Part of the Larsen & Toubro (L&T) group.",
  work:["Cloud and data projects","Software for banks, insurance and media","Testing and support of client systems","AI work for clients"],
  roles:["Graduate Engineer Trainee (entry role)"],
  careers:"https://careers.ltimindtree.com/",how:"Apply through your college or the LTIMindtree careers site.",
  rounds:[
   {name:"Online test",timer:"section",what:"Maths, reasoning, English, computer basics and coding.",
    sections:[{t:"quant",name:"Quantitative aptitude",n:10,min:20},{t:"reason",name:"Logical reasoning",n:15,min:25},{t:"verbal",name:"Verbal ability",n:20,min:20},{t:"tech",name:"Computer science MCQs",n:10,min:10},{t:"coding",name:"Coding",n:2,min:45,tier:"easy"}]},
   {name:"Technical interview",timer:"round",min:30,what:"Your project, a language and DBMS.",
    sections:[{t:"talk",name:"Technical questions",n:8,src:["proj","java","python","dbms"]}]},
   {name:"HR interview",timer:"round",min:15,what:"About you and joining details.",
    sections:[{t:"talk",name:"HR questions",n:6,src:["hr"]}]}]},
 {id:"zoho",name:"Zoho",full:"Zoho Corporation",kind:"Product company",hq:"Chennai",since:1996,
  about:"An Indian software product company with more than 55 apps for businesses (Zoho CRM, Zoho Books, Zoho Mail and others). It hires for skill and does not ask for a degree.",
  work:["Its own apps: CRM, accounting, mail, office tools","Zoho One: all its apps in one plan","Its own data centres and security","Zoho Schools of Learning: training for school leavers"],
  roles:["Member Technical Staff / Software Developer"],
  careers:"https://www.zoho.com/careers/",how:"Apply on the Zoho careers site. Zoho mostly hires off-campus.",
  rounds:[
   {name:"Written test",timer:"round",min:60,what:"10 aptitude and 10 predict-the-output questions in C. No options: you write the answer.",
    sections:[{t:"quant",name:"Aptitude (write the answer)",n:10,fill:1,hard:1},{t:"pseudo",name:"C output (write the answer)",n:10,style:"c",fill:1}]},
   {name:"Basic programming",timer:"round",min:120,what:"Five programs: patterns, arrays and strings.",
    sections:[{t:"coding",name:"Programming",n:5,tier:"easy"}]},
   {name:"Advanced programming",timer:"round",min:180,what:"Build a small application (for example a booking system) with menus and data.",
    sections:[{t:"coding",name:"Advanced problems",n:2,tier:"medium"}]},
   {name:"Technical HR and HR",timer:"round",min:30,what:"Questions on your programs, puzzles, then HR.",
    sections:[{t:"talk",name:"Interview questions",n:8,src:["proj","c","dsa","hr"]}]}]},
 {id:"amazon",name:"Amazon",full:"Amazon",kind:"Product company",hq:"Seattle, USA",since:1994,
  about:"Online shopping, AWS cloud, Prime Video and Alexa. Amazon has large tech teams in Bengaluru, Hyderabad and Chennai.",
  work:["Amazon.in shopping, payments and delivery systems","AWS: cloud services used by companies","Alexa, Prime Video and Kindle","Its 16 Leadership Principles guide every interview"],
  roles:["SDE 1 (Software Development Engineer)","SDE intern"],
  careers:"https://www.amazon.jobs/",how:"Apply on amazon.jobs (search for SDE in India) or through your college.",
  rounds:[
   {name:"Online assessment",timer:"section",what:"Coding problems, then work-style questions about how you work. Recent invites also add an AI-assisted task inside a code project.",
    sections:[{t:"coding",name:"Coding",n:2,min:90,tier:"medium"},{t:"sjt",name:"Work style and work simulation",n:12,min:30}]},
   {name:"Interview 1: coding",timer:"round",min:60,what:"One or two data structure problems, explained out loud, plus Leadership Principle questions.",
    sections:[{t:"talk",name:"Problem solving",n:3,src:["dsa"]},{t:"talk",name:"Leadership Principles",n:3,src:["lp"]}]},
   {name:"Interview 2: coding and design",timer:"round",min:60,what:"Harder problems and a small design question.",
    sections:[{t:"talk",name:"Problem solving and design",n:4,src:["dsa","design"]},{t:"talk",name:"Leadership Principles",n:2,src:["lp"]}]},
   {name:"Bar raiser",timer:"round",min:60,what:"A senior interviewer checks the bar: Leadership Principles in depth, plus a problem.",
    sections:[{t:"talk",name:"Leadership Principles in depth",n:5,src:["lp"]},{t:"talk",name:"Problem",n:1,src:["dsa"]}]}]},
 {id:"microsoft",name:"Microsoft",full:"Microsoft",kind:"Product company",hq:"Redmond, USA",since:1975,
  about:"Windows, Office, Azure cloud, GitHub, LinkedIn and Copilot. The India Development Center in Hyderabad (with teams in Bengaluru and Noida) builds parts of these products.",
  work:["Azure cloud and AI services","Microsoft 365 and Copilot","Windows, Teams and Bing","GitHub and developer tools"],
  roles:["Software Engineer (new graduate)","Explore internship (pre-final year)"],
  careers:"https://careers.microsoft.com/",how:"Mostly campus hiring; also apply on the Microsoft careers site.",
  rounds:[
   {name:"Online coding test",timer:"round",min:90,what:"Two or three problems on arrays, strings, trees and graphs.",
    sections:[{t:"coding",name:"Coding",n:3,tier:"medium-hard"}]},
   {name:"Technical interview 1",timer:"round",min:60,what:"Data structure problems, explained out loud.",
    sections:[{t:"talk",name:"Problem solving",n:4,src:["dsa"]}]},
   {name:"Technical interview 2",timer:"round",min:60,what:"Problems, design and your project.",
    sections:[{t:"talk",name:"Design and project",n:4,src:["design","proj","dsa"]}]},
   {name:"Final interview (often with a senior manager)",timer:"round",min:45,what:"Growth mindset, team work and why Microsoft.",
    sections:[{t:"talk",name:"Behaviour and mindset",n:6,src:["growth","hr"]}]}]}
];

// ---------- recruiting facts (pay, eligibility, hiring calendar) ----------
// Checked in December 2026 from the companies' own careers pages where they say it, and from public job posts and
// student reports where they don't. These change every year, so the page always says "as reported" and points to the
// company's own site. pay: [role, package]; elig and cal: short lines in simple English.
const REC_CHECKED = "December 2026";
const REC = {
 tcs:{pay:[["Ninja","₹3.4–3.6 LPA"],["Digital","₹7–7.3 LPA"],["Prime","₹9–11.5 LPA"]],
  elig:["B.E., B.Tech, M.E., M.Tech, MCA or M.Sc. All branches can apply.","60% or more in 10th, 12th, diploma (if any) and degree.","At most 1 active backlog when you take the test. Clear it before you join.","Gap in studies: not more than 2 years.","Final-year students and the last 2 batches can usually apply."],
  cal:["Campus drives: about August to December of your final year.","Off campus (All India NQT hiring): about once a year. The last one took registrations from 18 Feb to 20 Mar 2026, with tests from 10 Mar 2026.","Registration for the hiring drive is free on TCS NextStep."],
  note:"Master's (PG) students get a slightly higher package in each role."},
 infosys:{pay:[["Systems Engineer","₹3.6–4.5 LPA"],["Digital Specialist Engineer","₹6.25–7 LPA"],["Specialist Programmer L1","₹10–11 LPA"],["Specialist Programmer L2","₹16 LPA"],["Specialist Programmer L3","₹21 LPA"]],
  elig:["B.E., B.Tech, M.E., M.Tech, MCA or M.Sc.","60% (or 6.0 CGPA) in 10th, 12th and degree.","No active backlog.","Gap in studies: up to 2 years (as reported)."],
  cal:["Campus drives: about August to January.","Off campus drives for Specialist Programmer and DSE roles have opened late in the year and again around February to April.","HackWithInfy, Infosys's coding contest, can also lead to SP and DSE offers."],
  note:"The ₹10–21 LPA Specialist Programmer packages were announced for the 2026 batch (reported in the news)."},
 wipro:{pay:[["Project Engineer (Elite)","₹3.5 LPA"],["Turbo","₹6.5 LPA (₹5.5 LPA + ₹1 lakh retention bonus, as reported)"]],
  elig:["B.E. or B.Tech (some drives also take M.E., M.Tech or MCA).","60% (or 6.0 CGPA) in 10th, 12th and degree.","No active backlog by the time you join.","Gap in studies: usually up to 1 year.","A service agreement (about 12 months) has been used in recent drives. Read your offer letter."],
  cal:["Campus drives: about August to December.","Off campus Elite NTH: registration opens on the Wipro careers site, usually once a year (often early in the year)."]},
 accenture:{pay:[["Associate Software Engineer (ASE)","₹4.5 LPA"],["Advanced ASE","₹6.5 LPA (some report up to ₹9 LPA)"]],
  elig:["B.E., B.Tech, M.E., M.Tech, MCA or M.Sc (CS/IT). All engineering branches can apply.","No active backlog when you apply or join (Accenture's own job posts say this).","Marks: set for each drive. Reports say 60% to 65% in 10th, 12th and degree.","Gap in studies: not more than 1 year (as reported)."],
  cal:["Campus drives: about August to December.","Off campus drives are posted on the Accenture careers site a few times a year."],
  note:"Your test scores decide ASE or Advanced ASE. You don't choose the track."},
 cognizant:{pay:[["GenC (Programmer Analyst Trainee)","₹4–4.5 LPA"],["GenC Pro","₹5.4 LPA"],["GenC Next","₹6.75 LPA"]],
  elig:["B.E., B.Tech, M.E., M.Tech, MCA or M.Sc (some drives also take B.Sc or BCA for other roles).","60% in 10th, 12th, diploma and degree. 59.9% is not rounded up.","GenC Next often asks for 70%.","No active backlog."],
  cal:["Campus drives for the next batch have opened from about August–September, with more in November–December.","Off campus GenC drives are posted on the Cognizant careers site."],
  note:"Everyone is first checked for GenC. Stronger candidates are moved to GenC Pro or GenC Next."},
 capgemini:{pay:[["Analyst","₹4.25 LPA (₹4 LPA + ₹25,000 one-time)"],["Analyst (higher)","₹5.75 LPA"],["Senior Analyst","₹7.5 LPA"]],
  elig:["B.E., B.Tech, M.E., M.Tech, MCA or M.Sc.","60% (or 6.0 CGPA) in 10th, 12th, diploma and degree.","No active backlog. Past (cleared) backlogs are usually fine.","Gap in studies: up to 1 year."],
  cal:["Exceller campus drives: about August to January.","Off campus Exceller windows have opened around August–September (one closed on 14 Jan 2026)."],
  note:"How many coding questions you solve decides which package you get."},
 hcltech:{pay:[["Fresher (Ascend offer)","₹3.5–4.5 LPA (changes with the city you are posted to)"],["Elite Engineer (AI skills)","₹18–22 LPA (reported)"]],
  elig:["B.E., B.Tech, MCA, M.Sc and some other degrees, by drive.","Usually 60% (or 6.0 CGPA) in 10th, 12th and degree.","No active backlog.","Gap in studies: up to 1 year (as reported)."],
  cal:["Campus drives through the year.","HCLTech added 6,136 freshers in July–September 2026 (its own results)."],
  note:"Everyone who clears gets an Ascend offer. The Elite track is for students with strong AI, data or security projects."},
 techm:{pay:[["Associate Software Engineer","₹3.25–4.5 LPA"],["Higher track (for strong coders)","₹5.5–7.5 LPA"]],
  elig:["B.E. or B.Tech (CS, IT, ECE and related), MCA or M.Sc.","60% in 10th, 12th and degree (some drives ask 65%).","No active backlog.","Gap in studies: up to 1 year.","A service bond has been reported (about 2 years). Read your offer letter."],
  cal:["Campus drives: about August to January.","Off campus roles are posted on careers.techmahindra.com."]},
 ibm:{pay:[["Associate System Engineer","₹4.5–6.5 LPA (IBM does not publish this; reported range)"]],
  elig:["B.E. or B.Tech in CS, IT or related branches (some posts also take MCA or M.Sc).","6.0 CGPA (or 60%).","No active backlog."],
  cal:["Campus drives: about August to December.","Associate System Engineer roles are posted on the IBM careers site several times a year."]},
 deloitte:{pay:[["Analyst Trainee (NLA)","about ₹4 LPA + variable pay"],["Analyst (some campus drives)","₹6.5–7.5 LPA (reported)"]],
  elig:["B.E., B.Tech, M.E. or M.Tech (CS, IT and circuit branches like ECE and EEE), or MCA.","60% in your current degree.","No active backlog.","Usually only the final-year batch can apply."],
  cal:["NLA (National Level Assessment) for the 2026 batch opened around December 2025, with a last date around 19 January 2026.","Campus drives through colleges."],
  note:"Some trainee roles start as apprentices under the Apprenticeship Act. Read the offer."},
 ltimindtree:{pay:[["Graduate Engineer Trainee","₹4–4.5 LPA"],["Higher track (strong AI and coding)","₹6.5–9 LPA (reported)"],["Associate Trainee (non-engineering degree)","₹3.19 LPA"]],
  elig:["Set for each role and drive; there is no single cut-off on its careers page.","Most drives report 60% and no active backlog."],
  cal:["Campus drives through colleges (campus hiring started again in 2025).","Off campus roles are posted on careers.ltimindtree.com."]},
 zoho:{pay:[["Software Developer","₹6–8 LPA (reported)"],["Zoho Schools of Learning (after 12th)","₹10,000 a month in year 1, ₹15,000 in year 2"]],
  elig:["No marks cut-off published. Zoho is known for not caring much about marks.","Developer drives: B.E., B.Tech or MCA, freshers to 1 year of experience.","Zoho Schools of Learning take students after 12th, with no degree."],
  cal:["Off campus drives a few times a year, mostly for Chennai and other Tamil Nadu offices.","Fewer people are being hired in 2026 (reported)."]},
 amazon:{pay:[["SDE-1 (fresher)","base about ₹19 lakh + joining bonus in years 1 and 2 + shares; total first year about ₹28–34 LPA (reported)"]],
  elig:["B.E., B.Tech, M.Tech, MCA or M.Sc (CS, IT and circuit branches are most common).","Campus cut-offs are set by each college (often 6.5+ CGPA, as reported).","No active backlog."],
  cal:["Campus drives: about July to December at many colleges.","6-month internships can turn into full-time offers.","Off campus: search \"SDE\" with \"India\" and \"university\" on amazon.jobs."]},
 microsoft:{pay:[["Software Engineer (new graduate)","among the highest for freshers in India; reported totals (base + bonus + shares) are often above ₹40 LPA"]],
  elig:["B.E., B.Tech, M.Tech or MCA, mostly CS and related branches.","Campus cut-offs are set by each college (often 7+ CGPA, as reported).","No active backlog."],
  cal:["Explore internship (pre-final year) → software engineering internship → full-time offer.","Campus drives for final-year students: about July to September.","Off campus roles are posted on careers.microsoft.com."]}
};
COMPANIES.forEach(c => { if (REC[c.id]) c.rec = Object.assign({ checked: REC_CHECKED }, REC[c.id]) });

;
/* ---- js/co/ui.js ---- */
// Company tab of the Mock interview page: search companies, read about one, then take a practice paper in the same
// pattern as its rounds, with a timer that closes the section (or test) at 0, and a score at the end.
// Nothing is saved except which fixed questions were shown recently (so the next paper uses others). No scores are kept.
const CompanyPrep = (() => {
const SEENK = "sti-co-seen-v1", ri = CG.ri, shuf = CG.shuf, ch = CG.ch;
const $ = id => document.getElementById(id);
const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0") };
const mins = m => m >= 60 ? (m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`) : `${m} min`;
const canSpeak = typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
const say = t => { if (!canSpeak) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), vs = speechSynthesis.getVoices(); u.voice = vs.find(x => /en-IN/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)) || null; u.rate = .95; speechSynthesis.speak(u) } catch (e) {} };
const hush = () => { try { canSpeak && speechSynthesis.cancel() } catch (e) {} };
const AUTO = { quant: 1, reason: 1, verbal: 1, tech: 1, pseudo: 1, sql: 1, coding: 1, sjt: 1 };

// ---------- recently shown fixed questions (kept back next time) ----------
const seen = () => jget(SEENK, {});
function takeFixed(key, rows, n) {
  const s = seen(), used = new Set(s[key] || []); let idx = rows.map((_, i) => i).filter(i => !used.has(i));
  if (idx.length < n) { idx = rows.map((_, i) => i); s[key] = []; jset(SEENK, s) }
  return shuf(idx).slice(0, n);
}
function markSeen(list) { const s = seen(); list.forEach(([k, i]) => { (s[k] = s[k] || []).push(i); if (s[k].length > 400) s[k] = s[k].slice(-400) }); jset(SEENK, s) }
const mcq = (row, topic, id) => { const o = shuf([row[1], row[2], row[3], row[4]]); return { k: "mcq", topic, q: row[0], opts: o, a: o.indexOf(row[1]), why: row[5], fid: id } };

// ---------- building a paper ----------
function verbalItems(n) {
  const out = [], cats = Object.keys(CB.V);
  if (n >= 12) { const [pi] = takeFixed("RC", CB.RC, 1), [p, qs] = CB.RC[pi]; qs.forEach((r, j) => { const it = mcq(r, "Reading comprehension", ["RC", pi]); it.passage = p; it.pid = pi; it.pj = j; out.push(it) }) }
  const per = {}; let k = 0; while (out.length + Object.values(per).reduce((a, b) => a + b, 0) < n) { const c = cats[k++ % cats.length]; per[c] = (per[c] || 0) + 1 }
  Object.entries(per).forEach(([c, m]) => takeFixed("V:" + c, CB.V[c], Math.min(m, CB.V[c].length)).forEach(i => out.push(mcq(CB.V[c][i], c, ["V:" + c, i]))));
  const rc = out.filter(x => x.passage), rest = shuf(out.filter(x => !x.passage)).slice(0, n - rc.length);
  return rc.concat(rest);
}
function techItems(n, co, mix) {
  const cats = CB.ALL_TECH.filter(c => c !== "Office tools" || co.id === "accenture" || co.id === "hcltech"), out = [];
  const nMix = mix === "pseudo" ? Math.round(n * .25) : 0, nCalc = Math.round((n - nMix) * .3), nFix = n - nMix - nCalc;
  for (let i = 0; i < nMix; i++) out.push(CG.pseudo({ style: "pseudo" }));
  for (let i = 0; i < nCalc; i++) out.push(CG.techCalc({}));
  const per = {}; for (let i = 0; i < nFix; i++) { const c = cats[i % cats.length]; per[c] = (per[c] || 0) + 1 }
  Object.entries(per).forEach(([c, m]) => takeFixed("T:" + c, CB.T[c], Math.min(m, CB.T[c].length)).forEach(i => out.push(mcq(CB.T[c][i], c, ["T:" + c, i]))));
  return shuf(out.filter(Boolean));
}
const PROBQ = {};
// course questions that only make sense next to their lesson: reworded so they stand alone, or left out
const REWORD = {
  "How would you find which service made a request slow?": "In a microservices app, how would you find which service made a request slow?",
  "What happens when a registered service goes down?": "In microservices with a service registry (for example Eureka), what happens when a registered service goes down?",
  "What is a fallback response?": "With a circuit breaker in microservices, what is a fallback response?",
  "What should a consumer do with a message it cannot process?": "In a message queue such as Kafka or RabbitMQ, what should a consumer do with a message it cannot process?",
  "How does a service pick the right settings for production?": "In Spring Boot, how does an app pick the right settings for production (profiles)?",
  "When is eager loading a bad idea?": "In JPA, when is eager loading a bad idea?",
  "What are migrations?": "What are database migrations, and why use them instead of changing tables by hand?",
  "How do you update one field without replacing the whole document?": "In MongoDB, how do you update one field without replacing the whole document?",
  "When would you put an address inside the user document?": "In MongoDB, when would you put an address inside the user document instead of a separate collection?",
  "What is the SQL version of $match and $group?": "In a MongoDB aggregation, $match and $group are used. What are the SQL versions of these?",
  "What should your query return if there is no second highest salary?": "You write a query for the second highest salary. What should it return if there is no second highest salary?",
  "Why does this LEFT JOIN return only matching rows: ... LEFT JOIN orders o ON ... WHERE o.status = 'paid'?": "A query does customers LEFT JOIN orders, then WHERE orders.status = 'paid'. Why does it return only customers who have orders?",
  "Rewrite a nested subquery as a CTE. Why is it easier to read?": "What is a CTE (WITH clause)? Why is it easier to read than a nested subquery?",
  "What do *args and **kwargs collect inside a function?": "In Python, what do *args and **kwargs collect inside a function?"
};
const SKIPQ = new Set(["How does the gateway route /orders to the order service?", "What would you put in the gateway instead of each service?", "How do you send an event when an order is placed?",
  "Which framework is most used in research today?", "Which library would you use for a t-test with a full statistics summary?", "How do you deploy a Flask/FastAPI app for free?",
  "Which would you choose for a bank ledger, and why?", "Which would you choose for a product catalogue with many different fields?", "How do you fix totals after a join that multiplies rows?"]);
function talkPool(src) {
  const q = typeof QB !== "undefined" ? QB : {}, out = [];
  // from the site's course lists keep only real questions a student can answer as written (skip short names such as "Leap year")
  const full = x => typeof x === "string" && !/300-problem|plan a week|revise the night before|interview|online assessment|contest|prepar|memoris|company-tagged|leetcode|hackerrank|resume|this course|our site/i.test(x) && (/\?$/.test(x.trim()) && x.trim().length >= 20 || x.trim().length >= 40 && /^(Explain|Describe|Compare|Tell|Give|Design|Walk|Show)\b/.test(x.trim()));
  const fromQB = k => { const c = q[k]; if (!c) return; const add = x => { x = Array.isArray(x) ? x[0] : x; if (typeof x !== "string" || SKIPQ.has(x)) return; x = REWORD[x] || x; if (full(x)) out.push(x) }; (c.full || []).forEach(add); if (k !== "dsa") Object.values(c.topics || {}).forEach(a => (a || []).forEach(add)) };
  if (CB.TALK[src]) CB.TALK[src].forEach(x => out.push(x));
  if (src === "tech") { ["c", "java", "python", "dsa", "sql"].forEach(fromQB); CB.TALK.dbms.forEach(x => out.push(x)) }
  else if (["c", "java", "python", "dsa", "sql"].includes(src)) fromQB(src);
  // coding problems are asked with their full statement (from our own problems), never by name alone
  if (src === "dsa") CP.P.filter(p => p.tier !== "easy").forEach(p => { const t = `Explain out loud how you would solve this problem, step by step, and say how fast it is (time and memory). ${p.title}: ${p.text}`; PROBQ[t] = p; out.push(t) });
  return [...new Set(out.filter(x => typeof x === "string" && x.length > 8))];
}
// two questions are "the same" when most of their key words match (for example the two "How does HashMap work..." questions)
const STOP = new Set("a an the is are what how why when which do does did you your in of to and or for with on it its between difference explain tell me about time where used one sentence that not go was were had has have can would should".split(" "));
const kw = x => new Set(x.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").split(" ").filter(w => w && !STOP.has(w)));
const same = (a, b) => { if (a === b) return true; const A = kw(a), B = kw(b); let c = 0; A.forEach(w => { if (B.has(w)) c++ }); return c / Math.max(1, Math.min(A.size, B.size)) >= .66 && Math.min(A.size, B.size) >= 2 };
function talkItems(srcs, n, sec) {
  const pools = srcs.map(s => [s, talkPool(s)]).filter(p => p[1].length), out = [];
  for (let i = 0; out.length < n && i < n * 4; i++) { const [s, pool] = pools[i % pools.length], [j] = takeFixed("K:" + s, pool, 1).filter(j => !out.some(o => same(o.q, pool[j]))); if (j == null) continue; out.push({ k: "talk", topic: sec.name, q: pool[j], fid: ["K:" + s, j] }) }
  return out;
}
function buildSection(sec, co) {
  const n = sec.n, items = [], key = x => [x.q || x.title, x.code || "", (x.opts || []).slice().sort().join("|"), x.passage || ""].join("#"), cap = Math.max(2, Math.ceil(n / 10)), tcount = {}, ttop = {},
   add = x => { if (!x || items.some(y => key(y) === key(x))) return; if (x.tid && (tcount[x.tid] || 0) >= cap) return; if (x.tid && (sec.t === "quant" || sec.t === "reason") && (ttop[x.topic] || 0) >= cap + 1) return; if (x.tid) { tcount[x.tid] = (tcount[x.tid] || 0) + 1; ttop[x.topic] = (ttop[x.topic] || 0) + 1 } items.push(x) }, rep = (f, m) => { for (let t = 0; items.length < m && t < m * 20; t++) add(f()) };
  switch (sec.t) {
    case "quant": { const r = sec.mix === "reason" ? Math.floor(n / 3) : 0; rep(() => CG.quant({ hard: sec.hard, fill: sec.fill }), n - r); rep(() => CG.reason({ hard: 1 }), n); break }
    case "reason": rep(() => CG.reason({ hard: sec.hard }), n); break;
    case "verbal": verbalItems(n).forEach(add); break;
    case "tech": techItems(n, co, sec.mix).forEach(add); break;
    case "pseudo": { const t = sec.mix === "tech" ? Math.round(n * .4) : 0; rep(() => CG.pseudo({ style: sec.style || "c", fill: sec.fill }), n - t); if (t) techItems(t, co).forEach(add); break }
    case "sql": rep(() => CG.sql({}), n); break;
    case "coding": { const s = seen(), used = new Set(s.CODE || []); CP.pickProblems(sec.tier || "easy", n, used).forEach(add); break }
    case "essay": { const list = sec.story ? CB.STORY : CB.ESSAY, key = sec.story ? "STORY" : "ESSAY", [i] = takeFixed(key, list, 1); add({ k: "essay", topic: sec.story ? "Story writing" : "Essay", q: sec.story ? `Write a short story (150–250 words): ${list[i]}.` : `Write an essay (200–300 words): ${list[i]}.`, fid: [key, i] }); break }
    case "speak": { const a = Math.ceil(n / 2); takeFixed("SPEAK", CB.SPEAK, a).forEach(i => add({ k: "speak", topic: "Read aloud", q: CB.SPEAK[i], read: 1, fid: ["SPEAK", i] })); takeFixed("SPEAKQ", CB.SPEAK_Q, n - a).forEach(i => add({ k: "speak", topic: "Answer in 30 seconds", q: CB.SPEAK_Q[i], fid: ["SPEAKQ", i] })); break }
    case "sjt": takeFixed("SJT", CB.SJT, Math.min(n, CB.SJT.length)).forEach(i => add(mcq(CB.SJT[i], "Work style", ["SJT", i]))); break;
    case "talk": talkItems(sec.src || ["hr"], n, sec).forEach(add); break;
  }
  // top up if a duplicate was dropped, so every section has exactly the number of questions the real test has
  const more = { quant: () => CG.quant({ hard: sec.hard, fill: sec.fill }), reason: () => CG.reason({}), tech: () => CG.techCalc({}), pseudo: () => CG.pseudo({ style: sec.style || "c", fill: sec.fill }), sql: () => CG.sql({}),
    verbal: () => { const c = ch(Object.keys(CB.V)), i = ri(0, CB.V[c].length - 1); return mcq(CB.V[c][i], c, ["V:" + c, i]) } }[sec.t];
  if (more) rep(more, n);
  return items.slice(0, n).map((x, i) => Object.assign(x, { no: i + 1 }));
}

// ---------- companies and questions added by the weekly update (data/*.json, see tools/co-update.js) ----------
// Read only when this tab opens. Anything that does not match the expected shape is skipped, so a bad file can never
// break the page.
const SECT = ["quant", "reason", "verbal", "tech", "pseudo", "sql", "coding", "essay", "speak", "sjt", "talk"], TALKSRC = ["hr", "mr", "lp", "proj", "design", "growth", "dbms", "c", "java", "python", "sql", "dsa", "tech"];
const str = (x, n) => typeof x === "string" && x.trim().length > 0 && x.length <= n;
function okCompany(c) {
  if (!c || !/^[a-z0-9]{2,40}$/.test(c.id) || COMPANIES.some(o => o.id === c.id) || !str(c.name, 60) || !str(c.kind, 60) || !str(c.about, 700)) return false;
  if (c.careers && !/^https:\/\/[^\s"<>]+$/.test(c.careers)) return false;
  if (!Array.isArray(c.rounds) || !c.rounds.length || c.rounds.length > 8) return false;
  return c.rounds.every(r => str(r.name, 80) && str(r.what, 300) && ["section", "round"].includes(r.timer) && (r.timer === "section" || (r.min > 0 && r.min <= 300)) && Array.isArray(r.sections) && r.sections.length && r.sections.length <= 6 &&
    r.sections.every(x => SECT.includes(x.t) && str(x.name, 80) && Number.isInteger(x.n) && x.n > 0 && x.n <= 40 && (r.timer === "round" || (x.min > 0 && x.min <= 200)) && (x.t !== "talk" || (Array.isArray(x.src) && x.src.length && x.src.every(y => TALKSRC.includes(y))))));
}
// Recruiting facts (pay, eligibility, hiring calendar). Optional: a bad one is dropped, the company stays.
const okRec = r => !!r && typeof r === "object" && (!r.pay || (Array.isArray(r.pay) && r.pay.length <= 6 && r.pay.every(p => Array.isArray(p) && p.length === 2 && str(p[0], 80) && str(p[1], 200)))) &&
  ["elig", "cal"].every(k => !r[k] || (Array.isArray(r[k]) && r[k].length <= 8 && r[k].every(x => str(x, 240)))) && (!r.note || str(r.note, 300)) && !!((r.pay && r.pay.length) || (r.elig && r.elig.length) || (r.cal && r.cal.length));
const okRow = r => Array.isArray(r) && r.length === 6 && r.every(x => str(x, 400)) && new Set(r.slice(1, 5)).size === 4;
// A company added by the weekly update with our general pattern stores only its kind ("kindKey"), not a copy of the
// rounds; the rounds are filled in here from GEN, so each saved company is about 60% smaller.
const fill = c => c && typeof c === "object" && c.pattern === "general" && !c.rounds && GEN[c.kindKey] ? Object.assign({}, c, { rounds: GEN[c.kindKey].rounds }) : c;
function mergeAuto(co, qs) {
  if (Array.isArray(co)) co.map(fill).forEach(c => { if (okCompany(c)) { const o = Object.assign({}, c, { auto: 1 }); if (o.rec && !okRec(o.rec)) delete o.rec; COMPANIES.push(o) } });
  if (qs && typeof qs === "object") {
    [["V", CB.V], ["T", CB.T]].forEach(([k, bank]) => Object.entries(qs[k] || {}).forEach(([cat, rows]) => { if (!bank[cat] || !Array.isArray(rows)) return; rows.forEach(r => { if (okRow(r) && !bank[cat].some(o => o[0] === r[0])) bank[cat].push(r) }) }));
    Object.entries(qs.TALK || {}).forEach(([src, list]) => { if (!TALKSRC.includes(src) || !Array.isArray(list)) return; const b = CB.TALK[src] = CB.TALK[src] || []; list.forEach(q => { if (str(q, 300) && !b.includes(q)) b.push(q) }) });
  }
}
let autoP = null;
function loadAuto(cb) {
  if (!autoP) { const v = (/[?&]v=([0-9a-f]+)/.exec(((document.querySelector('script[src*="site.js"]') || {}).src) || "") || [])[1] || Date.now();
    const get = u => fetch(u + "?v=" + v, { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null);
    autoP = Promise.all([get("data/companies-auto.json"), get("data/questions-auto.json")]).then(([c, q]) => { try { mergeAuto(c, q) } catch (e) {} }) }
  autoP.then(cb, cb);
}
// ---------- screens ----------
let root = null, T = null, tick = 0;
const stop = () => { clearInterval(tick); tick = 0; hush(); window.onbeforeunload = null; document.body.classList.remove("co-testing") };
const hay = c => [c.name, c.full, c.kind, c.hq, ...(c.aliases || [])].join(" ").toLowerCase();
const REPO = "https://github.com/vamsipujitha-lab/skill-to-income";
const cleanName = q => String(q || "").replace(/[^A-Za-z0-9 &.()\-]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
// The list shows PAGE cards at first and PAGE more each time "More" is tapped, so it stays short however many
// companies we add. Search always looks through every company. Our own companies come first, then the newest added.
const PAGE = 12; let shownN = PAGE, shownQ = "";
const ordered = () => { const own = COMPANIES.filter(c => !c.auto), added = COMPANIES.filter(c => c.auto).slice().sort((a, b) => String(b.added || "").localeCompare(String(a.added || ""))); return own.concat(added) };
function list(q, more) {
  const box = $("colist"); if (!box) return; const w = String(q || "").trim().toLowerCase(), nm = cleanName(q);
  if (w !== shownQ) { shownQ = w; shownN = PAGE } const before = more ? box.querySelectorAll("li").length : 0; if (more) shownN += PAGE;
  const All = ordered().filter(c => !w || hay(c).includes(w)), L = All.slice(0, shownN);
  box.innerHTML = L.length ? L.map(c => `<li><a class="cocard" href="#interview:${esc(c.id)}"><b>${esc(c.name)}</b><span>${esc(c.kind)}${c.hq ? " · " + esc(c.hq) : ""}</span><small>${c.rounds.length} rounds to practise${c.auto ? " · added recently" : ""}</small></a></li>`).join("")
    : nm.length >= 2 ? `<li class="conew"><p><b>We don't have ${esc(nm)} yet.</b> You can practise now with the usual pattern for this kind of company. We also add new companies every week.</p><div id="cowiki"></div>
      <p class="cotag" id="cogenl">What kind of company is ${esc(nm)}?</p>
      <div class="segb" role="group" aria-labelledby="cogenl">${Object.entries(GEN).map(([k, g]) => `<button type="button" data-gen="${k}">${esc(g.label)}</button>`).join("")}</div>
      <p class="hint">Not sure? IT services companies (like TCS or Infosys) hire many freshers through aptitude tests. Product companies (like Amazon or Zoho) focus on coding. Startups are small, new companies.</p>
      <p><a class="xlink" href="${REPO}/issues/new?title=${encodeURIComponent("Company request: " + nm)}&body=${encodeURIComponent("Please add " + nm + " to company practice.\n\n(Sent from the Mock interview page. The weekly update reads requests that start with \"Company request:\".)")}" target="_blank" rel="noopener noreferrer">Request ${esc(nm)} on GitHub <span aria-hidden="true">↗</span></a> <span class="hint">(needs a free GitHub account)</span></p></li>`
    : `<li class="conone">Type a company name to search.</li>`;
  box.querySelectorAll("[data-gen]").forEach(b => b.onclick = () => { company(root, genCompany(nm, b.dataset.gen)); scrollTo(0, 0) });
  clearTimeout(wikiTimer);
  if (!L.length && nm.length >= 3) { const lk = $("cowiki"); if (lk) lk.innerHTML = `<p class="hint" aria-live="polite">Looking up ${esc(nm)} on Wikipedia…</p>`;
    wikiTimer = setTimeout(async () => { const w = await wikiLookup(nm); const el = $("cowiki"); if (w === undefined || !el || cleanName(($("coq") || {}).value) !== nm) return;
      if (!w) { el.innerHTML = `<p class="hint">We could not find ${esc(nm)} on Wikipedia. Pick the kind of company below to practise.</p>`; return }
      const k = guessKind(w);
      el.innerHTML = `<div class="cowk2"><p><b>Found on Wikipedia: ${esc(w.title)}</b>${w.desc ? ` · ${esc(w.desc)}` : ""}</p><p>${esc(sentences(w.extract, 2))}</p>
        <p><button type="button" id="cowgo">Practise for ${esc(w.title)} now</button></p><p class="hint">This uses the usual rounds for ${esc(GEN[k].a)}. Not right? Pick another kind below.</p></div>`;
      const lb = $("cogenl"), rq = box.querySelector(".conew a.xlink"); if (lb) lb.textContent = `What kind of company is ${w.title}?`;
      if (rq) { rq.href = `${REPO}/issues/new?title=${encodeURIComponent("Company request: " + w.title)}&body=${encodeURIComponent("Please add " + w.title + " to company practice.\n\n(Sent from the Mock interview page.)")}`; rq.firstChild.textContent = `Request ${w.title} on GitHub ` }
      $("cowgo").onclick = () => { company(root, wikiCompany(w, k)); scrollTo(0, 0) };
      box.querySelectorAll("[data-gen]").forEach(b => b.onclick = () => { company(root, wikiCompany(w, b.dataset.gen)); scrollTo(0, 0) }) }, 600) }
  const st = $("costat"); if (st) st.textContent = !All.length ? "No match" : w ? `${All.length} of ${COMPANIES.length} companies match` : `${COMPANIES.length} companies`;
  const mb = $("comore"), ms = $("comores"), left = All.length - L.length;
  if (mb) { mb.hidden = left <= 0; mb.textContent = "More"; mb.setAttribute("aria-label", `More companies (${left} not shown yet)`) }
  if (ms) ms.textContent = All.length > L.length ? `Showing ${L.length} of ${All.length}` : "";
  if (more) { const a = box.querySelectorAll("li")[before]; const f = a && a.querySelector("a"); if (f) f.focus() } // keyboard users land on the first new card
}
// ---------- instant lookup on Wikipedia for a company we do not have (free, no key; only the typed company name is sent) ----------
const WIKI = {}, COWORDS = /\b(company|corporation|conglomerate|multinational|firm|provider|startup|enterprise|bank|manufacturer|developer|subsidiary|business|platform|consultancy|marketplace)\b/i;
const nrm = x => String(x || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
let wikiAbort = null;
async function wikiLookup(name) {
  const key = nrm(name); if (key in WIKI) return WIKI[key];
  if (wikiAbort) wikiAbort.abort(); const ac = wikiAbort = new AbortController(), J = u => fetch(u, { signal: ac.signal }).then(r => r.ok ? r.json() : null);
  try {
    const s = await J(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name + " company")}&srlimit=5&format=json&origin=*`);
    for (const h of ((s || {}).query || {}).search || []) {
      if (!nrm(h.title).includes(key.slice(0, Math.max(3, Math.min(key.length, 6))))) continue;
      const m = await J(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(h.title.replace(/ /g, "_"))}`);
      if (!m || !m.extract || m.type === "disambiguation" || !COWORDS.test((m.description || "") + " " + m.extract)) continue;
      const out = { title: String(m.title).replace(/\s*\([^)]*\)\s*$/, ""), desc: String(m.description || ""), extract: String(m.extract), page: ((m.content_urls || {}).desktop || {}).page || "" };
      if (m.wikibase_item && /^Q\d+$/.test(m.wikibase_item)) {
        const wd = await J(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${m.wikibase_item}&props=claims&format=json&origin=*`), cl = (((wd || {}).entities || {})[m.wikibase_item] || {}).claims || {};
        const val = p => (((cl[p] || [])[0] || {}).mainsnak || {}).datavalue;
        const site = (val("P856") || {}).value; if (typeof site === "string" && /^https:\/\/[^\s"<>]+$/.test(site)) out.site = site;
        const inc = ((val("P571") || {}).value || {}).time; if (inc) out.since = +String(inc).slice(1, 5) || undefined;
        const hq = ((val("P159") || {}).value || {}).id; if (hq && /^Q\d+$/.test(hq)) { const w2 = await J(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${hq}&props=labels&languages=en&format=json&origin=*`); const l = ((((w2 || {}).entities || {})[hq] || {}).labels || {}).en; if (l) out.hq = String(l.value).slice(0, 40) }
      }
      return (WIKI[key] = out);
    }
    return (WIKI[key] = null);
  } catch (e) { return e && e.name === "AbortError" ? undefined : (WIKI[key] = null) }
}
// guess the kind of company from Wikipedia's words, so the student does not have to choose
function guessKind(w) {
  const t = (w.desc + " " + w.extract).toLowerCase();
  if (/(information technology services|it services|consult|outsourc|business process|technology services and consulting|bank|insurance|manufactur|automotive|engineering|conglomerate|telecommunications|advertising|public relations|market(ing)? research|credit reporting)/.test(t)) return "services";
  if (w.since && w.since >= 2015) return "startup";
  return "product";
}
const sentences = (t, n) => (String(t).match(/[^.!?]+[.!?]+(\s|$)/g) || [t]).slice(0, n).join("").trim().slice(0, 420);
const wikiCompany = (w, k) => { const g = GEN[k] || GEN.services; return { id: "", generic: 1, wiki: 1, name: w.title, full: "", kind: g.kind, hq: w.hq, since: w.since, careers: w.site, rounds: g.rounds, about: sentences(w.extract, 2), wikiPage: w.page } };
let wikiTimer = 0;
// The usual hiring pattern for each kind of company, used when we do not have the company yet.
const GEN = {
  services: { label: "IT services", kind: "IT services company", a: "an IT services company", rounds: [
    { name: "Online aptitude test", timer: "section", what: "Maths, reasoning, English and computer basics: the usual first round in IT services hiring.", sections: [{ t: "quant", name: "Quantitative aptitude", n: 15, min: 20 }, { t: "reason", name: "Logical reasoning", n: 15, min: 20 }, { t: "verbal", name: "English", n: 15, min: 15 }, { t: "tech", name: "Computer basics", n: 10, min: 15, mix: "pseudo" }] },
    { name: "Coding round", timer: "round", min: 45, what: "Two easy coding problems.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "easy" }] },
    { name: "Technical interview", timer: "round", min: 30, what: "Your project, one language, DBMS and basics.", sections: [{ t: "talk", name: "Technical questions", n: 8, src: ["proj", "c", "java", "python", "dbms"] }] },
    { name: "HR interview", timer: "round", min: 15, what: "About you, relocation and joining.", sections: [{ t: "talk", name: "HR questions", n: 6, src: ["hr"] }] }] },
  product: { label: "Product / tech company", kind: "Product company", a: "a product company", rounds: [
    { name: "Online coding test", timer: "round", min: 75, what: "Two coding problems on arrays, strings, trees or graphs.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "medium" }] },
    { name: "Technical interview 1: problem solving", timer: "round", min: 60, what: "Data structure problems, explained out loud.", sections: [{ t: "talk", name: "Problem solving", n: 4, src: ["dsa"] }] },
    { name: "Technical interview 2: design and project", timer: "round", min: 60, what: "A small design question, your project and computer basics.", sections: [{ t: "talk", name: "Design and project", n: 5, src: ["design", "proj", "dbms"] }] },
    { name: "Hiring manager / HR", timer: "round", min: 30, what: "Team work, learning and why this company.", sections: [{ t: "talk", name: "Behaviour questions", n: 6, src: ["growth", "hr"] }] }] },
  startup: { label: "Startup", kind: "Startup", a: "a startup", rounds: [
    { name: "Coding assignment", timer: "round", min: 60, what: "Two practical coding problems.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "easy-medium" }] },
    { name: "Technical interview", timer: "round", min: 45, what: "Your project in depth, how you build things, and a small design question.", sections: [{ t: "talk", name: "Project and design", n: 6, src: ["proj", "design", "tech"] }] },
    { name: "Founder or culture round", timer: "round", min: 30, what: "Why a startup, owning work, learning fast.", sections: [{ t: "talk", name: "Culture questions", n: 6, src: ["growth", "lp", "hr"] }] }] }
};
const genCompany = (name, k) => { const g = GEN[k] || GEN.services; return { id: "", generic: 1, name, full: "", kind: g.kind, rounds: g.rounds,
  about: `We don't have details for ${name} yet. This page uses the usual hiring pattern for ${g.a}, so you can practise now. Check the careers page of ${name} for its real rounds.` } };
// ---------- path to a better salary ----------
// Each step lists [company id, row in that company's REC pay table], so the numbers always come from the checked pay facts.
const LADDER = [
  { t: "Step 1: the first offer at a big service company", rows: [["tcs", 0], ["infosys", 0], ["wipro", 0], ["cognizant", 0], ["accenture", 0], ["techm", 0], ["ltimindtree", 0]],
    how: "Clear the aptitude test, one or two easy coding problems and a short interview.", go: [["Aptitude practice", "#placement:0"], ["Company test practice", "#placement:3"]] },
  { t: "Step 2: the higher track at the same companies", rows: [["tcs", 1], ["tcs", 2], ["infosys", 1], ["infosys", 2], ["wipro", 1], ["accenture", 1], ["cognizant", 2], ["capgemini", 2]],
    how: "Same company, harder test: medium coding problems in the advanced round and a deeper technical interview. Know one language well and solve DSA problems every day.", go: [["300 DSA problems by pattern", "#dsa:problems"], ["CS core subjects", "#placement:1"]] },
  { t: "Step 3: product companies", rows: [["zoho", 0], ["amazon", 0], ["microsoft", 0]],
    how: "Two or three coding rounds (medium to hard), CS basics (OS, DBMS, networks, OOP) and projects you can explain well.", go: [["DSA course", "#dsa"], ["Mock interview", "#interview:subject"]] },
  { t: "Step 4: after you join, move up", rows: [],
    how: "Work 1.5 to 3 years and build real things. Keep DSA fresh, learn low-level design, then system design, and apply for SDE-2 roles at product companies. How big this jump is depends on your skills, so we don't give a number.", go: [["Low-level design", "#sysdesign:5"], ["System design course", "#sysdesign"]] }];
const ladderRow = ([id, i]) => { const c = COMPANIES.find(x => x.id === id), p = c && c.rec && c.rec.pay && c.rec.pay[i]; return p ? { c, p } : null };
function ladder() {
  const steps = LADDER.map(s => `<li><h4>${esc(s.t)}</h4>${s.rows.length ? `<ul class="coldr">${s.rows.map(ladderRow).filter(Boolean).map(({ c, p }) => `<li><a href="#interview:${esc(c.id)}"><b>${esc(c.name)}</b> ${esc(p[0])}</a><span>${esc(p[1])}</span></li>`).join("")}</ul>` : ""}
    <p><b>What gets you there:</b> ${esc(s.how)}</p><p class="coldgo">${s.go.map(([n, h]) => `<a class="linkbtn" href="${esc(h)}">${esc(n)}</a>`).join("")}</p></li>`).join("");
  return `<details class="coladder"><summary>Path to a better salary, in 4 steps</summary><div>
   <p>Packages that companies offered freshers in recent campus drives (checked ${esc(REC_CHECKED)}). Many are reported by students, not published by the company, so the offer letter is final. Tap a company to practise its test.</p>
   <ol class="coldst">${steps}</ol>
   <p class="hint">Pay is one part of a job. What you learn in your first years matters more for the next step.</p></div></details>`;
}
function home(el) {
  el.innerHTML = `<div class="cohome">
   <label class="rf cosearch"><span>Search a company</span><input type="search" id="coq" placeholder="For example TCS, Infosys or Zoho" autocomplete="off"></label>
   <p class="hint" id="costat" aria-live="polite"></p>
   <ul class="cogrid" id="colist"></ul>
   <div class="comorebar"><button type="button" id="comore" hidden>More</button><span class="hint" id="comores" aria-live="polite"></span></div>
   ${ladder()}
   <p class="note">The rounds shown are the patterns students and colleges have reported for recent drives. Companies change them often, so the email you get from the company is always final. The questions are our own practice questions in the same style, not real company papers. We are not linked to these companies. If you search for a company we don't have, only its name is sent to Wikipedia to look it up.</p></div>`;
  const inp = $("coq"); inp.addEventListener("input", () => list(inp.value)); $("comore").onclick = () => list(inp.value, true);
  if (shownQ) inp.value = shownQ; list(inp.value); // coming back from a company keeps the search and how many were shown
}
// ---------- recruiting: pay, eligibility, hiring calendar and today's openings ----------
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function coKeys(co) { const n = String(co.name || ""), inner = (/\(([^)]+)\)/.exec(n) || [])[1];
  return [n.replace(/\s*\([^)]*\)\s*/g, " "), inner, co.full, ...(co.aliases || [])].filter(Boolean).map(k => String(k).replace(/\b(limited|ltd|pvt|private|inc|corporation|corp|technologies|services)\b\.?/gi, "").replace(/\s+/g, " ").trim()).filter(k => k.length >= 3) }
function coOpenings(co) {
  if (typeof openings !== "function") return [];
  const res = coKeys(co).map(k => new RegExp("(^|[^a-z0-9])" + reEsc(k.toLowerCase()) + "($|[^a-z0-9])"));
  let all = []; try { all = openings() } catch (e) { return [] }
  return all.filter(o => o && typeof o.company === "string" && res.some(r => r.test(o.company.toLowerCase())));
}
function recBlock(co) {
  const r = co.rec, ul = a => `<ul>${a.map(w => `<li>${esc(w)}</li>`).join("")}</ul>`, nm = esc(co.name);
  const site = co.careers ? `<a class="xlink" href="${esc(co.careers)}" target="_blank" rel="noopener noreferrer">${nm} careers page <span aria-hidden="true">↗</span></a>` : "its careers page";
  const pay = r && r.pay && r.pay.length ? `<div class="tablewrap"><table class="cotbl corpay"><thead><tr><th>Role</th><th>Package (as reported)</th></tr></thead><tbody>${r.pay.map(p => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td></tr>`).join("")}</tbody></table></div>` : `<p>Not known yet for ${nm}. The package is written in the job post and the offer letter.</p>`;
  const elig = r && r.elig && r.elig.length ? ul(r.elig) : `<p>Not known yet for ${nm}. Most Indian companies ask for about 60% in 10th, 12th and degree and no active backlog, but check the job post.</p>`;
  const cal = r && r.cal && r.cal.length ? ul(r.cal) : ul(["Campus drives in India mostly run from about August to December of the final year.", `Off campus roles appear on ${co.name}'s careers page through the year.`]);
  return `<h3 class="sec" id="corech">Recruiting</h3>
  <div class="corec">
   <section class="block"><h4>Salary / package</h4>${pay}${r && r.note ? `<p class="hint">${esc(r.note)}</p>` : ""}</section>
   <section class="block"><h4>Eligibility</h4>${elig}</section>
   <section class="block"><h4>Hiring calendar</h4>${cal}</section>
   <section class="block coopen"><h4>Current openings</h4><div id="coopen" aria-live="polite"><p class="hint">Looking at today's openings …</p></div><p class="hint">Always apply on ${site}.</p></section>
  </div>
  <p class="note">${r ? `Checked in ${esc(r.checked || "")} from ${co.auto ? "public information added by our weekly update (it may be wrong)" : `${nm}'s own pages where they say it, and from public job posts and student reports`}. ` : ""}Numbers change every year. The company's own job post and offer letter are final. Never pay anyone to get a job.</p>`;
}
function fillOpenings(co) {
  const el = $("coopen"); if (!el) return;
  const show = () => { if (!el.isConnected) return; const L = coOpenings(co), n = L.length, top = L.slice(0, 5);
    el.innerHTML = n ? `<p>${n} opening${n > 1 ? "s" : ""} at ${esc(co.name)} in our daily list today:</p><ul class="coopl">${top.map(o => `<li><a href="${esc(o.link)}" target="_blank" rel="noopener noreferrer">${esc(o.role)} <span aria-hidden="true">↗</span></a><small>${esc([o.city, o.exp, o.pay].filter(Boolean).join(" · "))}</small></li>`).join("")}</ul>${n > 5 ? `<p><a href="#get-hired">See all ${n} on Get hired</a></p>` : ""}`
      : `<p>No ${esc(co.name)} openings in our daily list today. Our list reads the careers pages of other companies, so look at ${esc(co.name)}'s own careers page, or see <a href="#get-hired">all openings on Get hired</a>.</p>` };
  if (typeof loadFeed === "function") { try { loadFeed(show) } catch (e) { show() } } else show();
}
// total minutes of a round, and a short "54 questions" or "3 coding problems" line for it
const rtot = r => r.timer === "round" ? r.min : r.sections.reduce((s, x) => s + (x.min || 0), 0);
// counted by kind, so a mixed round reads "20 questions + 2 coding problems", not "22 questions"
const qsum = r => { const c = {}; r.sections.forEach(x => { const k = ["coding", "talk", "speak", "essay"].includes(x.t) ? x.t : "q"; c[k] = (c[k] || 0) + x.n });
  const say = { q: n => `${n} question${n > 1 ? "s" : ""}`, coding: n => `${n} coding problem${n > 1 ? "s" : ""}`, talk: n => `${n} interview question${n > 1 ? "s" : ""}`, speak: n => `${n} speaking task${n > 1 ? "s" : ""}`, essay: n => n > 1 ? `${n} writing tasks` : "1 writing task" };
  return ["q", "coding", "speak", "essay", "talk"].filter(k => c[k]).map(k => say[k](c[k])).join(" + ") };
function company(el, co) {
  const meta = [co.kind, co.hq ? "Head office: " + co.hq : "", co.since ? "Since " + co.since : ""].filter(Boolean).join(" · "), ul = a => `<ul>${(a || []).map(w => `<li>${esc(w)}</li>`).join("")}</ul>`;
  el.innerHTML = `<p><a class="linkbtn" href="#interview:company">← All companies</a></p>
  <article class="coabout block"><h3 class="coname">${esc(co.name)}${co.full ? ` <small>${esc(co.full)}</small>` : ""}</h3>
   <p class="cometa">${esc(meta)}</p>
   <p>${esc(co.about)}</p>
   ${co.work || co.roles || co.careers ? `<div class="cocols">${co.work ? `<section><h4>What they work on</h4>${ul(co.work)}</section>` : ""}
   <section>${co.roles ? `<h4>Fresher roles</h4>${ul(co.roles)}` : ""}${co.how ? `<p class="hint">${esc(co.how)}</p>` : ""}
   ${co.careers ? `<p><a class="xlink" href="${esc(co.careers)}" target="_blank" rel="noopener noreferrer">${esc(co.name)} official site <span aria-hidden="true">↗</span></a></p>` : ""}</section></div>` : ""}
   ${co.auto ? `<p class="note">Added by our weekly update on ${esc(co.added || "")}, from public information${co.src ? " (" + esc(co.src) + ")" : ""}. ${co.pattern === "general" ? `The rounds are the usual hiring pattern for ${esc((GEN[co.kindKey] || {}).a || "this kind of company")}, not ${esc(co.name)}'s own reported rounds` : "The rounds are the usual pattern reported for this company and may change"}: the company's email is final.</p>` : ""}
   ${co.wiki ? `<p class="hint">About ${esc(co.name)}: from <a href="${esc(co.wikiPage || "https://en.wikipedia.org/")}" target="_blank" rel="noopener noreferrer">Wikipedia</a> and Wikidata, looked up just now.</p>` : ""}
   ${co.generic ? `<p class="note">General pattern: these are not the real rounds of ${esc(co.name)}. To get its own rounds here, use "Request ${esc(co.name)}" on the company search.</p>` : ""}</article>
  <section class="coflow" aria-labelledby="coflowh"><h3 class="sec" id="coflowh">How ${esc(co.name)} hires</h3>
   <ol class="cof${Math.min(co.rounds.length, 4)}">${co.rounds.map((r, i) => `<li><button type="button" class="coflowb" data-jump="${i}"><span class="corn">Round ${i + 1}</span><span class="cofn">${esc(r.name)}</span><small>${esc(qsum(r))} · ${mins(rtot(r))}</small></button></li>`).join("")}</ol>
   <p><button type="button" class="linkbtn" data-jump="rec">Pay, eligibility, hiring months and openings ↓</button></p>${(() => { const sg = x => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, ""), sl = sg(co.name), keys = new Set([sl, sg(co.id)].filter(Boolean)), R = typeof REPORTED !== "undefined" && REPORTED && Array.isArray(REPORTED.q) ? REPORTED.q.filter(r => (r.co || []).some(c => keys.has(sg(c)))) : [];
    return R.length ? `<p><a class="ilink" href="#asked:${esc(R[0] && (R[0].co || []).map(sg).find(x => keys.has(x)) || sl)}">💬 ${R.length} question${R.length > 1 ? "s" : ""} people reported from real ${esc(co.name)} interviews →</a></p>` : "" })()}</section>
  <h3 class="sec" id="corounds">Interview rounds</h3>
  <p class="hint">Tap a round to take a practice paper in the same pattern. You get new questions every time.</p>
  <ol class="corounds">${co.rounds.map((r, i) => { const tot = rtot(r), sec = r.timer === "section";
   return `<li class="coround" id="coround${i}" tabindex="-1"><div class="corh"><span class="corn">Round ${i + 1}</span><h4>${esc(r.name)}</h4></div><p>${esc(r.what)}</p>
    <div class="tablewrap"><table class="cotbl${sec ? "" : " co2c"}"><thead><tr><th>Section</th><th>Questions</th>${sec ? "<th>Time</th>" : ""}</tr></thead><tbody>${r.sections.map(s => `<tr><td>${esc(s.name)}</td><td>${s.n}</td>${sec ? `<td>${mins(s.min)}</td>` : ""}</tr>`).join("")}</tbody></table></div>
    <p class="cotot">Total time: <b>${mins(tot)}</b>${r.timer === "section" ? ". Each section has its own clock and closes at 0; you cannot go back to a closed section." : ". One clock for the whole round; it closes at 0."}${r.sections.some(s => !AUTO[s.t]) ? " Interview, speaking and writing parts are rated by you." : ""}</p>
    <button type="button" data-start="${i}">Start Round ${i + 1}</button></li>` }).join("")}</ol>
  ${recBlock(co)}`;
  el.querySelectorAll("[data-start]").forEach(b => b.onclick = () => start(co, +b.dataset.start));
  // the steps at the top jump to their round card (or to the recruiting facts) without changing the page address
  el.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { const t = $(b.dataset.jump === "rec" ? "corech" : "coround" + b.dataset.jump); if (!t) return;
    t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); if (t.tabIndex < 0 || t.id === "corech") { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }) } });
  fillOpenings(co);
}
function start(co, ri0) {
  const r = co.rounds[ri0], secs = r.sections.map(s => ({ def: s, items: buildSection(s, co), ans: {}, used: 0 }));
  T = { co, r, ri: ri0, secs, cur: 0, qi: 0, total: r.timer === "round" ? r.min * 60 : 0, warned: {} };
  secs.forEach(s => s.limit = r.timer === "section" ? s.def.min * 60 : 0);
  T.deadline = Date.now() + (r.timer === "round" ? T.total : secs[0].limit) * 1000; T.secStart = Date.now(); T.began = Date.now();
  document.body.classList.add("co-testing"); if (root.parentNode) root.parentNode.classList.add("co-run");
  window.onbeforeunload = () => "Your test is still running.";
  const top = document.querySelector(".topbar"); document.documentElement.style.setProperty("--cotop", (top ? top.offsetHeight : 0) + "px");
  draw(); clearInterval(tick); tick = setInterval(clock, 500); scrollTo(0, 0);
}
function clock() {
  if (!T) return; const left = (T.deadline - Date.now()) / 1000, el = $("cotime"); if (el) { el.textContent = fmt(left); el.classList.toggle("low", left <= 60) }
  const w = $("cowarn"), sk = T.r.timer === "round" ? "r" : "s" + T.cur;
  if (left <= 300 && !T.warned[sk + "5"] && (T.r.timer === "round" ? T.total : T.secs[T.cur].limit) > 400) { T.warned[sk + "5"] = 1; if (w) w.textContent = "5 minutes left." }
  if (left <= 60 && !T.warned[sk + "1"]) { T.warned[sk + "1"] = 1; if (w) w.textContent = "1 minute left." }
  if (left <= 0) timeUp();
}
function timeUp() {
  if (T.r.timer === "section" && T.cur < T.secs.length - 1) { const name = T.secs[T.cur].def.name; nextSection(); const w = $("cowarn"); if (w) w.textContent = `Time is up for ${name}. It is closed and the next section has started.` }
  else finish(true);
}
function nextSection() {
  const s = T.secs[T.cur]; s.used = Math.round((Date.now() - T.secStart) / 1000); T.cur++; T.qi = 0; T.secStart = Date.now();
  if (T.r.timer === "section") { T.deadline = Date.now() + T.secs[T.cur].limit * 1000 }
  draw(); scrollTo(0, 0);
}
const answered = (it, a) => a != null && a !== "" && !(typeof a === "string" && !a.trim());
function itemHtml(it, a) {
  const pre = x => `<pre class="cocode" tabindex="0"><code>${esc(x)}</code></pre>`;
  let h = `<p class="cotopic">${esc(it.topic)}</p>`;
  if (it.passage) h += `<div class="copass"><p class="cotag">Read the passage</p><p>${esc(it.passage)}</p></div>`;
  if (it.k === "code") {
    h += `<h4 class="coqt">${esc(it.title)}</h4><p>${esc(it.text)}</p><p class="hint"><b>Input:</b> ${esc(it.fmt)}</p>
    <div class="cosample"><div><p class="cotag">Example input</p>${pre(it.sample)}</div><div><p class="cotag">Example output</p>${pre(it.sampleOut)}</div></div>
    <div class="coin"><p class="cotag">Your test input (new every time)</p>${pre(it.input)}<button type="button" class="ghost" id="cocopy">Copy input</button></div>
    <label class="rf"><span>What your program printed for this input</span><textarea id="coans" rows="3" spellcheck="false" autocomplete="off">${esc(a || "")}</textarea></label>
    <p class="hint">Write the program in any language (C, C++, Java, Python...). Run it on your laptop or a free online compiler with the input above, then paste what it prints.</p>`;
  } else if (it.k === "fill") {
    h += `<p class="coqt">${esc(it.q).replace(/\n/g, "<br>")}</p>${it.code ? pre(it.code) : ""}<label class="rf"><span>Your answer</span><input type="text" id="coans" value="${esc(a || "")}" autocomplete="off" spellcheck="false"></label><p class="hint">No options here: write the exact answer, as in the real test.</p>`;
  } else if (it.k === "mcq") {
    h += `<fieldset class="coopts"><legend class="coqt">${esc(it.q).replace(/\n/g, "<br>")}</legend>${it.code ? pre(it.code) : ""}${it.opts.map((o, i) => `<label class="coopt"><input type="radio" name="coopt" value="${i}"${a === i ? " checked" : ""}><span>${esc(o)}</span></label>`).join("")}</fieldset>
    <button type="button" class="linkbtn" id="coclear"${a == null ? " hidden" : ""}>Clear my answer</button>`;
  } else if (it.k === "essay") {
    h += `<p class="coqt">${esc(it.q)}</p><label class="rf"><span>Your answer</span><textarea id="coans" rows="12">${esc(a || "")}</textarea></label><p class="hint" id="cowc" aria-live="polite"></p>`;
  } else {
    const pb = it.k === "talk" && PROBQ[it.q];
    h += pb ? `<p class="coqt">Explain out loud how you would solve this problem, step by step. Then say how fast it is (time and memory). You do not need to write code.</p>
     <h4 class="coqt">${esc(pb.title)}</h4><p>${esc(pb.text)}</p><p class="hint"><b>Input:</b> ${esc(pb.fmt)}</p>
     <div class="cosample"><div><p class="cotag">Example input</p><pre class="cocode" tabindex="0"><code>${esc(pb.sample)}</code></pre></div><div><p class="cotag">Example output</p><pre class="cocode" tabindex="0"><code>${esc(pb.sampleOut)}</code></pre></div></div>`
     : `<p class="coqt" id="cotext">${it.k === "speak" && it.read ? "Read this sentence aloud, clearly and at a normal speed:" : ""}</p><p class="cobig">${esc(it.q).replace(/\n/g, "<br>")}</p>`;
    h += `
    ${canSpeak ? `<p><button type="button" class="ghost" id="cosay">🔊 ${it.k === "speak" && it.read ? "Hear how it sounds" : "Read the question aloud"}</button></p>` : ""}
    <p class="hint">${it.k === "talk" ? "Answer out loud as if the interviewer is listening (about 1–2 minutes). Then rate yourself honestly:" : "Speak out loud now. Then rate yourself honestly:"}</p>
    <div class="ivrate" role="group" aria-label="Rate your answer">${[["good", "✅ Answered well"], ["part", "🤔 Partly"], ["bad", "❌ Need to revise"]].map(([v, t]) => `<button type="button" class="${a === v ? "" : "ghost"}" data-rate="${v}" aria-pressed="${a === v}">${t}</button>`).join("")}</div>`;
  }
  return h;
}
function draw() {
  const S = T.secs[T.cur], it = S.items[T.qi], a = S.ans[T.qi], last = T.cur === T.secs.length - 1, many = T.secs.length > 1, rnd = T.r.timer === "round";
  root.innerHTML = `<div class="cot">
  <div class="cobar"><div class="cobt"><b>${esc(T.co.name)} · Round ${T.ri + 1}</b><small>${many ? `Section ${T.cur + 1} of ${T.secs.length}: ` : ""}${esc(S.def.name)}</small></div>
   <div class="cotime" id="cotime" role="timer" aria-label="Time left">${fmt((T.deadline - Date.now()) / 1000)}</div>
   <button type="button" id="coend">${rnd || last ? "Finish test" : "Submit section"}</button></div>
  <p class="cowarn" id="cowarn" aria-live="polite"></p>
  <div class="coconfirm" id="coconf" hidden></div>
  ${rnd && many ? `<div class="segb cosecs" role="group" aria-label="Sections">${T.secs.map((s, i) => `<button type="button" data-sec="${i}" aria-pressed="${i === T.cur}">${esc(s.def.name)} (${s.items.filter((x, j) => answered(x, s.ans[j])).length}/${s.items.length})</button>`).join("")}</div>` : ""}
  <nav class="copal" aria-label="Questions in this section">${S.items.map((x, i) => `<button type="button" data-q="${i}" class="${answered(x, S.ans[i]) ? "done" : ""}${i === T.qi ? " cur" : ""}" aria-label="Question ${i + 1}${answered(x, S.ans[i]) ? ", answered" : ""}"${i === T.qi ? ' aria-current="true"' : ""}>${i + 1}</button>`).join("")}</nav>
  <div class="coq block"><p class="cono">Question ${T.qi + 1} of ${S.items.length}</p>${S.items.length ? itemHtml(it, a) : "<p>No questions.</p>"}</div>
  <div class="conav"><button type="button" class="ghost" id="coprev"${T.qi === 0 ? " disabled" : ""}>← Previous</button><button type="button" id="conext"${T.qi >= S.items.length - 1 ? " disabled" : ""}>Next →</button></div>
  <p class="hint">Leaving this page ends the test. Answers are not saved anywhere.</p></div>`;
  wire(it);
}
const save = v => { T.secs[T.cur].ans[T.qi] = v };
function wire(it) {
  const go = i => { T.qi = i; draw(); const q = root.querySelector(".coq"); if (q) q.scrollIntoView({ block: "nearest" }) };
  root.querySelectorAll("[data-q]").forEach(b => b.onclick = () => go(+b.dataset.q));
  root.querySelectorAll("[data-sec]").forEach(b => b.onclick = () => { T.cur = +b.dataset.sec; T.qi = 0; draw() });
  const p = $("coprev"), n = $("conext"); if (p) p.onclick = () => go(T.qi - 1); if (n) n.onclick = () => go(T.qi + 1);
  root.querySelectorAll('input[name="coopt"]').forEach(r => r.onchange = () => { save(+r.value); const pal = root.querySelector(`[data-q="${T.qi}"]`); if (pal) { pal.classList.add("done"); pal.setAttribute("aria-label", `Question ${T.qi + 1}, answered`) } const c = $("coclear"); if (c) c.hidden = false });
  const cl = $("coclear"); if (cl) cl.onclick = () => { delete T.secs[T.cur].ans[T.qi]; draw() };
  const inp = $("coans"); if (inp) { const wc = $("cowc"), cnt = () => { if (wc) { const w = inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0; wc.textContent = `${w} words` } };
    inp.addEventListener("input", () => { save(inp.value); cnt(); const pal = root.querySelector(`[data-q="${T.qi}"]`); if (pal) pal.classList.toggle("done", !!inp.value.trim()) }); cnt() }
  const cp = $("cocopy"); if (cp) cp.onclick = () => { const done = () => { cp.textContent = "Copied"; setTimeout(() => { if (cp.isConnected) cp.textContent = "Copy input" }, 1500) };
    try { navigator.clipboard.writeText(it.input).then(done, () => { cp.textContent = "Select the input and copy it" }) } catch (e) { cp.textContent = "Select the input and copy it" } };
  root.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => { save(b.dataset.rate); hush(); if (T.qi < T.secs[T.cur].items.length - 1) go(T.qi + 1); else draw() });
  const sy = $("cosay"); if (sy) sy.onclick = () => say(it.q);
  if (it && it.k === "talk" && canSpeak && !it.spoken) { it.spoken = 1; say(it.q) }
  $("coend").onclick = () => confirmEnd();
}
function confirmEnd() {
  const c = $("coconf"), rnd = T.r.timer === "round", last = T.cur === T.secs.length - 1, S = T.secs[T.cur];
  const left = rnd ? T.secs.reduce((s, x) => s + x.items.filter((it, j) => !answered(it, x.ans[j])).length, 0) : S.items.filter((it, j) => !answered(it, S.ans[j])).length;
  c.hidden = false;
  c.innerHTML = `<p>${rnd || last ? "Finish the test now?" : `Submit "${esc(S.def.name)}"? You cannot come back to it.`} ${left ? `${left} question${left > 1 ? "s are" : " is"} not answered.` : "All questions are answered."}</p>
   <div class="ivbtns"><button type="button" id="coyes">${rnd || last ? "Yes, finish" : "Yes, submit"}</button><button type="button" class="ghost" id="cono">Keep working</button></div>`;
  $("coyes").onclick = () => { if (rnd || last) finish(false); else nextSection() };
  $("cono").onclick = () => { c.hidden = true; c.innerHTML = ""; $("coend").focus() };
  $("coyes").focus();
}
function correct(it, a) {
  if (it.k === "mcq") return a === it.a;
  if (it.k === "fill") { if (!answered(it, a)) return false; const tk = x => (String(x).replace(/,/g, "").match(/-?\d+(\.\d+)?(\/\d+)?/g) || []).join(" "), t = tk(it.ans);
    return t ? tk(a) === t : String(a).trim().replace(/\s+/g, " ").toLowerCase() === String(it.ans).trim().toLowerCase() }
  if (it.k === "code") return answered(it, a) && CP.norm(a) === CP.norm(it.ans);
  return false;
}
function finish(auto) {
  const S = T.secs[T.cur]; S.used = Math.round((Date.now() - T.secStart) / 1000); const used = Math.round((Date.now() - T.began) / 1000), R = T; stop(); T = null;
  // remember which fixed questions and problems were shown, so the next paper uses others
  const shown = []; R.secs.forEach(s => s.items.forEach(it => { if (it.fid) shown.push(it.fid); if (it.k === "code") shown.push(["CODE", it.id]) })); markSeen(shown);
  if (typeof logAct === "function") { try { logAct("i") } catch (e) {} }
  let got = 0, out = 0; const rows = [], topics = {}, rate = { good: 0, part: 0, bad: 0, none: 0 }, essays = [];
  R.secs.forEach(s => { if (AUTO[s.def.t]) { const c = s.items.filter((it, j) => correct(it, s.ans[j])).length; got += c; out += s.items.length; rows.push([s.def.name, c, s.items.length]);
    s.items.forEach((it, j) => { if (!correct(it, s.ans[j])) topics[it.topic] = (topics[it.topic] || 0) + 1 }) }
    else s.items.forEach((it, j) => { const a = s.ans[j]; if (it.k === "essay") essays.push([it, a || ""]); else rate[a in rate ? a : "none"]++ }) });
  const pct = out ? Math.round(got * 100 / out) : 0, weak = Object.entries(topics).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const ansTxt = (it, a) => it.k === "mcq" ? (a != null ? it.opts[a] : "Not answered") : (answered(it, a) ? String(a) : "Not answered");
  const rightTxt = it => it.k === "mcq" ? it.opts[it.a] : it.ans;
  const review = R.secs.filter(s => AUTO[s.def.t]).map(s => `<details class="corev"><summary><b>${esc(s.def.name)}</b> · ${s.items.filter((it, j) => correct(it, s.ans[j])).length} of ${s.items.length} right</summary><ol>${s.items.map((it, j) => { const ok = correct(it, s.ans[j]);
   return `<li class="${ok ? "ok" : "bad"}"><p class="corq"><span class="${ok ? "cok" : "cbad"}">${ok ? "✓ Right" : answered(it, s.ans[j]) ? "✗ Wrong" : "– Not answered"}</span> ${it.k === "code" ? esc(it.title) : esc(it.q).replace(/\n/g, "<br>")}</p>${it.code ? `<pre class="cocode" tabindex="0"><code>${esc(it.code)}</code></pre>` : ""}${it.k === "code" ? `<details><summary>Test input</summary><pre class="cocode" tabindex="0"><code>${esc(it.input)}</code></pre></details>` : ""}
    <p>Your answer: <b>${esc(ansTxt(it, s.ans[j]))}</b>${ok ? "" : `<br>Right answer: <b>${esc(rightTxt(it))}</b>`}</p>${it.why ? `<p class="hint">${esc(it.why)}</p>` : ""}</li>` }).join("")}</ol></details>`).join("");
  const sr = rate.good + rate.part + rate.bad + rate.none;
  root.innerHTML = `<p class="eyebrow">${esc(R.co.name)} · Round ${R.ri + 1}: ${esc(R.r.name)}</p>
  <h2 class="ttl">${auto ? "Time is up. " : ""}Here is your result</h2>
  ${out ? `<div class="coscore"><div class="cobigs"><b>${got} / ${out}</b><span>${pct}% right</span></div><div class="cobarp" role="img" aria-label="${pct} percent right"><i style="width:${pct}%"></i></div>
   <p class="hint">Time used: ${fmt(used)}${R.r.timer === "round" ? ` of ${mins(R.r.min)}` : ""}. ${pct >= 75 ? "Strong result. Try the next round." : pct >= 55 ? "Close. Revise the topics below and try again: you will get new questions." : "Keep practising. Revise the topics below, then take the round again with new questions."}</p></div>
   <div class="tablewrap"><table class="cotbl"><thead><tr><th>Section</th><th>Right</th><th>Score</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1]} of ${r[2]}</td><td>${r[2] ? Math.round(r[1] * 100 / r[2]) : 0}%</td></tr>`).join("")}</tbody></table></div>` : ""}
  ${sr ? `<section class="block"><h3 class="sec">Your own ratings</h3><div class="ivsum"><span class="ok">✅ ${rate.good} well</span><span>🤔 ${rate.part} partly</span><span class="bad">❌ ${rate.bad} to revise</span>${rate.none ? `<span>⏭ ${rate.none} skipped</span>` : ""}</div></section>` : ""}
  ${essays.map(([it, a]) => { const w = a.trim() ? a.trim().split(/\s+/).length : 0; return `<section class="block"><h3 class="sec">Check your writing</h3><p>${esc(it.q)}</p><p class="hint">You wrote ${w} words.</p><ul class="cochk">${CB.ESSAY_CHECK.map((c, i) => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join("")}</ul></section>` }).join("")}
  ${weak.length ? `<section class="block"><h3 class="sec">Practise these topics</h3><ul class="qlist">${weak.map(([t, n]) => `<li>${esc(t)} <span class="cowk">· ${n} wrong or skipped</span></li>`).join("")}</ul><p><a class="ilink" href="#placement">Placement Preparation course →</a></p></section>` : ""}
  ${review ? `<section class="block"><h3 class="sec">Check every answer</h3>${review}</section>` : ""}
  <p class="rs-btns"><button type="button" id="coagain">Take Round ${R.ri + 1} again (new questions)</button>${R.ri < R.co.rounds.length - 1 ? `<button type="button" class="ghost" id="conext2">Go to Round ${R.ri + 2}</button>` : ""}${R.co.generic ? `<button type="button" class="ghost" id="coback">Back to ${esc(R.co.name)}</button>` : `<a class="ilink" href="#interview:${esc(R.co.id)}">Back to ${esc(R.co.name)} →</a>`}</p>
  <p class="hint">Your score is shown only here and is not saved.</p>`;
  $("coagain").onclick = () => start(R.co, R.ri); const bk = $("coback"); if (bk) bk.onclick = () => { root.parentNode && root.parentNode.classList.remove("co-run"); company(root, R.co); scrollTo(0, 0) }; const n2 = $("conext2"); if (n2) n2.onclick = () => start(R.co, R.ri + 1);
  scrollTo(0, 0); const h = root.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus() }
}
// Shown inside the Mock interview page. sub: "company" (list) or a company id.
function view(el, sub) {
  stop(); root = el; T = null; if (el.parentNode) el.parentNode.classList.remove("co-run");
  // a link to the page we are already on (for example "Back to TCS" after a test) changes no address, so redraw here
  if (!el._coClick) { el._coClick = 1; el.addEventListener("click", e => { const a = e.target.closest && e.target.closest('a[href^="#interview:"]'); if (!a || a.getAttribute("href") !== location.hash) return;
    e.preventDefault(); view(el, a.getAttribute("href").split(":")[1]); scrollTo(0, 0) }) }
  let alive = true; el.innerHTML = `<p class="hint" aria-live="polite">Loading companies…</p>`;
  loadAuto(() => { if (!alive || !el.isConnected || root !== el) return; const co = COMPANIES.find(c => c.id === sub);
    if (co) company(el, co); else { home(el); if (sub && sub !== "company") { const st = $("costat"); if (st) st.textContent = "That company page is not available. Search for it below." } } });
  return () => { alive = false; stop() };
}
return { view, _build: buildSection, _correct: correct, _same: same, _ok: okCompany, _okRec: okRec, _merge: mergeAuto, _gen: GEN, _keys: coKeys, _kind: guessKind, _about: sentences, _fill: fill, _page: PAGE, _ladder: () => LADDER.flatMap(s => s.rows.map(r => [r, !!ladderRow(r)])) };
})();

window.CompanyPrep=CompanyPrep;CompanyPrep.CP=CP;
})();
