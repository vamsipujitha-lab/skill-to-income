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
