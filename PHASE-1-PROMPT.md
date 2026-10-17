# Lo-Ellen Robotics website: Phase 1 prompt for Claude Code

## Before you paste this

1. Make a project folder (for example `lo-ellen-robotics-site`).
2. Inside it, make `images/` and unzip `lo-ellen-website-photos-v3.zip` into it (57 photos plus `29-edit-line-follower-loop.mp4`).
3. Save this file in the folder as `PHASE-1-PROMPT.md`.
4. Open Claude Code in that folder and install the design skill:
   ```
   /plugin marketplace add anthropics/claude-code
   /plugin install frontend-design@claude-code-plugins
   ```
5. Then send Claude Code: **"Read PHASE-1-PROMPT.md and follow it."**

Everything below the line is written to Claude Code.

---

## Who this is for

You are building the website for **Lo-Ellen Robotics**, the student-run robotics program at Lo-Ellen Park Secondary School (275 Loach's Road, Greater Sudbury, Ontario). It is a real program with real students. This is **not** a single-team FRC site. The program includes:

- **Grade 9 EDIT**, the class where students start
- **Several FIRST Tech Challenge (FTC) teams**, where students learn to compete
- **FRC Team 4069**, the flagship full-size robot team

The site's message: **There is a place for everyone in STEM.** A student starts in Grade 9 EDIT, grows in FTC, leads in FRC 4069, and then comes back to teach the next students.

## This is Phase 1 only

We are building the site in small phases. **In this phase, build only:**

1. The project setup
2. The design system (colours, type, spacing, motion rules)
3. The navigation bar and footer
4. **Section 1: the hero**
5. **Section 2: Who we are**
6. **Section 3: What we do** (the EDIT / FTC / FRC 4069 cards)

Stop after Section 3 and show me. Leave a clearly marked spot below it for sections 4–9, which come in later phases. Don't build the other pages yet; the nav links can point to placeholder routes.

## How to work

1. **Plan first.** Before writing code, look through `images/` (open the photos, don't guess from file names). Tell me the stack you'll use, the fonts and colours you picked, and two or three hero concepts in a few lines each. Then wait for me to choose.
2. **Use the frontend-design skill** for the visual decisions. You have real creative freedom here: if you think a different layout, crop or motion idea works better than what's described below, try it and tell me why. My descriptions are a direction, not a pixel spec.
3. **Build it, run it, and look at it.** Run the dev server and check it at phone width (390px) and laptop width (1440px). Take screenshots if you can. Fix what looks off before you show me.
4. **Review yourself honestly**: would this pass for a site made by a good design studio for a real team, or does it look like a template or AI output? If it's the second, keep going.
5. **I'm new to this.** Explain what you're doing in plain language, and tell me exactly how to open the preview in my browser.

## Stack

Use **Astro** (static, fast, built-in image optimization, and later we'll store seasons and FTC teams as data files). If you have a strong reason to use something else, say so in your plan. Keep it simple enough that high school students can update it.

- Optimize every image (AVIF/WebP, responsive sizes, lazy-load below the fold). Never load all 57 photos on the homepage.
- Keep content (text, facts, photo choices) in data/content files, not hard-coded in components, so we can edit it without touching layout code.

## The look

**Feel:** real, ambitious, technical, human, student-led, Northern Ontario. Premium and editorial, but still clearly a robotics team. It should feel like it was designed by a person with taste, not generated.

**Brand DNA to keep:** black, white and yellow, plus the yellow **»** double chevron from the Lo-Ellen Robotics logo.

- Dark base (near-black, not pure #000) for heroes and FRC areas; warm off-white for reading sections. Alternate between them so the page isn't all black.
- One yellow accent, used sparingly: buttons, the chevron, small highlights. Match it to the logo yellow (about #FFD21F; adjust by eye against the photos).
- Use the **»** chevron only as a small marker (before section labels or on buttons). **Never lay it or any graphic over people's faces in photos.**
- **Type:** one technical or geometric display face for headlines and big numbers, and one very readable sans for body text. No futuristic fonts in paragraphs. Pick real, well-made fonts (Google Fonts or self-hosted) and justify them in your plan.
- **Photos are the main visual.** Full-bleed, no filters, consistent crops.

**Do NOT use:**
- Stock photos, AI-generated images, illustrated robots, or circuit-board / hex-grid / "tech" backgrounds
- Glowing neon lines, particle effects, gradient blobs, glassmorphism cards everywhere
- Purple-to-blue gradients, emoji, or icon-only feature cards
- Generic SaaS phrases like "Empowering the next generation of innovators"
- Spinning robots, heavy parallax, or loading animations

**Motion:** subtle and purposeful. Sections fade or slide in once on scroll, numbers count up once, and photos get a slight scale on hover. Everything turns off under `prefers-reduced-motion`.

## Section 1: the hero

**My idea:** the first thing you see is a **blurred, darkened photo** filling the screen, with something about **4069** on top of it. For example, very large **4069** numerals, with "Lo-Ellen Robotics" and the main line underneath. Possible touches, if they look good:
- The photo slowly comes into focus (blur → sharp) as you scroll, or on load
- Huge outlined "4069" that the photo shows through
- A very slow ambient zoom on the blurred photo

If the blur idea looks cheap or muddy in practice, **drop it** and do what looks best. A sharp full-bleed photo with strong type is fine too. Show me options.

**Text:**
- Small label: `» Lo-Ellen Robotics · Sudbury, Ontario · Since 2012`
- Headline: **There is a place for everyone in STEM.**
- Sub-line: From Grade 9 EDIT to FTC and FRC 4069, students design, build, program, lead and teach.
- Buttons: **Explore the program** (scrolls down) · **Meet FRC 4069** (placeholder link)

**Photo options** (open them and choose):
- `18-hero-students-wiring-robot-shop.jpg` (first choice: real students working, 4069 banner behind)
- `35-frc-2023-championship-team-houston.jpg` (whole team at the Championship)
- `38-frc-2023-robot-action.jpg` or `01-frc-2026-robot-scoring-red.jpg` (robot action; good for a blurred background)

**Video:** there's one short clip (`29-edit-line-follower-loop.mp4`, an EDIT line-follower robot), but it belongs on the EDIT page later, not the hero. I don't have FRC match footage in the folder yet. **Do not search for or embed YouTube videos you can't verify**, and don't invent links. If a hero video would look great, build the hero so a muted, looping MP4 can be dropped in later (with the photo as poster and fallback), and tell me what kind of clip to record or download. Every 4069 match has video on The Blue Alliance, so we can pull one from there ourselves.

## Section 2: Who we are

The question it answers: *"Who are these people?"*

- Short label: `» Who we are`
- 2–3 sentences: Lo-Ellen Robotics is a student-run robotics program at Lo-Ellen Park Secondary School. It started in 2012 with two students and one FRC team, and grew into Grade 9 EDIT, several FTC teams and FRC Team 4069.
- Three big verified numbers (count up once): **2012** first season · **32** FRC awards · **5** FIRST Championship trips
- Photo: `40-team-whole-program-gm-visit.jpg` (the whole program with the robot), or `19-team-whole-program-shop-overhead.jpg`

## Section 3: What we do

The question it answers: *"What can a student actually join?"*

Three cards, each a real photo with a short title and one line. **FRC 4069 is the biggest card** (about 2/3 width on desktop); EDIT and FTC sit beside it. On phones they stack with FRC first.

| Card | Line | Photo |
|---|---|---|
| **FRC 4069** | Run a full-size competition robot team: build, code, drive, scout, lead. | `38-frc-2023-robot-action.jpg` or `02-frc-2026-robot-hub-blue.jpg` |
| **EDIT (Grade 9)** | Where everyone starts: CAD, 3D printing, wiring and building your first robot. | `22-edit-students-mini-robot-bench.jpg` |
| **FTC** | Compete in small teams and learn to own a robot from design to drive. | `42-ftc-all-teams-group.jpg` (all the FTC teams in their team colours) |

Each card links to its future page (placeholder routes for now).

## Nav and footer

- **Nav:** logo (text logo plus » chevron until we supply the real logo file) · FRC 4069 · FTC · EDIT · Our story · **Join** (yellow button). Transparent over the hero, solid after scrolling. Full-screen menu on mobile.
- **Footer:** Lo-Ellen Park Secondary School, 275 Loach's Road, Greater Sudbury, ON · Instagram @loellenrobotics · a placeholder for the program email (we'll supply it) · "FRC Team 4069 · FIRST Canada, Ontario District".

## Facts you may use (verified)

Only use these. **Never invent statistics, quotes, names, awards or dates.** If you need a fact that isn't here, leave a clearly marked `TODO` instead.

- FRC Team 4069 rookie year: 2012, at Lo-Ellen Park Secondary School (FIRST)
- FRC totals (FIRST, as of 2026): 15 seasons, 48 events, 2 event wins, 32 awards, 5 FIRST Championship trips
- Championship years: 2012, 2013, 2014 (St. Louis), 2023 and 2025 (Houston)
- 2026 awards: Engineering Inspiration (Humber), Sustainability (Georgian), Sustainability (Ontario Provincial Championship)
- 2025: Engineering Inspiration and Championship qualification
- 2024: Woodie Flowers Finalist Award
- Robots: Titan (2012), Hyperion (2013) … Tarvos (2026), from the team's robot poster (`16-history-robots-2012-2026-poster.jpg`)
- In 2025, Lo-Ellen became the first Canadian team from northern Ontario to qualify for both the FRC and FTC world championships in the same year (CBC News)
- EDIT grew out of the FRC 4069 program (Lo-Ellen Park school page)

**Do not publish yet** (still being verified): impact numbers (students reached, schools, educators, kits, industry hours, funding), the meaning of the EDIT acronym, student names, and any claim about who the founding students were.

## Accessibility and quality

- Real alt text on every photo (describe what's happening, not "image of robot")
- Readable contrast, keyboard-navigable menu, visible focus states
- Works with no horizontal scroll at 360px wide
- Lighthouse performance and accessibility above 90 on the homepage

## When you're done with Phase 1

Show me desktop and phone screenshots, list any choices you made that I should confirm, and suggest what Phase 2 should cover (sections 4–6: How students grow, How we build, Beyond the shop).
