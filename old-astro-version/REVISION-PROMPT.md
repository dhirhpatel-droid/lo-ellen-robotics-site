Phase 1 revisions. Make these changes to what you've built, then show me the result at 390px and 1440px.

## 1. The sponsorship package is now the main source of truth

The sponsorship package I added to the project is our newest and most accurate information. Use it for facts everywhere on the site:
- EDIT = "Engineering, Design, and Innovative Technology". Use it on the EDIT card and anywhere EDIT is explained.
- Any numbers, awards, team lists, program descriptions or contact details in the package can be used. If something in the package conflicts with PHASE-1-PROMPT.md, the package wins.
- Anything in the "do not publish yet" list that the package states clearly is now OK to use. Anything it doesn't cover stays out.
- Still never invent facts. If something isn't in the package or the verified list, leave a TODO.
- Tell me which facts from the package you added and where.

## 2. Redo the big "4069" in the hero with our real brand style

The giant plain "4069" looks generic. Make it look like Lo-Ellen Robotics' own graphics: our Instagram titles and hoodie wordmark use a rounded, techno font (**Neuropol**) next to the yellow **»** double chevron.

- Use **Neuropol** for the 4069 / brand wordmark and possibly short display labels. Keep a readable font for headlines and paragraphs; Neuropol is for the brand mark only, not body text.
- If the Neuropol font file isn't in the project (check for a `fonts/` folder), stop and tell me. Don't substitute a look-alike without asking.
- Make it feel premium, not like a gaming site. Ideas to try: »» chevron + "4069" set in Neuropol at a confident (not screen-filling) size; "Lo-Ellen Robotics" as a smaller Neuropol wordmark; a subtle reveal as the blurred photo sharpens. Use the frontend-design skill and your judgment, and show me what you went with and why.
- Keep the headline "There is a place for everyone in STEM." in the readable headline font.

## 3. Use our real logos

Use the program's actual logos instead of plain text where it makes sense:
- **Lo-Ellen Robotics** logo (yellow » chevrons + wordmark) in the nav and footer
- **EDIT** logo (the circular arrows mark) on the EDIT card and EDIT sections
- **FRC 4069** and **FTC** team logos on their cards if we have them

**Take the logos from the sponsorship package.** Extract them from the package file (if it's a PDF, pull out the embedded logo images, or the vector artwork if it's there) and save each one as its own file in `images/logos/`. Prefer vector (SVG) or the highest-resolution version with a transparent background. Don't redraw or recreate a logo from a photo. If a logo comes out blurry or with a background box, tell me which one so I can get a clean file.

## 4. Remove the Join button

Remove the yellow Join button from the nav for now. We'll add it back when the Join page exists.

## 5. New photos

I added a new folder `images/photos-batch-4/` with 25 more photos, numbered 59–83:
- **FTC robots and teams (59–76):** robots from past seasons (16413, 16415, 22309), students working on robots, matches, and every FTC team with their medals. Use these to make the FTC card and future FTC page show real FTC robots, not just the group photo.
- **Grade 9 EDIT (77–80):** Grade 9 students building kits, frames and testing robots in the hallway. Consider 77 for the EDIT card if it reads better than 22.
- **Program crowds (81–82):** lots of students around the robots, good for showing the scale of the program.
- **Detail (83):** a student in a 4069 hoodie watching a match, good as a section break.

Look at them and tell me where you'd use them now and which ones to save for Phase 2 and the FTC and EDIT pages. Don't add them all to the homepage, since we still want it clean, one photo per section.

When you're done, list what changed and anything you need from me (font file, logo files).
