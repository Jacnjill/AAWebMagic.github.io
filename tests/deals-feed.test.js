const assert = require('assert');
const fs = require('fs');
const path = require('path');
const feed = require('../js/deals-feed.js');

const now = new Date('2026-12-28T12:00:00.000Z');
const sample = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/deals-sample.json'), 'utf8'));
const cards = feed.selectPublicCards(sample, now);

assert.strictEqual(cards.length, 3, 'expired and unapproved-photo rows stay hidden');
assert.deepStrictEqual(cards.map((card) => card.hotel), [
  'Mediterra Art Hotel',
  'Belair Beach',
  'Eftalia Aqua Resort'
]);

const first = cards[0];
assert.strictEqual(first.eyebrow, 'Antalya · From London Gatwick');
assert.strictEqual(first.title, 'Mediterra Art Hotel 5 star');
assert.ok(first.title.split(' ').length <= 6);
assert.strictEqual(first.meta, '7 nights · All Inclusive · Departs 14 May 2027');
assert.strictEqual(first.priceLabel, 'From £670 pp');
assert.strictEqual(
  first.atolSmallPrint,
  'Flight-inclusive packages are financially protected by the ATOL scheme via Sample Holder Ltd (ATOL 0000). Tripntravel acts as agent.'
);
assert.ok(!/logo/i.test(first.atolSmallPrint));
assert.ok(first.heroImageUrl.indexOf('carousel') === -1);

for (const card of cards) {
  for (const key of feed.INTERNAL_FIELDS) {
    assert.ok(!(key in card), 'card must not expose ' + key);
  }
  const text = feed.whatsappText(card);
  const href = feed.whatsappHref(card);
  assert.ok(href.startsWith('https://wa.me/442045385838?text='));
  assert.ok(text.includes(card.destination));
  assert.ok(text.includes(card.hotel));
  assert.ok(text.includes(String(card.nights)));
  assert.ok(text.includes(card.departs));
  assert.ok(text.includes('£' + card.price));
  assert.ok(!/[\u2012\u2013\u2014\u2015]/.test(text), 'WhatsApp pre-fill must not use em-dashes');
  assert.ok(!/instal+ment|finance|supplier/i.test(text));
  assert.ok(!new RegExp(['je', 't2'].join(''), 'i').test(text));
  assert.ok(!new RegExp(['easy', 'jet'].join(''), 'i').test(text));
  assert.ok(!text.includes('Sample Holder'));
}

const mixed = {
  packages: [
    {
      status: 'shortlisted',
      publish_website: true,
      photos_approved: true,
      destination: 'Antalya',
      hotel_name: 'Hidden Shortlist Hotel',
      nights: 7,
      price_pp_gbp: 500,
      expires_at: '2027-12-31T00:00:00.000Z',
      approved_at: '2026-12-27T00:00:00.000Z'
    },
    {
      status: 'approved',
      publish_website: false,
      photos_approved: true,
      destination: 'Antalya',
      hotel_name: 'Hidden Channel Hotel',
      nights: 7,
      price_pp_gbp: 500,
      expires_at: '2027-12-31T00:00:00.000Z'
    },
    {
      status: 'approved',
      publish_website: true,
      photos_approved: true,
      destination: 'Antalya',
      hotel_name: 'Live Hotel',
      star_rating: 4,
      nights: 7,
      board_basis: 'all_inclusive',
      departure_airport: 'London Gatwick',
      departure_date: '2027-05-14',
      expires_at: '2027-12-31T00:00:00.000Z',
      price_pp_gbp: 640,
      approved_at: '2026-12-19T00:00:00.000Z',
      hero_image_url: 'https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/live-hotel/hero.jpg',
      carousel_asset_urls: ['https://cdn.example.com/carousel-slide.jpg'],
      cost_pp_gbp: 400,
      margin_pp_gbp: 240,
      margin_floor_gbp: 50,
      source_ref: 'secret'
    }
  ]
};
const live = feed.selectPublicCards(mixed, now);
assert.strictEqual(live.length, 1);
assert.strictEqual(live[0].hotel, 'Live Hotel');
assert.strictEqual(live[0].heroImageUrl, 'https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/live-hotel/hero.jpg');
assert.strictEqual(live[0].pricePerNightLabel, 'From £91 pp/night');
assert.strictEqual(feed.DEFAULT_FEED_URL, 'https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1');
assert.ok(!('cost_pp_gbp' in live[0]));
assert.ok(!JSON.stringify(live[0]).includes('secret'));
assert.ok(!JSON.stringify(live[0]).includes('carousel-slide'));

assert.deepStrictEqual(feed.selectPublicCards({ enabled: false, packages: mixed.packages }, now), []);
assert.deepStrictEqual(feed.selectPublicCards({ packages: [] }, now), []);
assert.deepStrictEqual(feed.selectPublicCards(null, now), []);
assert.strictEqual(feed.selectPublicCards(mixed.packages, now).length, 1);

const preview = feed.resolveFeedUrl({ search: '?deals_preview=sample' });
assert.strictEqual(preview.mode, 'sample');
assert.strictEqual(preview.url, 'data/deals-sample.json');

const override = feed.resolveFeedUrl({
  search: '?deals_feed=' + encodeURIComponent('https://example.com/feed.json'),
  origin: 'https://tripntravel.co.uk'
});
assert.strictEqual(override.url, 'https://example.com/feed.json');

const blocked = feed.resolveFeedUrl({
  search: '?deals_feed=' + encodeURIComponent('javascript:alert(1)'),
  origin: 'https://tripntravel.co.uk',
  configUrl: feed.DEFAULT_FEED_URL
});
assert.strictEqual(blocked.url, feed.DEFAULT_FEED_URL);

assert.strictEqual(feed.resolveFeedUrl({ enabled: false }).mode, 'disabled');
assert.strictEqual(
  feed.resolveFeedUrl({ configUrl: feed.DEFAULT_FEED_URL }).url,
  feed.DEFAULT_FEED_URL
);

const turkey = feed.filterCards(cards, { destination: 'turkey-packages' });
assert.ok(turkey.every((card) => /antalya|alanya/i.test(card.destination)));
assert.strictEqual(feed.filterCards(cards, { destination: 'greece-packages' }).length, 1);

// An explicit country takes priority over place names in hotel titles.
const resortCards = [
  { country: 'Spain', destination: 'Fuerteventura', hotel: 'Lara' },
  { destination: 'Ialyssos', hotel: 'Seaside' },
  { destination: 'Kiris / Kemer' },
  { destination: 'Hurghada' },
  { destination: 'Playa de Esquinzo' }
];
for (const [key, indices] of Object.entries({ spain: [0, 4], greece: [1], turkey: [2], egypt: [3] })) {
  assert.deepStrictEqual(feed.filterCards(resortCards, { destination: key + '-packages' }),
    indices.map(i => resortCards[i]));
}

for (const card of [{ country: 'Türkiye' }, { country: 'Turkiye' },
  { country: 'Unknown', destination: 'Antalya' }]) {
  assert.deepStrictEqual(feed.filterCards([card], { destination: 'turkey-packages' }), [card]);
  assert.deepStrictEqual(feed.applyFilters([card], { country: 'Turkey' }), [card]);
}

const carouselOnly = feed.selectPublicCards([{
  status: 'approved',
  publish_website: true,
  photos_approved: true,
  destination: 'Antalya',
  hotel_name: 'Photo Hotel',
  nights: 7,
  price_pp_gbp: 500,
  expires_at: '2027-12-31T00:00:00.000Z',
  hero_image_url: 'https://cdn.example.com/carousel/slide-1.jpg'
}], now);
assert.strictEqual(carouselOnly[0].heroImageUrl, '');

const longTitle = feed.selectPublicCards([{
  status: 'published',
  publish_website: true,
  photos_approved: true,
  destination: 'Antalya',
  hotel_name: 'Very Long Boutique Palace Resort And Spa Hotel',
  star_rating: 5,
  nights: 7,
  price_pp_gbp: 700,
  expires_at: '2027-12-31T00:00:00.000Z'
}], now);
assert.strictEqual(longTitle[0].title, 'Very Long Boutique Palace Resort And Spa Hotel 5 star');
assert.ok(longTitle[0].title.endsWith(' 5 star'), 'long hotel names keep the full star rating');
for (const stars of [3, 4, 5, '5']) {
  const result = feed.selectPublicCards([{ ...mixed.packages[2], hotel_name: 'Jasmine Palace Resort & Spa', star_rating: stars }], now);
  assert.ok(result[0].title.endsWith(' ' + stars + ' star'));
}

const root = path.join(__dirname, '..');
const renderer = fs.readFileSync(path.join(root, 'js/website-packages.js'), 'utf8');
const adapter = fs.readFileSync(path.join(root, 'js/deals-feed.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/site.css'), 'utf8');
assert.ok(!adapter.includes('innerHTML'));
assert.ok(!renderer.includes('innerHTML'));
assert.ok(renderer.includes('loadCmsPackages'));
assert.ok(renderer.includes('Enquire on WhatsApp'));
assert.ok(css.includes('aspect-ratio: 4 / 3'));
assert.ok(css.includes('aspect-ratio: 4 / 5'));
assert.ok(css.includes('object-fit: cover'));
assert.ok(css.includes('object-position: top'));
assert.ok(css.includes('.deal-card-atol'));
assert.ok(!/atol[-_ ]?logo/i.test(css + renderer + adapter + JSON.stringify(sample)));
assert.ok(!fs.readdirSync(path.join(root, 'images')).some((name) => /atol/i.test(name)));

for (const name of ['index.html', 'packages.html', 'turkey-holidays.html', 'topDeals.html', 'deal.html']) {
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  assert.ok(html.includes('js/deals-feed.js'), name + ' loads the deals feed adapter');
  assert.ok(!/\bATOL\b/.test(html.replace(/atol\.html/g, '')), name + ' keeps ATOL copy out of static HTML');
}

const hotlinked = feed.selectPublicCards([{
  status: 'approved',
  publish_website: true,
  photos_approved: true,
  destination: 'Antalya',
  hotel_name: 'Hotlink Hotel',
  nights: 7,
  price_pp_gbp: 500,
  expires_at: '2027-12-31T00:00:00.000Z',
  hero_image_url: 'https://travelisto.com/wp-content/uploads/hotel.jpg'
}], now);
assert.strictEqual(hotlinked[0].heroImageUrl, '');
assert.strictEqual(hotlinked[0].pricePerNightLabel, 'From £71 pp/night');

console.log('deals feed tests passed');

// Deal reference: the WhatsApp pre-fill ends with "Ref: <code>" when the feed supplies one.
{
  const rows = JSON.parse(JSON.stringify(sample));
  const list = Array.isArray(rows) ? rows : rows.packages;
  const target = list.find((row) => (row.hotel_name || row.hotel) === 'Mediterra Art Hotel');
  target.deal_ref = 'TNT-TR-MEDITERRA-0514';
  const withRef = feed.selectPublicCards(rows, now);
  const refCard = withRef.find((card) => card.hotel === 'Mediterra Art Hotel');
  assert.strictEqual(refCard.dealRef, 'TNT-TR-MEDITERRA-0514');
  assert.ok(feed.whatsappText(refCard).endsWith('. Ref: TNT-TR-MEDITERRA-0514'), feed.whatsappText(refCard));
  assert.ok(decodeURIComponent(feed.whatsappHref(refCard)).endsWith('Ref: TNT-TR-MEDITERRA-0514'));
  const noRef = withRef.find((card) => card.hotel !== 'Mediterra Art Hotel');
  assert.strictEqual(noRef.dealRef, '');
  assert.ok(!/Ref:/.test(feed.whatsappText(noRef)), 'no ref means the message is unchanged');
  target.short_ref = 'HRG-00I9';
  const invalid = feed.findDeal(rows, { ref: refCard.dealRef }, now);
  assert.strictEqual(feed.whatsappText(invalid), feed.whatsappText(refCard));
  assert.strictEqual(feed.findDeal(rows, { ref: target.short_ref }, now), null);
  target.deal_ref = 'supplier-cost-123';
  assert.strictEqual(feed.selectPublicCards(rows, now).find((card) => card.hotel === 'Mediterra Art Hotel').dealRef, '', 'malformed refs are ignored');
  console.log('deal ref checks passed');
}

// Live feed shape (marketing-packages?public=1). Values mirror the real Elba Lucía and Limak Limra rows.
{
  const liveNow = new Date('2026-12-29T12:00:00.000Z');
  const base = {
    status: 'approved',
    nights: 7,
    board_basis: 'All Inclusive',
    departure_airport: 'Gatwick',
    expires_at: '2027-01-04T23:59:59+00:00',
    approved_at: '2026-12-29T09:23:46.808014+00:00',
    atol_holder_name: 'Sample Holder Ltd',
    atol_number: '0000',
    atol_small_print: 'Flight-inclusive packages are financially protected by the ATOL scheme via Sample Holder Ltd (ATOL 0000). Tripntravel acts as agent.',
    customer_summary: '7 nights All Inclusive from Gatwick, return flights included.'
  };
  const livePayload = { packages: [
    { ...base, id: 'id-elba', short_ref: 'HRG-0019', website_slug: 'spain-elba-lucia-2027-03-06', deal_ref: 'TNT-ES-ELBA-0306', country: 'Spain',
      destination: 'Nuevo Horizonte, Fuerteventura', hotel_name: 'Elba Lucía Sport & Suite Hotel', star_rating: 3,
      departure_date: '2027-03-06', price_pp_gbp: 585, price_pp_per_night_gbp: 83.57 },
    { ...base, id: 'id-limak', website_slug: 'turkey-limak-limra-2027-02-23', deal_ref: 'TNT-TR-LIMAK-0223', country: 'Turkey',
      destination: 'Kiris, Dalaman Area', hotel_name: 'Limak Limra Hotel & Resort', star_rating: 5,
      departure_date: '2027-02-23', price_pp_gbp: 434, price_pp_per_night_gbp: 62 },
    { ...base, id: 'id-jasmine', website_slug: 'egypt-jasmine-2027-01-24', deal_ref: 'TNT-EG-JASMINE-0124', country: 'Egypt',
      destination: 'Hurghada, Egypt', hotel_name: 'Jasmine Palace Resort & Spa', star_rating: 5,
      departure_date: '2027-01-24', price_pp_gbp: 562, price_pp_per_night_gbp: 80.29 },
    { ...base, id: 'id-ramada', website_slug: 'turkey-ramada-2027-04-16', deal_ref: 'TNT-TR-RAMADA-0416', country: 'Turkey',
      destination: 'Antalya, Antalya Area', hotel_name: 'Ramada Resort by Wyndham Lara', star_rating: 5,
      departure_airport: 'Stansted', departure_date: '2027-04-16', price_pp_gbp: 663, customer_summary: '7 nights All Inclusive in Antalya.' },
    { ...base, id: 'id-expired', deal_ref: 'TNT-GR-OLD-0101', country: 'Greece', destination: 'Rhodes', hotel_name: 'Expired Hotel',
      departure_date: '2027-01-01', price_pp_gbp: 400, expires_at: '2026-12-01T00:00:00+00:00' }
  ] };
  const liveCards = feed.selectPublicCards(livePayload, liveNow);
  assert.strictEqual(liveCards.length, 4, 'expired live rows stay hidden');
  const elba = liveCards.find((card) => card.dealRef === 'TNT-ES-ELBA-0306');

  // Every date carries a 4-digit year.
  assert.strictEqual(feed.formatDate('2027-01-24'), '24 Jan 2027');
  assert.strictEqual(feed.formatDate('2027-13-01'), '');
  assert.strictEqual(feed.formatDate('not a date'), '');
  assert.strictEqual(elba.departs, '6 Mar 2027');
  for (const card of liveCards) {
    for (const label of [card.departs, card.returns, card.priceChecked, card.expires]) {
      assert.match(label, /^\d{1,2} [A-Z][a-z]{2} \d{4}$/, 'dates show the year: ' + label);
    }
  }

  // Return date = departure date + nights, across month and year ends.
  assert.strictEqual(feed.returnDate('2027-03-06', 7), '2027-03-13');
  assert.strictEqual(feed.returnDate('2027-02-23', 7), '2027-03-02');
  assert.strictEqual(feed.returnDate('2026-12-28', 7), '2027-01-04');
  assert.strictEqual(feed.returnDate('2028-02-25', 4), '2028-02-29', 'leap years are handled');
  assert.strictEqual(feed.returnDate('2027-03-06', 0), '');
  assert.strictEqual(feed.returnDate('', 7), '');
  assert.strictEqual(elba.returns, '13 Mar 2027');
  assert.strictEqual(elba.datesLabel, '6 Mar 2027 to 13 Mar 2027 (7 nights)');

  // Price for 2 adults sharing.
  assert.strictEqual(feed.totalFor(585), 1170);
  assert.strictEqual(feed.totalFor(585.5), 1171);
  assert.strictEqual(feed.totalFor(0), 0);
  assert.strictEqual(feed.formatMoney(1170), '£1,170');
  assert.strictEqual(feed.formatMoney(12345.5), '£12,345.50');
  assert.strictEqual(elba.basisLabel, 'Based on 2 adults sharing');
  assert.strictEqual(elba.total, 1170);
  assert.strictEqual(elba.pricePpLabel, '£585 pp');
  assert.strictEqual(elba.totalLabel, '£1,170 total for 2');
  assert.strictEqual(elba.priceSummary, '£585 pp · £1,170 total for 2');
  assert.strictEqual(elba.board, 'All Inclusive');

  // Price checked comes from updated_at, else approved_at, and only when present.
  assert.strictEqual(feed.formatStamp('2026-12-29T09:23:46.808014+00:00'), '29 Dec 2026');
  assert.strictEqual(feed.formatStamp('2026-06-30T23:30:00+00:00'), '1 Jul 2026', 'UK summer time moves a late UTC stamp to the next day');
  assert.strictEqual(feed.formatStamp(''), '');
  assert.strictEqual(elba.priceCheckedLabel, 'Price checked on 29 Dec 2026');
  assert.strictEqual(elba.expiresLabel, 'Offer expires 4 Jan 2027');
  const updated = feed.selectPublicCards([{ ...livePayload.packages[0], updated_at: '2026-12-30T10:00:00Z' }], liveNow)[0];
  assert.strictEqual(updated.priceCheckedLabel, 'Price checked on 30 Dec 2026');
  const unchecked = feed.selectPublicCards([{ ...livePayload.packages[0], approved_at: null }], liveNow)[0];
  assert.strictEqual(unchecked.priceCheckedLabel, '', 'no date, no price-checked line');

  // Inclusions only when the feed states them.
  assert.deepStrictEqual(elba.inclusions, ['Return flights included']);
  assert.deepStrictEqual(liveCards.find((card) => card.dealRef === 'TNT-TR-RAMADA-0416').inclusions, [], 'no claim without feed copy');
  assert.deepStrictEqual(feed.inclusionsFor({ customer_summary: 'Return flights included. Transfers not included.' }), ['Return flights included']);
  assert.deepStrictEqual(feed.inclusionsFor({ customer_summary: '7 nights in Hurghada with flights.' }), [], 'loose wording is not an inclusion');
  for (const card of liveCards) {
    assert.ok(!card.inclusions.some((item) => /luggage|bag|transfer/i.test(item)), 'luggage and transfers are never invented');
  }

  // Full ATOL line, untouched.
  assert.strictEqual(elba.atolSmallPrint, base.atol_small_print);

  // Limak Limra is shown in Kiriş, Kemer, everywhere the destination is used.
  const limak = liveCards.find((card) => card.dealRef === 'TNT-TR-LIMAK-0223');
  assert.strictEqual(feed.normaliseDestination(livePayload.packages[1]), 'Kiriş, Kemer (Antalya Area)');
  assert.strictEqual(limak.destination, 'Kiriş, Kemer (Antalya Area)');
  assert.ok(limak.eyebrow.startsWith('Kiriş, Kemer (Antalya Area) · From Gatwick'));
  assert.ok(feed.whatsappText(limak).includes('Kiriş, Kemer (Antalya Area)'));
  assert.ok(!/dalaman/i.test(feed.whatsappText(limak)));
  assert.strictEqual(feed.normaliseDestination({ hotel_name: 'Limak Limra Hotel & Resort', destination: 'Kemer, Antalya' }), 'Kemer, Antalya', 'a correct label is left alone');
  assert.strictEqual(feed.normaliseDestination({ hotel_name: 'Other Hotel', destination: 'Kiris, Dalaman Area' }), 'Kiris, Dalaman Area', 'other hotels are left alone');
  assert.strictEqual(feed.filterCards(liveCards, { destination: 'turkey-packages' }).length, 2);
  assert.strictEqual(feed.filterCards(liveCards, { destination: 'egypt-packages' }).length, 1);

  // Deal lookup by deal_ref (any case), legacy slug or id, and a friendly miss.
  assert.strictEqual(elba.detailHref, '/deal.html?ref=TNT-ES-ELBA-0306');
  assert.strictEqual(feed.findDeal(livePayload, { ref: 'TNT-ES-ELBA-0306' }, liveNow).hotel, 'Elba Lucía Sport & Suite Hotel');
  assert.strictEqual(feed.findDeal(livePayload, { ref: 'tnt-es-elba-0306' }, liveNow).dealRef, 'TNT-ES-ELBA-0306');
  assert.strictEqual(feed.findDeal(livePayload, { id: 'spain-elba-lucia-2027-03-06' }, liveNow).dealRef, 'TNT-ES-ELBA-0306');
  assert.strictEqual(feed.findDeal(livePayload, { id: 'id-limak' }, liveNow).dealRef, 'TNT-TR-LIMAK-0223');
  assert.strictEqual(feed.findDeal(livePayload, { ref: 'TNT-XX-NOPE-0000' }, liveNow), null);
  assert.strictEqual(feed.findDeal(livePayload, { ref: 'TNT-GR-OLD-0101' }, liveNow), null, 'expired deals are not found');
  assert.strictEqual(feed.findDeal(livePayload, {}, liveNow), null);
  assert.strictEqual(feed.findDeal(null, { ref: 'TNT-ES-ELBA-0306' }, liveNow), null);

  for (const ref of ['hrg 0019 w', 'tnt es elba 0306', 'HRG-0019', ' hrg - 0019 - w ', 'HRG-0019-F', 'HRG-0019-C', 'HRG-0019-A']) {
    assert.strictEqual(feed.findDeal(livePayload, { ref }, liveNow).dealRef, elba.dealRef);
  }
  assert.strictEqual(feed.findDeal(livePayload, { ref: 'HRG-0019-X' }, liveNow), null);

  // WhatsApp always uses the W channel, even when opened by TNT reference.
  const found = feed.findDeal(livePayload, { ref: 'tnt-es-elba-0306' }, liveNow);
  const message = feed.whatsappText(found);
  assert.ok(message.endsWith('. (ref HRG-0019-W)'), message);
  assert.ok(message.includes('departing 6 Mar 2027'), message);
  assert.ok(decodeURIComponent(feed.whatsappHref(found).split('text=')[1]).endsWith('(ref HRG-0019-W)'));
  for (const card of liveCards) {
    const text = [card.datesLabel, card.priceSummary, card.basisLabel, card.priceCheckedLabel, card.expiresLabel, feed.whatsappText(card)].join(' ');
    assert.ok(!/[‒\u2013\u2014―]/.test(text), 'customer copy has no dashes');
  }

  // Filter options come from the feed.
  const options = feed.filterOptions(liveCards);
  assert.deepStrictEqual(options.countries, ['Egypt', 'Spain', 'Turkey']);
  assert.deepStrictEqual(options.airports, ['Gatwick', 'Stansted']);
  assert.deepStrictEqual(options.months, [
    { value: '2027-01', label: 'Jan 2027' },
    { value: '2027-02', label: 'Feb 2027' },
    { value: '2027-03', label: 'Mar 2027' },
    { value: '2027-04', label: 'Apr 2027' }
  ]);

  // Filtering by country, airport and month.
  const refs = (list) => list.map((card) => card.dealRef);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { country: 'Turkey' })), ['TNT-TR-LIMAK-0223', 'TNT-TR-RAMADA-0416']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { airport: 'Stansted' })), ['TNT-TR-RAMADA-0416']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { month: '2027-03' })), ['TNT-ES-ELBA-0306']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { country: 'Turkey', airport: 'Gatwick' })), ['TNT-TR-LIMAK-0223']);
  assert.deepStrictEqual(feed.applyFilters(liveCards, { country: 'Greece' }), [], 'no match gives an empty list');

  // Sorting: price low to high is the default.
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, {})), ['TNT-TR-LIMAK-0223', 'TNT-EG-JASMINE-0124', 'TNT-ES-ELBA-0306', 'TNT-TR-RAMADA-0416']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { sort: 'nonsense' })), refs(feed.applyFilters(liveCards, { sort: 'price-asc' })));
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { sort: 'price-desc' })), ['TNT-TR-RAMADA-0416', 'TNT-ES-ELBA-0306', 'TNT-EG-JASMINE-0124', 'TNT-TR-LIMAK-0223']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { sort: 'date-asc' })), ['TNT-EG-JASMINE-0124', 'TNT-TR-LIMAK-0223', 'TNT-ES-ELBA-0306', 'TNT-TR-RAMADA-0416']);
  assert.strictEqual(liveCards.length, 4, 'sorting does not change the original list');

  assert.strictEqual(feed.hasActiveFilters({ sort: 'price-desc' }), false, 'sorting alone is not a filter');
  assert.strictEqual(feed.hasActiveFilters({ month: '2027-03' }), true);
  assert.strictEqual(feed.resultCountLabel(12, 12), 'Showing 12 of 12 holidays');
  assert.strictEqual(feed.resultCountLabel(1, 1), 'Showing 1 of 1 holiday');

  // Price-range and board filters are built only from the deals shown.
  assert.deepStrictEqual(options.prices, [
    { value: '0-500', label: 'Under £500 pp' },
    { value: '500-750', label: '£500 to £749 pp' }
  ], 'only bands that hold a shown deal are offered');
  assert.deepStrictEqual(options.boards, ['All Inclusive']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { price: '0-500' })), ['TNT-TR-LIMAK-0223']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { price: '500-750', sort: 'price-desc' })),
    ['TNT-TR-RAMADA-0416', 'TNT-ES-ELBA-0306', 'TNT-EG-JASMINE-0124']);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { price: '1500-' })), []);
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { price: 'rubbish' })).length, 4, 'an unknown band is ignored');
  assert.deepStrictEqual(refs(feed.applyFilters(liveCards, { board: 'All Inclusive', country: 'Turkey' })), ['TNT-TR-LIMAK-0223', 'TNT-TR-RAMADA-0416']);
  assert.deepStrictEqual(feed.applyFilters(liveCards, { board: 'Half board' }), []);
  assert.strictEqual(feed.hasActiveFilters({ price: '0-500' }), true);
  assert.strictEqual(feed.hasActiveFilters({ board: 'All Inclusive' }), true);
  const mixed = feed.filterOptions([...liveCards,
    ...feed.selectPublicCards([{ ...livePayload.packages[0], deal_ref: 'TNT-ES-HB-0306', board_basis: 'half_board', price_pp_gbp: 1600 }], liveNow)]);
  assert.deepStrictEqual(mixed.boards, ['All Inclusive', 'Half board']);
  assert.deepStrictEqual(mixed.prices.map((p) => p.value), ['0-500', '500-750', '1500-']);
  assert.strictEqual(mixed.prices[2].label, '£1,500 pp and over');

  // Lowest current per-person price for the homepage line. No deals, no price.
  assert.strictEqual(feed.lowestPrice(liveCards), 434);
  assert.strictEqual(feed.lowestPrice([]), null);
  assert.strictEqual(feed.lowestPrice(feed.selectPublicCards({ packages: [] }, liveNow)), null);

  // Booking facts: shown only when the feed or a labelled summary line confirms them.
  const lines = ['Room type', 'Bags', 'Transfers', 'Flight times', 'Airline', 'Deposit', 'Balance due'];
  assert.deepStrictEqual(elba.bookingFacts.map((f) => f.label), lines);
  assert.ok(elba.bookingFacts.every((f) => f.shown === 'Confirmed at quote' && !f.confirmed),
    'nothing is confirmed by "7 nights All Inclusive from Gatwick, return flights included."');
  const confirmed = feed.bookingFacts({
    room_type: 'Double room, sea view', baggage_allowance: '20kg hold bag each', transfers_included: true,
    outbound_flight_time: '06:15', return_flight_time: '21:40', airline: 'Je' + 't2', deposit_pp_gbp: 75,
    balance_due_date: '2027-01-20', cost_pp_gbp: 400, margin_pp_gbp: 50, source_ref: 'SUPPLIER-123'
  });
  const byLabel = Object.fromEntries(confirmed.map((f) => [f.label, f.shown]));
  assert.deepStrictEqual(byLabel, {
    'Room type': 'Double room, sea view',
    Bags: '20kg hold bag each',
    Transfers: 'Included',
    'Flight times': 'Out 06:15, back 21:40',
    Airline: 'Confirmed at quote',
    Deposit: '£75 pp',
    'Balance due': '20 Jan 2027'
  }, 'supplier names are stripped, so a supplier airline falls back to Confirmed at quote');
  assert.ok(!JSON.stringify(confirmed).match(/400|50\b|SUPPLIER/), 'cost, margin and source never reach the facts');
  const fromSummary = Object.fromEntries(feed.bookingFacts({
    customer_summary: 'Room type: Family room. 23kg hold luggage included. Return transfers included. Airline: Sky Example. Deposit: £50 pp. Balance due: 10 Feb 2027.'
  }).map((f) => [f.label, f.shown]));
  assert.strictEqual(fromSummary['Room type'], 'Family room');
  assert.strictEqual(fromSummary.Bags, '23kg hold luggage included');
  assert.strictEqual(fromSummary.Transfers, 'Included');
  assert.strictEqual(fromSummary.Airline, 'Sky Example');
  assert.strictEqual(fromSummary.Deposit, '£50 pp');
  assert.strictEqual(fromSummary['Balance due'], '10 Feb 2027');
  assert.strictEqual(fromSummary['Flight times'], 'Confirmed at quote');
  const negative = Object.fromEntries(feed.bookingFacts({ customer_summary: 'Transfers not included. Hold luggage not included.' })
    .map((f) => [f.label, f.shown]));
  assert.strictEqual(negative.Transfers, 'Confirmed at quote', 'a negative sentence is not read as included');
  assert.strictEqual(negative.Bags, 'Confirmed at quote');
  assert.strictEqual(feed.bookingFacts({ transfers_included: false })[2].shown, 'Not included');
  // Free-text summary values: no commission or internals, no placeholders, no truncated money.
  const risky = Object.fromEntries(feed.bookingFacts({
    customer_summary: 'Room: Double, commission £50. Deposit: £49.99 per person. Airline: TBC. Flights: Included. Balance due: TBA.'
  }).map((f) => [f.label, f.shown]));
  assert.strictEqual(risky['Room type'], 'Confirmed at quote', 'a value mentioning commission is dropped whole');
  assert.strictEqual(risky.Deposit, '£49.99 per person', 'pence are kept');
  assert.strictEqual(risky.Airline, 'Confirmed at quote', 'TBC is not a confirmed airline');
  assert.strictEqual(risky['Flight times'], 'Confirmed at quote', '"Flights: Included" is not a flight time');
  assert.strictEqual(risky['Balance due'], 'Confirmed at quote', 'TBA is not a confirmed date');
  assert.ok(!JSON.stringify(risky).match(/commission|£50\b/i));
  for (const word of ['cost £400', 'margin £30', 'net rate £410', 'supplier ref 99', 'markup 10%', 'to be confirmed', 'TBC']) {
    assert.strictEqual(feed.bookingFacts({ room_type: 'Double, ' + word })[0].shown, 'Confirmed at quote', word);
  }
  for (const value of ['TBC', 'TBA', 'Included', 'n/a', 'Pending']) {
    const facts = Object.fromEntries(feed.bookingFacts({ room_type: value, airline: value, flight_times: value }).map((f) => [f.label, f.confirmed]));
    assert.deepStrictEqual([facts['Room type'], facts.Airline, facts['Flight times']], [false, false, false], value + ' is a placeholder');
  }
  const timed = Object.fromEntries(feed.bookingFacts({
    customer_summary: 'Room: Ground floor double. Flights: Out 07:15, back 19:40. Deposit: £1,299.50 total.'
  }).map((f) => [f.label, f.shown]));
  assert.strictEqual(timed['Room type'], 'Ground floor double');
  assert.strictEqual(timed['Flight times'], 'Out 07:15, back 19:40');
  assert.strictEqual(timed.Deposit, '£1,299.50 total');
  assert.strictEqual(feed.AVAILABILITY_NOTE, 'Availability and the final price are confirmed when we quote. Nothing is booked until you agree.');

  // Renderers: skeleton cap, slow-load message, filter bar and detail page.
  const detail = fs.readFileSync(path.join(root, 'js/deal-detail.js'), 'utf8');
  for (const source of [renderer, detail]) {
    assert.ok(!source.includes('innerHTML'), 'feed content renders as text');
    assert.ok(!/[‒\u2013\u2014―]/.test(source), 'no dashes in renderer copy');
    assert.ok(source.includes("Our latest deals are taking a moment to load. Message us on WhatsApp and we will send you today's options straight away."));
  }
  assert.ok(renderer.includes('MAX_SKELETONS = 3'));
  assert.ok(renderer.includes('SLOW_LOAD_MS = 6000'));
  assert.ok(renderer.includes('View full details'));
  assert.ok(renderer.includes('data-deal-filters'));
  assert.ok(detail.includes('findDeal'));
  assert.ok(detail.includes("'/packages.html'"));
  for (const name of fs.readdirSync(root).filter((file) => file.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(root, name), 'utf8');
    const skeletons = (html.match(/class="deal-card deal-card-skeleton"/g) || []).length;
    assert.ok(skeletons <= 3, name + ' shows at most 3 loading cards');
  }
  const dealHtml = fs.readFileSync(path.join(root, 'deal.html'), 'utf8');
  assert.ok(dealHtml.includes('data-deal-detail'));
  assert.ok(dealHtml.indexOf('js/deals-feed.js') < dealHtml.indexOf('js/deal-detail.js'));
  assert.ok(fs.readFileSync(path.join(root, 'packages.html'), 'utf8').includes('data-deal-filters'));
  assert.ok(!/\.deal-card-atol[^{]*\{[^}]*(line-clamp:\s*\d|max-height:\s*\d|text-overflow:\s*ellipsis)/.test(css), 'the ATOL line is never truncated');

  console.log('deal clarity checks passed');
}
