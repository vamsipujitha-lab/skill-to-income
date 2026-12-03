# Contributing to Skill to Income Academy

Thank you for helping students. Small fixes are welcome: a broken link, a better video, a missing topic.

Everyone whose change is merged is thanked in [CONTRIBUTORS.md](CONTRIBUTORS.md).

## Start here
- **First time?** [FIRST-PR.md](FIRST-PR.md): add a video in 5 minutes, in your browser, by adding one line to `js/data/community-videos.js`.
- **Pick a task:** [GOOD-FIRST-ISSUES.md](GOOD-FIRST-ISSUES.md) lists hundreds of small tasks made from the data:
  topics that need an English or Hindi video, topics that need more practice questions, and interview programs that
  need a free practice link.
- **No coding?** Open an issue with one of the forms: "Broken link or wrong video", "Add or improve a video",
  "Add practice or interview questions" or "Wrong or outdated content".
- Please be kind: see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Change the content
1. Fork the repository and create a branch.
2. Edit the data in `js/data/` (courses in `syllabus.js` / `courses.js` / `more-courses.js` / `branch-courses.js`,
   videos in `topic-videos.js` / `module-videos.js` / `more-videos.js`, programs in `programs.js` / `branch-programs.js`).
3. Run the checker. It must say **No issues found**:
   ```
   node tools/check.js
   ```
4. Open `index.html` in your browser and look at the page you changed.
5. Open a pull request saying what you changed and why.

## Add practice or interview questions
All questions are in `js/data/questions.js`, one per line. Each course has four lists:
- `"full"`: interview questions for the whole course
- `"prog"`: programs interviewers ask you to write
- `"tasks"`: practical tasks (debug this, design that)
- `"topics"`: questions for one roadmap topic; the topic name must match the course exactly

A question is plain text, or `["text", "https://..."]` when a free practice site has the same problem.
Rules: **questions only, never answers**; links only to free practice sites (the checker lists the allowed sites);
no repeats. Then run `node tools/check.js`.

The task list `GOOD-FIRST-ISSUES.md` refreshes itself every week after changes are merged.

## Rules for videos and links
- Free, public and playable in India. YouTube links look like `https://www.youtube.com/watch?v=XXXXXXXXXXX`.
- English videos must be in English, Hindi videos must actually be spoken in Hindi.
- About the topic, from a real teacher; no reaction videos, no Shorts, no paid-course adverts.
- Every video needs a title (`t`) and channel (`ch`). No HTML in any text (the checker refuses it).

## Free tools and the "What's new" popup

- The tools live in `js/tools.js`. The "Where to apply" list is in `js/data/apply.js`: each entry is
  `[name, https link, one-line note, who it suits]`. Add only free official or well-known sites, never ones that
  charge job seekers.
- When your change is worth telling visitors about, update `NEWS` at the bottom of `js/tools.js`: a new date in `v`,
  a short title, and one line per change. Every visitor then sees the popup once.
- Run `node tools/check.js` before you open a pull request. It also checks `apply.js`.

## Add a checked opening (Get hired page)

Openings live in `js/data/openings.js`. Students share them through **Share an opening**, which opens a GitHub issue titled
"Opening: …". A volunteer checks each one before it goes on the site:

1. Open the apply link. It must be the company's own careers page or application form, not a stranger's post or a paid agency.
2. Check that nothing asks for money (training fee, joining fee, deposit, laptop fee). If it does, close the issue and do not add it.
3. Check the last date. If none is shown, leave `closes` empty: the opening then hides 45 days after it was added.
4. Add one entry to `OPENINGS.items` (the fields are explained at the top of the file), with `source: "checked"` and the sharer's GitHub name in `by` if they gave one.
5. Run `node tools/check.js`. It refuses entries with a missing field, a non-https link, an email or phone number, or a fee.
6. Open a pull request that says `Closes #<issue number>`.

Never copy posts from LinkedIn, Instagram or WhatsApp word for word, and never add personal phone numbers or emails.
Remove expired entries when you see them.

**Becoming a checker:** after 10 of your shared openings are approved, you can ask to become a checker. Checkers review shares,
and every fifth opening they add is checked again by the maintainer. Checkers are thanked in CONTRIBUTORS.md.

## Add a company to the daily openings

Every morning `tools/feeds.js` reads the official careers pages of the companies in `tools/feed-sources.js`.

1. Open the company's careers page. If its job list is on `job-boards.greenhouse.io/<name>`, `jobs.lever.co/<name>`,
   `jobs.ashbyhq.com/<name>`, `jobs.smartrecruiters.com/<name>` or `apply.workable.com/<name>`, copy the `<name>`.
2. Add `{ name: "Company", ats: "greenhouse", board: "<name>" }` (use `lever`, `ashby`, `smartrecruiters` or `workable` as it fits).
3. Add only real employers hiring for themselves. Never add job agencies, "consultancies" that charge students, or job aggregators.
4. Open a pull request. After the next morning's run, `status/feed-report.md` shows how many openings it found, or why it failed.

**Not sure of the board name?** Add it to the `TRY` list at the end of `tools/feed-sources.js` instead. Trial boards are only
checked, never shown: the report lists each one with the name its hiring system gives it and how many openings it has in India.
Once you have checked it is the right company, move it to the main list.

**Size:** `js/data/feed.js` is packed (shared tables and one short row per opening; `unpackFeed()` in `js/data/fields.js`
reads it). It holds up to 60 openings per company and 3000 in all, IT, data and core engineering first, then entry-level.

We welcome companies from every field: shops and retail, banks, hospitals, schools, factories, call centres and startups, not only tech.

## Course and program pages (for Google)

- `courses/` and `programs/` hold one plain page per course and job program, made from the data by `tools/pages.js`, plus `sitemap.xml`.
- After you change any data file, run `node tools/pages.js` and commit the changed pages. The check on GitHub fails if the pages do not match the data.
- Do not edit these pages by hand; your change would be overwritten. Change the data instead.
- A page's address comes from the course or program name. To keep an old address after renaming, add it to `SLUG` at the top of `tools/pages.js`.

## Licence
By contributing you agree that your code is released under the MIT licence and your content under CC BY 4.0
(see `LICENSE` and `LICENSE-CONTENT`).
