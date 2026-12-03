// Our own lesson: Git branches (written for Skill to Income Academy). Picture: commits as dots; branch names are labels that move.
window.LESSON = (function () {
  "use strict";
  var X = { c1: 30, c2: 80, c3: 130, c4: 185, c5: 235, c6: 210, c7: 285 }, Y = { main: 50, login: 130 }, fig;
  var C = { c1: "main", c2: "main", c3: "main", c4: "login", c5: "login", c6: "main", c7: "main" };
  var pics = [
    { show: ["c1", "c2", "c3"], main: "c3", head: "main" },
    { show: ["c1", "c2", "c3"], main: "c3", login: "c3", head: "login", line: [1] },
    { show: ["c1", "c2", "c3", "c4", "c5"], main: "c3", login: "c5", head: "login", line: [2, 3] },
    { show: ["c1", "c2", "c3", "c4", "c5", "c6"], main: "c6", login: "c5", head: "main", line: [4, 5] },
    { show: ["c1", "c2", "c3", "c4", "c5", "c6", "c7"], main: "c7", login: "c5", head: "main", merge: 1, line: [6] },
    { show: ["c1", "c2", "c3", "c4", "c5", "c6", "c7"], main: "c7", login: "c5", head: "main", merge: 1, conflict: 1 },
    { show: ["c1", "c2", "c3", "c4", "c5", "c6", "c7"], main: "c7", head: "main", merge: 1, line: [7] }
  ];
  var W = { en: { conf: "Conflict? Git marks the file like this:" }, hi: { conf: "Conflict? Git फ़ाइल में ऐसे निशान लगाता है:" } };
  function pos(c) { return [X[c], Y[C[c]]]; }
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], e = window.DRAW.esc, s = "", sh = P.show;
    function edge(p, q, col) { var A = pos(p), B = pos(q); s += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + B[0] + '" y2="' + B[1] + '" stroke="' + col + '" stroke-width="4"/>'; }
    var main = ["c1", "c2", "c3", "c6", "c7"].filter(function (c) { return sh.indexOf(c) >= 0; });
    for (var i = 1; i < main.length; i++) edge(main[i - 1], main[i], "var(--c2)");
    if (sh.indexOf("c4") >= 0) { edge("c3", "c4", "var(--c3)"); edge("c4", "c5", "var(--c3)"); }
    if (P.merge) edge("c5", "c7", "var(--c3)");
    sh.forEach(function (c) { var p = pos(c); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="' + (C[c] === "main" ? "var(--c2)" : "var(--c3)") + '"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--card)">' + c + "</text>"; });
    function label(name, c, up) { var p = pos(c), y = up ? p[1] - 24 : p[1] + 34, head = P.head === name; var anc = p[0] > 240 ? "end" : "middle", tx = p[0] > 240 ? p[0] + 14 : p[0]; s += '<text x="' + tx + '" y="' + y + '" text-anchor="' + anc + '" font-size="13" font-weight="700" fill="var(--ink)">' + (head ? "HEAD → " : "") + name + "</text>"; }
    if (P.main) label("main", P.main, true);
    if (P.login) label("login", P.login, false);
    var h = '<div class="svgbox"><svg viewBox="0 0 320 180" role="img" aria-label="Commit graph">' + s + "</svg></div>";
    if (P.conflict) h += '<p class="figh">' + w.conf + '</p><pre class="panel" style="padding:8px">' + e("<<<<<<< HEAD\nButton text: Sign in\n=======\nButton text: Log in\n>>>>>>> login") + "</pre>";
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "git-branches", course: "github:1:0", topics: {github:["Branches","Merging","Merge conflicts"],testing:["Repos, commits, branches"],ai:["Commits and branches"]}, pics: pics,
    code: ["git switch -c login        # new branch, move to it", "git add .", "git commit -m \"Add login form\"", "git switch main", "git pull                   # get teammates' work", "git merge login", "git branch -d login        # delete after merging"],
    en: { title: "Git branches: work safely side by side", crumb: "Git and GitHub › Branches and merging", codeh: "Commands",
      desc: "A free 7-step visual lesson on Git branches in English and Hindi: commits, branches, merging and conflicts, drawn step by step.",
      end: "You can now branch, commit, merge and fix a conflict. Practise it in a test repository today.",
      steps: [
        { h: "A commit is a saved snapshot", t: "c", b: "<p>Every <code>git commit</code> saves a snapshot of your project with a message. Each commit points back to the one before it, so you get a line of history.</p><p><b>main</b> is the name of the branch that holds the working version of the project.</p>", say: "Three snapshots on main." },
        { h: "A branch is just a moving label", t: "k", b: "<p><code>git switch -c login</code> makes a new label called <b>login</b> pointing at the same commit. Nothing is copied, so it is instant.</p><p><b>HEAD</b> means \"the branch you are on now\".</p>", say: "New label login, and you are on it." },
        { h: "Commit on your branch", t: "t", b: "<p>You build the login form and commit twice. The <b>login</b> label moves forward with each commit. <b>main</b> does not change, so the working version stays safe.</p>", say: "c4 and c5 are only on login." },
        { h: "Meanwhile, main moves too", t: "t", b: "<p>A teammate fixes a bug and it lands on main as <b>c6</b>. You switch to main and <code>git pull</code> to get it.</p><p>Now the history has two lines that started from c3.</p>", say: "main got c6 while you worked." },
        { h: "Merge brings the work together", t: "k", b: "<p><code>git merge login</code> (while on main) creates a <b>merge commit</b> c7 that has two parents: c6 and c5. Main now has the bug fix and the login form.</p><p>On GitHub, a pull request does the same merge after review.</p>", say: "c7 joins both lines." },
        { h: "When both changed the same line", t: "t", b: "<p>If main and login changed the <b>same line</b> differently, Git cannot guess. It stops and marks the file: your side between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> and <code>=======</code>, the other side after.</p><p>Edit the file to the final text, delete the markers, then <code>git add</code> and <code>git commit</code>.</p>", note: "A conflict is normal, not an error. Small branches that merge often have fewer conflicts.", say: "Pick the right text, remove the markers." },
        { h: "A good team habit", t: "k", b: "<p><b>One branch per task</b>, with a clear name like <code>fix-footer-link</code>. Commit small steps. Open a pull request, let the checks run, merge, then delete the branch.</p><p>Never commit straight on main in a team project.</p>", say: "Branch → commit → pull request → merge → delete." }
      ] },
    hi: { title: "Git branches: साथ-साथ सुरक्षित काम", crumb: "Git and GitHub › Branches and merging", codeh: "कमांड",
      end: "अब आप branch बना सकते हैं, commit, merge कर सकते हैं और conflict ठीक कर सकते हैं। आज ही एक test repository में अभ्यास करें।",
      steps: [
        { h: "Commit यानी सेव किया हुआ snapshot", t: "c", b: "<p>हर <code>git commit</code> आपके प्रोजेक्ट का एक snapshot संदेश के साथ सेव करता है। हर commit अपने से पिछले की ओर इशारा करता है, इसलिए इतिहास की एक लाइन बनती है।</p><p><b>main</b> उस branch का नाम है जिसमें प्रोजेक्ट का चालू version होता है।</p>", say: "main पर तीन snapshots।" },
        { h: "Branch बस एक चलने वाला लेबल है", t: "k", b: "<p><code>git switch -c login</code> उसी commit पर <b>login</b> नाम का नया लेबल बनाता है। कुछ भी कॉपी नहीं होता, इसलिए तुरंत बनता है।</p><p><b>HEAD</b> का मतलब \"आप अभी जिस branch पर हैं\"।</p>", say: "नया लेबल login, और आप उस पर हैं।" },
        { h: "अपनी branch पर commit करें", t: "t", b: "<p>आप login फ़ॉर्म बनाते हैं और दो बार commit करते हैं। <b>login</b> लेबल हर commit के साथ आगे बढ़ता है। <b>main</b> नहीं बदलता, इसलिए चालू version सुरक्षित रहता है।</p>", say: "c4 और c5 सिर्फ़ login पर हैं।" },
        { h: "इस बीच main भी आगे बढ़ता है", t: "t", b: "<p>एक साथी bug ठीक करता है और वह main पर <b>c6</b> बनकर आता है। आप main पर जाकर <code>git pull</code> से उसे लेते हैं।</p><p>अब इतिहास में c3 से निकली दो लाइनें हैं।</p>", say: "आपके काम के दौरान main को c6 मिला।" },
        { h: "Merge काम को जोड़ता है", t: "k", b: "<p><code>git merge login</code> (main पर रहते हुए) एक <b>merge commit</b> c7 बनाता है जिसके दो parents हैं: c6 और c5। अब main में bug fix और login फ़ॉर्म दोनों हैं।</p><p>GitHub पर pull request review के बाद यही merge करता है।</p>", say: "c7 दोनों लाइनों को जोड़ता है।" },
        { h: "जब दोनों ने एक ही लाइन बदली", t: "t", b: "<p>अगर main और login ने <b>एक ही लाइन</b> अलग तरह से बदली, तो Git अंदाज़ा नहीं लगा सकता। वह रुककर फ़ाइल में निशान लगाता है: आपकी तरफ़ <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> और <code>=======</code> के बीच, दूसरी तरफ़ उसके बाद।</p><p>फ़ाइल में सही आख़िरी टेक्स्ट रखें, निशान मिटाएँ, फिर <code>git add</code> और <code>git commit</code>।</p>", note: "Conflict आम बात है, गलती नहीं। छोटी branches जो जल्दी merge हों, उनमें conflict कम होते हैं।", say: "सही टेक्स्ट चुनें, निशान हटाएँ।" },
        { h: "टीम की अच्छी आदत", t: "k", b: "<p><b>हर काम के लिए एक branch</b>, साफ़ नाम के साथ जैसे <code>fix-footer-link</code>। छोटे-छोटे commit करें। Pull request खोलें, checks चलने दें, merge करें, फिर branch हटा दें।</p><p>टीम प्रोजेक्ट में कभी सीधे main पर commit न करें।</p>", say: "Branch → commit → pull request → merge → delete।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
