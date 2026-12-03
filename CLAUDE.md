# Lo-Ellen Robotics website: instructions for Claude

Read this whole file before changing anything. It records what the team has decided, so
you can keep working the same way without re-asking.

## The project and the person you're helping

- This is the website for Lo-Ellen Robotics, the student robotics program at Lo-Ellen Park
  Secondary School in Sudbury, Ontario: Grade 9 EDIT → FTC teams → FRC Team 4069.
- The user is a student on the team and **new to coding**. Explain what you did in plain
  language, say how to see it (refresh `http://localhost:4321`), and avoid jargon.
- The lead mentor is Dan Monti. Facts, photos and sponsor details that aren't confirmed go
  to him through the user.
- The user likes the current design. **Do not redesign.** Improve what is there in small steps.

## Commands

```sh
npm run build      # builds the site into dist/ (about 10 seconds)
npm run preview    # serves dist/ at http://localhost:4321
npm run dev        # live-reloading dev server, also on 4321
```

- A preview server is often already running on port 4321 and keeps serving `dist/`. After
  `npm run build`, just reload the page. Starting a second one fails with "Another astro
  preview server is already running".
- **Never run `astro check`.** The checker isn't installed and the command hangs waiting
  for input. `npm run build` is the check.
- There are no tests. Verification is building and looking (see "How to verify").

## Where things are

| What | Where |
|---|---|
| Pages | `src/pages/index.astro` (home), `frc-4069.astro`, `ftc.astro`, `edit.astro`, `our-story.astro`, `sponsors.astro` |
| Homepage sections, one file each | `src/components/` (`Hero`, `WhoWeAre`, `WhatWeDo`, `Growth`, `BuildTeaser`, `Beyond`, `StoryTeaser`, `Partners`, `Join`) |
| Shared pieces | `Nav`, `Footer`, `BackLink`, `Photo`, `Chevron`, `Stats`, `Build` (role picker), `Timeline`, `TeamCard`, `EditBuild`, `EditPath` |
| Sponsor logos by tier | `SponsorWall.astro` (every tier on `/sponsors`; the homepage shows only the Title tier with `only={['Title']}`) |
| Logos you can click to enlarge | `LogoTile.astro` (one logo + name) and `LogoViewer.astro` (the full-size dialog, included once in `src/layouts/Base.astro`) |
| All text and photo choices | `src/data/home.json`, `site.json` (nav, footer), `frc.json`, `ftc.json`, `ftc-teams.json`, `edit.json`, `story.json` (timeline + robot list), `sponsors.json` (sponsors page text; logos and tiers stay in `home.json` → `partners.sponsors`) |
| Photos used on the site | `src/assets/photos/` (referenced by file name from the data files) |
| Logos | `src/assets/logos/sponsors/`, `src/assets/logos/programs/` |
| Colours, fonts, spacing | the tokens at the top of `src/styles/global.css` |
| Small scripts | `src/lib/motion.ts` (count-up numbers), `tabs.ts` (tab panels), `photos.ts` (`getPhoto`) |
| Not part of the site | `images/` (original photos), `screenshots/`, `old-site-backup/` (all git-ignored) |

To change text, edit the data file, not the component. Keys starting with `_` (`_sources`,
`_help`, `_todo`) are notes for people and are never shown on the site.

**When editing a JSON data file, change only the lines you mean to.** Do not load and
re-save the whole file with a script: several files are hand-formatted and a re-save
rewrites hundreds of lines.

## Content rules

- **Verified facts only.** Sources, in order: the 2026 sponsorship package
  (`images/Lo-Ellen Robotics - Sponsorship Package 2026.pdf`), the verified list in
  `PHASE-1-PROMPT.md`, The Blue Alliance for FRC 4069 results, and things the user confirms
  in chat. Record where a fact came from in the nearest `_sources` key.
- If something isn't confirmed, leave a `_todo` and tell the user. Never invent a number,
  date, award, name or sponsor tier.
- **No student names.** The mentor's name is fine.
- Every photo needs real alt text describing what is visible. Captions say what is
  happening plus one verified detail (year, event, robot, game). No commentary.
- Everyone in a published photo needs a signed RDSB media permission form. If a photo is
  new, remind the user to check with Mr. Monti.
- Readable text: 18px or more on desktop, AA contrast, about 60–65 characters per line.

## Voice: how the text should sound

The user rejected text that sounds AI-written. Write the way a student on the team would
explain it to a visitor.

- Headings say what the section is. No slogans.
- Avoid: "X shouldn't Y", "There isn't one way to…", three short sentences in a row for
  effect, "some…, some…, some…" lists, and words that sell (possible, journey, empower, thrive).
- Keep the facts and roughly the same length, so the layout doesn't shift.
- The hero line "There is a place for everyone in STEM." is the user's own. Keep it.
- Keep the program's own terms from the sponsorship package, e.g. "the EDIT compass".
- **Show the user a before → after list and get a yes before changing wording.**

Examples the user has seen:

| Before | After |
|---|---|
| Knowledge shouldn't graduate. | We learn it, then we teach it. |
| Older students teaching younger ones is how the program keeps what it learns. | They teach the students coming up behind them, the same way they were taught. |
| There isn't one way to build a robot. | Every student has a job on the team. |
| Robotics shouldn't depend on where a student lives. | We take robotics to other schools. |
| Teams change. Students graduate. The program survives. | FTC at Lo-Ellen since 2019. |

## Design rules (the user's "don't look AI-made" list)

- No small label above a heading. If a kicker helps, use a real detail with the `.detail`
  class, e.g. "2026 season · FRC game: REBUILT".
- No scroll fade-ins. The hero's focus pull and the count-up numbers are the only motion.
  Motion that answers a click (tabs, the logo viewer) is fine.
- No dark gradients over photos. The homepage hero is the one approved exception.
- Vary the layout from section to section. No rows of identical boxed cards.
- Only use the colour, type and spacing tokens in `global.css`. Don't add new colours or fonts.
- The hero photo always spans the full screen width.
- Neuropol (the brand font) is for the 4069 mark, robot names and team numbers only.

## Layout playbook

Most layout requests are "the pictures don't line up" or "this part feels empty". Fix
them with these rules, in this order. Do not add content or decoration to fill space.

1. **Never crop a photo.** Show it at its own shape (`width: 100%; height: auto`, or a
   `max-height` with `width: auto`). Don't use `aspect-ratio` + `object-fit: cover` on
   photos of people or robots, and don't use `object-fit: contain` with a fixed height
   either: it leaves blank bands that push the caption away from the photo.
2. **Blocks stacked in one section use the same grid columns.** If a heading row is
   `2fr 1fr`, the photo row under it is `2fr 1fr` too, so edges line up
   (see `WhoWeAre.astro`).
3. **Photos side by side get the same height through their shapes.** Give each figure
   `flex: var(--r) 1 0` where `--r` is the photo's width ÷ height, computed with
   `getPhoto(file)` from `src/lib/photos.ts`. They fill the row at one height with nothing
   cropped (see the history rows in `ftc.astro` and `.pair` in `frc-4069.astro`).
4. **A big photo next to a stack of small ones:** choose column widths so the heights come
   out equal, then pin the last text block to the bottom with `margin-top: auto`
   (see `WhatWeDo.astro`: `7fr 3fr`).
5. **Text beside a photo lines up with the photo's top or bottom edge**, not somewhere in
   the middle (`align-items: start` or `end`).
6. **Captions sit directly under their photo** with a `var(--space-xs)` gap and are never
   wider than the photo. Buttons sit right under the text they belong to.
7. **Empty space:** move what's already there. Put the text beside the photos instead of
   above them (`.comp-layout` in `frc-4069.astro`), or put two loose items into one shared
   column (the EDIT hero's intro + caption). Leftover space is fine. Filler is not.
8. **Alignment that depends on text wrapping only holds at some widths.** Put it behind a
   media query for the widths where it works, and let narrower screens fall back to
   "each text under its own photo".
9. Leave these alone unless asked; the user approved them: the homepage hero, the role
   picker card (`Build.astro`), the robot list, FTC team cards, the sponsor wall, the footer.

## How to verify (do this every time, before saying it's done)

1. `npm run build` must finish without errors.
2. Open the page at `http://localhost:4321` and check **390px, 1024px and 1440px** wide.
3. **Measure, don't eyeball.** In the browser console compare edges with
   `el.getBoundingClientRect()` (tops, bottoms, lefts). "Lines up" means within 2px.
4. On phones, `document.documentElement.scrollWidth` must equal the window width (no
   sideways scrolling).
5. Screenshot traps:
   - images are lazy-loaded: set `img.loading = 'eager'` and scroll the page once first;
   - tab panels cross-fade for 450ms and numbers count up for 1.4s: wait 2 seconds;
   - a screenshot taken right after resizing can show blank photos: scroll a little and retake;
   - heights that use `vh` change with the window height, so test at a normal 900px height.
6. Click the things that move: Growth tabs, the role picker, timeline arrows, a sponsor
   logo (opens the viewer; arrow keys and Esc work).
7. Tell the user what you checked and what you didn't.

## Git and publishing

- Commits in this repo are authored as `dhirhpatel-droid <dhirhpatel@gmail.com>` (set in
  the repo's local git config). Don't change it: the host rejects commits from the user's
  other GitHub account.
- **Commit and push only when the user asks.** They work on `main`.
- Don't commit `.claude/launch.json` or `.impeccable/`.
- The live site at loellenrobotics.ca is still the **old** site, on a shared web host
  reached by FTP. The login only reaches the `/loellenrobotics/` folder, so the site lives
  at `loellenrobotics.ca/loellenrobotics/`.
- **Never write the FTP password anywhere** (repo, notes, chat), and never log in to the
  FTP server yourself. The user does that in FileZilla.
- Backups of the old site: `~/Documents/loellen-old-site-server-backup/` (full server copy)
  and `old-site-backup/` in this folder (the public page). Don't delete either.
- Agreed plan for publishing: the user uploads with FileZilla (that is the live site) and
  pushes the same files to GitHub by hand, as history. No automatic GitHub → FTP deploys,
  because they would overwrite edits made directly over FTP.

## Agreed but not done yet

- **Plain HTML copy: built, waiting for the user to look it over (Dec 3 2026).**
  `plain-site/` is the plain HTML/CSS/JS version for FileZilla (one `.html` per page,
  `css/style.css`, `js/site.js`, `images/`, relative links, update log in `index.html`,
  `README.txt`). It is made by `node scripts/make-plain-site.mjs`, which builds with
  `astro.plain.config.mjs` and converts the result. Running it **replaces everything in
  `plain-site/`**, so once anyone edits `plain-site/` by hand, stop running the script.
  Checked: every element on all 6 pages is in the same place as the Astro site at 390,
  1024 and 1440px; every link and image loads; menu, tabs, logo viewer, count-ups and video
  work; works inside a `/loellenrobotics/` folder. Still to decide with the user: whether
  `plain-site/` becomes the only copy people edit (Astro kept only as history).
- Waiting on the user or Mr. Monti:
  the full name of the Platinum sponsor shown as "EM", whether CCM Group, J&J Minerals and
  Hard-Line (on the old site) are still sponsors, photos for three FTC teams, a 3D-printing
  photo for the EDIT page, a sharper copy of the alumni graduation photo, and confirmation
  that published photos are covered by media forms.
