const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.join(__dirname, '..');
const skip = new Set(['.git', 'node_modules', 'tests']);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(root);
const html = files.filter((f) => f.endsWith('.html'));
const textOf = (file) => fs.readFileSync(file, 'utf8');

function joined(parts) { return parts.join(''); }
const banned = [
  new RegExp(joined(['AB', 'TA']), 'i'),
  new RegExp(joined(['Je', 't2']), 'i'),
  new RegExp(joined(['easy', 'Jet']), 'i'),
  new RegExp(joined(['Hotel', 'beds']), 'i'),
  new RegExp(joined(['Beds', 'online']), 'i'),
  new RegExp(joined(['Avi', 'ate']), 'i'),
  new RegExp(joined(['BT', 'res']), 'i'),
  /guaranteed/i,
  /unbeatable/i,
  /best price/i,
  /Trusted by/i,
  /buy now pay later/i,
  /buy-now-pay-later/i,
  /\bAPR\b/,
  /\bloan\b/i,
  new RegExp('\\b' + joined(['Ay', 'at']) + '\\b')
];

for (const file of files) {
  if (file.endsWith('.woff2') || file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.webp') || file.endsWith('.avif')) continue;
  const text = textOf(file);
  for (const rule of banned) {
    const publicText = path.relative(root, file) === 'js/website-packages.js'
      ? text.replace(/^  const excluded = .*$/m, '') : text;
    assert.ok(!rule.test(publicText), `${path.relative(root, file)} matched ${rule}`);
  }
  assert.ok(!text.includes("href='#'") && !text.includes('href="#"'), `${file} has href=#`);
  assert.ok(!/open WhatsApp with your message so you can send it/i.test(text), `${path.relative(root, file)} still says the form opens WhatsApp with the message`);
}

// Booking Terms carry the approved protection line (the homepage line plus "and confirmation").
// It is the only place in page HTML where PTS, its member number or ATOL may appear.
const termsPtsLine = 'Trip N Travel is a member of Protected Trust Services (member 6393). Flight-inclusive packages are ATOL-protected by the tour operator named on your quote and confirmation.';
for (const file of html) {
  const base = path.basename(file);
  const text = base === 'terms.html' ? textOf(file).replace(termsPtsLine, '') : textOf(file);
  const publicCopy = text.replace(/(?:https:\/\/tripntravel\.co\.uk)?\/atol\.html/g, '');
  assert.ok(!/\b(?:ATOL|ABTA)\b/i.test(publicCopy), `${file} mentions financial accreditation`);
  const advisorPtsPages = new Set(['privacy.html', 'cookies.html', 'complaints.html']);
  if (!advisorPtsPages.has(base)) {
    assert.ok(!/\bPTS\b/.test(text) && !/Protected Trust Services/i.test(text), `${file} mentions PTS`);
  }
  assert.ok(!text.includes('6393'), `${file} has the PTS number`);
  assert.ok(!text.includes('G-T3VGVEDZ7V'), `${file} loads the GA id`);
  assert.ok(!text.includes('googletagmanager.com'), `${file} has a GA script`);
  assert.ok(text.includes('<h1'), `${file} needs an h1`);
  assert.strictEqual((text.match(/<h1/g) || []).length, 1, `${file} should have one h1`);
}

const config = textOf(path.join(root, 'js/config.js'));
assert.ok(config.includes('showPtsLine: true'));
assert.ok(config.includes('hubspotEnabled: true'));
assert.ok(config.includes("privacyUrl: '/privacy.html'"), 'the enquiry privacy link is root-relative so it works on nested 404 paths');
assert.ok(config.includes('legalPagesFinal: true'));
assert.ok(config.includes('privacyLineFinal: true'));
assert.ok(config.includes("leadEndpoint: 'https://tntsalesai.netlify.app/.netlify/functions/website-lead'"));
assert.ok(!config.includes('hubspotPortalId'), 'HubSpot portal id should be gone from the website route');
assert.ok(!config.includes('hubspotFormId'), 'HubSpot form id should be gone from the website route');
assert.ok(!config.includes('hsforms.com'), 'config must not name the HubSpot Forms API');
assert.ok(config.includes('extraDestinations: []'));
assert.ok(config.includes("ga4Id: 'G-T3VGVEDZ7V'"));
assert.ok(config.includes('priceMaxAgeDays: 7'));

const deals = JSON.parse(textOf(path.join(root, 'data/deals.json')));
assert.ok(deals.every((d) => d.placeholder === true));
const reviews = JSON.parse(textOf(path.join(root, 'data/reviews.json')));
assert.deepStrictEqual(reviews, []);

for (const file of html) {
  if (path.basename(file) === 'inquiry.html') continue;
  const text = textOf(file);
  assert.ok(text.includes('js/config.js'), `${file} should load config`);
  assert.ok(text.includes('<title>'), `${file} needs a title`);
  assert.ok(text.includes('name="description"'), `${file} needs a description`);
  assert.ok(text.includes('rel="canonical"'), `${file} needs a canonical`);
}

const inquiry = textOf(path.join(root, 'inquiry.html'));
assert.ok(inquiry.includes('http-equiv="refresh"'));
assert.ok(inquiry.includes('enquiry.html'));
assert.ok(inquiry.includes('rel="canonical" href="https://tripntravel.co.uk/enquiry.html"'));

for (const name of ['privacy.html', 'cookies.html', 'terms.html', 'complaints.html']) {
  const text = textOf(path.join(root, name));
  assert.ok(!text.includes('DRAFT \u2014 requires review before publishing'), name + ' still shows the draft banner');
  const titles = [
    ...text.matchAll(/<title>([^<]*)<\/title>/g),
    ...text.matchAll(/<meta property="og:title" content="([^"]*)"/g),
    ...text.matchAll(/<meta name="twitter:title" content="([^"]*)"/g)
  ].map((match) => match[1]);
  assert.strictEqual(titles.length, 3, name + ' should have a title, og:title and twitter:title');
  for (const title of titles) {
    assert.ok(!/\(draft\)/i.test(title), name + ' title still says (draft): ' + title);
  }
}

const termsHtml = textOf(path.join(root, 'terms.html'));
assert.ok(termsHtml.includes('<title>Booking Terms | Trip N Travel</title>'), 'terms title must be Booking Terms | Trip N Travel');
assert.ok(!termsHtml.includes('{{'), 'terms.html must contain no {{');
assert.ok(!termsHtml.includes('draft'), 'terms.html must contain no draft');
assert.ok(!termsHtml.includes('This is a draft for review'), 'the draft review sentence must be gone');
assert.ok(termsHtml.includes('<h1>Booking terms</h1>'), 'terms h1 must stay Booking terms');
const termsHeadings = [
  ['We act as an agent', '<h2>We act as an agent</h2>'],
  ['Before you pay', '<h2>Before you pay</h2>'],
  ['Payments', '<h2>Payments</h2>'],
  ['Instalments', '<h2>Instalments</h2>'],
  ['Financial protection', '<h2>Financial protection</h2>'],
  ['Changes and cancellations', '<h2>Changes and cancellations</h2>'],
  ['Complaints', '<h2 id="complaints">Complaints</h2>'],
  ['Law', '<h2>Law</h2>']
];
for (const [heading, tag] of termsHeadings) {
  assert.ok(termsHtml.includes(tag), 'terms.html missing heading ' + heading);
}
const termsCopy = [
  "Trip N Travel, a name used by TRIPNTRAVEL PRIVATE LTD (company no. 16525641, 36 Scotts Road, Bromley BR1 3QD), arranges holidays as an agent. The organiser's booking conditions apply to your holiday, flights and accommodation, and your contract for the travel services is with the organiser once a booking is made. We send you the organiser's booking conditions with your quote.",
  'We need the passenger details the organiser asks for before payment is taken. Please check that names match passports exactly.',
  'You pay only through the secure payment link we send you. We never ask you to pay any other way. Your quote shows the total price and when each payment is due.',
  "If you pay by instalments, each payment is a payment towards the holiday price, made before you travel. Your quote sets out the dates and amounts. There is no interest or fee for using an instalment plan, and the final payment is always due before the organiser's balance date.",
  termsPtsLine,
  'Details of the financial protection that applies to your booking are given with your confirmation.',
  "Changes and cancellations follow the organiser's conditions. Any fee the organiser charges, and any fee we charge, will be set out in your quote before you pay.",
  'See <a href="/complaints.html">our Complaints page</a>. Complaints about the holiday itself are for the organiser, and the organiser\'s own alternative dispute resolution arrangements apply where the organiser is required to offer them. Trip N Travel is not part of an alternative dispute resolution scheme for complaints about our own service.',
  'These terms are governed by the law of England and Wales. If you live in Scotland or Northern Ireland you may also bring proceedings in your local courts.'
];
for (const paragraph of termsCopy) {
  assert.ok(termsHtml.includes(paragraph), 'terms.html is missing approved wording');
}
const termsMain = termsHtml.slice(termsHtml.indexOf('<main'), termsHtml.indexOf('</main>'));
assert.ok(!termsMain.includes('data-company'), 'terms main must not carry data-company');
assert.ok(!termsMain.includes('data-payment-note'), 'terms main must not carry data-payment-note');
assert.ok(!termsMain.includes('data-instalment'), 'terms main must not carry data-instalment');
assert.ok(!termsHtml.includes('data-payment-note'), 'terms.html must not carry data-payment-note');
assert.ok(!termsHtml.includes('data-instalment'), 'terms.html must not carry data-instalment');
assert.ok(termsHtml.includes('data-crumbs'), 'terms breadcrumb must keep data-crumbs');
assert.ok(termsHtml.slice(termsHtml.indexOf('<footer')).includes('data-company'), 'terms footer must keep the company line');
assert.ok(!/\bprotected\b/i.test(termsHtml.replace(termsPtsLine, '')), 'terms.html says protected only in the approved PTS and ATOL line');
assert.strictEqual(termsHtml.split(termsPtsLine).length, 2, 'terms.html carries the approved protection line once');
const configPtsLine = 'Trip N Travel is a member of Protected Trust Services (member 6393). Flight-inclusive packages are ATOL-protected by the tour operator named on your quote.';
assert.ok(config.includes("ptsLine: '" + configPtsLine + "'"), 'the homepage line in config is unchanged');
assert.strictEqual(termsPtsLine, configPtsLine.replace('your quote.', 'your quote and confirmation.'), 'terms line matches the homepage line plus "and confirmation"');
assert.ok(!/alternative dispute resolution provider|ADR provider|ProtectedTrust ADR/i.test(termsHtml + textOf(path.join(root, 'complaints.html'))), 'no ADR provider is named');
assert.ok(!/trust-account/i.test(termsHtml), 'terms.html must not say trust-account');
assert.ok(!fs.existsSync(path.join(root, 'protection.html')), 'protection.html must not be published');

assert.ok(config.includes('showPlaceholderBlocks: false'));
assert.ok(config.includes('showFounderBio: false'));
assert.ok(config.includes('showAiDisclosure: true'));
assert.ok(config.includes("Sophie is our AI travel assistant on WhatsApp"));
assert.ok(config.includes('showContactHours: true'));
assert.ok(textOf(path.join(root, 'topDeals.html')).includes('data-cms-packages'));
const siteJs = textOf(path.join(root, 'js/site.js'));
assert.ok(textOf(path.join(root, 'netlify.toml')).includes('from = "/topdeals"'));

assert.ok(config.includes('instalmentTermsConfirmed: false'));
assert.ok(config.includes("askForQuote: 'Ask for a current quote'"));
assert.ok(config.includes("instalmentPublicLine: 'Spread the cost with a deposit and instalments'"));
assert.ok(!config.includes('standardDepositLabel'), 'the unused deposit label should be gone');
assert.ok(!config.includes('balanceDueWeeksLabel'), 'the unused balance-due label should be gone');
assert.ok(!config.includes('balanceDueWeeksDefault'), 'the unused balance-due weeks key should be gone');
assert.ok(!config.includes('instalmentVerify'), 'the unused instalment verify key should be gone');

const indexHtml = textOf(path.join(root, 'index.html'));
assert.ok(!indexHtml.includes('{{'), 'index.html must contain no {{');
assert.ok(!indexHtml.includes('calculator.js'), 'index.html must not load the instalment calculator');
assert.ok(!indexHtml.includes('id="calculator"'), 'index.html must not keep the calculator section');
assert.ok(!indexHtml.includes('cost-form'), 'index.html must not contain the instalment calculator form');
assert.ok(!indexHtml.includes('Show the illustration'), 'index.html must not contain the calculator button');
assert.ok(!indexHtml.includes('Balance due weeks'), 'index.html must not contain the balance-due line');
assert.ok(!indexHtml.includes('cost-result'), 'index.html must not contain the calculator result');
assert.ok(!indexHtml.includes('data-form="guide"'), 'index.html must not contain the guide form');
assert.ok(!indexHtml.includes('guide-name') && !indexHtml.includes('Request the guide') && !indexHtml.includes('Turkey on a Budget'), 'index.html must not collect guide details');
assert.ok(!/#guide\b/.test(indexHtml), 'index.html must not link to a guide anchor');
assert.ok(indexHtml.includes('<h3>We reply on WhatsApp</h3><p>We reply on WhatsApp. Our AI assistant may reply first, and our team can take over at any time.</p>'), 'How it works step 2 must keep its sentence and name the AI assistant');
for (const name of ['index.html', 'turkey-holidays.html', 'packages.html', 'topDeals.html', 'deal.html']) {
  const html = textOf(path.join(root, name));
  assert.ok(html.includes('data-cms-packages'), name + ' must render CMS packages');
  assert.ok(html.includes("Tell us where you'd like to go and we'll put options together"));
  assert.ok(!html.includes('noindex'), name + ' must be indexable in production');
}
const packageScript = textOf(path.join(root, 'js/website-packages.js'));
assert.ok(!packageScript.includes('innerHTML'), 'CMS content must render as text');
const dealsFeedScript = textOf(path.join(root, 'js/deals-feed.js'));
assert.ok(!dealsFeedScript.includes('innerHTML'), 'deals feed content must render as text');
assert.ok(packageScript.includes('loadCmsPackages'), 'legacy package lookup remains available for old detail links');
assert.ok(textOf(path.join(root, 'js/config.js')).includes("dealsFeedUrl: 'https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1'"));
assert.ok(!indexHtml.includes('how Raja started the agency'), 'the Raja placeholder paragraph must be gone');
assert.ok(!fs.existsSync(path.join(root, 'js/calculator.js')), 'calculator.js should be removed');
for (const file of html) {
  const page = textOf(file);
  const baseName = path.basename(file);
  assert.ok(!page.includes('#guide'), baseName + ' still links to #guide');
  assert.ok(!page.includes('data-form="guide"'), baseName + ' still has a guide form');
}

const legalPages = new Set(['privacy.html', 'cookies.html', 'terms.html', 'complaints.html']);
const token = /\{\{(?:PLACEHOLDER|VERIFY)\b/;
const voidEls = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function visibleMarkup(html) {
  let i = 0;
  let out = '';
  const stack = [];
  while (i < html.length) {
    if (html.startsWith('<!--', i)) {
      const end = html.indexOf('-->', i);
      i = end === -1 ? html.length : end + 3;
      continue;
    }
    if (html[i] === '<') {
      const end = html.indexOf('>', i);
      if (end === -1) break;
      const raw = html.slice(i, end + 1);
      const closing = /^<\s*\//.test(raw);
      const name = (raw.match(/^<\s*\/?\s*([a-zA-Z0-9]+)/) || [])[1];
      const tag = name ? name.toLowerCase() : '';
      const selfClose = /\/>\s*$/.test(raw) || voidEls.has(tag);
      const hidden = /(?:\s|^)hidden(?:\s|=|>|\/)/i.test(raw);
      if (closing) {
        while (stack.length) {
          const top = stack.pop();
          if (top.tag === tag) break;
        }
      } else if (tag && !selfClose) {
        stack.push({ tag, hidden: hidden || stack.some((frame) => frame.hidden) });
      }
      const covered = stack.some((frame) => frame.hidden) || hidden;
      if (!covered) out += raw;
      i = end + 1;
      continue;
    }
    const next = html.indexOf('<', i);
    if (!stack.some((frame) => frame.hidden)) out += html.slice(i, next === -1 ? html.length : next);
    i = next === -1 ? html.length : next;
  }
  return out;
}

for (const file of html) {
  const base = path.basename(file);
  const text = textOf(file);
  assert.ok(!text.includes('og:image'), `${base} still publishes an og:image`);
  assert.ok(!text.includes('twitter:image'), `${base} still publishes a twitter:image`);
  assert.ok(!text.includes('Not VAT registered'), `${base} states a VAT status`);
  assert.ok(!/low deposit/i.test(text), `${base} says low deposit`);
  assert.ok(!/Book securely/i.test(text), `${base} says Book securely`);
  assert.ok(!/tailored to you by the Trip N Travel team/i.test(text), `${base} uses the old hero line`);
  if (legalPages.has(base)) continue;
  const visible = visibleMarkup(text);
  assert.ok(!token.test(visible), `${base} renders a placeholder token:\n${visible.match(/.{0,80}\{\{(?:PLACEHOLDER|VERIFY).{0,80}/) || visible.slice(0, 240)}`);
  assert.ok(!/AI travel assistant/i.test(text), `${base} still has the AI-assistant sentence in the page`);
  assert.ok(!/a person/i.test(visible), `${base} says a person replies`);
  assert.ok(!/A travel adviser will reply/i.test(visible), `${base} says a travel adviser will reply`);
}

const consentLine = 'I agree to Trip N Travel contacting me about this enquiry (see <a href="privacy.html">Privacy Policy</a>)';
for (const name of ['enquiry.html', 'contact.html']) {
  const text = textOf(path.join(root, name));
  assert.ok(text.includes('name="enquiryConsent"'), `${name} needs the enquiry consent checkbox`);
  assert.ok(text.includes('required'), `${name} consent must be required`);
  assert.ok(text.includes(consentLine), `${name} consent label changed`);
  assert.ok(!/enquiryConsent"[^>]*checked/.test(text), `${name} consent must start unticked`);
}
const enquiryHtml = textOf(path.join(root, 'enquiry.html'));
assert.ok(enquiryHtml.includes('name="fullName" required'), 'enquiry form needs a full name');
assert.ok(enquiryHtml.includes('name="tnt_marketing_consent"'), 'enquiry form needs the marketing consent field');
assert.ok(!/tnt_marketing_consent"[^>]*checked/.test(enquiryHtml), 'marketing consent must start unticked');
assert.ok(enquiryHtml.includes('I can unsubscribe at any time by replying STOP or by telling you.'), 'WhatsApp offers need the STOP wording');
assert.ok(enquiryHtml.includes('Find out more in our <a href="privacy.html">Privacy Notice</a>.'), 'enquiry form privacy line must link to the notice');
assert.ok(enquiryHtml.includes("We'll reply by WhatsApp, phone or email. Nothing is booked yet."), 'enquiry form should say how we reply');
assert.ok(!enquiryHtml.includes('js-eu1.hsforms.net'), 'enquiry page must not embed the HubSpot script');
assert.ok(!enquiryHtml.includes('hs-form-frame'), 'enquiry page must not embed a HubSpot frame');
for (const file of html) {
  const text = textOf(file);
  assert.ok(!text.includes('js-eu1.hsforms.net'), `${path.basename(file)} embeds the HubSpot script`);
  assert.ok(!text.includes('hs-form-frame'), `${path.basename(file)} embeds a HubSpot frame`);
}

assert.ok(!textOf(path.join(root, 'sitemap.xml')).includes('my-trip.html'));
const tripJs = textOf(path.join(root, 'js/my-trip.js'));
const tripHtml = textOf(path.join(root, 'my-trip.html'));
assert.ok(tripHtml.includes('Load forecast'));
assert.ok(tripHtml.includes('Open-Meteo'));
assert.ok(tripJs.includes('countryCode'));
assert.ok(tripJs.indexOf('fetch(') > tripJs.indexOf("addEventListener('click'"));
assert.ok(!tripHtml.includes('Loading the forecast'));

const missing = textOf(path.join(root, '404.html'));
for (const attr of missing.match(/(?:href|src|srcset)="[^"]+"/g) || []) {
  const url = attr.slice(attr.indexOf('"') + 1, -1);
  assert.ok(url.startsWith('/') || url.startsWith('#') || url.startsWith('https:') || url.startsWith('http:') || url.startsWith('mailto:') || url.startsWith('tel:'), `404 asset is not root-relative: ${url}`);
}

const netlify = textOf(path.join(root, 'netlify.toml'));
assert.ok(netlify.includes('from = "/inquiry.html"'));
assert.ok(netlify.includes('to = "/enquiry.html"'));
assert.ok(netlify.includes('status = 301'));
assert.ok(netlify.includes('context.deploy-preview.headers'));
assert.ok(netlify.includes('context.branch-deploy.headers'));
assert.ok(netlify.includes('X-Robots-Tag = "noindex, nofollow"'));
assert.ok(!/context\.production/.test(netlify), 'do not add a production-only header block; the site-wide header is the indexing switch');

const robotsTxt = textOf(path.join(root, 'robots.txt'));
const noindexOn = /^Disallow: \/$/m.test(robotsTxt);
if (noindexOn) {
  assert.ok(/^User-agent: \*$/m.test(robotsTxt), 'robots.txt needs User-agent: * while noindex is on');
  assert.ok(/# BEGIN indexing-off[\s\S]*\[\[headers\]\][\s\S]*for = "\/\*"[\s\S]*X-Robots-Tag = "noindex, nofollow"[\s\S]*# END indexing-off/.test(netlify), 'the site-wide noindex header must cover every deploy context');
}
for (const file of html) {
  const base = path.basename(file);
  const text = textOf(file);
  const comment = text.match(/<!-- build: ([0-9a-f]{7}) -->/);
  const meta = text.match(/<meta name="build" content="([0-9a-f]{7})">/);
  const foot = text.match(/data-build hidden>build ([0-9a-f]{7})</);
  assert.ok(comment && meta && foot, `${base} is missing the build marker`);
  assert.strictEqual(comment[1], meta[1], `${base} build comment and meta differ`);
  assert.strictEqual(comment[1], foot[1], `${base} build comment and footer differ`);
  if (noindexOn) {
    assert.ok(text.includes('<meta name="robots" content="noindex, nofollow">'), `${base} must carry noindex, nofollow while indexing is off`);
  }
  assert.ok(!text.includes('protection.html'), `${base} links to protection.html`);
  assert.ok(!text.includes('Top Deals'), `${base} must not contain Top Deals`);
  assert.ok(!text.includes('Financial Protection'), `${base} must not contain Financial Protection`);
  const navs = text.match(/<nav\b[\s\S]*?<\/nav>/gi) || [];
  const footerStart = text.indexOf('<footer');
  const footerEnd = text.lastIndexOf('</footer>');
  const regions = navs.join('\n') + (footerStart !== -1 && footerEnd > footerStart ? text.slice(footerStart, footerEnd) : '');
  assert.ok(!regions.includes('Top Deals'), `${base} navigation or footer contains Top Deals`);
  assert.ok(!regions.includes('Financial Protection'), `${base} navigation or footer contains Financial Protection`);
  assert.ok(!regions.includes('topDeals.html'), `${base} navigation or footer links to topDeals.html`);
}
const sitemap = textOf(path.join(root, 'sitemap.xml'));
assert.ok(!sitemap.includes('protection.html'), 'sitemap must not list protection.html');
assert.ok(!textOf(path.join(root, 'netlify.toml')).includes('protection.html'), 'redirects must not publish protection.html');

const legalLine = 'Trip N Travel is a name used by TRIPNTRAVEL PRIVATE LTD, registered in England and Wales. Company no. 16525641. Registered office: 36 Scotts Road, Bromley, Kent, England, BR1 3QD. Email: info@tripntravel.co.uk.';
const officeAddress = '36 Scotts Road, Bromley, Kent, England, BR1 3QD';
assert.ok(config.includes(`legalFooterLine: '${legalLine}'`), 'config must keep the exact company line');
assert.ok(config.includes(`registeredOffice: '${officeAddress}'`), 'registered office must use the same address form as the footer');
assert.ok(siteJs.includes('legalFooterLine'), 'footer company line must be filled from config');
assert.ok(siteJs.includes("el.innerHTML = legalHtml"), 'the company line must be written into the page');
assert.ok(!siteJs.includes('Kent'), 'site.js must not rewrite the company line with Kent');
assert.ok(
  siteJs.includes("'<span class=\"nowrap\"><a href=\"mailto:' + safeEmail + '\">' + safeEmail + '</a></span>'"),
  'site.js must render the company-line email as a mailto anchor inside the nowrap span'
);
function escapeCompanyHtml(value) {
  return String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}
let renderedCompany = escapeCompanyHtml(legalLine);
const safePostcode = escapeCompanyHtml('BR1 3QD');
const safeEmail = escapeCompanyHtml('info@tripntravel.co.uk');
renderedCompany = renderedCompany.split(safePostcode).join('<span class="nowrap">' + safePostcode + '</span>');
renderedCompany = renderedCompany.split(safeEmail).join('<span class="nowrap"><a href="mailto:' + safeEmail + '">' + safeEmail + '</a></span>');
assert.strictEqual(renderedCompany.replace(/<[^>]+>/g, ''), legalLine, 'the mailto markup must keep the company line visible text');
assert.ok(renderedCompany.includes('href="mailto:info@tripntravel.co.uk"'), 'the company line email href must be mailto:info@tripntravel.co.uk');
assert.strictEqual((renderedCompany.match(/href="mailto:info@tripntravel.co.uk"/g) || []).length, 1, 'the company line has one email link');
for (const file of html) {
  if (textOf(file).includes('<footer')) assert.ok(textOf(file).includes(legalLine), file);
}
const consentJs = textOf(path.join(root, 'js/consent.js'));
const actionRow = consentJs.slice(consentJs.indexOf('<div class="cookie-actions">'), consentJs.indexOf('cookie-settings'));
assert.ok(actionRow.includes('class="btn" data-cookie="accept">Accept all</button>'), 'Accept all must be a first-row button');
assert.ok(actionRow.includes('class="btn" data-cookie="reject">Reject all</button>'), 'Reject all must be a first-row button');
assert.ok(!actionRow.includes('hidden'), 'Accept all and Reject all must not sit in a hidden step');
assert.ok(consentJs.includes('analytics: false, marketing: false'), 'Reject all must leave analytics and marketing off');
const applyFn = consentJs.slice(consentJs.indexOf('function apply'), consentJs.indexOf('function event'));
assert.ok(/if \(choice\.analytics\) \{[^}]*loadGa\(\);/.test(applyFn), 'analytics pixels stay off until accepted');
assert.ok(!/load(?:Meta|TikTok)|fbq|ttq/.test(applyFn), 'no marketing pixel is loaded, with or without consent');
assert.ok(!/\b(?:fbq|ttq|loadMeta|loadTikTok)\b/.test(consentJs), 'no Meta or TikTok loader ships while no pixel id is set');
assert.ok(consentJs.includes('if (!choice) render(false);\n    else apply(choice);'), 'pixels must not load before a choice');
const siteCss = textOf(path.join(root, 'css/site.css'));
assert.ok(siteCss.includes('.cookie-actions { display: flex; flex-wrap: nowrap;'), 'cookie choices stay on one row');
assert.ok(siteCss.includes('.cookie-actions .btn { flex: 1 1 0;'), 'Accept all and Reject all share one button size');
assert.ok(siteCss.includes('.site-footer [data-company] a {'), 'the company-line email keeps its own link colour and underline');
assert.ok(siteCss.includes('.site-footer [data-company] a:focus-visible {'), 'the company-line email keeps a visible focus style');

const aboutHtml = textOf(path.join(root, 'about.html'));
assert.ok(!aboutHtml.includes('brand-panel'), 'about page must not ship the founder card');
const bioStart = aboutHtml.indexOf('data-founder-bio');
assert.ok(bioStart !== -1, 'about page keeps the hidden founder slot');
const bioTag = aboutHtml.slice(Math.max(0, bioStart - 80), bioStart + 40);
assert.ok(/data-founder-bio[^>]*hidden/.test(bioTag) || /hidden[^>]*data-founder-bio/.test(bioTag), 'founder bio slot must be hidden in the markup');
assert.ok(aboutHtml.includes('{{PLACEHOLDER: founder bio, wording approved by Raja}}'), 'founder bio slot must wait for Raja');
assert.ok(aboutHtml.includes('{{PLACEHOLDER: founder location, wording approved by Raja}}'), 'founder location slot must wait for Raja');
assert.ok(aboutHtml.includes('data-founder-photo-slot hidden'), 'photo slot starts hidden');
assert.ok(!aboutHtml.includes('{{PLACEHOLDER: how the agency started}}'), 'the hidden agency-start placeholder is gone from about');
assert.ok(!aboutHtml.includes('{{PLACEHOLDER: confirm team}}'), 'the hidden team placeholder is gone from about');
assert.ok(!aboutHtml.includes('{{PLACEHOLDER: how Raja started the agency}}'), 'the hidden Meet Raja note is gone from about');
const contactHtml = textOf(path.join(root, 'contact.html'));
assert.ok(contactHtml.includes('data-email-row'), 'the contact email row stays, because the script fills it from TNT.email');
assert.ok(contactHtml.includes('data-email'), 'the contact email row stays, because the script fills it from TNT.email');
assert.ok(contactHtml.includes('data-hours'), 'the contact hours row stays for the script');
assert.ok(!contactHtml.includes("{{PLACEHOLDER: Raja's own photograph}}"), 'the hidden photograph placeholder is gone from contact');
assert.ok(!contactHtml.includes('{{PLACEHOLDER: opening hours}}'), 'the hidden opening-hours placeholder is gone from contact');
const aboutVisible = visibleMarkup(aboutHtml).replace(/<[^>]+>/g, ' ');
const staffPlace = joined(['Bris', 'tol']);
const staffPlace2 = joined(['Bradley', ' ', 'Stoke']);
const basedPhrase = joined(['based', ' in']);
assert.ok(!new RegExp(staffPlace + '|' + basedPhrase + '|\\blocation\\b', 'i').test(aboutVisible), 'about page must not show a location while the bio flag is off');
for (const file of files) {
  if (/\.(woff2|jpg|png|webp|avif)$/.test(file)) continue;
  const shipped = textOf(file);
  const rel = path.relative(root, file);
  const outsideAirports = rel === 'enquiry.html' ? shipped.replace('<option>Bristol</option>', '')
    : rel === 'js/matchmaker.js' ? shipped.replace(/var AIRPORTS = \[[^\]]+\]/, '') : shipped;
  assert.ok(!outsideAirports.includes(staffPlace), `${rel} names a staff place`);
  assert.ok(!shipped.includes(staffPlace2), `${rel} names a second staff place`);
}
assert.ok(!/\b(years?|experience|expert|award)\b/i.test(aboutVisible), 'about page must not show an experience claim while the bio flag is off');
assert.ok(!/Raja Ali, founder\./.test(aboutVisible), 'the duplicate Raja Ali team line must stay off the about page');
assert.ok(siteJs.includes("el.hidden = !(TNT.showFounderBio && !/\\{\\{/.test(el.textContent || ''))"), 'founder bio stays hidden until the flag is on and the wording has no placeholder');
assert.ok(textOf(path.join(root, 'destinations.html')).includes('Not sure where? Tell us your budget'), 'destinations page needs the closing line');
const paymentLine = 'Payment is taken only through a payment link we send you when you decide to book.';
assert.ok(textOf(path.join(root, 'packages.html')).includes(paymentLine), 'payment is taken only when someone decides to book');
assert.ok(textOf(path.join(root, 'packages.html')).includes('>Ask for a current quote</a>'), 'packages keeps Ask for a current quote');
for (const file of files) {
  if (file.endsWith('.woff2') || file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.webp') || file.endsWith('.avif')) continue;
  assert.ok(!textOf(file).includes('sent with your quote'), `${path.relative(root, file)} still ties the payment link to the quote`);
}

for (const file of html) {
  const base = path.basename(file);
  if (base === 'inquiry.html') continue;
  const text = textOf(file);
  const footerStart = text.indexOf('<footer');
  const footerEnd = text.lastIndexOf('</footer>');
  assert.ok(footerStart !== -1 && footerEnd > footerStart, `${base} needs a footer`);
  const footer = text.slice(footerStart, footerEnd);
  assert.ok(footer.includes('data-company') && !/data-company[^>]*hidden/.test(footer), `${base} must show the company line`);
  assert.ok(footer.includes(legalLine), `${base} footer must contain the exact company line`);
  assert.ok(!footer.includes('{{'), `${base} footer must not show a placeholder`);
  const rootPrefix = base === '404.html' ? '/' : '';
  assert.ok(footer.includes(`href="${rootPrefix}privacy.html"`), `${base} footer needs the privacy link`);
  assert.ok(footer.includes(`href="${rootPrefix}cookies.html"`), `${base} footer needs the cookie link`);
  assert.ok(footer.includes(`href="${rootPrefix}complaints.html"`), `${base} footer needs the complaints link`);
  assert.ok(footer.includes('>Complaints</a>'), `${base} complaints link must be visible`);
}

const suppliedFormLine = 'By sending this form you agree we may use your details to reply to your enquiry, as explained in our Privacy Notice.';
assert.ok(!enquiryHtml.includes(suppliedFormLine));
assert.ok(!textOf(path.join(root, 'contact.html')).includes(suppliedFormLine));
const privacyAboveButton = 'Trip N Travel (TRIPNTRAVEL PRIVATE LTD) will use your details to reply to your enquiry and send you quotes by WhatsApp, phone or email. Find out more in our <a href="privacy.html">Privacy Notice</a>.';
for (const name of ['enquiry.html', 'contact.html']) {
  const page = textOf(path.join(root, name));
  const at = page.indexOf(privacyAboveButton);
  const button = page.indexOf('type="submit"', at);
  assert.ok(at !== -1, name + ' is missing the enquiry privacy line');
  assert.ok(button > at, name + ' privacy line must sit above the submit button');
}
assert.ok(textOf(path.join(root, 'js/matchmaker.js')).includes(privacyAboveButton.replace('href="privacy.html"', 'href="/privacy.html"')), 'matchmaker enquiry form needs the privacy line');

const expectedPlaceholders = {
  'privacy.html': ['[DATE OF PUBLICATION]'],
  'cookies.html': ['[DATE OF PUBLICATION]'],
  'complaints.html': ['[DATE OF PUBLICATION]']
};
const legalFinal = /legalPagesFinal:\s*true/.test(config);
for (const [name, expected] of Object.entries(expectedPlaceholders)) {
  const text = textOf(path.join(root, name));
  const found = [...text.matchAll(/<span class="placeholder">(\[[^\]]+\])<\/span>/g)].map((match) => match[1]);
  console.log('placeholders ' + name + ': ' + (found.join(' | ') || '(none)'));
  assert.ok(!text.includes('[LINK]'), name + ' still has a [LINK] marker');
  assert.ok(!text.includes('[LINK TO COOKIE NOTICE]'), name + ' still has a cookie-notice marker');
  assert.ok(!text.includes('[VERIFIED LIFETIME]'), name + ' still has an unverified lifetime');
  assert.ok(text.includes('>Privacy Notice</a>'), name + ' footer should say Privacy Notice');
  assert.ok(text.includes('>Cookie Notice</a>'), name + ' footer should say Cookie Notice');
  assert.ok(text.includes('data-manage-cookies'), name + ' needs Manage cookies');
  if (legalFinal) {
    assert.deepStrictEqual(found, [], name + ' still has placeholders while legalPagesFinal is true');
  } else {
    assert.deepStrictEqual(found, expected, name + ' placeholder list changed');
  }
}
assert.ok(textOf(path.join(root, 'cookies.html')).includes('No expiry is set. It stays in local storage until the browser clears it or the choice is saved again.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('>_ga</td>'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('>_ga_T3VGVEDZ7V</td>'));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('To be confirmed'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes("We don't currently use advertising cookies. If that changes, we will ask for your consent first and update this page."));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('ADVISOR TO CONFIRM'));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('information collected by advertising tags goes to Meta and Google'));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('On Facebook, Instagram and Google'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('Analytics stays off.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('we stop using analytics.'));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('Analytics and advertising stay off.'));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('we stop using analytics and advertising tags.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('<h3>Advertising (not currently used)</h3>'));
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('Advertising (off unless you click Accept all)'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('explained in our <a href="privacy.html">Privacy Notice</a>.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('section 7 of our <a href="privacy.html">Privacy Notice</a>.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('Our <a href="privacy.html">Privacy Notice</a> explains'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('how to use them: <a href="privacy.html">Privacy Notice</a>.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('2 years by default. Chrome may limit it to 400 days, and Safari to 7 days, if you do not visit again.'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('our separate <a href="cookies.html">Cookie Notice</a>.'));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('covered in our <a href="privacy.html">Privacy Notice</a>.'));
// Calls are recorded and transcribed when the recorded line is on, so no page may say they are not.
assert.ok(textOf(path.join(root, 'complaints.html')).includes("If you complain by phone, we'll note the details in writing. Calls may be recorded and transcribed. If a call is recorded, you're told at the start of the call."));
for (const name of ['privacy.html', 'complaints.html', 'cookies.html', 'terms.html']) {
  assert.ok(!/don't currently record calls|do not record calls|never record/i.test(textOf(path.join(root, name))), name + ' still says calls are not recorded');
}
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('the call may be recorded'));
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('as explained in our <a href="privacy.html">Privacy Notice</a>.'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('Calls may be recorded and transcribed. If a call is recorded, we tell you at the start of the call.'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes("Calls with us may be recorded and transcribed. If a call is recorded, you're told at the start of the call. We use recordings and transcripts to handle your enquiry and to improve our service."));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('to carry out our contract with you'), 'privacy must not say the holiday contract is with Trip N Travel');
assert.ok(textOf(path.join(root, 'privacy.html')).includes('The contract for the travel services is with the organiser.'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('Who looks after the recordings for us: we handle calls through our phone system provider, 3CX, and Twilio, which carries our calls, records and stores them on our behalf (see sections 6 and 7).'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('They act on our instructions, apart from limited purposes of their own, such as security and keeping their services running, which they explain in their own privacy notices:'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('Meta: its WhatsApp Business platform, which we use to send and receive our WhatsApp messages, and Facebook and Instagram lead forms and adverts'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('3CX and Twilio: 3CX is our phone system provider. Twilio carries our phone calls and makes our call recordings when a call is recorded.'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('3CX and Twilio: 3CX is our phone system provider. Twilio carries our phone calls, and records and stores our call recordings for us'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('Calls with Trip N Travel advisers are recorded for training, quality and complaint-handling purposes.'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('Calls with our advisers are recorded. We tell you at the start of every call.'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('Call recordings: 12 months from the call, unless a complaint or dispute means we need to keep a recording for longer'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('Twilio, our phone calling provider'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('They only use your information to provide their service to us'));
assert.ok(!/3CX stores|stored by 3CX|3CX, which/i.test(textOf(path.join(root, 'privacy.html'))), 'privacy notice must not say 3CX stores calls');
assert.ok(!textOf(path.join(root, 'cookies.html')).includes('3CX'));
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('3CX'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('It processes your enquiry messages and trip details (such as your first name, destination, dates, party size, budget, the occasion and your message). When our advisers use AI tools, it can also see names, phone numbers and recent messages for that enquiry. It acts under our instructions.'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('only to help write replies to you, and acts under our instructions'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes("It is based in the US (see section 7). Our systems try to pass messages about health, accessibility, children, visas, complaints or refunds to a person instead of the AI, but they cannot catch everything. Please don't put health or other sensitive details in the chat. Ask for a team member instead."));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('Object to how we use it, including for marketing (objection)'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('including for marketing and call recording (objection)'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('training our team and handling complaints and disputes'));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('training our team, recording calls and handling complaints and disputes'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes("They may process data outside the UK, including in the United States. We rely on the standard contractual clauses approved for the UK together with the ICO's UK Addendum for these transfers, which form part of our contracts with them. Please contact us if you would like a copy."));
assert.ok(!textOf(path.join(root, 'privacy.html')).includes('It is based in the US. We are confirming the safeguard we use for this transfer. Please contact us if you would like more information.'));
const privacyHtml = textOf(path.join(root, 'privacy.html'));
const healthParagraph = 'Health and accessibility needs. Special requirements can sometimes include health or accessibility information, such as a wheelchair request or a medical condition. The law treats this as "special category" data. We only collect and use it where we need it to arrange your travel, with your explicit consent or where the law otherwise allows.';
const dietaryHeading = '<h3>Dietary and faith-related requests</h3>';
const dietaryParagraph = 'You can ask for things such as halal meals, an alcohol-free hotel or prayer facilities. These requests can reveal religious belief, which the law treats as special category data. We use them only to arrange your holiday and pass them to the supplier only so they can arrange it. We note them as a request on your booking, not as a label about you. Our AI assistant may process them. We treat your request as your explicit consent for this purpose, and you can withdraw it at any time by telling us.';
const healthAt = privacyHtml.indexOf(healthParagraph);
const dietaryAt = privacyHtml.indexOf(dietaryHeading);
assert.ok(healthAt !== -1, 'the health and accessibility paragraph stays');
assert.ok(dietaryAt > healthAt, 'the dietary section sits after the health paragraph');
const betweenHealthAndDietary = privacyHtml.slice(healthAt + healthParagraph.length, dietaryAt);
assert.ok(!/<h[12]|<p>/.test(betweenHealthAndDietary), 'the dietary section sits next to the health paragraph');
const dietaryEnd = privacyHtml.indexOf('</p>', dietaryAt);
const dietarySection = privacyHtml.slice(dietaryAt, dietaryEnd + 4);
assert.ok(dietarySection.includes(dietaryHeading), 'privacy notice needs the dietary and faith-related heading');
assert.ok(dietarySection.includes('<p>' + dietaryParagraph + '</p>'), 'dietary section paragraph must match the approved wording');
assert.ok(!dietarySection.includes('{{'), 'the dietary section must contain no {{');
assert.ok(!dietarySection.includes('draft'), 'the dietary section must contain no draft');
assert.ok(!privacyHtml.includes('{{'), 'privacy.html must contain no {{');
// One set of opening hours everywhere: Monday to Friday, 9am to 5pm UK time; Sophie answers WhatsApp any time.
assert.ok(config.includes("contactHours: 'Monday to Friday, 9am to 5pm UK time; our AI assistant Sophie answers WhatsApp any time.'"));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('Office hours: Monday to Friday, 9am to 5pm UK time. Sophie, our AI assistant, answers WhatsApp any time.'));
assert.ok(textOf(path.join(root, 'privacy.html')).includes('Our office hours are Monday to Friday, 9am to 5pm UK time. Sophie, our AI assistant, answers WhatsApp any time.'));
assert.ok(textOf(path.join(root, 'cookies.html')).includes('Our office hours are Monday to Friday, 9am to 5pm UK time. Sophie, our AI assistant, answers WhatsApp any time.'));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('Contact us during our office hours: Monday to Friday, 9am to 5pm UK time.'));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('during our office hours, Monday to Friday, 9am to 5pm UK time'));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('Sophie, our AI assistant, answers WhatsApp any time'));
for (const file of files) {
  if (/\.(woff2|jpg|png|webp|avif)$/.test(file)) continue;
  const shipped = textOf(file);
  assert.ok(!/7 days a week|9:00am to 8:00pm|9am to 8pm/i.test(shipped), path.relative(root, file) + ' still has the old office hours');
}
assert.ok(textOf(path.join(root, 'complaints.html')).includes('not available around the clock'));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('<a href="tel:+442045385838">+44 20 4538 5838</a>'));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('<a href="https://wa.me/442045385838" data-wa data-location="complaints-primary">020 4538 5838</a>'));
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('wa.me/442045385838?text='));
assert.ok(textOf(path.join(root, 'complaints.html')).includes('reply within 14 days.'));
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('[PHONE NUMBER:'));
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('[WHATSAPP NUMBER:'));
assert.ok(!textOf(path.join(root, 'complaints.html')).includes('[REVIEW REPLY TIME:'));
for (const name of ['privacy.html', 'cookies.html', 'complaints.html']) {
  assert.ok(!textOf(path.join(root, name)).includes('9am to 8pm'), name + ' still has the old office hours');
}
for (const file of html) {
  const base = path.basename(file);
  if (base === 'inquiry.html') continue;
  const text = textOf(file);
  const footerStart = text.indexOf('<footer');
  const footer = text.slice(footerStart);
  const prefix = base === '404.html' ? '/' : '';
  assert.ok(footer.includes(`href="${prefix}privacy.html">Privacy Notice</a>`), `${base} footer link should read Privacy Notice`);
  assert.ok(footer.includes(`href="${prefix}cookies.html">Cookie Notice</a>`), `${base} footer link should read Cookie Notice`);
  assert.ok(footer.includes('data-manage-cookies'), `${base} footer needs Manage cookies`);
}

const forms = textOf(path.join(root, 'js/forms.js'));
assert.ok(forms.includes('enquiryConsent'));
assert.ok(forms.includes("kind === 'enquiry'"), 'the enquiry form handler stays');
assert.ok(!forms.includes("kind === 'guide'"), 'the guide form handler should be gone');
assert.ok(!forms.includes('guide_download'), 'the guide download event should be gone');
assert.ok(!forms.includes('Turkey on a Budget'), 'forms.js must not collect guide details');
assert.ok(forms.includes("headers: { 'Content-Type': 'application/json' }"));
assert.ok(forms.includes('whatsapp_marketing_consent'));
assert.ok(forms.includes('company_website'));
assert.ok(forms.includes("form.id || 'website-enquiry'"));
assert.ok(forms.includes('does not depend on marketing-cookie consent'));
assert.ok(!forms.includes('marketingCookiesOn'), 'the website lead route must not wait for marketing cookies');
assert.ok(!forms.includes('hsforms.com'), 'the HubSpot Forms API path should be gone');
assert.ok(!forms.includes('hubspotField'), 'the HubSpot field helper should be gone');
assert.ok(!forms.includes('hutk'), 'the form must not send a HubSpot tracking cookie');
assert.ok(enquiryHtml.includes('name="company_website"'));
assert.ok(enquiryHtml.includes('tabindex="-1"'));
assert.ok(enquiryHtml.includes('autocomplete="off"'));
assert.ok(enquiryHtml.includes('class="honeypot"'));
const matchmaker = textOf(path.join(root, 'js/matchmaker.js'));
const matchmakerPrivacy = [...matchmaker.matchAll(/href="([^"]*privacy\.html)"/g)].map((m) => m[1]);
assert.ok(matchmakerPrivacy.length >= 1 && matchmakerPrivacy.every((href) => href === '/privacy.html'), 'quote-modal privacy links are root-relative');
const notFoundPage = textOf(path.join(root, '404.html'));
for (const m of notFoundPage.matchAll(/href="([^":#?]+\.html)"/g)) assert.ok(m[1].startsWith('/'), '404 page link must be root-relative: ' + m[1]);
assert.ok(matchmaker.includes('reply on WhatsApp'));
assert.ok(matchmaker.includes('hubspotEnabled'));

// Cookie banner matches the Cookie Notice: analytics only, no marketing toggle while no marketing tag is installed.
assert.ok(!consentJs.includes('cookie-marketing'), 'the banner must not offer a Marketing toggle');
assert.ok(!/Analytics and marketing stay off/i.test(consentJs), 'the banner must not imply marketing cookies exist');
assert.ok(consentJs.includes('We use analytics only if you allow it. We do not use marketing or advertising cookies.'));
assert.ok(!/marketing: true/.test(consentJs), 'no saved choice turns marketing on');
assert.ok(!/<script[^>]+src="https?:\/\/(?!www\.googletagmanager\.com)/i.test(html.map(textOf).join('\n')), 'no third-party tag script is installed in page HTML');

// About: Sophie replies first; Raja or the team handle every booking.
assert.ok(!aboutHtml.includes('I plan trips personally'), 'about must not say Raja plans trips personally');
assert.ok(aboutHtml.includes('Sophie, our AI assistant, replies first on WhatsApp. Raja or the team handle every booking.'));

// Enquiry copy is honest that holiday details and the reference are saved.
assert.ok(!/does not save your holiday details|hasn.t saved your holiday details|are saved as .Other./.test(enquiryHtml));
assert.ok(forms.includes('body.reference = reference'), 'the lead carries the reference');

// Redirects for retired pages land on packages with a from= marker, and packages explains it.
for (const [from, marker] of [['/adventure', 'adventure'], ['/adventure.html', 'adventure'], ['/romantic-escapes', 'romantic'], ['/romantic-escapes.html', 'romantic']]) {
  assert.ok(new RegExp('from = "' + from.replace('.', '\\.') + '"\\s*\\n\\s*to = "/packages\\.html\\?from=' + marker + '"').test(netlify), from + ' redirect needs ?from=' + marker);
}
assert.ok(textOf(path.join(root, 'adventure.html')).includes("location.replace('/packages.html?from=adventure')"));
assert.ok(textOf(path.join(root, 'romantic-escapes.html')).includes("location.replace('/packages.html?from=romantic')"));
const packagesHtml = textOf(path.join(root, 'packages.html'));
assert.ok(packagesHtml.includes('data-redirect-note role="status" hidden'), 'packages has the redirect note slot');
assert.ok(siteJs.includes("adventure: 'Our adventure holidays page now leads here, to our current holiday packages.'"));
assert.ok(siteJs.includes("romantic: 'Our romantic escapes page now leads here, to our current holiday packages.'"));

// Packages: the deal list and its filters come straight after the hero, above the other sections.
const listAt = packagesHtml.indexOf('id="holidays"');
assert.ok(listAt !== -1 && listAt < packagesHtml.indexOf('Browse by holiday type') && listAt < packagesHtml.indexOf('<h2>Prices and paying</h2>'),
  'the packages list and filters sit at the top of the page');
const packagesJs = textOf(path.join(root, 'js/website-packages.js'));
assert.ok(packagesJs.includes("filterSelect('price', 'Price per person'") && packagesJs.includes("filterSelect('board', 'Board basis'"), 'price and board filters');
assert.ok(!packagesJs.includes('Departure date: soonest first'), 'the long sort label that clipped on phones is gone');
assert.ok(siteCss.includes('.deal-filter-sort { grid-column: 1 / -1; }'), 'sort gets its own row on phones');

// Mobile menu lists all four countries.
for (const [name, href] of [['Spain', '/spain-holidays.html'], ['Greece', '/greece-holidays.html'], ['Turkey', '/turkey-holidays.html'], ['Egypt', '/egypt-holidays.html']]) {
  assert.ok(siteJs.includes("['" + name + "', '" + href + "']"), name + ' must be in the mobile menu');
  assert.ok(fs.existsSync(path.join(root, href.slice(1))), href + ' exists');
}

// Homepage: about three visible WhatsApp calls to action (header, hero, then the mobile bar on phones or the floating button on desktop).
const homeWa = (indexHtml.match(/<a\b[^>]*\bdata-wa\b[^>]*>/g) || []).filter((tag) => !/data-location="cms-packages"/.test(tag));
const homeLocations = homeWa.map((tag) => (tag.match(/data-location="([^"]+)"/) || [])[1]).sort();
assert.deepStrictEqual(homeLocations, ['floating', 'header-digits', 'hero', 'mobile-bar'],
  'homepage WhatsApp links: header, hero, mobile bar (phones) and floating button (desktop) only');
assert.ok(siteCss.includes('.wa-float { display: none; }') && /@media \(min-width: 768px\) \{[\s\S]*?\.mobile-bar \{ display: none; \}/.test(siteCss),
  'the mobile bar and the floating button are never both visible, so a visitor sees three');
assert.ok(indexHtml.includes('data-from-price hidden'), 'homepage has the from-price line, hidden until the live feed fills it');
assert.ok(!/from £\d/i.test(indexHtml), 'no price is hard-coded on the homepage');
assert.ok(packagesJs.includes("'Current holidays from ' + money + ' pp, based on 2 adults sharing.'"));

// Country pages have a hero photo: self-hosted for Spain, Greece and Turkey; Egypt uses an approved deal hero from the feed.
for (const country of ['spain', 'greece', 'turkey']) {
  const page = textOf(path.join(root, country + '-holidays.html'));
  assert.ok(page.includes('<figure class="country-hero">') && page.includes('images/photos/' + country + '.webp'), country + ' needs a hero photo');
  assert.ok(textOf(path.join(root, 'IMAGE-CREDITS.md')).includes('images/photos/' + country + '.avif'), country + ' photo is credited');
}
assert.ok(textOf(path.join(root, 'egypt-holidays.html')).includes('<figure class="country-hero" data-country-hero hidden></figure>'));
assert.ok(packagesJs.includes('function showCountryHero(cards)'));

const { spawnSync } = require('child_process');
const cookieRun = spawnSync(process.execPath, [path.join(__dirname, 'cookie-banner.js')], {
  encoding: 'utf8',
  timeout: 240000,
  env: Object.assign({}, process.env, { NODE_PATH: '/tmp/pw/node_modules' })
});
if (cookieRun.stdout) process.stdout.write(cookieRun.stdout);
if (cookieRun.status !== 0) {
  if (cookieRun.stderr) process.stderr.write(cookieRun.stderr);
  throw new Error('cookie banner check failed');
}
const hubspotRun = spawnSync(process.execPath, [path.join(__dirname, 'hubspot-form.js')], {
  encoding: 'utf8',
  timeout: 120000,
  env: Object.assign({}, process.env, { NODE_PATH: '/tmp/pw/node_modules' })
});
if (hubspotRun.stdout) process.stdout.write(hubspotRun.stdout);
if (hubspotRun.status !== 0) {
  if (hubspotRun.stderr) process.stderr.write(hubspotRun.stderr);
  throw new Error('lead form check failed');
}

console.log('compliance checks passed', files.length, 'files');
