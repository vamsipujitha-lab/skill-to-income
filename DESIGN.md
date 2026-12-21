# Design system: Skill to Income Academy

One page of rules so every new page looks and works like the rest. The values live in `css/styles.css` (`:root`).
Lessons (`learn/lesson.css`) and the Test Lab (`lab/lab.css`) use the same colours and fonts.

## The idea

A metro map. Each course is a coloured **line**, levels are **stations**, modules open to show topics.
Navy night sky, one gold accent, white cards. Calm and plain: the content is the decoration.

## Colour

| Token | Light | Use |
|---|---|---|
| `--night` | #0f1f3d | Header, bottom bar, hero |
| `--gold` | #f2b21b | The one accent: main button, "Next up", progress, focus ring. Never for body text. |
| `--bg` | #edf2f8 | Page background (with a faint dot grid) |
| `--surface` | #ffffff | Cards |
| `--ink` / `--muted` | #16202c / #555f6c | Text / second-level text (both pass 4.5:1 on `--surface` and `--bg`) |
| `--rule` | #dde2e9 | Borders and lines |
| `--ok` / `--warn-ink` on `--warn-bg` | green / brown on cream | Done, matches / warnings and "never pay" notes |
| `--l-<course>` | one per course | The course's line colour: left border, progress bar, chips. Every one passes 4.5:1 with white text. |

Dark mode: the same tokens get night values (two dark blocks in `styles.css`: system setting and the in-page switch).
Add a new colour token in all three places, or not at all.

## Type

| Font | Use |
|---|---|
| Familjen Grotesk (`--f-display`) | Headings, buttons, numbers |
| Atkinson Hyperlegible (`--f-body`) | Everything else (made for easy reading, good for low vision) |
| JetBrains Mono (`--f-mono`) | Code and small labels only |

- Body text 16–17px. **Nothing below 13px**: there is a floor rule at the end of `styles.css`.
- Sentence case for labels. Headings say their point ("Pick a job. Follow the line.").

## Layout

- Phone first: one column, a bottom bar with 5 places (Home, Programs, Courses, Practice, Get hired).
- Wider screens: content up to about 1240px, cards in a grid that wraps; nothing may make a 360px screen scroll sideways.
- One clear next step on every page: "Continue where you left off", "Next up", "Continue" on a course.

## Controls

- **Tap targets at least 24×24px** (WCAG 2.2, 2.5.8); main buttons 44px high. Checkboxes are 24px (floor rule).
- Visible focus ring on everything (`:focus-visible`, gold).
- Tabs only for views you never need side by side (Learning / Quiz); accordions for long lists (weeks, modules); a page of its own for anything worth a link.
- Motion only to show what changed (lesson glow, moving dots). Turned off when the device asks for less motion.

## Words

Simple English. Say what a button does ("Apply on company site", "Mark day done").
Never ask for money, never invent urgency, label outside links (YouTube, official, company site).
Free, no login, no tracking: progress stays in the browser and can be saved as a file.

## Checks before every release

1. `node tools/bundle.js`, `python3 tools/build.py`, `node tools/lessons.js`, `node tools/check.js` (no issues).
2. Open the changed pages at 360px and 1280px, light and dark: no sideways scroll, no text under 13px, no tap target under 24px.
3. Accessibility scan (axe-core, WCAG 2.2 AA) on Home, Courses, a course, Get hired, Practice, a lesson: no violations.
