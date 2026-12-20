// Our own lesson: a CI/CD pipeline with security checks (DevSecOps), animated. Picture: a row of pipeline stages that
// light up one by one, with security gates that can stop the release. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var ST = [["code", "Code"], ["build", "Build"], ["test", "Test"], ["scan", "Security scan"], ["stage", "Staging"], ["prod", "Production"]];
  function pic(o) {
    var n = ST.map(function (s, i) { var r = Math.floor(i / 3), c = r ? 2 - i % 3 : i % 3; return { k: s[0], s: "box", x: 10 + c * 158, y: 20 + r * 92, w: 142, h: 52, t: (o.t && o.t[s[0]]) || s[1], c: "wide sm " + ((o.c && o.c[s[0]]) || "in") }; });
    var e = []; for (var i = 0; i < ST.length - 1; i++) if (o.on > i) e.push({ a: ST[i][0], b: ST[i + 1][0], c: o.stop === i + 1 ? "hot" : "ok" });
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: 196, h: 34 }) : null, o.out2 ? H.out(o.out2, { y: 236, h: 34, k: "o2" }) : null, H.note("n", o.out2 ? 276 : o.out ? 236 : 196, o.note));
  }
  var scenes = [
    pic({ on: 0, c: { code: "hit" }, note: "Every push starts the pipeline", out: "git push → pipeline starts" }),
    pic({ on: 2, c: { code: "hit", build: "hit", test: "hit" }, note: "CI: build and run the tests on every change", out: "Build ✓  412 tests ✓" }),
    pic({ on: 3, stop: 3, c: { code: "hit", build: "hit", test: "hit", scan: "bad" }, t: { scan: "Secrets ✗" }, note: "Secret scan: a password was committed", out: "DB_PASSWORD in config.py → stop" }),
    pic({ on: 3, stop: 3, c: { code: "hit", build: "hit", test: "hit", scan: "bad" }, t: { scan: "Libraries ✗" }, note: "Dependency scan: an old library has a known hole", out: "Old library has a known hole" }),
    pic({ on: 3, c: { code: "hit", build: "hit", test: "hit", scan: "hit" }, t: { scan: "SAST ✓" }, note: "Code scan (SAST) looks for unsafe code patterns", out: "SQL built from user text?" }),
    pic({ on: 4, c: { code: "hit", build: "hit", test: "hit", scan: "hit", stage: "hit" }, t: { stage: "Staging + DAST" }, note: "Deploy to staging, then attack it safely (DAST)", out: "Smoke tests ✓  web scan ✓" }),
    pic({ on: 5, c: { code: "hit", build: "hit", test: "hit", scan: "hit", stage: "hit", prod: "hit" }, t: { prod: "Production ✓" }, note: "CD: release automatically, or after one approval", out: "Approved → deployed" }),
    pic({ on: 5, c: { code: "hit", build: "hit", test: "hit", scan: "hit", stage: "hit", prod: "bad" }, t: { prod: "Errors ↑ → roll back" }, note: "Watch it in production; roll back if errors rise", out: "Errors 0.2% → 4% → roll back" })
  ];
  scenes[1].line = [4, 5]; scenes[2].line = [6]; scenes[3].line = [7]; scenes[4].line = [8]; scenes[5].line = [9, 10]; scenes[6].line = [11];
  return {
    id: "devsecops-pipeline", course: "devops:6:0",
    topics: { devops: ["DevSecOps basics"], fullstack: ["CI/CD with GitHub Actions"], github: ["Dependabot and security alerts"] }, scenes: scenes,
    code: ["# .github/workflows/ci.yml (simplified)", "on: [push, pull_request]", "jobs:", "  build:  run: npm ci && npm run build", "  test:   run: npm test", "  secrets: uses: a secret scanner (for example gitleaks)", "  deps:   uses: a dependency scanner (Dependabot, npm audit)", "  sast:   uses: a code scanner (for example CodeQL)", "  deploy-staging: needs: [test, secrets, deps, sast]", "  dast:   scan the staging site (for example OWASP ZAP)", "  deploy-prod: needs: dast, environment: production"],
    en: { title: "CI/CD with security checks (DevSecOps), step by step", crumb: "DevOps › DevSecOps", codeh: "A pipeline with security gates",
      desc: "A free animated lesson on CI/CD and DevSecOps: build and test on every push, secret scans, dependency scans, SAST, staging with DAST, release and roll back.",
      end: "DevSecOps means security is a normal step in the pipeline, not a check at the end. Free tools to try: GitHub Actions, Dependabot, CodeQL, gitleaks and OWASP ZAP.",
      steps: [
        { h: "Every push starts the pipeline", t: "c", v: "A pipeline is a list of automatic steps. Every push or pull request starts it, so problems are found within minutes.", b: "<p>CI means continuous integration: merge small changes often and check each one.</p>", say: "Push starts it." },
        { h: "Build and test", t: "k", v: "First the code is built and the tests run. If anything fails, the pipeline stops and the change cannot be merged.", b: "<p>Fast tests run first; slow ones later or at night.</p>", say: "Build and test." },
        { h: "Secret scan", t: "k", v: "A secret scanner looks for passwords and keys in the code. Here someone committed a database password, so the pipeline stops.", b: "<p>Move secrets to a secret store and <b>change the leaked password</b>; deleting the line is not enough, because it stays in Git history.</p>", say: "No passwords in code." },
        { h: "Dependency scan", t: "k", v: "Most code comes from libraries. A dependency scan checks them against lists of known security holes and asks you to upgrade.", b: "<p>Dependabot can open the upgrade pull request for you.</p>", say: "Old library." },
        { h: "Code scan (SAST)", t: "k", v: "Static testing reads your own code without running it and flags unsafe patterns, such as SQL built from user text.", b: "<p>SAST = static application security testing. It finds problems early, but it can also give false alarms that someone must check.</p>", say: "Unsafe patterns." },
        { h: "Staging and DAST", t: "t", v: "The app is deployed to staging, a copy of production. Smoke tests run, and a dynamic scan attacks the running site safely.", b: "<p>DAST = dynamic testing of the running app. Only scan systems you are allowed to test.</p>", say: "Test the running app." },
        { h: "Release", t: "k", v: "Continuous delivery releases to production automatically or after one person approves.", b: "<p>Every step before this one is a gate: if a gate is red, nothing reaches production.</p>", say: "Released." },
        { h: "Watch and roll back", t: "t", v: "After release, monitoring watches the error rate. If errors rise, the pipeline rolls back to the last good version.", b: "<p>As a tester, check that the rollback really works before you need it.</p>", say: "Roll back fast." }
      ] }
  };
})();
