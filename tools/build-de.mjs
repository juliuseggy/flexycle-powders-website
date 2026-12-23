// Builds the German pages (de/*.html), sitemap.xml and, in all pages, the block
// between seo:start and seo:end (link previews and structured data).
//
//   node tools/build-de.mjs
//
// Source: the English pages in the root folder plus the German texts in
// assets/js/i18n.js. Never edit de/*.html by hand; run this after every change
// to a root page or to i18n.js. No dependencies.
//
// Articles and news: every folder in content/articles and content/news becomes
// one page per language, e.g. knowledge/<slug>.html and de/wissen/<slug>.html.
// They are listed on the knowledge and news page; articles are also linked from
// the product pages named in article.json.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://www.miona-powders.com/';
const PAGES = ['index', 'products', 'company', 'news', 'contact', 'career', 'imprint', 'privacy',
  'knowledge', 'copper-powder-lpbf', 'european-copper-powder', 'mechanical-vs-gas-atomised', 'copper-powder-faq',
  'mp-20-copper-powder', 'mp-bj-copper-powder', 'mp-am-copper-powder', 'mp-ebm-copper-powder', 'mp-si-copper-powder', 'mp-pm-copper-powder'];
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
  knowledge: ['Welches Kupferpulver passt zu Ihrem Prozess? | Miona Powders',
    'Kupferpulver auswählen: Laserabsorption, Energiebedarf, Herkunft und Kennwerte im Vergleich, mit Messwerten und dem Hinweis, wann gasverdüstes Pulver besser passt.'],
  'european-copper-powder': ['Kupferpulver aus europäischen Reststoffen | Miona Powders',
    'Kupfer ist in der EU ein strategischer Rohstoff. Miona Powders stellt Kupferpulver in Sachsen aus regionalen Reststoffen her, ohne Einschmelzen. EU-Ziele, Beitrag und Grenzen.'],
  'mechanical-vs-gas-atomised': ['Kupferpulver: mechanisch oder gasverdüst | Miona Powders',
    'Mechanisch hergestelltes und gasverdüstes Kupferpulver im Vergleich: Energiebedarf, Laserabsorption bei 1.070 nm, Leitfähigkeit nach dem Sintern und Verfügbarkeit.'],
  'copper-powder-faq': ['Häufige Fragen zu Kupferpulver | Miona Powders',
    'Kurze Antworten zum Kupferpulver von Miona Powders: Verfahren, Reinheit, Laserabsorption, Leitfähigkeit, Herkunft, Energiebedarf, Muster, Zertifikate und Preis.'],
  'mp-20-copper-powder': ['Feines Kupferpulver für Elektronik und Pasten: MP-20 | Miona Powders',
    'MP-20 Kupferpulver unter 20 µm für leitfähige Pasten, gesinterte Kontakte und Elektronik. Aus industriellen Reststoffen, ohne Einschmelzen. Kennwerte und Stand.'],
  'mp-bj-copper-powder': ['Kupferpulver für Binder Jetting: MP-BJ | Miona Powders',
    'MP-BJ Kupferpulver für Binder Jetting, Korngrößenbereich 20–45 µm. Aus industriellen Reststoffen der Elektronikindustrie, ohne Einschmelzen. Kennwerte und Stand.'],
  'mp-ebm-copper-powder': ['Kupferpulver für Elektronenstrahlschmelzen: MP-EBM | Miona Powders',
    'MP-EBM Kupferpulver für Elektronenstrahlschmelzen: 63–100 µm, Kupfergehalt ≥ 99,95 %, Fülldichte 3,85 g/cm³. Aus Reststoffen, ohne Einschmelzen.'],
  'mp-si-copper-powder': ['Kupferpulver zum direkten Sintern: MP-Si | Miona Powders',
    'MP-Si Kupferpulver für Spark Plasma Sintering und druckloses Sintern: 45–150 µm, 98,9 % relative Dichte und 95 % IACS nach dem SPS.'],
  'mp-am-copper-powder': ['Kupferpulver für die additive Fertigung: MP-AM | Miona Powders',
    'MP-AM Kupferpulver für LPBF und DED: Klassen 20–63 µm und 63–100 µm, Kupfergehalt ≥ 99,95 %, 50 % Absorption bei 1.070 nm. Alle Kennwerte und Datenblatt.'],
  'mp-pm-copper-powder': ['Kupferpulver zum Pressen und Sintern: MP-PM | Miona Powders',
    'MP-PM Kupferpulver zum Pressen und Sintern: bis 98,9 % relative Dichte und 95 % IACS nach dem Sintern. Klassen 20–100 µm und 45–150 µm, alle Kennwerte und Datenblatt.'],
  'copper-powder-lpbf': ['Kupferpulver für LPBF mit Infrarotlaser | Miona Powders',
    'Kupferpulver für Laser Powder Bed Fusion bei 1.070 nm: MP-AM absorbiert 50 % des Laserlichts, gasverdüstes Referenzpulver 18 %. Kennwerte, Messmethode und aktueller Stand.'],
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

const sandbox = { window: {}, document: { addEventListener() {}, documentElement: { getAttribute() { return null; } } } };
vm.runInNewContext(readFileSync(ROOT + 'assets/js/i18n.js', 'utf8'), sandbox);
const DE = sandbox.window.FLX_I18N.de;
const TEXTS = sandbox.window.FLX_I18N;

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

// ---- Link previews (Open Graph) and structured data (schema.org) ----

const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\u00ad/g, '');
const asset = (path) => SITE + 'assets/' + path;
const ORG = { '@id': SITE + '#organization' };
const GRADES = { fcp20: 'MP-20', fcpbj: 'MP-BJ', fcpam: 'MP-AM', fcpebm: 'MP-EBM', fcpsi: 'MP-Si', fcppm: 'MP-PM' };

// Matches the imprint. The company is not founded yet, so no legal form,
// founding date or register number here. Update after incorporation.
function organization(t, de) {
  const person = (name, jobTitle, linkedin) => ({ '@type': 'Person', name, jobTitle, sameAs: 'https://www.linkedin.com/in/' + linkedin + '/' });
  return {
    '@type': 'Organization',
    ...ORG,
    name: 'MIONA Powders',
    alternateName: ['MIONA', 'FlexCycle Solutions'],
    description: plain(t.footer.tagline) + ' ' + plain(t.footer.project),
    url: SITE,
    logo: asset('img/apple-touch-icon.png'),
    image: asset(`img/og-${de ? 'de' : 'en'}.jpg`),
    email: 'info@miona-powders.com',
    telephone: '+49 3731 39 3768',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lampadiusstraße 4',
      postalCode: '09599',
      addressLocality: 'Freiberg',
      addressRegion: de ? 'Sachsen' : 'Saxony',
      addressCountry: 'DE',
    },
    sameAs: ['https://www.linkedin.com/company/135014047/'],
    award: 'formnext Sustainability Award 2026',
    knowsAbout: de
      ? ['Kupferpulver', 'Kupferrecycling', 'Additive Fertigung', 'Laser Powder Bed Fusion', 'Binder Jetting', 'Sintern', 'Pulvermetallurgie']
      : ['Copper powder', 'Copper recycling', 'Additive manufacturing', 'Laser powder bed fusion', 'Binder jetting', 'Sintering', 'Powder metallurgy'],
    member: [
      person('Julius Grimmenstein', 'CEO', 'julius-eik-grimmenstein-557743224'),
      person('Tom Buschbeck', 'CFO', 'tom-buschbeck'),
      person('Eric Trebeck', 'COO', 'eric-trebeck-1440a2205'),
      person('Philipp Niebel', 'CTO', 'philipp-niebel-370067297'),
    ],
  };
}

const film = (t) => ({
  '@type': 'VideoObject',
  name: plain(t.film.aria),
  description: plain(t.home.lede),
  thumbnailUrl: asset('video/flexcycle-film-poster.jpg'),
  contentUrl: asset('video/flexcycle-film.mp4'),
  uploadDate: '2026-10-05T12:00:00+02:00',
  duration: 'PT1M',
  publisher: ORG,
});

const products = (t, de) => ({
  '@type': 'ItemList',
  name: plain(t.products.title),
  itemListElement: Object.entries(GRADES).map(([id, name], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      '@id': url('products', de) + '#' + id,
      name: `${name} ${de ? 'Kupferpulver' : 'copper powder'}`,
      url: url('products', de) + '#' + id,
      image: asset(`img/product-${id}.jpg`),
      description: plain(t.products[id].desc),
      category: plain(t.products[id].eyebrow),
      material: de ? 'Kupfer' : 'Copper',
      brand: { '@type': 'Brand', name: 'MIONA Powders' },
      manufacturer: ORG,
      additionalProperty: [
        ...Object.entries(t.products[id].specs).map(([k, v]) => [t.products.specLabels[k], v]),
        [t.products.applicationsLabel, t.products[id].applications],
      ].map(([label, value]) => ({ '@type': 'PropertyValue', name: plain(label), value: plain(value) })),
    },
  })),
});

// ---- Articles ----

// Folder of the pages per language and the page that lists them.
const KINDS = {
  articles: { en: 'knowledge/', de: 'wissen/', hub: 'knowledge' },
  news: { en: 'news/', de: 'neuigkeiten/', hub: 'news' },
};
const load = (kind) => readdirSync(ROOT + 'content/' + kind, { withFileTypes: true }).filter((d) => d.isDirectory()).map(({ name }) => {
  const dir = `content/${kind}/${name}/`;
  const a = { kind, dir, products: [], ...JSON.parse(readFileSync(ROOT + dir + 'article.json', 'utf8')) };
  for (const l of ['en', 'de']) {
    for (const k of ['slug', 'topic', 'title', 'summary', 'imageAlt']) if (!a[l]?.[k]) problems.push(`${dir}article.json: ${l}.${k} missing`);
    if (!/^[a-z0-9-]+$/.test(a[l]?.slug)) problems.push(`${dir}article.json: ${l}.slug may only contain a-z, 0-9 and -`);
    a[l].body = readFileSync(`${ROOT}${dir}${l}.html`, 'utf8');
  }
  if (!/^\d{4}-\d\d-\d\d$/.test(a.date)) problems.push(`${dir}article.json: date must be YYYY-MM-DD`);
  return a;
}).sort((a, b) => b.date.localeCompare(a.date));
const ARTICLES = load('articles'), NEWS = load('news');

// Link from a page in / or /de/ to the article in the same language.
const articleHref = (a, de) => KINDS[a.kind][de ? 'de' : 'en'] + a[de ? 'de' : 'en'].slug + '.html';
const articlePath = (a, de) => (de ? 'de/' : '') + articleHref(a, de);
const day = (date, de) => new Intl.DateTimeFormat(de ? 'de-DE' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
const articleMeta = (a, de) => `<time datetime="${a.date}">${day(a.date, de)}</time> · ${text(a[de ? 'de' : 'en'].topic)}`;
const articleRow = (a, de, withMeta) => {
  const t = a[de ? 'de' : 'en'];
  return `        <li><a href="${articleHref(a, de)}"><span class="topic-list__title">${withMeta ? `<span class="article-meta">${articleMeta(a, de)}</span>` : ''}${text(t.title)}</span><span class="topic-list__text">${text(t.summary)}</span></a></li>\n`;
};

// Preview with picture. "anchor" keeps old links such as news.html#formnext-2026 working.
const articleLead = (a, de) => {
  const t = a[de ? 'de' : 'en'];
  return `      <a class="article-lead"${a.anchor ? ` id="${a.anchor}"` : ''} href="${articleHref(a, de)}">
        <img src="${de ? '../' : ''}${a.image.src}" width="${a.image.width}" height="${a.image.height}" loading="lazy" decoding="async" alt="${attr(t.imageAlt)}">
        <span class="article-lead__body"><span class="article-meta">${articleMeta(a, de)}</span><span class="topic-list__title">${text(t.title)}</span><span class="topic-list__text">${text(t.summary)}</span></span>
      </a>\n`;
};

// Fills the articles:start / articles:end block of a page, if it has one.
function listArticles(html, page, de) {
  let block;
  if (page === 'news') {
    block = '\n' + NEWS.map((a) => articleLead(a, de)).join('') + '      ';
  } else if (page === 'knowledge') {
    const [first, ...rest] = ARTICLES;
    block = '\n' + articleLead(first, de) + (rest.length ? `      <ul class="topic-list">\n${rest.map((a) => articleRow(a, de, true)).join('')}      </ul>\n` : '') + '      ';
  } else {
    block = '\n' + ARTICLES.filter((a) => a.products.includes(page)).slice(0, 3).map((a) => articleRow(a, de)).join('') + '        ';
  }
  return html.replace(/(<!-- articles:start -->)[\s\S]*?(<!-- articles:end -->)/, (_, x, y) => x + block + y);
}

// Uses the finished knowledge or news page of the same language as the frame.
function articlePage(a, de, frame) {
  const l = de ? 'de' : 'en', t = a[l], T = TEXTS[l], src = a.dir + l + '.html', isNews = a.kind === 'news';
  const toc = [];
  const body = (de ? t.body.replace(/(\s(?:href|src|poster)=")assets\//g, '$1../assets/') : t.body).replace(/<h2>([\s\S]*?)<\/h2>/g, (_, h) => {
    toc.push(h);
    return `<h2 id="s${toc.length}">${h}</h2>`;
  }).replace(/(\d) (?=(?:%|µm|nm|ppm|g\/cm³|MS\/m|g\b))/g, '$1\u00a0').replace(/ ([−/]) (?=\d)/g, '\u00a0$1\u00a0').trim(); // keep numbers and units together
  const titleOf = (page) => {
    const h1 = output[(de ? 'de/' : '') + page + '.html']?.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const lede = output[(de ? 'de/' : '') + page + '.html']?.match(/<meta name="description" content="([^"]*)">/);
    if (!h1) problems.push(`${a.dir}article.json: unknown related page "${page}"`);
    return [h1?.[1], lede?.[1]];
  };
  const related = a.related.map((page) => {
    const [title, summary] = titleOf(page);
    return `        <li><a href="${page}.html"><span class="topic-list__title">${title}</span><span class="topic-list__text">${summary}</span></a></li>\n`;
  }).join('');
  // Short texts without subheadings need no table of contents.
  const contents = toc.length ? `      <nav class="article-toc" aria-label="${attr(T.know.articles.contents)}">
        <p>${text(T.know.articles.contents)}</p>
        <ol>
${toc.map((h, i) => `          <li><a href="#s${i + 1}">${h}</a></li>\n`).join('')}        </ol>
      </nav>
` : '';
  const main = `<main id="main">

  <article>
  <section class="hero hero--compact">
    <div class="hero__grain" data-hero-grain aria-hidden="true"></div>
    <div class="hero__nebula" data-hero-nebula aria-hidden="true"></div>
    <div class="container">
      <p class="eyebrow">${text(isNews ? T.nav.news : T.know.articles.label)} · ${text(t.topic)}</p>
      <h1>${text(t.title)}</h1>
${isNews ? '' : `      <p class="hero__lede">${text(t.summary)}</p>\n`}      <p class="article-meta">Miona Powders · <time datetime="${a.date}">${day(a.date, de)}</time></p>
    </div>
  </section>

  <section class="article-section">
    <div class="container${toc.length ? ' article-layout' : ''}">
${contents}      <div class="article-body">
${body}
      </div>
    </div>
  </section>
  </article>

  <section class="article-section">
    <div class="container article-cta">
      <h2>${text(T.know.cta.title)}</h2>
      <a class="btn btn--primary" href="contact.html#quote">${text(T.know.cta.button)}</a>
    </div>
  </section>

  <section class="article-section">
    <div class="container">
      <h2>${text(T.know.more)}</h2>
      <ul class="topic-list">
${related}      </ul>
    </div>
  </section>

</main>`;
  let html = frame.replace(/<main id="main">[\s\S]*?<\/main>/, () => main);
  // Links in the frame and in the article text are relative to / or /de/.
  html = html.replace(/(\s(?:href|src|poster)=")(?!https?:|\/|#|mailto:|tel:|data:)([^"]*")/g, '$1../$2')
    .replace(/import\('\.\/assets\//g, "import('../assets/").replace(/import\('\.\.\/assets\/js(?=[^']*')/g, de ? "import('../../assets/js" : "import('../assets/js");
  html = html.replace(/<html lang="(\w+)">/, '<html lang="$1" data-root="../">');
  html = html.replace(/<!-- Generated by[^>]*-->\n/, '').replace('<!DOCTYPE html>', `<!DOCTYPE html>\n<!-- Generated by tools/build-de.mjs from ${src}. Do not edit. -->`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${text(t.title)} | Miona Powders</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${attr(t.summary)}">`);
  const [enUrl, deUrl] = [SITE + articlePath(a, false), SITE + articlePath(a, true)];
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${de ? deUrl : enUrl}">`)
    .replace(/(hreflang="(?:en|x-default)" href=")https[^"]*"/g, `$1${enUrl}"`)
    .replace(/(hreflang="de" href=")https[^"]*"/, `$1${deUrl}"`);
  const [toEn, toDe] = de ? ['../../' + articlePath(a, false), a.de.slug + '.html'] : [a.en.slug + '.html', '../' + articlePath(a, true)];
  html = html.replace(/<a href="[^"]*" data-lang="en"/, `<a href="${toEn}" data-lang="en"`).replace(/<a href="[^"]*" data-lang="de"/, `<a href="${toDe}" data-lang="de"`);
  html = html.replace(/    var path = location\.pathname[^\n]*\n    location\.replace\([^\n]*\n/, `    location.replace('${toDe}' + location.search + location.hash);\n`);
  html = html.replace(/aria-current="page"/g, 'aria-current="true"');
  return seoBlock(html, 'article', de, a);
}

function seoBlock(html, page, de, article_) {
  const t = TEXTS[de ? 'de' : 'en'];
  const title = html.match(/<title>([\s\S]*?)<\/title>/)[1].replace(/"/g, '&quot;');
  const description = html.match(/<meta name="description" content="([^"]*)">/)[1];
  const pageUrl = article_ ? SITE + articlePath(article_, de) : url(page, de);
  const preview = article_?.preview ?? { src: page === 'news' ? 'assets/img/og-news.jpg' : `assets/img/og-${de ? 'de' : 'en'}.jpg`, width: 1200, height: 630 };
  const image = SITE + preview.src;
  const shown = article_?.preview ? article_ : page === 'news' ? NEWS[0] : null;
  const imageAlt = attr(shown ? shown[de ? 'de' : 'en'].imageAlt : plain('MIONA Powders — ' + t.footer.tagline));
  const tags = [
    ['og:type', article_ ? 'article' : 'website'], ['og:site_name', 'MIONA Powders'], ['og:title', title], ['og:description', description],
    ['og:url', pageUrl], ['og:locale', de ? 'de_DE' : 'en_GB'], ['og:locale:alternate', de ? 'en_GB' : 'de_DE'],
    ['og:image', image], ['og:image:width', preview.width], ['og:image:height', preview.height], ['og:image:alt', imageAlt],
  ].map(([p, c]) => `<meta property="${p}" content="${c}">\n`).join('') + '<meta name="twitter:card" content="summary_large_image">\n';

  let data = '';
  if (!NOINDEX.includes(page)) {
    const graph = [organization(t, de)];
    if (page === 'index') {
      graph.push({ '@type': 'WebSite', '@id': SITE + '#website', url: SITE, name: 'MIONA Powders', alternateName: 'miona-powders.com', inLanguage: ['en', 'de'], publisher: ORG }, film(t));
    }
    if (page === 'company') graph.push(film(t));
    if (page === 'products') graph.push(products(t, de));
    if (page === 'news') {
      graph.push({
        '@type': 'ItemList',
        name: plain(t.news.title),
        itemListElement: NEWS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + articlePath(a, de), name: a[de ? 'de' : 'en'].title })),
      });
    }
    const article = {
      'copper-powder-lpbf': [t.lpbf, { about: { '@id': url('products', de) + '#fcpam' }, citation: 'https://doi.org/10.3390/jmmp9090320' }],
      'european-copper-powder': [t.know.europe, {}],
      'mechanical-vs-gas-atomised': [t.know.compare, {}],
    }[page];
    if (article) {
      graph.push({
        '@type': 'TechArticle',
        '@id': url(page, de) + '#article',
        url: url(page, de),
        headline: plain(article[0].title),
        abstract: plain(article[0].answer),
        image: asset('img/app-lpbf-1.jpg'),
        datePublished: '2026-12-23',
        inLanguage: de ? 'de' : 'en',
        author: ORG,
        publisher: ORG,
        ...article[1],
      });
    }
    const grade = {
      'mp-20-copper-powder': ['g20', 'product-fcp20.jpg'],
      'mp-bj-copper-powder': ['bj', 'product-fcpbj.jpg'],
      'mp-ebm-copper-powder': ['ebm', 'product-fcpebm.jpg'],
      'mp-si-copper-powder': ['si', 'product-fcpsi.jpg'],
      'mp-am-copper-powder': ['am', 'mp-am-powder.jpg', 'miona-powders-mp-am-cu-h-data-sheet.pdf'],
      'mp-pm-copper-powder': ['pm', 'mp-pm-sem.jpg', 'miona-powders-mp-pm-cu-data-sheet.pdf'],
    }[page];
    // Values still marked "to be confirmed" stay out of the structured data.
    if (grade) {
      const g = t.prod[grade[0]];
      graph.push({
        '@type': 'Product',
        '@id': url(page, de) + '#product',
        name: g.code + (de ? ' Kupferpulver' : ' copper powder'),
        url: url(page, de),
        image: asset('img/' + grade[1]),
        description: g.answer,
        material: de ? 'Kupfer' : 'Copper',
        brand: { '@type': 'Brand', name: 'MIONA Powders' },
        manufacturer: ORG,
        ...(grade[2] && { subjectOf: { '@type': 'DigitalDocument', name: t.prod.common.pdf, url: asset('pdf/' + grade[2]), encodingFormat: 'application/pdf', inLanguage: 'en' } }),
        additionalProperty: Object.values(g.tables).flatMap(({ cols, rows }) => rows.filter((r) => r[1] !== t.prod.common.check).flatMap((r) => cols.map((c, i) => ({
          '@type': 'PropertyValue', name: cols.length > 1 ? `${r[0]} (${c})` : r[0], value: r[i + 2], ...(r[1] !== '–' && { measurementTechnique: r[1] }),
        })))),
      });
    }
    if (article_) {
      const a = article_[de ? 'de' : 'en'];
      graph.push({
        '@type': article_.kind === 'news' ? 'NewsArticle' : 'TechArticle',
        '@id': pageUrl + '#article',
        url: pageUrl,
        headline: a.title,
        abstract: a.summary,
        articleSection: a.topic,
        image: SITE + article_.image.src,
        datePublished: article_.date,
        dateModified: article_.updated ?? article_.date,
        inLanguage: de ? 'de' : 'en',
        author: ORG,
        publisher: ORG,
        isPartOf: { '@type': 'WebPage', '@id': url(KINDS[article_.kind].hub, de), name: t.nav[KINDS[article_.kind].hub] },
        ...(article_.video && { video: {
          '@type': 'VideoObject',
          name: a.imageAlt,
          description: a.summary,
          thumbnailUrl: SITE + article_.image.src,
          contentUrl: SITE + article_.video[de ? 'de' : 'en'],
          uploadDate: article_.date + 'T12:00:00+01:00',
          duration: article_.video.duration,
          creator: { '@type': 'Organization', name: article_.video.creator },
        } }),
      });
    }
    if (page === 'copper-powder-faq') {
      graph.push({
        '@type': 'FAQPage',
        '@id': url(page, de) + '#faq',
        inLanguage: de ? 'de' : 'en',
        mainEntity: t.know.faq.groups.flatMap((g) => g[1]).map(([q, a]) => ({
          '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) },
        })),
      });
    }
    data = '<script type="application/ld+json">\n'
      + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c') + '\n</script>\n';
  }
  const re = /(<!-- seo:start[^>]*-->\n)[\s\S]*?(<!-- seo:end -->)/;
  if (!re.test(html)) problems.push(`${page}: seo:start / seo:end markers missing`);
  return html.replace(re, (_, a, b) => a + tags + data + b);
}

mkdirSync(ROOT + 'de', { recursive: true });
const output = {};
for (const page of PAGES) {
  const file = page + '.html';
  const english = readFileSync(ROOT + file, 'utf8');
  output[file] = listArticles(seoBlock(english, page, false), page, false);
  let html = translate(english, page);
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
  output['de/' + file] = listArticles(seoBlock(html, page, true), page, true);
}
for (const a of [...ARTICLES, ...NEWS]) {
  for (const de of [false, true]) {
    const file = articlePath(a, de);
    if (output[file]) problems.push(`${a.dir}: ${file} exists twice`);
    output[file] = articlePage(a, de, output[(de ? 'de/' : '') + KINDS[a.kind].hub + '.html']);
  }
}

// Someone who shortens an address to its folder lands on the overview.
for (const { en, de, hub } of Object.values(KINDS)) {
  for (const [dir, isDe] of [[en, false], ['de/' + de, true]]) {
    output[dir + 'index.html'] = `<!DOCTYPE html>\n<!-- Generated by tools/build-de.mjs. Do not edit. -->\n<html lang="${isDe ? 'de' : 'en'}">\n<meta charset="UTF-8">\n<title>Miona Powders</title>\n<meta name="robots" content="noindex">\n<link rel="canonical" href="${url(hub, isDe)}">\n<meta http-equiv="refresh" content="0; url=../${hub}.html">\n<a href="../${hub}.html">Miona Powders</a>\n</html>\n`;
  }
}

if (problems.length) {
  console.error('Nothing written:\n' + problems.join('\n'));
  process.exit(1);
}
for (const dir of Object.values(KINDS).flatMap((k) => [k.en, 'de/' + k.de])) {
  mkdirSync(ROOT + dir, { recursive: true });
  // Pages of deleted or renamed articles.
  for (const f of readdirSync(ROOT + dir)) {
    if (!output[dir + f] && readFileSync(ROOT + dir + f, 'utf8').includes('Generated by tools/build-de.mjs')) rmSync(ROOT + dir + f);
  }
}
for (const [file, content] of Object.entries(output)) writeFileSync(ROOT + file, content);

// lastmod: date of the last commit, or today if the page has changes.
const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { encoding: 'utf8' }).trim();
const today = new Date().toISOString().slice(0, 10);
const lastmod = (file) => (git('status', '--porcelain', '--', file) ? today : git('log', '-1', '--format=%cs', '--', file) || today);
let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
const entries = [
  ...PAGES.filter((p) => !NOINDEX.includes(p)).map((p) => [url(p, false), url(p, true), p + '.html']),
  ...[...ARTICLES, ...NEWS].map((a) => [SITE + articlePath(a, false), SITE + articlePath(a, true), a.dir]),
];
for (const [en, de, source] of entries) {
  const links = [['en', en], ['de', de], ['x-default', en]]
    .map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>\n`).join('');
  for (const u of [en, de]) {
    sitemap += `  <url>\n    <loc>${u}</loc>\n    <lastmod>${lastmod(source)}</lastmod>\n${links}  </url>\n`;
  }
}
writeFileSync(ROOT + 'sitemap.xml', sitemap + '</urlset>\n');
console.log('Written: ' + Object.keys(output).join(', ') + ', sitemap.xml');
