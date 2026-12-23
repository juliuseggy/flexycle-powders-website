// Builds the German pages (de/*.html) and sitemap.xml.
//
//   node tools/build-de.mjs
//
// Source: the English pages in the root folder plus the German texts in
// assets/js/i18n.js. Never edit de/*.html by hand; run this after every change
// to a root page or to i18n.js. No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://www.miona-powders.com/';
const PAGES = ['index', 'products', 'company', 'news', 'contact', 'career', 'imprint', 'privacy'];
const NOINDEX = ['career'];

// German <title> and meta description per page.
const META = {
  index: ['MIONA Powders — Kupferpulver aus recycelten Kupferreststoffen',
    'MIONA Powders macht aus dünnwandigen Kupferreststoffen Kupferpulver für additive Fertigung und Sintern — rein mechanisch und mit über 97 % weniger Energie als bei der Gasverdüsung.'],
  products: ['MIONA Powders — Kupferpulver: sechs Klassen von <20 bis 150 µm',
    'MP-20, -BJ, -AM, -EBM, -Si und -PM: sechs Klassen recyceltes Kupferpulver von unter 20 bis 150 µm für additive Fertigung, Pressen und Sintern.'],
  company: ['MIONA Powders — Unternehmen',
    'MIONA Powders ist eine Ausgründung aus der TU Bergakademie Freiberg und macht aus metallischen Produktionsrückständen Kupferpulver.'],
  news: ['MIONA Powders — Neuigkeiten',
    'Neuigkeiten von MIONA Powders: Presseberichte, Meilensteine und Aktuelles zu unserer Ausgründung aus der TU Bergakademie Freiberg.'],
  contact: ['MIONA Powders — Kontakt und Angebotsanfrage',
    'Kontakt zum Team von MIONA Powders in Freiberg: allgemeine Anfragen oder Angebotsanfrage für Kupferpulver.'],
  career: ['MIONA Powders — Karriere',
    'Arbeiten Sie im Ingenieurteam von MIONA Powders in Freiberg mit oder bewerben Sie sich initiativ.'],
  imprint: ['MIONA Powders — Impressum', 'Impressum von MIONA Powders.'],
  privacy: ['MIONA Powders — Datenschutzerklärung', 'Datenschutzerklärung von MIONA Powders.'],
};

// Fixed labels without a data-i18n attribute.
const LABELS = {
  'aria-label="Primary"': 'aria-label="Hauptnavigation"',
  'aria-label="Language"': 'aria-label="Sprache"',
  'aria-label="Menu"': 'aria-label="Menü"',
  'aria-label="Key figures"': 'aria-label="Kennzahlen"',
  'aria-label="Close"': 'aria-label="Schließen"',
  'aria-label="Next"': 'aria-label="Weiter"',
  'aria-label="Previous"': 'aria-label="Zurück"',
};

const sandbox = { window: {}, document: { addEventListener() {} } };
vm.runInNewContext(readFileSync(ROOT + 'assets/js/i18n.js', 'utf8'), sandbox);
const DE = sandbox.window.FLX_I18N.de;

const problems = [];
const text = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => text(s).replace(/"/g, '&quot;');
const url = (page, de) => SITE + (de ? 'de/' : '') + (page === 'index' ? '' : page + '.html');

function lookup(path, page) {
  const val = path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), DE);
  if (typeof val !== 'string') { problems.push(`${page}: no German text for "${path}"`); return null; }
  return val;
}

// Must occur exactly once, so a changed page layout fails loudly.
function swap(html, from, to, page) {
  const n = html.split(from).length - 1;
  if (n !== 1) problems.push(`${page}: expected once, found ${n}x: ${from}`);
  return html.replace(from, () => to);
}

function translate(html, page) {
  const tagRe = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<([a-z][a-z0-9]*)\b((?:[^>"]|"[^"]*")*)>/gi;
  let out = '', pos = 0, m;
  while ((m = tagRe.exec(html))) {
    if (!m[2]) continue; // comment, script or style
    let tag = m[0];
    const end = tagRe.lastIndex;
    for (const name of ['placeholder', 'aria-label', 'alt']) {
      const key = tag.match(new RegExp(`\\sdata-i18n-${name}="([^"]+)"`));
      const val = key && lookup(key[1], page);
      if (val == null) continue;
      const re = new RegExp(`(\\s)${name}="[^"]*"`);
      tag = re.test(tag) ? tag.replace(re, (_, s) => `${s}${name}="${attr(val)}"`)
        : tag.replace(/\s*\/?>$/, () => ` ${name}="${attr(val)}">`);
    }
    out += html.slice(pos, m.index) + tag;
    pos = end;
    const key = tag.match(/\sdata-i18n(-html)?="([^"]+)"/);
    const val = key && lookup(key[2], page);
    if (val == null) continue;
    // Skip to the matching end tag, allowing for nested tags of the same name.
    const re = new RegExp(`<(/?)${m[2]}\\b[^>]*>`, 'gi');
    re.lastIndex = end;
    let depth = 1, c;
    while (depth && (c = re.exec(html))) depth += c[1] ? -1 : 1;
    if (depth) { problems.push(`${page}: no end tag for "${key[2]}"`); continue; }
    out += key[1] ? val : text(val);
    pos = tagRe.lastIndex = c.index;
  }
  return out + html.slice(pos);
}

mkdirSync(ROOT + 'de', { recursive: true });
const output = {};
for (const page of PAGES) {
  const file = page + '.html';
  let html = translate(readFileSync(ROOT + file, 'utf8'), page);
  const [title, description] = META[page];
  html = swap(html, '<html lang="en">', '<html lang="de">', page);
  html = swap(html, '<!DOCTYPE html>', `<!DOCTYPE html>\n<!-- Generated by tools/build-de.mjs from ${file} and i18n.js. Do not edit. -->`, page);
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${text(title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${attr(description)}">`);
  html = html.replace(/<script data-lang-redirect>[\s\S]*?<\/script>\n/, '');
  if (!NOINDEX.includes(page)) {
    html = swap(html, `<link rel="canonical" href="${url(page, false)}">`, `<link rel="canonical" href="${url(page, true)}">`, page);
  }
  html = swap(html, `<a href="${file}" data-lang="en" lang="en" hreflang="en" aria-current="true">`, `<a href="../${file}" data-lang="en" lang="en" hreflang="en">`, page);
  html = swap(html, `<a href="de/${file}" data-lang="de" lang="de" hreflang="de">`, `<a href="${file}" data-lang="de" lang="de" hreflang="de" aria-current="true">`, page);
  for (const [en, de] of Object.entries(LABELS)) html = html.replaceAll(en, de);
  html = html.replace(/((?:src|href|poster|data-src-en|data-src-de)=")assets\//g, '$1../assets/');
  html = html.replaceAll("import('./assets/", "import('../assets/");
  // News video: start with the German version.
  html = html.replace(/<video\b[^>]*>/g, (tag) => {
    const de = tag.match(/data-src-de="([^"]+)"/);
    return de ? tag.replace(/(\s)src="[^"]*"/, (_, s) => `${s}src="${de[1]}"`) : tag;
  });
  output['de/' + file] = html;
}

// lastmod: date of the last commit, or today if the page has changes.
const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { encoding: 'utf8' }).trim();
const today = new Date().toISOString().slice(0, 10);
const lastmod = (file) => (git('status', '--porcelain', '--', file) ? today : git('log', '-1', '--format=%cs', '--', file) || today);
let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for (const page of PAGES.filter((p) => !NOINDEX.includes(p))) {
  const links = [['en', false], ['de', true], ['x-default', false]]
    .map(([l, de]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(page, de)}"/>\n`).join('');
  for (const de of [false, true]) {
    sitemap += `  <url>\n    <loc>${url(page, de)}</loc>\n    <lastmod>${lastmod(page + '.html')}</lastmod>\n${links}  </url>\n`;
  }
}
output['sitemap.xml'] = sitemap + '</urlset>\n';

if (problems.length) {
  console.error('Nothing written:\n' + problems.join('\n'));
  process.exit(1);
}
for (const [file, content] of Object.entries(output)) writeFileSync(ROOT + file, content);
console.log('Written: ' + Object.keys(output).join(', '));
