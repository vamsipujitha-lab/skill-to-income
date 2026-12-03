// Our own lesson: a test pipeline in Azure DevOps (animated). Picture: a push travels through the pipeline stages; results come back to the pull request.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var ST = [["pr", "Pull request"], ["ag", "Agent starts"], ["bd", "dotnet build"], ["br", "Install browsers"], ["ts", "dotnet test"], ["pb", "Publish results"]];
  function pic(o) {
    var n = ST.map(function (s, i) { var c = i < o.done ? "in" : "ghost"; if (i === o.cur) c = o.bad ? "bad" : "hit"; return { k: s[0], s: "box", x: 20 + (i % 3) * 150, y: 20 + Math.floor(i / 3) * 90, w: 140, h: 56, t: s[1], c: "wide sm " + c }; });
    var e = []; for (var i = 1; i < ST.length; i++) if (i <= o.done || i === o.cur) e.push({ a: ST[i - 1][0], b: ST[i][0], c: i <= o.done ? "ok" : "" });
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: 196, h: 30 }) : null, H.note("n", o.out ? 234 : 196, o.note));
  }
  var scenes = [
    pic({ done: 0, cur: 0, note: "You push a branch and open a pull request" }),
    pic({ done: 1, cur: 1, note: "The trigger starts a pipeline on a fresh agent machine", out: "Agent: ubuntu-latest" }),
    pic({ done: 3, cur: 3, note: "It builds the code and installs Playwright browsers", out: "Build succeeded" }),
    pic({ done: 4, cur: 4, note: "dotnet test runs every test, like on your laptop", out: "Passed: 41  Failed: 1" }),
    pic({ done: 5, cur: 5, note: "Results and the HTML report are published to Azure DevOps", out: "Test results: 97.6% passed" }),
    pic({ done: 4, cur: 0, bad: 1, note: "A failed test blocks the merge until someone fixes it", out: "Pull request: checks failed ✗" }),
    pic({ done: 6, cur: -1, note: "Nightly schedule: the full suite runs at 2 AM every day", out: "cron: \"0 2 * * *\"" })
  ];
  scenes[1].line = [1, 2]; scenes[2].line = [5, 6, 7]; scenes[3].line = [8]; scenes[4].line = [9, 10, 11]; scenes[6].line = [3, 4];
  return {
    id: "ci-pipeline", course: "csqa:6:0", topics: { csqa: ["Azure Pipelines YAML basics", "Run dotnet test in a pipeline", "Publish test results and reports", "Scheduled, PR and nightly runs"] }, scenes: scenes,
    vintro: "What happens to your tests after you push, in an Azure DevOps pipeline.",
    code: ["trigger: [main]", "pr: [main]", "schedules:", "- cron: \"0 2 * * *\"        # nightly at 2 AM", "steps:", "- script: dotnet build", "- script: pwsh bin/Debug/net8.0/playwright.ps1 install --with-deps", "- script: dotnet test --logger trx", "- task: PublishTestResults@2", "  inputs: { testResultsFormat: VSTest, testResultsFiles: '**/*.trx' }", "  condition: always()"],
    en: { title: "A test pipeline in Azure DevOps, step by step", crumb: "C# Automation Testing › CI/CD with Azure DevOps › Azure Pipelines YAML basics", codeh: "azure-pipelines.yml",
      desc: "A free animated lesson on running automated tests in Azure Pipelines: triggers, build, browser install, dotnet test, publishing results and nightly runs.",
      end: "Add an azure-pipelines.yml to your framework today. A green pipeline badge on GitHub is strong proof for recruiters.",
      steps: [
        { v: "You finish a change, push your branch and open a pull request.", h: "It starts with a pull request", t: "c", b: "<p>The pipeline file <code>azure-pipelines.yml</code> lives in your repository, next to your tests.</p>", say: "Push, then open a PR." },
        { v: "The trigger starts the pipeline. Azure gives it a fresh machine called an agent, with nothing left from earlier runs.", h: "Trigger and agent", t: "t", b: "<p><code>trigger</code> runs on pushes; <code>pr</code> runs on pull requests. A fresh agent means your tests must not depend on files on your laptop.</p>", say: "A clean machine every time." },
        { v: "The agent builds your code and installs the Playwright browsers, because the machine starts empty.", h: "Build and install browsers", t: "k", b: "<p>Forgetting to install browsers is the most common first-pipeline error.</p>", say: "Build, then browsers." },
        { v: "Then dotnet test runs all your tests, exactly as it does on your computer.", h: "Run the tests", t: "k", b: "<p>Use categories to choose what runs: smoke tests on every PR, the full suite at night.</p>", say: "41 passed, 1 failed." },
        { v: "The publish step uploads the results so the team sees pass and fail counts, and the report, inside Azure DevOps.", h: "Publish results", t: "t", b: "<p><code>condition: always()</code> makes sure results are published even when tests fail, which is exactly when you need them.</p>", say: "Results for the whole team." },
        { v: "Because one test failed, the pull request shows a red check, and the change cannot be merged until it is fixed.", h: "Failures block the merge", t: "k", b: "<p>This is the point of CI: bugs are caught before they reach the main branch, not by users.</p>", say: "Red check, no merge." },
        { v: "A schedule runs the full, slower suite every night at 2 AM, so the team starts the day with fresh results.", h: "Nightly runs", t: "t", b: "<p>The cron text <code>0 2 * * *</code> means minute 0, hour 2, every day. Times are in UTC unless you set a time zone.</p>", say: "Full suite every night." }
      ] }
  };
})();
