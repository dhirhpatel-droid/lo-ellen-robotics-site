# Lo-Ellen Robotics website

Built with [Astro](https://astro.build). Five pages: home, FRC 4069, FTC, EDIT and Our story.

Working on this with Claude? The project rules (facts, wording, layout, how to check your
work, publishing) are in [CLAUDE.md](CLAUDE.md).

## Run it on your computer

```sh
npm install      # first time only
npm run dev      # then open http://localhost:4321
```

`npm run build` makes the finished site in `dist/`. `npm run preview` shows that build.

## Where things live

| To change… | Edit |
|---|---|
| Homepage text, numbers, photo choices, alt text | `src/data/home.json` |
| FRC 4069, FTC, EDIT and Our story page text | `src/data/frc.json`, `ftc.json` + `ftc-teams.json`, `edit.json`, `story.json` |
| Sponsor logos and tiers | `src/data/home.json` (`partners.sponsors`), files in `src/assets/logos/sponsors/` |
| Nav links, footer, email, Instagram | `src/data/site.json` |
| Colours, fonts, spacing | the top of `src/styles/global.css` |
| A section's layout | `src/components/` (one file per section) |
| Photos | put the file in `src/assets/photos/`, then use its file name in the data file |
| Logos | `src/assets/logos/` (originals extracted from the sponsorship package are in `images/logos/`) |
| Brand font (Neuropol) | `src/fonts/neuropol.woff2`, made from `fonts/Neuropol.otf` (CC0, free to use). Only for the 4069 mark and short brand labels, never paragraphs |

Photos are resized and converted to AVIF/WebP automatically. Only photos a page actually uses are included.
The original full set of photos is in `images/` and is not part of the site.

## Rules

- Facts come from the 2026 sponsorship package first, then the verified list. Only publish verified facts. If something isn't confirmed, leave a `TODO` instead.
- Every photo needs real alt text that describes what's happening.
- Never put text, the » chevron or any graphic over people's faces.
