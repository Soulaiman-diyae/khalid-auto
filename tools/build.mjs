#!/usr/bin/env node
/* Khalid Auto: builds the site's pages from src/index.html (French source) and script.js (stock, words, settings).

   Run after any change to src/index.html, to the CARS list, the words (T) or the settings (CFG) in script.js:
       node tools/build.mjs
   No packages to install: plain Node 18 or later.

   It writes, with the same look as the source page:
     index.html                      home page in Arabic (the default for new visitors, as before)
     fr/index.html, en/index.html    home page in French and English
     voitures/<id>/index.html        one page per car in Arabic, and the same under fr/ and en/:
                                     the home page with that car's viewer open, its own title, description and photo
     confidentialite/, conditions/   the privacy policy and the terms (words in src/legal.mjs), in Arabic, and under fr/ and en/
     sitemap.xml, robots.txt
   Each page gets its title and description, a canonical link, links to its other languages (hreflang), share previews
   (Open Graph), structured data for Google (the dealership, the FAQ, the cars), and its text, stock grid, numbers,
   phone numbers and hours already written in, so search engines read them without running the script. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath, pathToFileURL} from 'node:url';

const SITE = 'https://khalidauto.com';
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['ar', 'fr', 'en'];                  /* Arabic first: it is the root and the x-default */
const LANG_DIR = {ar: '', fr: 'fr/', en: 'en/'};
const OG_LOCALE = {ar: 'ar_MA', fr: 'fr_MA', en: 'en_US'};

const LEGAL_SRC = await import(pathToFileURL(path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'src/legal.mjs')).href);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const write = (f, s) => {const p = path.join(DIR, f); fs.mkdirSync(path.dirname(p), {recursive: true}); fs.writeFileSync(p, s)};

/* ---------- the data and the HTML builders, taken from script.js itself ---------- */
const SCRIPT = read('script.js');
const START = SCRIPT.indexOf("'use strict';") + "'use strict';".length;
const END = SCRIPT.indexOf('/* ---------- end of the part tools/build.mjs runs');
if (START < 20 || END < 0) throw new Error('script.js: the marker line "end of the part tools/build.mjs runs" is missing');
const PURE = SCRIPT.slice(START, END);
/* one copy of script.js's pure part per folder depth, since image paths start with the way back to the root */
const kits = {};
function kit(root) {
  if (kits[root]) return kits[root];
  const ctx = vm.createContext({document: {documentElement: {dataset: {root}, lang: 'fr', hasAttribute: () => false}}});
  return kits[root] = vm.runInContext(PURE + `
;({CFG,CARS,byId,T,FR,esc,num,priceTxt,kmTxt,tel,intl,img,card,galHTML,dInfoHTML,carUrl,homeUrl,typo,carsAr,
  setLang:l=>{lang=l},t})`, ctx, {filename: 'script.js'});
}

/* ---------- the source page ---------- */
const SRC = read('src/index.html');
const decode = s => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ({amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' '})[e]);
const RX_TEXT = /<([a-z0-9]+)\b([^>]*?\sdata-i18n="([^"]+)"[^>]*)>([^<]*)<\/\1>/g;
const RX_HTML = /<([a-z0-9]+)\b([^>]*?\sdata-i18n-html="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g;
const RX_ATTR = {ph: 'placeholder', aria: 'aria-label', alt: 'alt'};
const getAttr = (tag, a) => {const m = tag.match(new RegExp(`\\s${a}="([^"]*)"`)); return m ? m[1] : null};
const setAttr = (tag, a, v) => new RegExp(`\\s${a}="[^"]*"`).test(tag)
  ? tag.replace(new RegExp(`\\s${a}="[^"]*"`), ` ${a}="${v}"`)
  : tag.replace(/\s*\/?>$/, m => ` ${a}="${v}"${m}`);

/* the French words written in the source page (script.js reads the same ones from the page) */
const FR_PAGE = {};
for (const m of SRC.matchAll(RX_TEXT)) FR_PAGE[m[3]] ??= decode(m[4].trim());
for (const m of SRC.matchAll(RX_HTML)) FR_PAGE[m[3]] ??= m[4].trim();
for (const tag of SRC.match(/<[a-z][^>]*>/g)) for (const [k, a] of Object.entries(RX_ATTR)) {
  const key = getAttr(tag, `data-i18n-${k}`); if (key && getAttr(tag, a) != null) FR_PAGE[key] ??= decode(getAttr(tag, a));
}
const countKeys = SRC.match(/\sdata-i18n="/g).length, foundKeys = [...SRC.matchAll(RX_TEXT)].length;
if (countKeys !== foundKeys) throw new Error(`src/index.html: ${countKeys - foundKeys} data-i18n element(s) hold other tags; they must hold text only`);

/* ---------- one page ---------- */
const abs = p => SITE + '/' + p.replace(/^\.?\//, '');
const homePath = l => LANG_DIR[l];
const carPath = (l, c) => `${LANG_DIR[l]}voitures/${c.id}/`;
const json = o => JSON.stringify(o, null, 1).replace(/</g, '\\u003c');

function build({l, car}) {
  const pagePath = car ? carPath(l, car) : homePath(l);
  const root = '../'.repeat(pagePath.split('/').filter(Boolean).length);
  const k = kit(root); k.setLang(l); Object.assign(k.FR, FR_PAGE);
  const {t, esc, num, CFG, CARS} = k;
  const val = key => t(key);
  let h = SRC;

  /* words */
  h = h.replace(RX_TEXT, (m, tag, attrs, key) => `<${tag}${attrs}>${esc(k.typo(val(key)))}</${tag}>`);
  h = h.replace(RX_HTML, (m, tag, attrs, key) => `<${tag}${attrs}>${k.typo(val(key))}</${tag}>`);
  h = h.replace(/<[a-z][^>]*>/g, tag => {
    for (const [kk, a] of Object.entries(RX_ATTR)) {const key = getAttr(tag, `data-i18n-${kk}`); if (key) tag = setAttr(tag, a, esc(val(key)))}
    const b = getAttr(tag, 'data-lang'); if (b && /<button/.test(tag)) tag = setAttr(tag, 'aria-pressed', String(b === l));
    return tag;
  });

  /* what script.js fills in on load, written in beforehand (the script then writes the same thing again) */
  const priced = CARS.filter(c => c.price), hero = k.byId['range-rover-sport-2014'];
  const phones = CFG.phones.map(p => `<a href="${k.tel(p)}">${p}</a>`).join('');
  const hours = CFG.hours[l] || CFG.hours.fr || '';
  const fill = (re, inner) => {if (!re.test(h)) throw new Error('src/index.html: cannot find ' + re); h = h.replace(re, (m, a, b) => a + inner + b)};
  fill(/(<span id="heroCount">)[^<]*(<\/span>)/, esc(t('count')(CARS.length)));
  fill(/(<b id="bCount">)[^<]*(<\/b>)/, String(CARS.length));
  fill(/(<b id="bFrom">)[^<]*(<\/b>)/, num(Math.min(...priced.map(c => c.price))));
  fill(/(<b id="bMakes">)[^<]*(<\/b>)/, String(new Set(CARS.map(c => c.make)).size));
  if (hero) {
    fill(/(<span class="tag-name" id="heroTagName">)[^<]*(<\/span>)/, esc(hero.model));
    fill(/(<span class="tag-meta" id="heroTagMeta">)[^<]*(<\/span>)/, esc(t('heroMeta')(hero.year, k.kmTxt(hero))));
    fill(/(<span class="tag-price" id="heroTagPrice">)[^<]*(<\/span>)/, esc(k.priceTxt(hero)));
  }
  fill(/(<p class="count" id="count" role="status">)(<\/p>)/, esc(t('results')(CARS.length, CARS.length)));
  fill(/(<div class="grid" id="grid">)(<\/div>)/, CARS.map(k.card).join(''));
  fill(/(<dd id="phones">)(<\/dd>)/, phones);
  fill(/(<div id="footPhones">)(<\/div>)/, phones);
  fill(/(<dd id="hours">)(<\/dd>)/, esc(hours));
  fill(/(<p id="footHours">)(<\/p>)/, esc(hours));
  fill(/(<span id="year">)(<\/span>)/, String(new Date().getFullYear()));
  for (const [id, p] of [['badrTel', CFG.badr], ['khalidTel', CFG.khalid]])
    h = h.replace(`<a class="team-tel" id="${id}"></a>`, `<a class="team-tel" id="${id}" href="${k.tel(p)}">${p}</a>`);
  const addr = CFG.address && typeof CFG.address === 'object' ? CFG.address[l] || CFG.address.fr : CFG.address;
  if (addr) fill(/(<dd id="addr">)(<\/dd>)/, esc(addr));
  if (CFG.mapsUrl) h = h.replace('<a class="btn btn-or" id="mapsBtn"', `<a class="btn btn-or" id="mapsBtn" href="${esc(CFG.mapsUrl)}"`).replace('<a id="footMaps"', `<a id="footMaps" href="${esc(CFG.mapsUrl)}"`);
  else h = h.replace('<a id="footMaps"', '<a id="footMaps" hidden');
  const ig = `https://www.instagram.com/${CFG.ig}/`;
  h = h.replace('<a class="btn btn-or" id="igBtn"', `<a class="btn btn-or" id="igBtn" href="${ig}"`).replace('<a id="footIg"', `<a id="footIg" href="${ig}"`);
  if (car) {
    fill(/(<div class="gal-track" id="galTrack" tabindex="0">)(<\/div>)/, k.galHTML(car));
    fill(/(<div class="dinfo" id="dInfo">)(<\/div>)/, k.dInfoHTML(car, false));
  }

  /* paths back to the root, and the page's language */
  h = h.replace(/\s(src|href)="(assets\/|styles\.css|script\.js)/g, ` $1="${root}$2`);
  h = h.replace(/\shref="(confidentialite|conditions)\/"/g, (m, p) => ` href="${root}${LANG_DIR[l]}${p}/"`);
  h = h.replace('<html lang="fr" dir="ltr">',
    `<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" data-page="${car ? 'car' : 'home'}" data-root="${root}"${car ? ` data-car="${car.id}"` : ''}${!car && l === 'ar' ? ' data-default' : ''}>`);
  h = h.replace(/<!-- Source page[^>]*-->/, '<!-- Built by tools/build.mjs from src/index.html and script.js: edit those, then run  node tools/build.mjs  (changes made here are lost) -->');

  /* head */
  h = h.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head({l, car, k, pagePath}));
  if (l !== 'fr') h = h.replace('</head>', `<script type="application/json" id="ka-fr">${json(FR_PAGE)}</script>\n</head>`);
  return {pagePath, html: h};
}

/* ---------- the head: title, description, links, previews, structured data ---------- */
const S = {
  fr: {home: c => `Khalid Auto · Voitures d'occasion à ${c} : vente, achat, reprise`,
       desc: (n, min, makes, hrs, ph, k, c) => `${n} voitures d'occasion à ${c}, à partir de ${min} DH : ${makes}. Prix affichés, reprise et dépôt-vente. Ouvert ${hrs.charAt(0).toLowerCase() + hrs.slice(1)}. WhatsApp ${ph}.`,
       carT: (n, p, c) => `${n} d'occasion à ${c} · ${p} | Khalid Auto`,
       carD: (n, specs, p, c) => `${n} : ${specs}. ${p}. À voir au showroom Khalid Auto à ${c} ; nous répondons sur WhatsApp le jour même.`,
       price: p => p ? `Prix : ${p}` : 'Prix sur demande', home2: 'Accueil', stock: 'Stock'},
  ar: {home: c => `خالد أوطو · سيارات مستعملة في ${c}: بيع، شراء، استبدال`,
       desc: (n, min, makes, hrs, ph, k, c) => `${k.carsAr(n)} مستعملة في ${c} ابتداءً من ${min} درهم: ${makes}. أثمنة معروضة، استبدال وإيداع للبيع. مفتوح ${hrs}. واتساب ${ph}.`,
       carT: (n, p, c) => `${n} مستعملة في ${c} · ${p} | خالد أوطو`,
       carD: (n, specs, p, c) => `${n}: ${specs}. ${p}. متوفرة في معرض خالد أوطو في ${c}، ونرد عبر واتساب في نفس اليوم.`,
       price: p => p ? `الثمن: ${p}` : 'الثمن عند الطلب', home2: 'الرئيسية', stock: 'المخزون'},
  en: {home: c => `Khalid Auto · Used cars in ${c}: sale, purchase, trade-in`,
       desc: (n, min, makes, hrs, ph, k, c) => `${n} used cars in ${c} from ${min} DH: ${makes}. Prices shown, trade-ins and consignment. Open ${hrs}. WhatsApp ${ph}.`,
       carT: (n, p, c) => `Used ${n} in ${c} · ${p} | Khalid Auto`,
       carD: (n, specs, p, c) => `${n}: ${specs}. ${p}. At the Khalid Auto showroom in ${c}; we reply on WhatsApp the same day.`,
       price: p => p ? `Price: ${p}` : 'Price on request', home2: 'Home', stock: 'Stock'}
};
const fullName = c => `${c.make} ${c.model}${c.trim ? ' ' + c.trim : ''} ${c.year}`;

function dealer(k) {
  const {CFG, CARS, num} = k, prices = CARS.filter(c => c.price).map(c => c.price);
  return {
    '@type': 'AutoDealer', '@id': SITE + '/#dealer', name: 'Khalid Auto', alternateName: 'خالد أوطو', url: SITE + '/',
    logo: abs('assets/brand/khalid-auto-logo.webp'), image: [abs('assets/showroom-khalid-auto.webp'), abs('assets/brand/og-khalid-auto.jpg')],
    telephone: '+' + k.intl(CFG.phones[0]),
    contactPoint: CFG.phones.map(p => ({'@type': 'ContactPoint', telephone: '+' + k.intl(p), contactType: 'sales', availableLanguage: ['ar', 'fr', 'en']})),
    address: {'@type': 'PostalAddress', ...(typeof CFG.address === 'string' && CFG.address ? {streetAddress: CFG.address} : {}),
      ...(CFG.city ? {addressLocality: CFG.city.fr} : {}), ...(CFG.postalCode ? {postalCode: CFG.postalCode} : {}), addressCountry: 'MA'},
    ...(CFG.geo ? {geo: {'@type': 'GeoCoordinates', latitude: CFG.geo.lat, longitude: CFG.geo.lng}} : {}),
    ...(CFG.mapsUrl ? {hasMap: CFG.mapsUrl} : {}),
    ...(CFG.openingHours ? {openingHoursSpecification: [{'@type': 'OpeningHoursSpecification', dayOfWeek: CFG.openingHours.days, opens: CFG.openingHours.opens, closes: CFG.openingHours.closes}]} : {}),
    priceRange: `${num(Math.min(...prices))} – ${num(Math.max(...prices))} MAD`,
    areaServed: CFG.city ? [{'@type': 'City', name: CFG.city.fr}, {'@type': 'Country', name: 'Morocco'}] : {'@type': 'Country', name: 'Morocco'},
    sameAs: [`https://www.instagram.com/${CFG.ig}/`]
  };
}

function carLD(k, l, c) {
  const {t} = k, photos = c.photos.map(n => abs(`assets/cars/${c.id}-${n}.webp`));
  return {
    '@type': 'Car', '@id': abs(carPath(l, c)) + '#car', name: fullName(c), url: abs(carPath(l, c)),
    brand: {'@type': 'Brand', name: c.make}, model: c.model + (c.trim ? ' ' + c.trim : ''), vehicleModelDate: String(c.year),
    itemCondition: 'https://schema.org/UsedCondition',
    ...(photos.length ? {image: photos} : {}),
    ...(c.km != null ? {mileageFromOdometer: {'@type': 'QuantitativeValue', value: c.km, unitCode: 'KMT'}} : {}),
    ...(c.fuel ? {fuelType: t('fuel')[c.fuel]} : {}),
    ...(c.gear ? {vehicleTransmission: t('gear')[c.gear]} : {}),
    ...(c.color ? {color: t('color')[c.color]} : {}),
    ...(c.hp ? {vehicleEngine: {'@type': 'EngineSpecification', enginePower: {'@type': 'QuantitativeValue', value: c.hp, unitCode: 'BHP'}}} : {}),
    ...(c.price ? {offers: {'@type': 'Offer', price: c.price, priceCurrency: 'MAD', availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/UsedCondition', url: abs(carPath(l, c)), seller: {'@id': SITE + '/#dealer'}}} : {})
  };
}

function head({l, car, k, pagePath}) {
  const {t, esc, num, CFG, CARS} = k, s = S[l];
  const priced = CARS.filter(c => c.price);
  const makes = Object.entries(CARS.reduce((a, c) => (a[c.make] = (a[c.make] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const url = abs(pagePath), city = (CFG.city && (CFG.city[l] || CFG.city.fr)) || (l === 'ar' ? 'المغرب' : l === 'en' ? 'Morocco' : 'au Maroc');
  let title, desc, image, graph;
  if (car) {
    const specs = [k.kmTxt(car), car.fuel && t('fuel')[car.fuel], car.gear && t('gear')[car.gear], car.cv && `${car.cv} ${t('cvU')}`].filter(Boolean).join(', ');
    const p = car.price ? `${num(car.price)} ${t('dh')}` : '';
    title = s.carT(fullName(car), p || t('ask'), city);
    desc = s.carD(fullName(car), specs, s.price(p), city);
    image = car.photos.length ? abs(`assets/cars/${car.id}-${car.photos[0]}.webp`) : abs('assets/brand/og-khalid-auto.jpg');
    graph = [dealer(k), carLD(k, l, car), {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: s.home2, item: abs(homePath(l))},
      {'@type': 'ListItem', position: 2, name: s.stock, item: abs(homePath(l)) + '#stock'},
      {'@type': 'ListItem', position: 3, name: fullName(car)}]}];
  } else {
    title = s.home(city);
    desc = s.desc(CARS.length, num(Math.min(...priced.map(c => c.price))), makes.slice(0, 5).join(', '), CFG.hours[l] || CFG.hours.fr, CFG.phones[0], k, city);
    image = abs('assets/brand/og-khalid-auto.jpg');
    const faq = [1, 2, 3, 4, 5, 6].map(i => ({'@type': 'Question', name: decode(t(`faq.${i}q`)), acceptedAnswer: {'@type': 'Answer', text: decode(t(`faq.${i}a`))}}));
    graph = [dealer(k),
      {'@type': 'WebSite', '@id': SITE + '/#site', name: 'Khalid Auto', url: SITE + '/', inLanguage: LANGS, publisher: {'@id': SITE + '/#dealer'}},
      {'@type': 'FAQPage', '@id': url + '#faq', inLanguage: l, mainEntity: faq},
      {'@type': 'ItemList', '@id': url + '#stock', name: t('stock.title'), numberOfItems: CARS.length,
        itemListElement: CARS.map((c, i) => ({'@type': 'ListItem', position: i + 1, url: abs(carPath(l, c)), name: fullName(c)}))}];
  }
  const alt = LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${abs(car ? carPath(x, car) : homePath(x))}" />`).join('\n')
    + `\n<link rel="alternate" hreflang="x-default" href="${abs(car ? carPath('ar', car) : homePath('ar'))}" />`;
  const a = s => esc(s);
  return `<title>${a(title)}</title>
<meta name="description" content="${a(desc)}" />
<link rel="canonical" href="${url}" />
${alt}
<meta property="og:site_name" content="Khalid Auto" />
<meta property="og:type" content="${car ? 'product' : 'website'}" />
<meta property="og:locale" content="${OG_LOCALE[l]}" />
${LANGS.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${OG_LOCALE[x]}" />`).join('\n')}
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${a(title)}" />
<meta property="og:description" content="${a(desc)}" />
<meta property="og:image" content="${image}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${a(title)}" />
<meta name="twitter:description" content="${a(desc)}" />
<meta name="twitter:image" content="${image}" />
<script type="application/ld+json">${json({'@context': 'https://schema.org', '@graph': graph})}</script>`;
}

/* ---------- the privacy policy and the terms: one plain page each, per language ---------- */
const legalPath = (l, doc) => `${LANG_DIR[l]}${LEGAL_SRC.SLUG[doc]}/`;
function legalPage(l, doc) {
  const {LEGAL, UI, UPDATED} = LEGAL_SRC, d = LEGAL[l][doc], other = doc === 'privacy' ? 'terms' : 'privacy', ui = UI[l];
  const pagePath = legalPath(l, doc), root = '../'.repeat(pagePath.split('/').filter(Boolean).length);
  const k = kit(root); k.setLang(l);
  const {esc, CFG} = k;
  const num = p => `<bdi dir="ltr">${esc(p)}</bdi>`;     /* phone numbers keep their order inside Arabic text */
  const addr = (CFG.address && typeof CFG.address === 'object' ? CFG.address[l] || CFG.address.fr : CFG.address) || (CFG.city && CFG.city[l]) || '';
  const hours = CFG.hours[l] || CFG.hours.fr || '';
  const html = d.html({ph0: num(CFG.phones[0]), ph1: num(CFG.phones[1] || CFG.phones[0]), addr: esc(addr),
    hoursLow: esc(l === 'fr' ? hours.charAt(0).toLowerCase() + hours.slice(1) : hours)});
  const home = root + LANG_DIR[l];
  const to = (x, dd) => root + legalPath(x, dd);
  const names = {fr: 'FR', ar: 'عربي', en: 'EN'};
  const langs = ['fr', 'ar', 'en'].map(x => `<a href="${to(x, doc)}" lang="${x}" hreflang="${x}"${x === l ? ' aria-current="page"' : ''}>${names[x]}</a>`).join('');
  const links = ['privacy', 'terms'].map(x => `<a href="${to(l, x)}"${x === doc ? ' aria-current="page"' : ''}>${esc(LEGAL[l][x].title)}</a>`).join('');
  const icon = SRC.match(/<link rel="icon"[\s\S]*?<link rel="apple-touch-icon"[^>]*>/)[0].replace(/href="assets\//g, `href="${root}assets/`), fonts = SRC.match(/<link rel="preconnect"[\s\S]*?display=swap" rel="stylesheet" \/>/)[0];
  const title = `${d.title} · ${l === 'ar' ? 'خالد أوطو' : 'Khalid Auto'}`;
  const alt = LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${abs(legalPath(x, doc))}" />`).join('\n')
    + `\n<link rel="alternate" hreflang="x-default" href="${abs(legalPath('ar', doc))}" />`;
  const page = `<!doctype html>
<!-- Built by tools/build.mjs from src/legal.mjs and script.js (CFG): edit those, then run  node tools/build.mjs  (changes made here are lost) -->
<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" data-page="legal">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(d.desc)}" />
<link rel="canonical" href="${abs(pagePath)}" />
${alt}
<meta property="og:site_name" content="Khalid Auto" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="${OG_LOCALE[l]}" />
<meta property="og:url" content="${abs(pagePath)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(d.desc)}" />
<meta property="og:image" content="${abs('assets/brand/og-khalid-auto.jpg')}" />
<meta name="theme-color" content="#272727" />
${icon}
${fonts}
<link rel="stylesheet" href="${root}styles.css" />
</head>
<body class="legal-body">
<header class="nav legal-nav">
  <div class="nav-in">
    <a class="brand" href="${home}" aria-label="Khalid Auto"><img src="${root}assets/brand/khalid-auto-logo.webp" width="900" height="606" alt="Khalid Auto" /></a>
    <div class="nav-end"><nav class="lang" aria-label="${esc(ui.lang)}">${langs}</nav></div>
  </div>
</header>
<main class="wrap legal">
  <a class="legal-back" href="${home}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>${esc(ui.back)}</a>
  <h1 class="legal-title">${esc(d.title)}</h1>
  <p class="legal-date">${esc(ui.updated)} ${esc(UPDATED[l])}</p>
  <div class="legal-text">${k.typo(html.trim())}</div>
  <p class="legal-also">${esc(ui.also)} <a href="${to(l, other)}">${esc(LEGAL[l][other].title)}</a></p>
</main>
<footer class="foot legal-foot">
  <div class="wrap foot-bar"><span>© ${new Date().getFullYear()} Khalid Auto</span><span class="foot-legal">${links}</span></div>
</footer>
</body>
</html>
`;
  return {pagePath, html: page};
}

/* ---------- write everything ---------- */
const {CARS} = kit('');
for (const l of LANGS) fs.rmSync(path.join(DIR, LANG_DIR[l], 'voitures'), {recursive: true, force: true});   /* cars sold since the last build */
const pages = [];
for (const l of LANGS) {
  pages.push(build({l}));
  for (const c of CARS) pages.push(build({l, car: c}));
}
for (const l of LANGS) for (const doc of ['privacy', 'terms']) pages.push(legalPage(l, doc));
for (const p of pages) write(p.pagePath + 'index.html', p.html);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${LANGS.flatMap(l => [null, ...CARS].map(c => {
  const loc = x => abs(c ? carPath(x, c) : homePath(x));
  return `  <url>
    <loc>${loc(l)}</loc>
${LANGS.map(x => `    <xhtml:link rel="alternate" hreflang="${x}" href="${loc(x)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('ar')}"/>
${c ? c.photos.map(n => `    <image:image><image:loc>${abs(`assets/cars/${c.id}-${n}.webp`)}</image:loc></image:image>`).join('\n') + '\n' : ''}  </url>`;
})).join('\n')}
${LANGS.flatMap(l => ['privacy', 'terms'].map(doc => `  <url>
    <loc>${abs(legalPath(l, doc))}</loc>
${LANGS.map(x => `    <xhtml:link rel="alternate" hreflang="${x}" href="${abs(legalPath(x, doc))}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(legalPath('ar', doc))}"/>
  </url>`)).join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages (${LANGS.length} languages × ${CARS.length + 1}, and the privacy policy and terms in each language), sitemap.xml and robots.txt.`);
