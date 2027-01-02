# Skill to Income Academy

Free, job-oriented learning roadmaps: 17 job programs (1–2 years; QA Automation is one program with Java, C# and Python tracks) built from 42 A–Z courses, with checked English + Hindi videos, capstone projects on GitHub repos, and certification guides.

## Open it

Double-click `index.html`. It opens in your browser; no server or install needed. Fonts are included,
so internet is needed only for the video and course links.

**Put it online:** follow `DEPLOY-GITHUB.md`. GitHub keeps the code, hosts the free website (GitHub Pages), checks
every change and runs the weekly link check. Nothing else is needed. (`deploy/ORACLE-CLOUD.md` is an optional
extra for running your own server later.)

**Help it grow:** pick a task from `GOOD-FIRST-ISSUES.md` and read `CONTRIBUTING.md`.

**Licence:** website code under the MIT licence (`LICENSE`); roadmap content under CC BY 4.0
(`LICENSE-CONTENT`); fonts under the SIL Open Font License (`fonts/OFL.txt`). Linked videos and sites belong to
their creators. **Want to help?** See `CONTRIBUTING.md`.

## Folder structure

```
SkillToIncome/
├── index.html              Page shell: header, course picker, footer; loads CSS and JS
├── css/
│   └── styles.css          All styles, light + dark theme, phone layout
├── js/
│   ├── app.js              App logic: course/program pages, search, progress ticks, routing (#hash)
│   ├── tools.js            Free tools: search, resume builder, mock interview, my progress, where to apply, "What's new" popup
│   └── data/               All content (edit these to change the courses)
│       ├── ORDER.txt       Load order of the data files (keep in sync with index.html)
│       ├── syllabus.js     SYL: trading, testing, ai, claude, tools courses
│       ├── videos.js       Trading videos (VIDEOS per topic, MODV per module)
│       ├── extra.js        Data, DevOps, Cyber courses; CAP (capstones); IDEAS
│       ├── courses.js      C, C++, Java, Python, SQL, Frontend, Full Stack, Android, iOS + testing videos
│       ├── certs.js        CERTS: certifications, study material, practice papers
│       ├── dsa.js          Data Structures & Algorithms course
│       ├── programs.js     Placement Preparation course + PROGRAMS (job roadmaps)
│       ├── module-videos.js  Module videos (EN + HI) for AI, Claude, AI Tools, DevOps, Cyber, Data and gaps elsewhere
│       ├── topic-videos.js   Topic-by-topic videos (EN and/or HI) for all 18 remaining courses
│       ├── more-courses.js   AI Video and Animation, Git and GitHub, SAP Career Starter (roadmap, projects, certs)
│       ├── more-videos.js    Module and topic videos for those three courses
│       ├── practice.js       Practice and interview hub, links for every program task, practice sites per course
│       ├── dsa300.js         The 300 DSA problems (12 patterns), all free on LeetCode
│       ├── branch-courses.js Cloud Computing + 11 core-branch courses (ECE, EEE, Mechanical, Civil)
│       ├── branch-programs.js 4 core-branch job programs, branch tags for every program, core interview questions
│       ├── apply.js        "Where to apply": free government, job, fresher, freelance and hackathon sites + scam tips
│       ├── data-science.js Data Science and Machine Learning course + Data Scientist program, videos and questions
│       └── link-status.js  Broken links found by the weekly check (written by the server; ships empty)
├── robots.txt              Lets search engines index the site (server adds the sitemap line)
├── fonts/                  The three fonts (served from the site, no Google request) + OFL.txt licence
├── .github/                GitHub: data check on every change, weekly link check, broken-link issue form
├── LICENSE, LICENSE-CONTENT, CONTRIBUTING.md, SECURITY.md, DEPLOY-GITHUB.md
├── tools/
│   ├── build.py            Makes dist/skill-to-income.html (one self-contained file)
│   ├── check.js            Checks all data: counts, links between courses/videos/programs, timelines
│   └── links.js            Lists every web link; --check tests them; --report is the weekly server job
├── deploy/                 Oracle Cloud hosting + weekly link-check scheduler (see deploy/ORACLE-CLOUD.md)
│   ├── setup.sh            One-time server setup (nginx, Node.js, firewall, scheduler)
│   ├── update.sh           Publish a new version (keeps link-check results)
│   ├── run-linkcheck.sh    What the scheduler runs
│   ├── notify.py           Optional email when a link breaks
│   ├── linkcheck.env.example  Email settings template
│   ├── nginx/skilltoincome.conf
│   └── systemd/            skilltoincome-linkcheck.service + .timer (Sunday 02:30 IST)
└── dist/
    └── skill-to-income.html   Single-file build, used for publishing and sharing
```

## How content is shaped

- **Course** (`SYL.<key>`): name, days, levels → modules → topics. A topic is `"Topic name|One-line simple explanation"`.
- **Module video** (`MODV["<course>::<module>"]`): `{en: ..., hi: ...}` shown on every topic in that module.
- **Topic video** (`VIDEOS["<course>::<topic name>"]`): overrides the module video for that topic.
- **Capstones** (`CAP.<course>`), **Certifications** (`CERTS.<course>`), **Job programs** (`PROGRAMS.<key>`, phases list course keys).

## Timeline rule (version 9)

A course's days come from the time its topics really need, **including practice**:
days = topics × hours per topic ÷ hours per day (rounded to 5). Level day ranges keep each level's share.

| Kind of course | Hours per topic | Courses |
|---|---|---|
| Quick tool skills | 0.5 | AI Tools Hub |
| Concepts and short how-tos | 0.5–1.5 | Claude, Trading, SQL |
| Mixed manual + automation | 1.75 | Manual Tester to Automation + AI |
| Programming languages and placement prep | 2–3 | Placement, C, Python, C++, Java |
| Problem solving and front end | 2.5–3.5 | AI with Projects, Data Analyst, DSA, Frontend |
| Project-heavy stacks | 4.5–5.5 | Full Stack, Android, iOS, DevOps, Cyber Security |

Job programs: the 2-year plan follows college semesters (6 months each, at most about 2.5 hr a day);
the 1-year fast track splits 12 months by workload (about 2.5–3.5 hr a day).
Course names do not include a day count, so they never go out of date.
`tools/check.js` warns when level days have gaps, do not end on the course's last day, program months
do not add up to 12 / 24, or hours per topic look wrong (under 0.4 or over 6.5).

## After editing

```
node tools/check.js        # must say "No issues found."
python tools/build.py      # rebuilds dist/skill-to-income.html
node tools/links.js --check   # optional: tests every link from your computer (1–3 minutes)
```

## Hosting and the automatic link check

This is a **static website**: no login and no database; anyone can open it. To put it on Oracle Cloud with the weekly
link checker, follow **`DEPLOY-GITHUB.md`** and then **`deploy/ORACLE-CLOUD.md`** (clone from GitHub, run
`sudo bash deploy/setup.sh` once). The GitHub Pages copy gets the same weekly check from GitHub Actions.
Every Sunday the server tests all links; broken ones are marked on the site automatically
("link not working", or "Video removed · search for this topic"), and you can get an email.

## Watermark, copy protection, search engines

- **Watermark**: faint repeating "Vamsi Pujitha" over every page (`.wm` layer in `index.html`, styled in `css/styles.css`;
  strength = `--wm-ink`). It never blocks clicks or reading. Change the name inside the SVG in `.wm` to rename it.
- **Copy protection** (`js/app.js`): no text selection, right-click, copy/cut, drag, or Ctrl+S / Ctrl+P / Ctrl+U / Ctrl+A;
  printing or "Save as PDF" shows a notice instead of the content. Search box and other fields still work normally.
  This stops casual copying only. Anyone can still take screenshots or read the page source; no public website can prevent that.
- **Search engines**: the page has a description, `robots` meta set to index, a `<noscript>` summary, and `robots.txt`.
  When setup is run with a domain, the server also writes `sitemap.xml` and adds it to `robots.txt`.
  After going live, add the site in Google Search Console and Bing Webmaster Tools to get indexed faster.

## Page layout (version 10)

- Picker: two tabs, **Job Programs** (8) and **Courses** (19, Placement Preparation first).
- Course page: section tabs **Roadmap · Projects · Certificates · What next** (plus **AI tools** on the AI Tools Hub; "Get paid to test" sits in What next). At most 4 tabs so they fit a 360 px phone.
- Each module shows its free course and its English + Hindi video **once** at the top; a topic shows only its own extra video. A module with no chosen video yet shows a YouTube search link.
- Placement Preparation (9 Nov 2026): every topic checked against its videos; a topic can list several videos per language (`en:[...]`). Spoken language confirmed from YouTube auto-captions. Other courses still use one module video for all topics.
- Capstone steps fold under "How to build it".
- **Free and flexible** note (English, Hindi behind a toggle) at the top of every course Roadmap tab and every job program (`FREE_NOTE` in `js/app.js`). The full "How to use this roadmap" text is under the intro and in the footer (`index.html`). Never name a paid course or institute here.

## Notes

- Progress ticks are saved in each learner's own browser (localStorage).
- Trading content is education only (SEBI rules: no tips, price data at least 30 days old).
- Do not copy roadmap.sh content; their licence allows personal use only. Linking to them is fine.
- Video and certification details were checked on 8 Nov 2026; re-check links before publishing widely.
- This folder is also the **Learn → Roadmap** tab of the SKIT Quiz site (`v2/SkillToIncome`). After editing here,
  copy the whole folder into `v2` and run `bash deploy/update.sh` on the server. The server checks every link on
  the 1st of each month (using `tools/links.js`) and emails the admin only when a link is broken.

## Progress, video coverage and the server (10 Nov 2026)

- **Save progress / Load progress** (top of the page): ticks live in the visitor's browser. "Save" downloads a
  small `skill-to-income-progress.json`; "Load" on another phone or browser adds those ticks. Nothing is sent to
  any server. Loading only adds ticks for topics that still exist and never removes any.
- **Video coverage line** on each course ("42 of 51 topics have their own video ..."), worked out from the data,
  so the remaining gaps are visible while courses are checked topic by topic.
- **Links**: every outside address is written through `U()` in `js/app.js` (only http/https, escaped).
- **Server** (`deploy/nginx/skilltoincome.conf`): Content-Security-Policy (scripts only from this site), no
  server version, hidden files blocked. `deploy/update.sh` adds `?v=<version>` to every CSS/JS link, so browsers
  can cache them for 30 days and still get a new version at once; the page itself is never cached.

## Module videos for every course (9 Nov 2026)

- `js/data/module-videos.js` gives every module an English and a Hindi video where a good free one exists
  (only Claude API has none yet; a few modules have one language). Each video plays, has 30k+ views, and its
  spoken language was confirmed from YouTube's auto-captions. It only fills gaps; it never replaces a video
  set in an earlier file. Load order: after `programs.js` (see `ORDER.txt` and `index.html`).
- Fixed free-course links: Testing Level 1 (was GitHub Skills), AI "Data tools", "Maths you need", "ML basics",
  "Deploy your app".
- Roadmap shows one module open at a time (all closed when a course opens).

## Topic videos for every course (9 Nov 2026)

- `js/data/topic-videos.js` (loads after `module-videos.js`) gives a topic its own video when a good free one exists. It never replaces a video that is already set.
- 630 of the 795 topics that had no video now have one. All 911 topics: 736 have their own video; the rest show the module video plus a YouTube search link.
- How the videos were picked: YouTube search per topic, title must match the topic, at least 20k views, 3 to 240 minutes long, no hype or "tips" channels, video still online (oEmbed check), language taken from channels already checked as English or Hindi. Then each pick was reviewed by hand.
- To change one: edit its line in `topic-videos.js`, then run `node tools/check.js` and `python tools/build.py`.

## Three new courses (22 Nov 2026)

- **AI Video and Animation** (45 days, group "Earn and AI tools"): images, Veo/Kling/Runway clips, consistent characters, animation and avatars, voice and music, CapCut and DaVinci editing, ComfyUI with open models, earning from AI video.
- **Git and GitHub** (30 days, group "Programming languages"): Git basics, branches, GitHub, open source, Actions, Copilot, GitHub certifications.
- **SAP Career Starter (S/4HANA)** (90 days, group "Careers"): ERP basics, S/4HANA core, FICO / MM / SD, ABAP and BTP, SAP Activate, certification and interviews.
- Data lives in `js/data/more-courses.js` (loaded after `programs.js`) and `js/data/more-videos.js` (loaded last). Colours `--l-aivideo`, `--l-git`, `--l-sap` are in `css/styles.css`.
- Videos: YouTube search per topic, 15k+ views, 3–240 minutes, no hype titles, reviewed by hand. Every Hindi video was checked from YouTube's auto-captions; videos whose caption language did not match were left out, so some topics show English only.
- All 3 courses also appear in the Courses tab; they are not yet part of any Job Program.

## Practice links, progress line and roadmap download (version 11, 22 Nov 2026)

- **Task links.** Every "Also do in this phase" task in every job program has links under it (`TASKLINKS` in `js/data/practice.js`, matched by the task's exact text). Solid chips (→) open a part of this site; dashed chips (↗) are outside sites. The checkbox still ticks the task.
- **Leave-site warning.** Every outside practice link (`data-ext`) opens a small warning first: the site is not ours, never share passwords/OTPs/bank details, paying is optional. "Don't warn me again on this visit" lasts until the page is closed. New tabs open with `noopener noreferrer`.
- **Practice and interview hub** (`#practice`): the 300-problem DSA plan, a weekly mock-test routine, system design concepts + 15 classic questions, CS core revision, SDET framework questions, data-analyst case questions, HR questions, each with free outside sites.
- **Addresses that jump inside the site:** `#course`, `#course:L` (level L), `#course:L:M` (module M of level L), `#course:projects|certs|next`, `#practice:section`. Anything else falls back to the SDE program.
- **Progress line.** Course pages show levels as a line: filled = done, half = started, ring + "You are here" = the first unfinished level. "Continue where you left off" opens the next unticked topic. Program pages show the same line for phases (topics of the phase's courses + its tasks).
- **Download roadmap (.txt)** on every course and program: the roadmap only (levels, modules, topics, tasks, milestones) with [x] for what is ticked on this device. Inside the claude.ai preview it uses the viewer's download prompt.
- **Choose one course:** a phase can list alternatives (`alt:[["java","python"]]`, `pick:"..."`). Totals count only the alternative with more progress. The SDE program's "Development skill" phase now offers Java or Python; SDE and Full Stack phase 1 include the Git and GitHub course.
- **Free practice sites** per course (`COURSE_PRACTICE`) appear on each course's Projects tab.
- `node tools/check.js` now also fails if a task has no link, an internal link goes nowhere, an outside link is not https, or a roadmap text cannot be built. `tools/links.js` includes all new outside links in the weekly check.
- **300 DSA problems** (`js/data/dsa300.js`): each pattern row on the Practice hub opens its problem list (easy → medium → hard) with a tick box, the LeetCode link (after the leave-site warning) and a "▶ Solution" YouTube search. 87 easy, 180 medium, 33 hard; all checked against a current public LeetCode index and none needs Premium. Ticks are saved as `dsa300::<slug>` and move with Save/Load progress. `check.js` fails if a pattern's count stops matching the plan table.

## Core branches, Cloud, DSA practice and GitHub (version 12, 22 Nov 2026)

- **Branch filter.** The Job Programs tab has branch chips: All, CSE / IT, ECE, EEE, Mechanical, Civil (`PROGRAMS[x].branch`; remembered in the browser). Choosing a branch opens that branch's own program first. Every program must have a branch list (`check.js`).
- **4 core-branch programs** (`js/data/branch-programs.js`): Electronics Engineer (Embedded / VLSI), Electrical Engineer (Power / EV / Automation), Mechanical Design Engineer (CAD / CAE), Civil Engineer (Structural / BIM / Site). Each has phases, linked tasks, milestones and interview rounds.
- **12 new courses** (`js/data/branch-courses.js`): Cloud Computing; ECE: Embedded Systems and IoT, PCB Design (KiCad), VLSI Design; EEE: Power Systems, Power Electronics and EV, PLC/SCADA and Industrial Automation; Mechanical: CAD and GD&T, CAE (FEA, CFD, optimisation), Manufacturing (CNC, CAM, 3D printing, quality); Civil: Civil CAD and Estimation, Structural Analysis and Design, BIM and Project Planning. Free sources first: NPTEL, MATLAB Onramps, Autodesk Learning, Ansys Innovation Courses, HDLBits, EDA Playground, KiCad, OpenPLC, AWS/Microsoft/Google training. Every capstone starts from a checked GitHub repo.
- **Module videos** for the 12 courses are in `more-videos.js` (EN + HI per module where a good free one exists; Hindi only when YouTube's captions confirm Hindi). Topic-by-topic videos come in the next pass.
- **Practice hub** has a new "Core engineering interview questions" section (8 questions each for ECE, EEE, Mechanical, Civil).
- **DSA course** has a "300 problems" tab; each DSA module shows "Practise" links to its patterns (`DSA_MODPAT`), and the practice topics (daily plan, contests, mock interviews, company lists) have links (`TOPICLINKS`).
- **GitHub on every course:** a tip on the Roadmap tab and a 5-step "Put your work on GitHub" guide on the Projects tab (not on the Git and GitHub course itself).

## 3-step picker (version 13, 22 Nov 2026)

The top bar now works in three steps:

1. **Your branch**: a dropdown (All, CSE/IT, ECE, EEE, Mechanical, Civil). It starts on "All branches" and is remembered in `localStorage` under `sti-branch`. Only known values are accepted.
2. **Job Programs / Courses**: two tabs. Each tab shows how many items fit the branch.
3. **The list**: shows only what fits the branch. Courses are split into "For &lt;branch&gt;" and "Useful for every branch".

- Each course's branches are set in `CBR` in `js/data/branch-programs.js`. `any` means every branch. A course can belong to several branches, e.g. PLC is in both EEE and Mechanical.
- If a link opens something outside the chosen branch, the page still opens, with a note and a "Show all branches" button.
- `tools/check.js` checks that every course has a valid branch list, and that each branch has its own program and at least 3 courses of its own.

## Branch fix, aligned picker, traffic and auto-replaced videos (version 14, 22 Nov 2026)

- **Branch filter:** with a branch chosen, the tab badges count only what is **made for** that branch
  (Mechanical: 1 program, 4 courses). The list shows those first ("Mechanical courses (4)"), then
  "For every branch (14)". Changing the branch always opens something made for it.
- **Picker layout:** "1 · Your branch", "2 · Show", "3 · Choose" sit on one line, all 48 px tall (44 px on phone).
  On phones under 400 px the tab reads "Programs".
- **Traffic:** the nginx config has ready-compressed files (`gzip_static`), caching, per-visitor limits
  and GET/HEAD only. `deploy/cloudflare-realip.sh` is for running behind Cloudflare. Load test results are in
  `deploy/ORACLE-CLOUD.md` ("Lots of visitors").
- **Removed videos:** with `YT_API_KEY` in `/etc/skilltoincome/linkcheck.env`, the weekly check replaces a removed
  YouTube video with the best working one on the same topic and language. Students see "New video · earlier
  one removed". The original comes back automatically when it works again. State is kept in
  `status/replacements.json`, and the email lists replaced, restored and still-broken links.
  Try the search by hand: `YT_API_KEY=... node tools/links.js --find "Python loops" en`.

## Full audit, security and GitHub setup (version 15, 22 Nov 2026)

- **Links:** all 1,820 links checked.
  - 1,469 YouTube videos and playlists play.
  - All 110 GitHub repositories exist.
  - 177 other websites respond.
  - Moved and fixed: the Claude prompt-engineering guide (now on platform.claude.com) and the Edube Python course page.
- **Redundancy:**
  - 57 topics showed the same video as their module. The copy under the topic is now hidden, and the video counts are corrected.
  - Removed an unused style and an old helper script.
- **Security:**
  - The page carries its own Content-Security-Policy (works on GitHub Pages too).
  - Fonts are served from the site (no Google request).
  - nginx sends HSTS, COOP and CORP headers.
  - `setup.sh` accepts only a valid domain name.
  - The weekly job runs with memory and CPU limits.
  - Router fix: `#constructor` and similar built-in names no longer cause an error.
  - The saved plan value is whitelisted.
- **Validator (`tools/check.js`):**
  - rejects HTML and `javascript:` addresses anywhere in the data (only course notes may use simple bold text and https links)
  - checks every video for an https address, a title and a channel
  - catches repeated modules and topics, and topics without a description
- **Accessibility:** colour contrast fixed in light and dark mode, and heading order fixed. The axe check shows 0 problems on 6 pages.
- **GitHub:**
  - MIT + CC BY 4.0 licences, `.gitignore` (keeps secrets out), `.nojekyll`
  - workflows: data check on every change, and the weekly link check (with video replacement via the `YT_API_KEY` secret)
  - broken-link issue form, `CONTRIBUTING.md`, `SECURITY.md`
- **Guides:** `DEPLOY-GITHUB.md` (new) and `deploy/ORACLE-CLOUD.md` (rewritten step by step). Oracle's free Arm limit is
  now 2 OCPU / 12 GB; the guide uses 1 OCPU / 6 GB and explains idle-server reclaim.

## Topic videos (version 16, 22 Nov 2026)

- 450 topics (all 251 in the 12 branch and Cloud courses, plus 199 elsewhere) had nothing to click except the module
  video. `js/data/extra-topic-videos.js` now adds **375 picked videos (215 English, 160 Hindi) for 243 of them**.
- How the videos were picked:
  - YouTube search, with topic words required in the title.
  - Length 2–75 minutes, and enough views.
  - No Shorts, news, hype or exam-coaching videos.
  - The spoken language was confirmed from YouTube's auto-captions.
  - Every pick was then reviewed by hand, and 124 off-topic ones were rejected.
- **Every topic now has something to click.** A topic without its own video shows "Search YouTube" buttons
  (English + हिन्दी) for that exact topic. Topics with their own videos: 803 → 1,046 of 1,258.
- Still to do: own videos for the rest of the Power & EV, PLC, CAD, CAE, Manufacturing, Civil CAD, Structural
  and BIM topics. YouTube limited the automatic checks partway through, so those topics use the search buttons for now.

## Practice and interview questions for every course (version 17, 22 Nov 2026)

- **Every topic** in all 34 courses now has a "Practice questions" list under it (2,601 questions). Tap it to open. No answers on purpose: learners try first.
- **New "Interview" tab** in every course, with three lists and jump buttons:
  - **Common interview programs** (504 in all): the programs interviewers ask you to write. Coding courses get classic programs (reverse a string, LRU cache, SQL second-highest salary, Verilog FSM); other courses get the scripts their jobs use (AutoLISP, ABAP, Pine Script, Dynamo, G-code, ladder logic).
  - **Practical tasks asked in interviews** (342 in all): debug this, design that, explain your work.
  - **Interview questions for the whole course** (670 in all), plus the course's free practice sites.
- Some programs also appear in topic lists on purpose: topic lists are for learning, the Interview tab is for revising before an interview.
- **551 questions and programs link to the real problem** on a free practice site (LeetCode free problems, Exercism, HDLBits, Learn Git Branching, SauceDemo, the-internet, OverTheWire, PortSwigger, DataLemur), where learners write and run their code. Links open after the leave-site warning.
- Data: `js/data/questions.js` (`QBANK`). A question is text, or `[text, link]`.
- `node tools/check.js` now checks: every course has at least 15 questions, 8 programs and 8 tasks, every topic has questions, nothing repeats between the three lists, no unknown topics, no repeats, no HTML, links only https and only to the sites above. `tools/links.js` checks these links every week too.
- Course tabs: at most 4 on a phone. "What next" joins "Certificates"; for DSA and AI Tools, "Certificates" joins "Projects". Old links like `#dsa:certs` open the tab that now holds it.

## Job programs follow the right course levels (version 19, 22 Nov 2026)

- A phase can now use **only some levels** of a course: `parts:{testing:[1,2]}` means levels 1 to 2. The card shows "Levels 1–2 of 9", counts only those topics and opens level 1 directly. The roadmap download lists only those levels. `tools/check.js` checks the ranges and that no level is planned twice in one program.
- **QA Automation / SDET** now follows the Testing course level by level: phase 1 testing basics + Java (levels 1–3) + SQL (levels 1–2); phase 2 Playwright and Selenium; phase 3 API, Appium and framework design; phase 4 CI/CD, AI and MCP, career, DSA basics and Placement. DevOps & Cloud and AI with Projects are no longer in it (the Testing course already teaches CI/CD and AI/MCP for testers).
- Other programs cleaned the same way:
  - SDE and Full Stack: only DevOps levels 1–3 (Linux, CI/CD, Docker).
  - Data Analyst: AI levels 2–3 (data skills, ML) plus Claude levels 1–3, not deep learning and agents.
  - AI/ML: DSA levels 1–3 (100 problems); DevOps levels 1–4.
  - Mobile: Java levels 1–3; choose Android **or** iOS; Full Stack levels 2–4 (backend, database, auth); DSA levels 1–4.
  - Cloud/DevOps: GitHub and Linux first, Cloud course added, Full Stack removed, Cyber levels 2–3 only.
  - Cyber Security: Linux and networking first, Cloud course for cloud security, Full Stack levels 2–4, no DSA phase.
  - Electrical: Cloud course removed; Power/EV split across phases 1 and 3 with embedded basics.
  - Mechanical and Civil: Git/GitHub course removed (not used in those jobs; portfolio is in Placement).
- Program hours now handle courses timed in minutes per day.

## Only what each job needs (version 20, 22 Nov 2026)

- A phase can now list several level ranges of one course: `parts:{placement:[[1,1],[3,5]]}` = levels 1 and 3–5.
- **Data structures only where the job asks for them:**
  - SDE: full DSA course
  - Full Stack, AI/ML, Mobile: DSA levels 1–3 (75–100 problems)
  - SDET: DSA levels 1–2 plus the Testing course's interview programs ("50 easy coding problems", for product-company rounds)
  - ECE: "50 easy coding problems" for IT company tests, no DSA course
  - Data, DevOps, Cyber, EEE, Mechanical, Civil: no DSA. DevOps gets "Scripting programs in Python and Bash" instead.
- **No repeated levels:**
  - SDE uses C++ or C (choose one) without their DSA levels, and Java without its DSA level, because the DSA course covers it.
  - Data Analyst skips the Data course's SQL level (the SQL course covers it).
  - AI/ML skips the AI course's Python and data levels and the Data course's Excel and dashboards.
  - Full Stack drops Python (JavaScript is its language).
- **Placement without CS core subjects** (OS, DBMS, networks) for Data, Cyber (it gets OS and networks in phase 1), EEE, Mechanical and Civil.
- Lighter phases: ECE phase 1 (Python levels 1–2, Git levels 1–3); Cyber phase 1 (Python levels 1–3) and the Security core phase now get 3 months; Mobile phase 1 is Java basics and OOP only.
- The C, C++ and Java courses keep their own data-structures levels for people who study those courses on their own; programs skip those levels.

## Clearer course and program list (version 21, 22 Nov 2026)

- In Chrome and Edge (version 135 and later), the "Choose a course / program" list is now easy to scan:
  - group names are small grey CAPITALS with a line above each group
  - each course is a row with its colour dot, its name in the easy-to-read Atkinson Hyperlegible font, and its days on the right
  - the open course is highlighted with a ✓
- It is still a normal `<select>`: keyboard, screen readers and phones work as before. Firefox and Safari show their usual list with the same text ("Name · 75 days").
- The closed box shows the name on one line, clear of the arrow.

## Built to grow on GitHub (version 22, 22 Nov 2026)

- **GitHub only:** the code, the free website (GitHub Pages), the check on every pull request and the weekly link check
  all run on GitHub. The Oracle server is now an optional extra.
- **`GOOD-FIRST-ISSUES.md`:** about 2,400 small tasks made from the data (topics that need an English or Hindi video,
  topics with fewer than 3 practice questions, interview programs without a free practice link). `tools/todo.js`
  makes it; the weekly job refreshes it.
- **Issue forms:** add or improve a video, add questions, wrong or outdated content, broken link. Also a pull request
  checklist and `CODE_OF_CONDUCT.md`, so GitHub's "Community standards" page is all green.
- **`js/data/questions.js` has one question per line** (it was one very long line), so pull requests are easy to
  review and rarely clash. Same data; the checker and tests are unchanged.

## Visitor count and name in header/footer (version 23, 23 Nov 2026)

- **Visitor count:** `js/stats.js` sends one hit per course or program page to GoatCounter (free, open source, no
  cookies, no personal data, so no cookie banner is needed). It counts only on `vamsipujitha-lab.github.io`, never on
  a laptop copy, in tests, or for automated browsers. The footer shows the total ("1,234 visits") once "Allow adding
  visitor counts on your website" is ticked in GoatCounter. Dashboard: https://skilltoincome.goatcounter.com
- To stop counting your own visits on a browser, open the site once with `#toggle-goatcounter` at the end of the
  address (do it again to undo).
- The page's security policy allows only `https://skilltoincome.goatcounter.com` for the count (no outside scripts).
- **"Vamsi Pujitha"** now appears once under the title and in the footer bar, instead of the faint watermark across the page.

## Free career tools and "What's new" popup (version 24, 28 Nov 2026)

A new bar under the course picker opens five free tools. None of them need a login, and nothing leaves the browser
(everything is saved in the visitor's own browser, `localStorage`).

- **Search** (`#search`): finds courses, topics, job programs, interview questions, certifications and tools.
- **Resume builder** (`#resume`): one-column resume that job-site robots (ATS) can read. Download as PDF, Word or text.
  - Courses go in as "Self-study" only. The site never claims to certify anyone.
  - A project goes in only with a link to a public GitHub repository. "Check GitHub links" asks GitHub that each link
    exists, so a tick alone is not counted as a finished project.
- **Mock interview** (`#interview`): random questions from the course or program, a timer, optional read-aloud and
  voice recording (the recording stays on the device), self-rating and a list of topics to revise.
- **My progress** (`#me`): daily streak, last 14 days, three weekly goals, 15 badges and a course map.
- **Where to apply** (`#apply`): free official and well-known sites (NCS, Apprenticeship India, NATS, PM Internship,
  AICTE, SSC, UPSC, job boards, company career pages, freelance, hackathons) and how to avoid job scams.
  Data: `js/data/apply.js`. Only free sites, never ones that charge job seekers.
- **"What's new" popup:** shown once to every visitor when `NEWS.v` in `js/tools.js` changes, with an OK button.
  It can be opened again from the footer. To announce a new change, edit `NEWS` (new date in `v`, a title, and short items).
- **Security policy:** adds `https://api.github.com` (GitHub link check only) and `blob:` media (playing back your own recording).
- **Links checked on 28 Nov 2026:**
  - All 1,794 YouTube videos play.
  - All 31 playlists and 2 channels work.
  - Every other website loads.
  - The 13 "not working" links from the 22 Nov check are fixed or were false alarms. The Adobe certificate page moved
    and was replaced. Kaggle, PortSwigger and Postman block robots, so the weekly check now reports them as
    "could not reach" instead of broken.

## Data Science course and Data Scientist program (version 25, 28 Nov 2026)

- **New course, "Data Science and Machine Learning"** (`#ds`): 120 days, 2 hours a day, 7 levels, 67 topics:
  Python → maths (linear algebra, calculus, probability) → statistics and SQL → pandas and charts →
  machine learning (scikit-learn, XGBoost, evaluation, clustering, PCA) → deep learning, NLP and time series →
  deployment (Streamlit, FastAPI, Docker, MLflow, drift monitoring) and interviews.
  - Every topic has an English video, and 60 of 67 also have a Hindi one (mostly CampusX, CodeWithHarry and Rishabh Mishra).
  - It also has 3 capstone projects, 4 certificates, practice sites and 187 practice and interview questions.
- **New job program, "Data Scientist"** (`#job-ds`), in 4 phases:
  1. This course with Git and GitHub.
  2. Data and machine learning projects.
  3. Deep learning, GenAI (from the AI course) and deployment.
  4. DSA and placement.
- **AI course:** 52 more English videos from a community "Master AI" list (Harvard CS50, 3Blue1Brown, StatQuest,
  Andrej Karpathy, LangChain, Anthropic, OpenAI), added next to the videos each topic already had.
  - 7 videos from that list were not used: they had very few views or were re-uploads.
  - Stronger videos on the same subject were used instead, for example Anthropic's own "Prompting 101".
- All data for this change is in `js/data/data-science.js`.
- Every video was checked to be online, and Hindi picks were checked to be spoken in Hindi.
- The "What's new" popup announces this change (version `2026-11-28-ds` in `js/tools.js`).

## New design, mock interview at your pace, clickable resume links (version 26, 28 Nov 2026)

- **Design idea: a metro map.** Every job program is a coloured line, its phases are stops, and every line ends at the job.
  - Colours: night blue `#0F1F3D` (top bar and banner), map-paper background `#EDF2F8` with a faint dot grid, and marigold `#F2B21B` for main buttons.
  - Fonts are unchanged: Familjen Grotesk for headings, Atkinson Hyperlegible for text.
- **Navigation:** the 3-step dropdown and the tools row are gone.
  - Desktop has a top menu (Job programs, Courses, Practice, Free tools, Search). Phones have a bottom tab bar (Home, Programs, Courses, Practice, Tools).
  - Every page has a breadcrumb ("Home / Courses / Python Programming"), and the logo goes Home.
  - The daily streak shows in the top bar.
- **Pages:**
  - `#home`: banner with the route map, branch choice and buttons, then "Continue where you left off", 6 job programs, the 6 free tools and "How it works".
  - `#programs`: all job programs as metro lines. Branch chips put "Made for your branch" first.
  - `#courses`: all 42 courses grouped, with branch chips and a "Find a course" box.
  - `#free-tools`: the 6 tools as big tiles.
  - Unknown addresses open Home. Save and Load progress moved to the footer.
- **Mock interview:**
  - New settings: "I am a" (student or working) and "Pace" (relaxed, real interview, or no timer).
  - Time depends on the question: relaxed gives 3 min for concepts, 5 for practical tasks and 7 for coding; real-interview pace gives 2, 4 and 5.
  - Coding questions ask you to explain your approach out loud (input and output, steps, an example, speed), not to type code. The summary lists them with links to write the code later.
  - A student's mixed round has at most 2 coding questions in 10.
  - "Time is up" is a calm note, not a red alarm.
- **Resume:** email, phone, LinkedIn, GitHub, website, project and certificate links are clickable in the PDF and Word file. Only `https://`, `mailto:` and `tel:` links are made.

## Get hired, applications tracker and a new menu (version 27, 29 Nov 2026)

- **Menu:** Home · Job programs · Courses · Practice · **Get hired** (gold) · Me, plus Search.
  - Phones: the bottom tab bar has Home, Programs, Courses, Practice and Get hired. Me is the person icon in the top bar.
  - Free tools is no longer in the menu. Its page (`#free-tools`) still works and is linked from Home and the footer.
  - Mock interview belongs to Practice. Resume builder, Where to apply and Share an opening belong to Get hired.
- **Home:** all 17 job programs as small tiles (the Java and C# QA programs share one card) (branch chips filter them), 8 popular courses, 4 tools, "How it works" in 4 steps.
  The full metro lines stay on the Job programs page, so Home does not repeat it.
- **Get hired (`#get-hired`):**
  - This week: resume done or not, mock interviews (goal 3) and applications (goal 10).
  - Jobs, Internships and Freelance, with filters for job program, city and experience (remembered in this browser).
  - Opening cards come from `js/data/openings.js`: role, company, city, experience, pay, skills, closing date and who checked it.
    Expired openings hide by themselves. The list starts empty; volunteers add checked openings.
  - "Search more sites": LinkedIn, Naukri and Indeed links with the role, city and experience filled in, plus Internshala and government sites.
    The Freelance tab lists freelance sites and paid testing sites.
  - "Apply on company site" opens through the leave-site warning. "Report a problem" opens a pre-filled GitHub issue.
- **Share an opening (`#share-opening`):** a 12-field form. "Send for checking" opens a pre-filled GitHub issue for volunteers.
  To use a Google Form instead, put its link in `SHARE_FORM` in `js/tools.js`.
- **Me (`#me`):** Continue learning, plus **My applications**:
  - "I applied" on an opening, or "Add an application", tracks it. Each one has a status: Applied, Heard back, Interview, Offer, No reply.
  - After 7 days with no reply there is a ready follow-up message to copy. After 21 days it moves to No reply by itself.
  - New badges: First application, Ten in a week, Follow-up pro, First offer.
  - Save and Load progress also carry the applications (stored in `sti-apps-v1`, only in the browser).
- **Practice:** a mock interview card at the top (course, student or working, timer) that starts the interview at once,
  interview questions by course, and this week's numbers. The full practice hub follows.
- **"Ready to apply?"**: at the end of every job program, and on a course once half of its topics are ticked. It opens Get hired with that program chosen.

## Fresh openings every morning, for every field (version 28, 29 Nov 2026)

- **Daily openings:** `.github/workflows/jobs.yml` runs every day at 06:00 India time. It runs `tools/feeds.js`, which reads the job lists
  that companies publish on their official careers pages (Greenhouse, Lever, Ashby, SmartRecruiters and Workable job boards).
  - It keeps openings in India or remote from India, and drops any that mention a fee or deposit, have no https link, or are posted more than 60 days ago (the page also hides them after 60 days, even before the next daily run).
  - It sorts each into a **field** (`js/data/fields.js`: Software and IT, Data and AI, Core engineering, Sales, Customer support, Finance,
    HR and admin, Operations, Marketing, Design and content, Research and consulting, Healthcare, Legal, Teaching, Product, Other).
  - It reads the experience asked ("Internship", "Fresher", "2–4 years", "5+ years", or "Not stated"), the city, pay in rupees when given, and up to 5 skills.
  - It writes `js/data/feed.js` and a report of every company in `status/feed-report.md`. If `tools/check.js` fails, yesterday's list is kept.
  - Companies are listed in `tools/feed-sources.js`: only real employers hiring for themselves, never agencies or aggregators.
    At most 40 openings per company and 600 in all, entry-level first.
- **Get hired page:**
  - The daily list loads only when the page opens, so the rest of the site stays light. A list older than 10 days is not shown.
  - Filters: search, field, city and experience (any, freshers, up to 1, 3 or 5 years). The Jobs, Internships and Freelance tabs show counts.
  - 24 openings at a time, with "Show more". "Where do these openings come from?" explains the sources, and the top shows when the list was last updated.
  - Each card says "From <company>'s official careers page" and when it was posted. Openings checked by volunteers come first.
  - "Ready to apply?" from a job program picks that program's field and uses its words for the LinkedIn, Naukri and Indeed searches.
- No LinkedIn, Naukri, Instagram or WhatsApp content is copied. Those stay as search buttons and as shares checked by volunteers.

## Java and C# QA tracks, AI in Testing and a 16-week plan (3 Dec 2026)
- Testers now pick a track: **QA Automation / SDET: Java track** (`#job-sdet`, address unchanged) or **C# and .NET track** (`#job-sdetcs`).
- Two new courses in `js/data/automation-csharp.js`: **C# Automation Testing** (`csqa`: C#, NUnit, Playwright for .NET, framework, Reqnroll, RestSharp, Appium, Azure DevOps, Selenium) and **AI in Testing** (`aitest`: AI tools, MCP agents, testing LLM apps with Promptfoo, DeepEval and RAGAS). Both QA programs use AI in Testing.
- A phase can have `pro:"Weeks 1–3"`. When every phase of a program has it, the program shows a third button, **16-week plan (working testers)**; `tools/check.js` checks the weeks run 1–16 with no gap.
- Framework video series are the module videos of the framework modules and are linked from the program tasks.
- Nine new animated lessons: `pom-csharp`, `nunit-lifecycle`, `auto-wait`, `ci-pipeline`, `mcp-agent`, `test-agents`, `llm-judge`, `rag-eval`, `prompt-injection`.
- Course notes may link inside the site (`<a href="#csqa">`); check.js makes sure the link opens something real.

## Study guide for every program phase, and aligned timelines (4 Dec 2026)
- Every phase of every job program has a "How to study this phase" box: what to start with, what runs side by side, what is optional or "choose one", hours from the course data, the average time a day for the plan the student picked, a tip, and practice links.
- The two QA programs' guides are in `js/data/automation-csharp.js`; all other programs' guides are in `js/data/study-guides.js` (made by a script from the course data).
- Phase lengths (2-year and 1-year, and the 16-week plan) are now set from the work in each phase, so the daily time stays about the same from phase to phase. `tools/check.js` fails if, in any plan, one phase asks more than 3 times the daily time of another.

## Test Lab: our own practice pages for automation (4 Dec 2026)
- `lab/` holds static practice pages: `lab/widgets/` (24 tricky elements), `lab/shop/` (a dummy shop with login, search, cart, coupons and checkout) and `lab/challenges/` (12 tasks whose status a test can assert).
- All data is dummy and stays in the browser (`localStorage` key `sti-lab`). No inline scripts; the same safety rules as the lessons.
- Linked from Practice (`#practice:lab`) and from the QA programs' study guides. Links to our own pages can be written as `lab/...` or `learn/...`; `tools/check.js` checks the page exists.
- We link to the free QATools playground but do not copy it (it has no open licence).

## Sharing preview and search engines (28 Nov 2026)

- `og-image.png` (1200×630): the picture WhatsApp, LinkedIn, X and Facebook show when the link is shared, in the metro-map style.
- `icon.svg` and `apple-touch-icon.png`: the browser tab icon and the phone home-screen icon.
- `index.html` has Open Graph and X (Twitter) card tags, a canonical address, a navy `theme-color` (the phone address bar matches the top bar), and structured data (WebSite and EducationalOrganization) for Google.
- `sitemap.xml`: submit `https://vamsipujitha-lab.github.io/skill-to-income/sitemap.xml` in Google Search Console. Google reads `robots.txt` only at the root of a domain, so for a GitHub Pages project site, submitting the sitemap in Search Console is the step that counts.
- If you change the numbers on the picture (16 programs, 37 courses), make a new `og-image.png`.

## A page for every course and job program (for Google)

- Google treats the app's `#` addresses as one page, so `tools/pages.js` also makes one plain page for each of the 42 courses and 18 program pages (one per QA language), plus list pages:
  - `courses/data-science-and-machine-learning/`, `programs/data-scientist/` and so on, with `courses/` and `programs/` as the lists.
  - Each page has its own title and description, the full roadmap (levels, topics, English and Hindi video names), projects, certificates and interview questions.
  - Each page also has structured data for Google (Course or EducationalOccupationalProgram, and breadcrumbs) and a button that opens the same course in the app.
- The pages need no JavaScript to read, so they are fast on slow phones. They use `css/pages.css` and the same copy deterrent as the app (`js/protect.js`).
- `sitemap.xml` lists all 51 addresses. Submit it in Google Search Console.
- After changing data, run `node tools/pages.js`. GitHub checks that the pages match the data.

## Contributors

- `CONTRIBUTORS.md` thanks everyone outside the maintainer's account whose pull request was merged. The weekly link check updates it (`tools/contributors.js`).
- If GitHub cannot be reached that week, the old list is kept.

## Free and neutral rule (29 Nov 2026)

- Link only what a student can use fully for free, with no payment or card needed.
- Prefer, in this order: official docs from the tool's maker, universities and government, non-profit or open-source communities, then independent free teachers on YouTube.
- No courses or videos from paid coaching or training institutes, no "free for a limited time" offers, and no tracking or affiliate links.
- Official exams (AWS, Microsoft, ISTQB and so on) may be listed as information, always marked "paid exam".
- The site says this on every course and program page: we are not paid by any institute and do not promote anyone.

## Jenkins, REST API and REST Assured for both testing tracks (9 Dec 2026)

All in `js/data/testing-tools.js` (loads right after `automation-csharp.js`):

- **Java track** (Testing course, QA Automation / SDET program): 8 new REST topics in *API basics* (path and query
  parameters, headers, auth incl. OAuth 2.0, REST principles, PUT vs PATCH, pagination and 429, REST vs SOAP vs
  GraphQL, Swagger/OpenAPI), a new module *API automation with REST Assured (Java)* (12 topics) in level 5, and a new
  module *Jenkins CI for test automation* (13 topics) in level 8. Course is now 128 days.
- **C# track** (C# Automation Testing course, C# SDET program): 4 more API topics (OAuth, Swagger, data-driven NUnit
  API tests, CRUD chains) and a new module *Jenkins for .NET tests* (6 topics) in level 7. Course is now 94 days.
- Every new topic has 2 practice questions, which also go into the mock interview. New interview questions, coding
  questions (Restful Booker, JSONPlaceholder, Swagger Petstore) and practical tasks; new program tasks, interview
  rounds and study-guide rows. Videos were checked as embeddable (YouTube oEmbed) on 9 Dec 2026.
- Jobs: daily openings that mention C#/.NET with QA/SDET/testing go to the C# program; job cards can now show
  Appium, Jenkins, Postman, REST Assured, TestNG, Cypress and JMeter as skills; "Ready to apply" from the C# program
  now searches for "C# automation tester".
- Fix: removed inline `onsubmit` attributes (blocked by the site's CSP); one listener in `tools.js` stops form submits.

## Animated system design lessons (9 Dec 2026)

Five new lessons of our own in `learn/` (English), in the step-by-step animated style: `sd-scaling` (scale up vs
out, load balancer, health checks, auto scaling, stateless servers), `sd-caching` (cache-aside, TTL, stale data,
LRU eviction, CDN), `sd-queues` (fast replies, workers, spikes, retries, dead-letter queue, idempotency),
`sd-database` (indexes, replicas, replication lag, sharding, hot spots) and `sd-url-shortener` (the classic interview
question in interview order). Every lesson ends with "What to test", for testers. They show on the matching course
topics (via `tools/lessons.js`) and on Practice › System design basics. The idea of animated system design walk-
throughs came from looking at a paid course; nothing was copied: all text, pictures and examples are our own.

## SQL depth + Well-Structured Queries links (10 Dec 2026)

`js/data/sql-depth.js` (loads after `testing-tools.js`) adds 16 SQL topics found missing when we compared our SQL course
with the free interactive course **Well-Structured Queries** by Dilum Sanjaya: query run order, COUNT(*) vs COUNT(column),
row explosion, the WHERE that undoes a LEFT JOIN, INTERSECT/EXCEPT, foreign keys and cascades, upserts, many-to-many,
choosing keys, denormalising, composite indexes, locks and isolation, and a new module *Databases in real apps* (drivers
and ORMs, N+1 queries, keyset pagination, live schema changes). SQL course: 48 → 58 days. We only link that course:
"See it step by step" links on 50 SQL topics (`visual-links.js`) and the practice lists of the SQL, Data Analyst, Data
Science and Data Engineering courses. Nothing was copied.

## Video check and refresh (10 Dec 2026)

All 215 videos in the C# Automation Testing, AI in Testing and Claude courses were checked on YouTube (online,
embeddable, upload date, views). `js/data/video-refresh.js` (loads after `sql-depth.js`) swaps 11 videos that taught
the wrong language (JavaScript on C# topics), an old tool version (SpecFlow instead of Reqnroll, RestSharp before
v107, Playwright before GetByRole, 2018 Azure Boards) or no longer played on other sites, and fills 27 topics that had
none, using Anthropic's own AI Fluency and Claude videos first. It also notes that Cowork and chat are now one Claude.

## Practise it in your browser (SQLBolt)
`js/data/try-links.js` links SQL topics to the matching free SQLBolt lesson (sqlbolt.com), where you type and run a query in the browser. Linked, never copied. Only lesson pages are linked (SQLBolt's topic pages have no exercise). Shown under a topic as "⌨️ Practise it in your browser", in the SQL course and the short SQL modules in Data Analyst and Data Science. `node tools/check.js` checks every link is a SQLBolt lesson page on a real topic.

## Visual links for statistics, ML and LLMs + our LLM lesson (14 Dec 2026)
- "See it step by step" now links free visual sites (linked, never copied): **Seeing Theory** (Brown University) for 18 statistics and probability topics in Data Analyst, Data Science, AI and Placement; **ML Visualized** (Gavin H) for regression, logistic regression, k-means, PCA, neural networks and gradient descent; **LLM Visualization** by Brendan Bycroft (a 3D walk through a small GPT) for tokens, embeddings and attention.
- New own lesson `learn/llm-next-token`: how an LLM writes one token at a time (tokens, token IDs, embeddings, attention, probabilities, temperature, context window, what testers check). Shown on AI › Tokens and Attention, AI for testers › How LLMs work, Claude › What Claude is, and Data Science › Transformers.
- `tools/check.js` accepts only these exact page shapes for the new sites.

## QA curriculum gap fill (15 Dec 2026)
`js/data/qa-curriculum-gaps.js` adds 25 topics we did not teach yet, found by comparing our testing roadmaps with paid course outlines (in our own words; the sellers are not named or linked): Playwright mouse/keyboard/drag-and-drop, Shadow DOM, cookies and saved login, device emulation and geolocation (C# and JavaScript tracks); shift-left testing; a new "Testing distributed systems" module (microservices, Pact contract tests, Kafka, MongoDB); Linux for testers; AI-for-testers topics (tokens and context window, chain-of-thought, AI test plans, Copilot modes and coding agent, model classes from JSON, API tests and SQL with AI, MCP test agents, n8n workflows, calling Claude's API from a test); and Claude in Chrome. Each topic has two questions and a checked YouTube video. Study days were extended to fit.

## Asked in real interviews, Today's 5 and your first week (2 Jan 2027)
- **Asked in real interviews** (`#asked`, `js/data/reported.js`): 1053 questions from 230 public interview reports that students and working people shared (LeetCode Discuss, Glassdoor, Taro, GeeksforGeeks, AmbitionBox and a few others), plus 11 test-pattern pages and 126 short notes on how each company's rounds went. We read every report, wrote each question in our own words (nothing is copied; the reports are linked), completed half questions from the context (shown as "completed by us"), removed repeats and put each one under a course and topic. They show on the course Interview tab, in the topic practice lists (💬), in Search, on each company practice page and on one page with filters by kind of job and company. No names or personal data are stored.
- **Today's 5 questions** (`#daily`, home page tile): reviews due first, then new questions from the course you are on. One set a day keeps the streak; every question you mark comes back for review (1, 3, 7, 14, then 30 days). Pick a 7, 14 or 30-day goal. Saved only in this browser.
- **Your first week** on every course page: the first 7 days of the course, spread the way the level's days are planned.
- **For us, not the site:** `tools/intake.js` reads our notes (JSON lines), groups repeats, flags questions already on the site and suggests the course and topic for each. `tools/reported-build.js` turns the reviewed notes into `js/data/reported.js` (it cleans links: no tracking parts, no mirror sites, no author handles). `tools/check.js` checks every entry: real course and topic, an https source, known status, no repeats.

## Practice page: by subject or by company (2 Jan 2027)
- The Mock interview card now has **Practise by: Subject | Company**. Subject starts a mock interview for a course. Company picks one of the 14 companies with practice papers and opens its rounds, with a link to the questions people reported from that company. The old "More options" link is gone.
- The questions card has **By course | By company**. By company shows the most reported questions for that company, with links to all of them and to its practice rounds.
- `tools/check.js` checks that every company in this list has practice papers.
