// HISTORY ONLY: the real site is ../website/, edited by hand. This writes to old-astro-version/plain-site/
// and must never be copied over website/ (it would wipe every hand edit).
// Makes the plain HTML/CSS/JS copy of the site in plain-site/ (the folder that goes on the FTP server).
// Run: node scripts/make-plain-site.mjs
//
// How it works: Astro builds the site once with readable settings (astro.plain.config.mjs, into
// .plain-build/). This script then turns that into simple files a student can edit with no tools:
//   index.html, frc-4069.html, ... (one per page, relative links so it works in any folder)
//   css/style.css   every style in one file, grouped by section
//   js/site.js      every script in one file
//   images/...      one copy of each photo and logo, with its original readable name
//   fonts/, video/
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const build = path.join(root, '.plain-build');
const out = path.join(root, 'plain-site');

execSync('npx astro build --config astro.plain.config.mjs', { cwd: root, stdio: 'inherit' });
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);

const pages = fs.readdirSync(build).filter((f) => f.endsWith('.html')).sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
const html = Object.fromEntries(pages.map((p) => [p, fs.readFileSync(path.join(build, p), 'utf8')]));

// ---------- 1. Images: map every built image back to its original file ----------
const assetDirs = { 'src/assets/photos': 'images/photos', 'src/assets/logos/sponsors': 'images/sponsors', 'src/assets/logos/programs': 'images/programs', 'src/assets/logos': 'images' };
const originals = {}; // name without extension -> { src, dest }
for (const [dir, dest] of Object.entries(assetDirs)) {
  for (const f of fs.readdirSync(path.join(root, dir))) {
    const full = path.join(root, dir, f);
    if (!fs.statSync(full).isFile()) continue;
    const key = f.replace(/\.[^.]+$/, '');
    if (originals[key]) throw new Error(`Two images share the name ${key}`);
    originals[key] = { src: full, dest: `${dest}/${f}` };
  }
}
const used = new Set();
const assetUrl = (file) => {
  // e.g. "01-frc-robot.CxnvLVpQ_1O7DNS.webp" -> "01-frc-robot"
  const key = file.replace(/\.[^.]+$/, '').replace(/\.[A-Za-z0-9_-]+$/, '');
  if (originals[key]) {
    used.add(key);
    return originals[key].dest;
  }
  if (/\.woff2$/.test(file)) return `fonts/${file.replace(/\.[A-Za-z0-9_-]+\.woff2$/, '.woff2')}`;
  throw new Error(`No original found for /_astro/${file}`);
};

// ---------- 2. Scoped class names: astro-xxxxxxxx -> in-<section name> ----------
const names = {};
const taken = new Set();
for (const p of pages) {
  for (const m of html[p].matchAll(/<([a-z0-9-]+)\b[^>]*?class="([^"]*)"/g)) {
    const classes = m[2].split(/\s+/);
    for (const c of classes) {
      if (!/^astro-[a-z0-9]{8}$/.test(c) || names[c]) continue;
      const other = classes.find((x) => !x.startsWith('astro-')) ?? m[1];
      let n = `in-${other}`;
      for (let i = 2; taken.has(n); i++) n = `in-${other}-${i}`;
      taken.add(n);
      names[c] = n;
    }
  }
}
// Clearer names where the automatic one is vague (automatic name -> name used in the files).
const better = {
  'in-hero-2': 'in-edit-page', 'in-intro': 'in-frc-page', 'in-dark': 'in-ftc-page', 'in-numbers': 'in-our-story-page',
  'in-story': 'in-timeline', 'in-teaser': 'in-build-teaser', 'in-teaser-2': 'in-story-teaser',
  'in-build': 'in-edit-build', 'in-build-2': 'in-role-picker', 'in-path': 'in-edit-path', 'in-team': 'in-team-card',
  'in-who': 'in-who-we-are', 'in-what': 'in-what-we-do', 'in-back': 'in-back-link',
};
for (const c in names) names[c] = better[names[c]] ?? names[c];
const renameScopes = (s) => s.replace(/astro-[a-z0-9]{8}/g, (c) => names[c] ?? c);

// ---------- 3. CSS: one file, duplicate rules removed, grouped by section ----------
const cssFiles = [];
for (const p of pages) for (const m of html[p].matchAll(/<link rel="stylesheet" href="\/_astro\/([^"]+)">/g)) if (!cssFiles.includes(m[1])) cssFiles.push(m[1]);
// Base.css (the shared styles) first.
cssFiles.sort((a, b) => (a.startsWith('Base.') ? -1 : b.startsWith('Base.') ? 1 : 0));
const topBlocks = (css) => {
  const blocks = [];
  let depth = 0, start = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') {
      depth--;
      if (depth === 0) {
        blocks.push(css.slice(start, i + 1).trim());
        start = i + 1;
      }
    } else if (css[i] === ';' && depth === 0) {
      blocks.push(css.slice(start, i + 1).trim()); // @import / @charset
      start = i + 1;
    }
  }
  return blocks.filter(Boolean);
};
const seen = new Set();
const globalBlocks = [];
const groups = new Map(); // section name -> blocks
for (const f of cssFiles) {
  const css = fs.readFileSync(path.join(build, '_astro', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const block of topBlocks(css)) {
    if (seen.has(block)) continue;
    seen.add(block);
    const cid = block.match(/astro-[a-z0-9]{8}/)?.[0];
    if (!cid) globalBlocks.push(block);
    else {
      const n = names[cid] ?? cid;
      if (!groups.has(n)) groups.set(n, []);
      groups.get(n).push(block);
    }
  }
}
let css = `/* Lo-Ellen Robotics: every style for the whole site.
   Colours, fonts and spacing are the variables at the top (:root). Change them there.
   Sections further down start with a comment naming them. A class like "in-hero" means
   "this style only applies inside the hero section". */\n\n`;
css += globalBlocks.join('\n\n') + '\n';
for (const [n, blocks] of groups) css += `\n\n/* ======== ${n.replace(/^in-/, '')} ======== */\n\n` + blocks.join('\n\n') + '\n';
css = renameScopes(css).replace(/url\(['"]?\/_astro\/([^'")]+)['"]?\)/g, (_, f) => `url(../${assetUrl(f)})`);
// The » chevron's mask image: set once in the CSS instead of on every chevron in the HTML.
css = css.replace(/var\(--chevron-mask\)/g, `url(../${originals['chevron-mask'].dest})`);
used.add('chevron-mask');
fs.mkdirSync(path.join(out, 'css'));
fs.writeFileSync(path.join(out, 'css/style.css'), css);

// ---------- 4. JS: every page script in one file ----------
const scripts = [];
for (const p of pages) {
  for (const m of html[p].matchAll(/<script type="module">([\s\S]*?)<\/script>/g)) {
    const code = m[1].trim();
    if (!scripts.includes(code)) scripts.push(code);
  }
}
let js = `// Lo-Ellen Robotics: every script for the whole site.
// Each part checks that its section is on the page before doing anything,
// so one file works for every page.
'use strict';\n`;
for (const code of scripts) {
  const name = code.match(/#region (\S+?)(\?|\s)/)?.[1] ?? 'script';
  const body = code.replace(/^\/\/#(end)?region.*$/gm, '').trim();
  js += `\n// ---- from ${name} ----\n{\n${body.replace(/^/gm, '  ')}\n}\n`;
}
fs.mkdirSync(path.join(out, 'js'));
fs.writeFileSync(path.join(out, 'js/site.js'), js);

// Width in pixels each image will have once copied (photos max 2000, logos max 1600).
const widthCache = {};
const outWidthAsync = async (key) => {
  const { src, dest } = originals[key];
  const m = await sharp(src).metadata();
  const w = (m.orientation ?? 1) >= 5 ? m.height : m.width;
  return Math.min(w, dest.startsWith('images/photos') ? 2000 : 1600);
};
for (const key in originals) widthCache[originals[key].dest] = await outWidthAsync(key);
const outWidth = (dest) => widthCache[dest];

// ---------- 5. HTML pages ----------
const stamp = new Date().toISOString().slice(0, 10);
for (const p of pages) {
  let h = html[p];
  h = h.replace(/<script type="module">[\s\S]*?<\/script>\s*/g, '');
  h = h.replace(/(<link rel="stylesheet" href="\/_astro\/[^"]+">\s*)+/, '<link rel="stylesheet" href="css/style.css">\n    <script src="js/site.js" defer></script>\n');
  h = h.replace(/<link rel="stylesheet" href="\/_astro\/[^"]+">\s*/g, '');
  h = h.replace(/<link rel="preload"[^>]*\/_astro\/[^>]*>\s*/g, '');
  // Pictures: keep one plain image, drop the extra sizes and formats.
  h = h.replace(/<source\b[^>]*\bsrcset=[^>]*>\s*/g, '');
  h = h.replace(/<img\b[^>]*>/g, (tag) => {
    const src = tag.match(/\ssrc="\/_astro\/([^"]+)"/)?.[1];
    const sizes = tag.match(/\ssizes="([^"]*)"/)?.[1];
    tag = tag.replace(/\s(srcset|sizes)="[^"]*"/g, '');
    // Photos that had "sizes" keep it with a one-entry srcset: some layouts size the photo
    // from it (e.g. the EDIT hero), so this keeps them exactly as before.
    if (src && sizes) {
      const url = assetUrl(src);
      tag = tag.replace(/<img\b/, `<img srcset="${url} ${outWidth(url)}w" sizes="${sizes}"`);
    }
    return tag;
  });
  h = h.replace(/\/_astro\/([^"')\s,]+)/g, (_, f) => assetUrl(f));
  // Links between pages: relative, so the site works inside any folder (e.g. /loellenrobotics/).
  h = h.replace(/(href|src|poster)="\/([^"]*)"/g, (_, attr, rest) => {
    if (rest === '' ) return `${attr}="index.html"`;
    if (rest.startsWith('#')) return `${attr}="index.html${rest}"`;
    const [pathPart, hash = ''] = rest.split('#');
    const isPage = !pathPart.includes('.') && !pathPart.includes('/');
    return `${attr}="${isPage ? pathPart + '.html' : pathPart}${hash ? '#' + hash : ''}"`;
  });
  h = h.replace(/\s?style="--chevron-mask: url\([^)]*\)"/g, '');
  h = renameScopes(h);
  const note = p === 'index.html'
    ? `<!--
  Lo-Ellen Robotics website. Plain HTML: edit this file in any text editor and upload it with FileZilla.
  Read README.txt first. Styles are in css/style.css, scripts in js/site.js, photos in images/.

  UPDATE LOG (newest first; add a line every time you change the site)
  ${stamp}  Site converted to plain HTML so it can be edited straight over FTP.
-->\n`
    : `<!-- Lo-Ellen Robotics website. See README.txt (in the same folder) before editing. -->\n`;
  h = h.replace(/^<!DOCTYPE html>\s*/i, `<!DOCTYPE html>\n${note}`);
  fs.writeFileSync(path.join(out, p), h);
}

// ---------- 6. Copy files: images (resized once), fonts, video, icons ----------
for (const key of used) {
  const { src, dest } = originals[key];
  const target = path.join(out, dest);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const isPhoto = dest.startsWith('images/photos');
  const img = sharp(src).rotate().resize({ width: isPhoto ? 2000 : 1600, withoutEnlargement: true });
  await (/\.png$/i.test(src) ? img.png({ compressionLevel: 9 }) : img.jpeg({ quality: 82, mozjpeg: true })).toFile(target);
}
fs.mkdirSync(path.join(out, 'fonts'));
for (const f of fs.readdirSync(path.join(build, '_astro'))) {
  if (f.endsWith('.woff2')) fs.copyFileSync(path.join(build, '_astro', f), path.join(out, assetUrl(f)));
}
fs.cpSync(path.join(root, 'public'), out, { recursive: true });
fs.copyFileSync(path.join(root, 'scripts/plain-site-README.txt'), path.join(out, 'README.txt'));

console.log(`\nplain-site/ done: ${pages.length} pages, ${used.size} images, ${scripts.length} scripts, ${groups.size} style sections.`);
console.log('Scoped class names:', Object.values(names).join(', '));
