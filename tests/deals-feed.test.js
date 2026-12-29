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
assert.strictEqual(first.meta, '7 nights · All Inclusive · Departs 14 May');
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
  target.deal_ref = 'supplier-cost-123';
  assert.strictEqual(feed.selectPublicCards(rows, now).find((card) => card.hotel === 'Mediterra Art Hotel').dealRef, '', 'malformed refs are ignored');
  console.log('deal ref checks passed');
}
