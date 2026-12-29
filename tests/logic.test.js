const assert = require('assert');
const L = require('../js/logic.js');

function daysAgo(n) {
  const d = new Date();
  const utc = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  utc.setUTCDate(utc.getUTCDate() - n);
  return utc.toISOString().slice(0, 10);
}

const fresh = {
  id: 'real',
  placeholder: false,
  title: 'Turkey week',
  fromPricePP: 499,
  priceCheckedDate: daysAgo(7),
  nights: 7,
  board: 'Bed and breakfast',
  departureAirport: 'Manchester'
};
assert.strictEqual(L.isDealShowable(fresh, new Date(), 7), true);
assert.strictEqual(L.isDealShowable(Object.assign({}, fresh, { priceCheckedDate: daysAgo(8) }), new Date(), 7), false);
assert.strictEqual(L.isDealShowable(Object.assign({}, fresh, { placeholder: true, priceCheckedDate: daysAgo(0) }), new Date(), 7), false);
assert.strictEqual(L.isDealShowable(Object.assign({}, fresh, { fromPricePP: 0 }), new Date(), 7), false);
assert.strictEqual(L.isDealShowable(Object.assign({}, fresh, { title: '{{PLACEHOLDER: deal title}}' }), new Date(), 7), false);

assert.strictEqual(L.needsAdviser('Spain', false), false);
assert.strictEqual(L.needsAdviser('Turkey', false), false);
assert.strictEqual(L.needsAdviser('Greece', false), false);
assert.strictEqual(L.needsAdviser('Egypt', false), false, 'Egypt deals are live, so Egypt is quoted directly');
assert.strictEqual(L.needsAdviser('Surprise me', false), true);
assert.strictEqual(L.needsAdviser('Other', false), true);
assert.strictEqual(L.needsAdviser('Spain', true), true);
assert.deepStrictEqual(L.coreDestinations([]).choices, ['Spain', 'Turkey', 'Greece', 'Egypt', 'Surprise me', 'Other']);

const registry = require('../source-phrases.json');
const { phrases } = registry;
assert.strictEqual(registry.scheme_version, 1);
assert.strictEqual(new Set(phrases.map(row => row.id)).size, phrases.length);
assert.strictEqual(new Set(phrases.map(row => L.phraseKey(row.phrase))).size, phrases.length);
for (const row of phrases) {
  assert.deepStrictEqual(Object.keys(row), ['id', 'kind', 'phrase', 'meaning', 'page', 'location']);
  assert.ok(!/[#\p{Cf}]|ref\s*:/iu.test(row.phrase), row.id);
}
const wrapper = require('fs').readFileSync(require.resolve('../js/source-phrases.js'), 'utf8');
assert.strictEqual(wrapper.split('window.TNTSourcePhrases = ')[1].replace(/;\n$/, '\n'),
  require('fs').readFileSync(require.resolve('../source-phrases.json'), 'utf8'));

const faith = L.buildQuoteMessage({
  tripType: 'Faith & heritage',
  destination: 'Turkey',
  month: '2027-06',
  monthLabel: 'June 2027',
  flexible: true,
  from: 'Manchester',
  adults: 2,
  children: 1,
  ages: ['7'],
  budget: '£400\u2013£700',
  extras: ['Halal food', 'Private pool'],
  flightOnly: false
}, { source: 'instagram', campaign: 'ramadan' });
assert.ok(faith.startsWith(L.sourcePhrase('W-ENQUIRY-MM') + '\n'));
assert.ok(faith.includes('Trip type: Faith & heritage'));
assert.ok(faith.includes('Destination: Turkey'));
assert.ok(faith.includes('When: June 2027 (flexible)'));
assert.ok(faith.includes('From: Manchester'));
assert.ok(faith.includes('Travellers: 2 adults, 1 child aged 7'));
assert.ok(faith.includes('Budget: £400\u2013£700'));
assert.ok(faith.includes('Extras: Halal food, Private pool'));
assert.ok(!/Ref:|instagram|ramadan/.test(faith));
assert.ok(!faith.includes('A travel adviser will reply to you'));
assert.ok(!faith.includes('Chat to Trip N Travel on WhatsApp'));

const other = L.buildQuoteMessage({
  tripType: 'Budget adventure',
  destination: 'Other',
  destinationOther: 'Portugal',
  flexible: true,
  from: 'Cardiff',
  adults: 1,
  children: 0,
  ages: [],
  budget: 'Under £400',
  extras: [],
  flightOnly: false
}, {});
assert.ok(other.startsWith(L.sourcePhrase('W-ENQUIRY-MM') + '\n'));
assert.ok(!other.includes('A travel adviser will reply to you'));
assert.ok(other.includes('Chat to Trip N Travel on WhatsApp'));
assert.ok(!other.includes('Ref:'));
const href = L.waHref('442045385838', other);
assert.ok(href.startsWith('https://wa.me/442045385838?text='));
assert.ok(href.includes(encodeURIComponent(L.sourcePhrase('W-ENQUIRY-MM'))));
assert.strictEqual(decodeURIComponent(href.split('text=')[1]), other);

const plan = L.balancePlan({
  price: 1000,
  deposit: 100,
  departureMonth: '2027-07',
  weeks: 10,
  today: new Date(Date.UTC(2026, 9, 16))
});
assert.strictEqual(plan.ok, true);
assert.strictEqual(plan.dueLabel, '22 April 2027');
assert.match(plan.text, /^£100 deposit today, then about £\d+ a month, fully paid before you travel\.$/);
assert.ok(!/[\u2014]/.test(plan.text), 'no em-dash in customer copy');

const soon = L.balancePlan({
  price: 500,
  deposit: 100,
  departureMonth: '2026-11',
  weeks: 10,
  today: new Date(Date.UTC(2026, 9, 16))
});
assert.strictEqual(soon.kind, 'soon');

/* Selection-aware WhatsApp opener */
assert.strictEqual(
  L.buildSelectionMessage({ destination: 'Turkey', when: 'June', adults: 2, children: 2 }),
  "Hi Trip N Travel, I'd like a quote for Turkey in June for 2 adults and 2 children."
);
assert.strictEqual(
  L.buildSelectionMessage({ destination: 'Spain', adults: 1, children: 1, ages: ['7'] }),
  "Hi Trip N Travel, I'd like a quote for Spain for 1 adult and 1 child aged 7."
);
assert.strictEqual(
  L.buildSelectionMessage({ destination: 'Other', destinationOther: 'Portugal', when: 'Flexible' }),
  "Hi Trip N Travel, I'd like a quote for Portugal with flexible dates."
);
assert.strictEqual(
  L.buildSelectionMessage({ destination: 'Greece', flightOnly: true, from: 'Cardiff' }),
  "Hi Trip N Travel, I'd like a quote for flights only to Greece flying from Cardiff."
);
assert.strictEqual(L.buildSelectionMessage({ destination: 'Not sure', when: '  ' }), '');
assert.strictEqual(L.buildSelectionMessage({ interest: 'holiday packages' }), '');
assert.strictEqual(
  L.buildSelectionMessage({ adults: 2, interest: 'holiday packages' }),
  "Hi Trip N Travel, I'd like a quote for the holiday packages for 2 adults."
);
/* Personal details and prices are never used, even if passed in */
const leaky = L.buildSelectionMessage({
  destination: 'Turkey', email: 'a@b.co', phone: '07700900123', name: 'Sam', budget: '£400\u2013£700', message: 'secret'
});
assert.ok(!/@|07700|Sam|£|secret/.test(leaky));

/* Dates in customer copy carry the year */
assert.strictEqual(L.formatChecked('2026-12-29'), '29 December 2026');
assert.strictEqual(L.monthLabel('2027-03'), 'March 2027');

/* Deal cards and the detail page share the same feed logic */
{
  const feed = require('../js/deals-feed.js');
  const now = new Date('2026-12-29T12:00:00.000Z');
  const row = {
    status: 'approved', id: 'id-elba', website_slug: 'spain-elba-lucia-2027-03-06', deal_ref: 'TNT-ES-ELBA-0306',
    country: 'Spain', destination: 'Nuevo Horizonte, Fuerteventura', hotel_name: 'Elba Lucía Sport & Suite Hotel',
    star_rating: 3, nights: 7, board_basis: 'All Inclusive', departure_airport: 'Gatwick', departure_date: '2027-03-06',
    expires_at: '2027-01-04T23:59:59+00:00', price_pp_gbp: 585, approved_at: '2026-12-29T09:23:46.808014+00:00',
    customer_summary: '7 nights All Inclusive in Nuevo Horizonte from Gatwick, return flights included.'
  };
  const card = feed.findDeal({ packages: [row] }, { ref: 'tnt-es-elba-0306' }, now);
  assert.strictEqual(card.datesLabel, '6 Mar 2027 to 13 Mar 2027 (7 nights)');
  assert.strictEqual(card.basisLabel, 'Based on 2 adults sharing');
  assert.strictEqual(card.priceSummary, '£585 pp · £1,170 total for 2');
  assert.strictEqual(card.priceCheckedLabel, 'Price checked on 29 Dec 2026');
  assert.deepStrictEqual(card.inclusions, ['Return flights included']);
  assert.ok(feed.whatsappText(card).endsWith('Ref: TNT-ES-ELBA-0306'));
  const limak = feed.selectPublicCards([{ ...row, deal_ref: 'TNT-TR-LIMAK-0223', hotel_name: 'Limak Limra Hotel & Resort', destination: 'Kiris, Dalaman Area' }], now)[0];
  assert.strictEqual(limak.destination, 'Kiriş, Kemer (Antalya Area)');
  const cards = feed.selectPublicCards({ packages: [
    row,
    { ...row, deal_ref: 'TNT-EG-JASMINE-0124', country: 'Egypt', departure_date: '2027-01-24', price_pp_gbp: 562 },
    { ...row, deal_ref: 'TNT-TR-RAMADA-0416', country: 'Turkey', departure_airport: 'Stansted', departure_date: '2027-04-16', price_pp_gbp: 663 }
  ] }, now);
  const refs = (list) => list.map((item) => item.dealRef);
  assert.deepStrictEqual(refs(feed.applyFilters(cards, { country: 'Egypt' })), ['TNT-EG-JASMINE-0124']);
  assert.deepStrictEqual(refs(feed.applyFilters(cards, { airport: 'Stansted' })), ['TNT-TR-RAMADA-0416']);
  assert.deepStrictEqual(refs(feed.applyFilters(cards, { month: '2027-03' })), ['TNT-ES-ELBA-0306']);
  assert.deepStrictEqual(refs(feed.applyFilters(cards, { sort: 'price-asc' })), ['TNT-EG-JASMINE-0124', 'TNT-ES-ELBA-0306', 'TNT-TR-RAMADA-0416']);
  assert.deepStrictEqual(refs(feed.applyFilters(cards, { sort: 'price-desc' })), ['TNT-TR-RAMADA-0416', 'TNT-ES-ELBA-0306', 'TNT-EG-JASMINE-0124']);
  assert.deepStrictEqual(refs(feed.applyFilters(cards, { sort: 'date-asc' })), ['TNT-EG-JASMINE-0124', 'TNT-ES-ELBA-0306', 'TNT-TR-RAMADA-0416']);
}

/* Holiday finder airports: each London airport by name, plus the UK regional airports */
{
  const source = require('fs').readFileSync(require.resolve('../js/matchmaker.js'), 'utf8');
  const list = source.match(/var AIRPORTS = \[([^\]]+)\]/)[1];
  const airports = [...list.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.ok(!airports.includes('London (any)'));
  for (const name of ['London Heathrow', 'London Gatwick', 'London Stansted', 'London Luton', 'Birmingham', 'Manchester',
    'East Midlands', 'Leeds Bradford', 'Newcastle', 'Cardiff', 'Edinburgh', 'Glasgow', 'Belfast', 'Other']) {
    assert.ok(airports.includes(name), 'finder offers ' + name);
  }
  assert.strictEqual(airports[airports.length - 1], 'Other');
  assert.strictEqual(new Set(airports).size, airports.length);
}

console.log('logic tests passed');
