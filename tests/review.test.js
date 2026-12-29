const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const feed = require('../js/deals-feed');
const read = file => fs.readFileSync(require.resolve('../' + file), 'utf8');

function node() {
  return {
    children: [], dataset: {}, classList: { add() {}, remove() {} },
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; },
    remove() {}, setAttribute() {}, removeAttribute() {}, addEventListener() {},
    querySelectorAll() { return []; }, querySelector() { return null; }
  };
}

async function render(payload, dataset = {}, search = '') {
  const list = node(), section = node(), title = node(), heading = node(), root = node();
  section.dataset = dataset;
  section.getAttribute = () => 'cms-title';
  section.hasAttribute = key => key === 'data-cms-detail' && !!search;
  section.querySelector = key => key === '[data-cms-list]' ? list : node();
  const requests = [];
  const context = vm.createContext({
    location: { search, origin: 'https://example.org' }, URLSearchParams, AbortSignal,
    setTimeout, clearTimeout, TNTSite: { refresh() {} },
    TNT: { websiteContentEndpoint: 'legacy', whatsapp: '123' },
    window: { TNTDealsFeed: feed, addEventListener() {},
      TNTPackageCards: { old: { image: 'test.jpg', price: 999, room: 'Twin \u2014 sea view' } } },
    document: {
      createElement: node, createDocumentFragment: node, createTextNode: node,
      getElementById: () => heading,
      querySelector: key => ({ '[data-cms-packages]': section, '[data-deal-title]': title,
        '[data-deal-detail]': root })[key]
    },
    async fetch(url) {
      requests.push(url);
      if (url === 'legacy') return { ok: true, json: () => ({
        enabled: true, packages: [{ slug: 'old', title: 'Turkey \u2014 Coast' }]
      }) };
      return { ok: !!payload, json: () => payload };
    }
  });
  vm.runInContext(read('js/website-packages.js'), context);
  if (search) vm.runInContext(read('js/deal-detail.js'), context);
  await new Promise(resolve => setImmediate(resolve));
  return { requests, heading: heading.textContent, title: title.textContent,
    content: JSON.stringify([list, root]) };
}

const current = { destination: 'Antalya', hotel_name: 'Test Hotel', price_pp_gbp: 500,
  status: 'approved', publish_website: true, photos_approved: true };
test('empty, country-filtered and failed feeds never load legacy prices', async () => {
  for (const page of [await render([]), await render([current], { cmsDestination: 'egypt-packages' })]) {
    assert.match(page.content, /No deals listed right now/);
    assert.match(page.content, /wa.me/);
    assert.equal(page.requests.length, 1);
  }
  const failed = await render(null);
  assert.match(failed.content, /Try again/);
  assert.match(failed.content, /wa.me/);
  assert.equal(failed.requests.length, 1);
});

test('heritage section shows general approved packages only', async () => {
  const page = await render([current, { ...current, status: 'draft', hotel_name: 'Hidden' }], { cmsTopic: 'heritage' });
  assert.equal(page.heading, 'General holiday packages');
  assert.match(page.content, /Test Hotel/);
  assert.doesNotMatch(page.content, /Hidden/);
  assert.equal(page.requests.length, 1);
});

test('legacy details resolve before reporting missing holidays and omit old prices and dashes', async () => {
  const page = await render([], {}, '?id=old');
  assert.equal(page.title, 'Holiday details');
  assert.equal(page.heading, 'Turkey · Coast');
  assert.match(page.content, /Turkey · Coast holiday/);
  assert.match(page.content, /waText/);
  assert.doesNotMatch(page.content, /\u2014|999|sold out/);
  assert.equal((await render([], {}, '?id=missing')).title, 'Holiday not found');
});

test('country headings and deal spacing', () => {
  for (const country of ['egypt', 'turkey', 'spain', 'greece']) {
    assert.match(read(country + '-holidays.html'), /<h2>Resort areas<\/h2>/);
  }
  assert.match(read('css/site.css'), /\[data-deal-title\] \{ margin-bottom: 1.5rem/);
});

test('stub confirmation shares the complete local summary without contact fields or a POST', async () => {
  const fields = {};
  const panel = { querySelector: key => fields[key] ||= {}, focus() {} };
  const window = { TNT_STUB_LEAD_SUBMIT: true };
  let posts = 0;
  vm.runInNewContext(read('js/forms.js'), {
    window, TNT: { whatsapp: '123' }, TNTLogic: require('../js/logic'),
    fetch() { posts++; }, document: { addEventListener() {}, querySelectorAll: () => [],
      querySelector: key => key === '[data-confirmation]' ? panel : null }
  });
  const summary = 'TNT-ENQ-12345678\nDestination: Egypt\n' + 'notes '.repeat(350);
  await window.TNTForms.submitLead({ form: {}, lead: { email: 'jo@example.org', phone: '07700900123', tnt_destination: 'Other',
    destination: 'Egypt', reference: 'TNT-ENQ-12345678' },
    summary: summary + '07700900123jo@example.org' });
  assert.equal(fields['[data-saved-destination]'].textContent, 'Egypt', 'Egypt is shown as Egypt, not Other');
  assert.equal(fields['[data-reference]'].textContent, 'TNT-ENQ-12345678', 'the stub still shows the reference');
  assert.equal(posts, 0);
  const text = new URL(fields['[data-reference-link]'].href).searchParams.get('text');
  assert.ok(text.endsWith(summary));
  assert.doesNotMatch(text, /jo@example.org|07700900123/);
});

test('confirmation only says details were saved when the endpoint returns detailsSaved: true', async () => {
  async function run(reply) {
    const fields = {};
    const panel = { querySelector: key => fields[key] ||= {}, focus() {} };
    const window = {};
    vm.runInNewContext(read('js/forms.js'), {
      window, TNT: { whatsapp: '123', hubspotEnabled: true, leadEndpoint: 'https://example.org/lead' },
      TNTLogic: { ...require('../js/logic'), isRealId: () => true }, TNTConsent: { lead() {} },
      fetch: async () => ({ ok: true, json: async () => { if (reply === 'bad') throw new Error('no json'); return reply; } }),
      document: { addEventListener() {}, querySelectorAll: () => [], querySelector: key => key === '[data-confirmation]' ? panel : null }
    });
    await window.TNTForms.submitLead({ form: {}, lead: { phone: '07700900123', destination: 'Egypt', reference: 'TNT-ENQ-ABCD1234' },
      summary: 'TNT-ENQ-ABCD1234\nDestination: Egypt', message: 'hi' });
    return fields;
  }
  const saved = await run({ ok: true, detailsSaved: true });
  assert.equal(saved['[data-details-saved]'].hidden, false);
  assert.equal(saved['[data-details-unsaved]'].hidden, true);
  assert.equal(saved['[data-saved-destination]'].textContent, 'Egypt');
  assert.equal(saved['[data-reference]'].textContent, 'TNT-ENQ-ABCD1234');
  for (const reply of [{ ok: true, detailsSaved: false }, { ok: true }, {}, 'bad', { ok: true, detailsSaved: 'true' }]) {
    const f = await run(reply);
    assert.equal(f['[data-details-saved]'].hidden, true, 'no saved claim for ' + JSON.stringify(reply));
    assert.equal(f['[data-details-unsaved]'].hidden, false);
    assert.equal(f['[data-reference-copy]'].textContent, 'TNT-ENQ-ABCD1234', 'the reference is still shown');
  }
});
