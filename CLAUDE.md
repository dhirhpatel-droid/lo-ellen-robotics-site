# Lo-Ellen Robotics website: instructions for Claude

Read this whole file before changing anything. It records what the team has decided, so
you can keep working the same way without re-asking.

> **The site is `website/`: plain HTML, CSS and JS, edited by hand (since Dec 3 2026).**
> Make every change there. `old-astro-version/` is the Astro code the site was first built
> with; it is history only and changing it does not change the site. Never re-run its
> converter (`old-astro-version/scripts/make-plain-site.mjs`) to rebuild `website/`: that
> would wipe every hand edit. Rules below that name Astro files explain *why* a layout is
> the way it is; apply the same rules to the HTML/CSS in `website/`.

## The project and the person you're helping

- This is the website for Lo-Ellen Robotics, the student robotics program at Lo-Ellen Park
  Secondary School in Sudbury, Ontario: Grade 9 EDIT → FTC teams → FRC Team 4069.
- The user is a student on the team and **new to coding**. Explain what you did in plain
  language, say how to see it (open the page from `website/` in the browser), and avoid jargon.
- The lead mentor is Dan Monti. Facts, photos and sponsor details that aren't confirmed go
  to him through the user.
- The user likes the current design. **Do not redesign.** Improve what is there in small steps.

## Commands

There is no build step. To look at the site, serve `website/` with any static server, e.g.

```sh
python3 -m http.server 4340 --directory website   # then open http://localhost:4340
```

Links are relative (`frc-4069.html`, `images/...`), so the site works in any folder,
including `/loellenrobotics/` on the live server. Keep them relative.

## Where things are (in `website/`)

| What | Where |
|---|---|
| Pages | `index.html` (home), `frc-4069.html`, `ftc.html`, `edit.html`, `our-story.html`, `sponsors.html` |
| Every style | `css/style.css`. Colour, type and spacing tokens are in `:root` at the top. Each section's styles start with a `/* ======== name ======== */` comment |
| Every script | `js/site.js` (menu, tabs, timeline arrows, logo viewer, count-ups, hero slideshow, EDIT video). Each part checks its section exists, so one file serves every page |
| Photos | `images/photos/` |
| Logos | `images/sponsors/`, `images/programs/`, site logo and the » chevron mask in `images/` |
| Fonts, video | `fonts/`, `video/` |
| Help for the next student | `README.txt`; update log at the top of `index.html` |
| Not part of the site | `/images/` at the repo root (original photos and the sponsorship package), `screenshots/`, `old-site-backup/` (all git-ignored), `old-astro-version/` |

- Classes like `in-hero`, `in-sponsor-wall` tie an element to its section's styles in
  `style.css`. Keep them when copying HTML; a new element in a section needs that class
  too.
- The nav and footer are repeated in every page. Change them in all six files.
- Sponsors: the Sponsors page has every tier; the homepage shows only the Title tier and a
  "See all N sponsors" link with the count written in. Update both when sponsors change.
  The tier count next to each tier name is written in by hand too.
- Photos keep their `width`/`height` attributes (the real pixel size) so the layout
  doesn't jump. Some photos also have `srcset="... 2000w" sizes="..."`: keep it, a few
  layouts size the photo from it.
- Where a fact came from used to be recorded in `_sources` keys in
  `old-astro-version/src/data/*.json`; look there for the sources of existing text. For new
  facts, add an HTML comment next to the text: `<!-- Source: ... -->`.

## Content rules

- **Verified facts only.** Sources, in order: the 2026 sponsorship package
  (`images/Lo-Ellen Robotics - Sponsorship Package 2026.pdf`), the verified list in
  `old-astro-version/PHASE-1-PROMPT.md`, The Blue Alliance for FRC 4069 results, and things the user confirms
  in chat. Record where a fact came from in an HTML comment next to it.
- If something isn't confirmed, leave a `<!-- TODO: ... -->` comment and tell the user. Never invent a number,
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
   `flex: var(--r) 1 0` where `--r` is the photo's width ÷ height, written on the figure
   as `style="--r: 1.5"` (use the photo's real width and height). They fill the row at one height with nothing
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

1. Serve `website/` (see Commands) and check the browser console has no errors and no
   file fails to load (404).
2. Open the page and check **390px, 1024px and 1440px** wide.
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
- The live site is on a shared web host
  reached by FTP. The login only reaches the `/loellenrobotics/` folder, so the site lives
  at `loellenrobotics.ca/loellenrobotics/`.
- **Never write the FTP password anywhere** (repo, notes, chat), and never log in to the
  FTP server yourself. The user does that in FileZilla.
- Backups of the old site: `~/Documents/loellen-old-site-server-backup/` (full server copy)
  and `old-site-backup/` in this folder (the public page). Don't delete either.
- Publishing: the user uploads the *contents* of `website/` with FileZilla into
  `/loellenrobotics/` (that is the live site) and pushes the same change to GitHub, as history. No automatic GitHub → FTP deploys,
  because they would overwrite edits made directly over FTP.

## Agreed but not done yet

- First upload of `website/` to the server (the user does it in FileZilla). Until then
  loellenrobotics.ca still shows the old site.
- Waiting on the user or Mr. Monti:
  the full name of the Platinum sponsor shown as "EM", whether CCM Group, J&J Minerals and
  Hard-Line (on the old site) are still sponsors, photos for three FTC teams, a 3D-printing
  photo for the EDIT page, a sharper copy of the alumni graduation photo, and confirmation
  that published photos are covered by media forms.
