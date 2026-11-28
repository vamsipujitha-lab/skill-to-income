// Writes CONTRIBUTORS.md: everyone outside the owner's account whose pull request was merged, newest first.
// Runs every week with the link check (.github/workflows/linkcheck.yml). Run by hand:
//   node tools/contributors.js > CONTRIBUTORS.md
// Uses the public GitHub API; inside GitHub Actions the GITHUB_TOKEN raises the rate limit.
const REPO = process.env.REPO || "vamsipujitha-lab/skill-to-income";
const OWNER = REPO.split("/")[0].toLowerCase();
const SKIP = new Set([OWNER, ...(process.env.SKIP_LOGINS || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean)]);
const LOGIN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/; // GitHub usernames: letters, digits and single hyphens

async function mergedPulls(fetchFn) {
  const out = [], headers = { Accept: "application/vnd.github+json", "User-Agent": "skill-to-income-contributors" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  for (let page = 1; page <= 50; page++) {
    const r = await fetchFn(`https://api.github.com/repos/${REPO}/pulls?state=closed&per_page=100&page=${page}`, { headers });
    if (!r.ok) throw new Error(`GitHub API answered ${r.status}`);
    const list = await r.json();
    if (!Array.isArray(list)) throw new Error("unexpected GitHub answer");
    out.push(...list.filter(p => p && p.merged_at && p.user));
    if (list.length < 100) break;
  }
  return out;
}

function people(pulls) {
  const by = new Map();
  for (const p of pulls) {
    const login = String(p.user.login || ""), key = login.toLowerCase();
    if (!LOGIN.test(login) || SKIP.has(key) || p.user.type === "Bot" || /\[bot\]$/i.test(login)) continue;
    const cur = by.get(key) || { login, prs: 0, first: p.merged_at, last: p.merged_at };
    cur.prs++; if (p.merged_at < cur.first) cur.first = p.merged_at; if (p.merged_at > cur.last) cur.last = p.merged_at;
    by.set(key, cur);
  }
  return [...by.values()].sort((a, b) => b.last.localeCompare(a.last) || a.login.localeCompare(b.login));
}

function markdown(list) {
  const n = list.length;
  return `# Contributors

Thank you to everyone who has improved Skill to Income Academy for students. ${n === 0 ? "No one outside the maintainer's account has had a change merged yet. Yours could be the first: see [GOOD-FIRST-ISSUES.md](GOOD-FIRST-ISSUES.md)." : `**${n} ${n === 1 ? "person has" : "people have"}** had a change merged.`}

${n ? `| Contributor | Merged changes | First | Latest |
|---|---|---|---|
${list.map(c => `| [@${c.login}](https://github.com/${c.login}) | ${c.prs} | ${c.first.slice(0, 10)} | ${c.last.slice(0, 10)} |`).join("\n")}
` : ""}
Want to help? Fix a link, add a video or suggest a topic: start with [GOOD-FIRST-ISSUES.md](GOOD-FIRST-ISSUES.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

This list is updated automatically every week.
`;
}

module.exports = { people, markdown, mergedPulls };
if (require.main === module) {
  mergedPulls(fetch).then(p => process.stdout.write(markdown(people(p))))
    .catch(e => { console.error("Could not update contributors: " + e.message); process.exit(1); });
}
