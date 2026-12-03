LO-ELLEN ROBOTICS WEBSITE: HOW TO EDIT IT
==========================================

This folder IS the website. It is plain HTML, CSS and JavaScript. There is nothing to
install and no build step: change a file, upload it with FileZilla, refresh the page.

WHAT IS WHERE
  index.html        homepage
  frc-4069.html     FRC Team 4069 page
  ftc.html          FTC page
  edit.html         Grade 9 EDIT page
  our-story.html    timeline of every year
  sponsors.html     sponsor logos by tier
  css/style.css     every style (colours, fonts and spacing are at the top)
  js/site.js        every script (menu, tabs, timeline arrows, logo viewer, count-up numbers)
  images/photos/    photos
  images/sponsors/  sponsor logos
  images/programs/  FIRST, FRC, FTC, EDIT and 4069 logos
  fonts/, video/    fonts and the EDIT video

HOW TO MAKE A CHANGE
  1. In FileZilla, download the file you want to change (or use the copy on GitHub).
     Keep a copy of the old file first, in case something breaks.
  2. Open it in a text editor (VS Code, Notepad, TextEdit in plain-text mode).
  3. Change the text between the tags, e.g. <p>old words</p> -> <p>new words</p>.
     The menu and the footer are repeated on every page, so change them on every page.
  4. Save, upload it to the same place with FileZilla, refresh the site.
  5. Add a line to the UPDATE LOG at the top of index.html saying what you changed.

ADDING OR SWAPPING A PHOTO
  - Put the photo in images/photos/ with a clear name, e.g. 2027-frc-robot.jpg
    (lower case, dashes, no spaces). Keep it under about 2000 pixels wide.
  - Copy an existing <img ...> in the HTML and change src="images/photos/..." , the
    width="" and height="" (the photo's real size in pixels), and alt="" (describe what is
    in the photo, for people who can't see it).
  - Everyone in a published photo needs a signed RDSB media permission form. Ask the lead mentor.

ADDING A SPONSOR LOGO
  - Put the logo in images/sponsors/ (white logo on black works best).
  - In sponsors.html, copy one whole <li>...</li> in the right tier and change the name,
    the two image paths, and the width/height. Update the tier's number.
    Title sponsors also show on the homepage (index.html).

RULES THE TEAM AGREED ON
  - Only facts we can check. No student names. Real captions under photos.
  - Don't crop photos of people or robots.
  - Classes like "in-hero" in the HTML connect each part to its styles in css/style.css.
    Keep them when you copy a piece of HTML.

This folder is the whole site. The code it was first built with is kept on GitHub in
old-astro-version/ as history only: changing that does not change the site.
