# Your first pull request in 5 minutes

No coding and no software to install. You only need a free GitHub account and a browser (phone or laptop).
Your change helps students find good free videos, and your name goes on the [thank-you list](CONTRIBUTORS.md).

## 1. Pick a task
Open [GOOD-FIRST-ISSUES.md](GOOD-FIRST-ISSUES.md), or the [issues labelled "good first issue"](https://github.com/vamsipujitha-lab/skill-to-income/labels/good%20first%20issue).
The easiest task: **a topic that needs an English or Hindi video**.

Find one good **free** YouTube video for that topic:
- it teaches exactly that topic, clearly, at a beginner level;
- it plays in India and is free (no paid course, no institute promotion);
- English or Hindi (for Hindi, the teacher must speak Hindi).

Copy the video's 11-letter id: in `https://www.youtube.com/watch?v=ABCDEFGHIJK` it is `ABCDEFGHIJK`.

## 2. Open the file and tap the pencil
Open [js/data/community-videos.js](js/data/community-videos.js) and tap the **✏️ pencil** (Edit this file).
GitHub asks to make your own copy (a "fork"). Say yes: this is normal.

## 3. Add one line
Add your line inside `add({ ... })`, under the example line that starts with `//`:

```js
  "python::Lists": {en:["ABCDEFGHIJK","Python Lists for Beginners","Channel name","12:30"]},
```

- `python` = the course: the word after `#` in the page address (for example `#python:1:2`).
  The task list shows this address for every topic.
- `Lists` = the topic name, exactly as it is written on the site.
- `en` for a video spoken in English, `hi` for Hindi.
- Then the video id, title, channel and length. Keep the comma at the end of the line.

## 4. Propose the change
Tap **Commit changes…** → write a short message such as *Add English video for Python › Lists* →
**Propose changes** → **Create pull request**.

## 5. Wait for the check
A robot checks your change in about a minute. A green ✓ means it is fine.
A red ✗ shows what to fix: click **Details**, fix the line in the same pull request, and it checks again.
We review every pull request within 1–2 days and thank you on GitHub.

Stuck? Open an issue with the form **"Add or improve a video"** and paste the link: we add it for you.
Please read the [Code of Conduct](CODE_OF_CONDUCT.md). Thank you for helping students! 🙏
