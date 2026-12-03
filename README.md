# Lo-Ellen Robotics website

The website for Lo-Ellen Robotics (Lo-Ellen Park Secondary School, Sudbury): Grade 9 EDIT,
the FTC teams and FRC Team 4069. Live at loellenrobotics.ca/loellenrobotics/.

## The site is the `website/` folder

`website/` is plain HTML, CSS and JavaScript. There is nothing to install and no build step.

1. Open a file from `website/` in any text editor (VS Code, Notepad, TextEdit in plain-text mode).
2. Change it and save.
3. Upload the changed file with FileZilla into the `/loellenrobotics/` folder on the server.
   That is the live site.
4. Upload the same change to this GitHub repository, so there is a history of every change.
5. Add a line to the update log at the top of `website/index.html`.

`website/README.txt` explains how to change text, swap a photo and add a sponsor.

| File | What it is |
|---|---|
| `website/index.html` | homepage |
| `website/frc-4069.html`, `ftc.html`, `edit.html`, `our-story.html`, `sponsors.html` | the other pages |
| `website/css/style.css` | every style; colours, fonts and spacing are at the top |
| `website/js/site.js` | every script (menu, tabs, timeline arrows, logo viewer) |
| `website/images/` | photos and logos |

## Other folders

- `old-astro-version/` is the code the site was first built with (Astro). It is kept as
  history only. **Changing it does not change the site.**
- `CLAUDE.md` holds the team's rules for the site (facts, wording, photos, layout), written
  for Claude but useful for anyone.

## Rules

- Only facts we can check. No student names.
- Every photo needs real alt text, and everyone in a published photo needs a signed RDSB
  media permission form. Ask the lead mentor.
- Don't crop photos of people or robots.
