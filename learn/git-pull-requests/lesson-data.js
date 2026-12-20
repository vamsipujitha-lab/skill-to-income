// Our own lesson: pull requests and code review (animated). Picture: a feature branch, the pull request box with its
// checks and reviewers, main, and a merge conflict being fixed. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w, h) { return { k: k, s: "box", x: x, y: y, w: w || 130, h: h || 48, t: t, c: "wide sm " + (c || "in") }; }
  function pic(o) {
    var n = [B("main", 10, 20, o.main || "main", o.mc || "in", 120), B("br", 10, 120, o.br || "feature/login-fix", o.bc || "hit", 150)];
    if (o.pr) n.push(B("pr", 200, 70, o.pr, o.pc || "in", 140, 52));
    (o.side || []).forEach(function (s, i) { n.push(B(s[0], 360, 10 + i * 62, s[1], s[2], 110)); });
    var e = (o.e || []).map(function (x) { return { a: x[0], b: x[1], c: x[2] || "hot", t: x[3] }; });
    var y = Math.max(190, 10 + (o.side || []).length * 62 + 10);
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: y, h: 34 }) : null, o.out2 ? H.out(o.out2, { y: y + 40, h: 34, k: "o2" }) : null, H.note("n", y + (o.out ? (o.out2 ? 80 : 40) : 0), o.note));
  }
  var scenes = [
    pic({ e: [["main", "br", "ok", "branch"]], note: "Work on your own branch, never straight on main", out: "git switch -c feature/login-fix" }),
    pic({ pr: "Pull request #42", pc: "hit", e: [["br", "pr", "hot", "open"]], note: "A pull request asks: please merge my branch into main", out: "Title + what changed + how it was tested" }),
    pic({ pr: "Pull request #42", side: [["ci", "Build ✓", "hit"], ["tests", "Tests ✓", "hit"], ["lint", "Lint ✗", "bad"]], e: [["pr", "ci", "ok"], ["pr", "tests", "ok"], ["pr", "lint", "hot"]], note: "Automatic checks run on every pull request" }),
    pic({ pr: "Pull request #42", side: [["rv1", "Reviewer: Asha", "in"], ["rv2", "CODEOWNERS: QA", "in"]], e: [["pr", "rv1", "hot", "review"], ["pr", "rv2", "hot"]], note: "People review the change", out: "Comment: 'Add a test for the empty password'" }),
    pic({ pr: "Pull request #42", br: "feature/login-fix +1", side: [["rv1", "Asha: approved", "hit"], ["rv2", "QA: approved", "hit"]], e: [["br", "pr", "ok", "push fix"]], note: "Fix the comments, push again, checks run again" }),
    pic({ pr: "Conflict!", pc: "bad", main: "main (changed)", mc: "bad", e: [["main", "pr", "hot"], ["br", "pr", "hot"]], note: "Main changed the same line: a merge conflict", out: "<<<<<<< yours  ======= theirs  >>>>>>>" }),
    pic({ pr: "Conflict fixed", pc: "hit", e: [["main", "br", "ok", "merge main in"], ["br", "pr", "ok"]], note: "Keep the right lines, delete the markers, test, push", out: "git merge main → edit → git add → git commit" }),
    pic({ pr: "Merged ✓", pc: "hit", main: "main (new commit)", mc: "hit", e: [["pr", "main", "ok", "merge"]], note: "Merged into main; delete the branch", out: "Small PRs: reviewed in hours" })
  ];
  scenes[0].line = [1]; scenes[1].line = [2]; scenes[5].line = [4, 5]; scenes[6].line = [4, 5, 6]; scenes[7].line = [7];
  return {
    id: "git-pull-requests", course: "github:2:0",
    topics: { github: ["Pull requests and code review", "Merge conflicts"], testing: ["Pull requests"], csqa: ["Git branches and pull requests for test code"] }, scenes: scenes,
    code: ["git switch -c feature/login-fix      # 1. own branch", "git push -u origin feature/login-fix  # 2. open a pull request on GitHub", "# 3. checks run, people review, you push fixes", "git merge main                        # 4. conflict? merge main in", "# edit the file: keep the right lines, remove <<<< ==== >>>>", "git add login.py && git commit        # 5. push; checks run again", "# 6. approved + green -> merge, then delete the branch"],
    en: { title: "Pull requests and code review, step by step", crumb: "Git and GitHub › Pull requests", codeh: "A pull request from start to merge",
      desc: "A free animated lesson on pull requests: branches, opening a PR, automatic checks, code review, fixing comments, merge conflicts and merging.",
      end: "Good habit: one idea per pull request, a clear title, and a line on how you tested it. Review others' pull requests too; it is the fastest way to learn the code.",
      steps: [
        { h: "Work on a branch", t: "c", v: "Every change starts on its own branch, so main always stays working.", b: "<p>Give the branch a clear name, like <code>feature/login-fix</code>. Main is the code everyone trusts.</p>", say: "Your own branch." },
        { h: "Open a pull request", t: "k", v: "When the change is ready, push the branch and open a pull request. It is a proposal: please look at my change and merge it.", b: "<p>Write what changed, why, and how you tested it. A pull request is a proposal, not a push to main.</p>", say: "A proposal." },
        { h: "Automatic checks", t: "k", v: "The pipeline builds the code, runs the tests and checks style. A red check blocks the merge until it is fixed.", b: "<p>Teams turn on <b>required checks</b>, so nobody can merge red code.</p>", say: "Red blocks the merge." },
        { h: "Code review", t: "k", v: "Reviewers read the change and leave comments. A CODEOWNERS file can make sure the right team, such as QA, always reviews certain files.", b: "<p>Review looks for bugs, missing tests and unclear code. Be kind and specific in comments.</p>", say: "People review." },
        { h: "Fix and push again", t: "t", v: "You fix the comments and push again. The pull request updates, the checks run again, and the reviewers approve.", b: "<p>Reply to each comment so reviewers know it is handled.</p>", say: "Approved." },
        { h: "A merge conflict", t: "c", v: "Someone changed the same line on main. Git cannot choose, so it marks the conflict with arrows and equals signs.", b: "<p>The part between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> and <code>=======</code> is yours; the part after is theirs.</p>", say: "A conflict." },
        { h: "Fix the conflict calmly", t: "t", v: "Merge main into your branch, keep the right lines, delete the markers, run the tests and push.", b: "<p>Talk to the other person if you are not sure which line is right.</p>", say: "Keep the right lines." },
        { h: "Merge", t: "k", v: "Green checks and approvals: merge into main and delete the branch. Small pull requests are reviewed faster and break less.", b: "<p>Some teams use a merge queue that tests each pull request on top of the latest main before merging.</p>", say: "Merged." }
      ] }
  };
})();
