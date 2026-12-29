/* Desktop WhatsApp QR modal and click-time message. Needs playwright-core and a Chromium. */
const assert = require('assert');
const path = require('path');
const fs = require('fs');
const { sourcePhrase } = require('../js/logic');
const dealsFeed = require('../js/deals-feed.js');
const { spawn } = require('child_process');

function loadPlaywright() {
  for (const name of ['playwright-core', 'playwright', '/tmp/pw/node_modules/playwright-core']) {
    try { return require(name); } catch (e) {}
  }
  throw new Error('playwright-core is not installed');
}

const { chromium } = loadPlaywright();
const root = path.join(__dirname, '..');
const port = process.env.TNT_TEST_PORT || 8796;
const base = 'http://127.0.0.1:' + port + '/';
const NO_DEALS = 'No deals listed right now. Ask us about available holidays on WhatsApp.';

/* Approved sample deals (expired and unapproved rows are filtered out by the site).
   One deal carries a public reference so both ?ref= and legacy ?id= detail links are covered. */
const sampleDeals = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/deals-sample.json'), 'utf8'));
const approvedDeals = {
  ...sampleDeals,
  packages: sampleDeals.packages.map((row) => row.id === 'sample-antalya-mediterra'
    ? { ...row, deal_ref: 'TNT-TR-MEDITERRA-0514' } : row)
};
const approvedCards = dealsFeed.selectPublicCards(approvedDeals);
const cardFor = (hotel) => approvedCards.find((card) => card.hotel === hotel);

function startServer() {
  const child = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
  return new Promise((resolve) => setTimeout(() => resolve(child), 800));
}

async function ctx(browser, desktop, packages = [], deals = { enabled: true, packages: [] }) {
  const context = await browser.newContext(desktop
    ? { viewport: { width: 1280, height: 900 } }
    : { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const external = [];
  await context.route('https://tntsalesai.netlify.app/.netlify/functions/website-content', (route) => {
    assert.equal(route.request().method(), 'GET');
    assert.ok(!route.request().headers().cookie);
    return route.fulfill({ json: {
      enabled: true,
      destinations: [{ slug: 'turkey', name: 'Turkey' }, { slug: 'greece', name: 'Greece' }],
      packages
    } });
  });
  await context.route('https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1', (route) => {
    assert.equal(route.request().method(), 'GET');
    assert.ok(!route.request().headers().cookie);
    return route.fulfill({ json: deals });
  });
  context.on('request', (r) => {
    const url = r.url();
    if (!url.startsWith(base) && !url.startsWith('data:')
      && url !== 'https://tntsalesai.netlify.app/.netlify/functions/website-content'
      && url !== 'https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1') external.push(url);
  });
  await context.addInitScript(() => {
    localStorage.setItem('tnt-consent', JSON.stringify({ analytics: false, marketing: false }));
  });
  return { context, external };
}

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  try {
    /* Desktop: modal opens, QR carries the exact href */
    let { context, external } = await ctx(browser, true);
    let page = await context.newPage();
    const popups = [];
    page.on('popup', (p) => popups.push(p));
    await page.goto(base + 'index.html');
    const link = page.locator('a[data-wa][data-location="hero"]');
    const href = await link.getAttribute('href');
    assert.ok(href.startsWith('https://wa.me/442045385838?text='));
    const message = href => new URL(href).searchParams.get('text');
    assert.strictEqual(message(href), sourcePhrase('W-HOME-HERO'));
    assert.strictEqual(message(await page.locator('[data-wa][data-location="header-digits"]').getAttribute('href')),
      sourcePhrase('W-HOME'));
    /* The homepage keeps about three WhatsApp calls to action: the final band opens the holiday finder instead. */
    assert.strictEqual(await page.locator('[data-wa][data-location="final-cta"]').count(), 0);
    assert.strictEqual(await page.locator('[data-open-matchmaker][data-location="final-cta"]').count(), 1);
    assert.strictEqual(await page.locator('[data-wa][data-location="footer-digits"]').count(), 0);
    /* Empty deals feed: no invented fallback ideas, just the WhatsApp prompt. */
    const unavailable = page.locator('[data-cms-list] [data-deal-feed-message]');
    await unavailable.waitFor();
    assert.ok((await unavailable.innerText()).includes(NO_DEALS));
    assert.strictEqual(message(await unavailable.locator('[data-wa][data-location="deals-unavailable"]').getAttribute('href')),
      sourcePhrase('W-HOME'));
    assert.strictEqual(await page.locator('[data-wa][data-location="cms-package"], .deal-card').count(), 0,
      'no fallback holiday cards when the feed is empty');
    await page.evaluate(() => {
      const makeQr = window.qrcode;
      window.qrcode = (...args) => {
        const qr = makeQr(...args);
        const addData = qr.addData;
        qr.addData = (url, mode) => {
          window.qrPayload = url;
          addData(url, mode);
        };
        return qr;
      };
    });
    await link.click();
    const dialog = page.locator('[role="dialog"]');
    await dialog.waitFor();
    assert.strictEqual(await page.evaluate(() => window.qrPayload), href);
    assert.strictEqual(popups.length, 0, 'desktop click must not open WhatsApp');
    assert.strictEqual(await page.url(), base + 'index.html');
    const text = await dialog.innerText();
    assert.ok(text.includes('Chat with us on your phone'));
    assert.ok(text.includes('Scan this code with your phone camera. WhatsApp will open with our number and a message ready to send.'));
    assert.ok(text.includes('020 4538 5838'));
    assert.strictEqual(await dialog.locator('a', { hasText: 'Or open WhatsApp on this computer' }).getAttribute('href'), href);
    assert.strictEqual(await dialog.locator('a', { hasText: 'Or open WhatsApp on this computer' }).getAttribute('target'), '_blank');
    const box = await dialog.locator('svg').boundingBox();
    assert.ok(box.width >= 220 && box.height >= 220, 'QR at least 220px');
    assert.strictEqual(await page.evaluate(() => document.activeElement.className.includes('qr-modal__close')), true);
    /* focus is trapped */
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    assert.strictEqual(await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]')), true);
    await page.keyboard.press('Escape');
    assert.strictEqual(await dialog.count(), 0);
    assert.strictEqual(await page.evaluate(() => document.activeElement.getAttribute('data-location')), 'hero');
    /* backdrop closes */
    await link.click();
    await dialog.waitFor();
    await page.mouse.click(5, 5);
    assert.strictEqual(await dialog.count(), 0);
    /* close button closes */
    await link.click();
    await page.locator('.qr-modal__close').click();
    assert.strictEqual(await dialog.count(), 0);
    assert.deepStrictEqual(external, [], 'no external requests: ' + external.join(', '));
    await context.close();

    /* Matchmaker keeps trip details under the registered opening line. */
    ({ context } = await ctx(browser, true));
    page = await context.newPage();
    await page.goto(base + 'index.html?utm_source=facebook&utm_campaign=summer');
    await page.locator('[data-open-matchmaker][data-location="hero"]').click();
    const next = page.locator('#mm-next');
    await page.check('#trip-Family');
    await next.click();
    await page.check('#dest-Turkey');
    await next.click();
    await page.check('#mm-flex');
    await next.click();
    await page.check('#from-Manchester');
    await next.click();
    await next.click();
    await page.locator('input[name="budget"]').first().check();
    await next.click();
    const send = page.locator('#mm-send');
    const matchmakerHref = await send.getAttribute('href');
    const matchmakerLines = message(matchmakerHref).split('\n');
    assert.strictEqual(matchmakerLines[0], sourcePhrase('W-ENQUIRY-MM'));
    assert.ok(matchmakerLines.includes('Destination: Turkey'));
    assert.ok(matchmakerLines.includes('From: Manchester'));
    assert.ok(!/Ref:|facebook|summer/i.test(matchmakerLines.join(' ')));
    await send.click();
    assert.strictEqual(await page.locator('.qr-modal__alt').getAttribute('href'), matchmakerHref);
    await context.close();

    /* Approved deals: each card's WhatsApp link carries that deal, and the QR encodes the same link. */
    ({ context, external } = await ctx(browser, true, [
      { slug: 'bodrum', title: 'Bodrum by the Sea', destinationSlug: 'turkey' },
      { slug: 'aegean', title: 'Aegean Escape', destinationSlug: 'greece' }
    ], approvedDeals));
    page = await context.newPage();
    await page.goto(base + 'index.html');
    const homeCards = page.locator('[data-cms-list] .deal-card');
    await homeCards.first().waitFor();
    assert.deepStrictEqual(await homeCards.locator('.deal-card-name').allInnerTexts(), approvedCards.map((card) => card.hotel));
    assert.strictEqual(await page.locator('[data-deal-feed-message]').count(), 0);
    for (const card of approvedCards) {
      const article = page.locator('.deal-card', { hasText: card.hotel });
      assert.strictEqual(await article.locator('[data-wa][data-location="deal-card"]').getAttribute('href'),
        dealsFeed.whatsappHref(card, '442045385838'));
      assert.strictEqual(await article.locator('.deal-card-details').getAttribute('href'), card.detailHref);
    }
    const refCard = cardFor('Mediterra Art Hotel');
    assert.strictEqual(refCard.detailHref, '/deal.html?ref=TNT-TR-MEDITERRA-0514');
    assert.ok(dealsFeed.whatsappText(refCard).endsWith(' Ref: TNT-TR-MEDITERRA-0514'));
    assert.strictEqual(cardFor('Belair Beach').detailHref, '/deal.html?id=rhodes-belair-beach');
    await page.locator('.deal-card', { hasText: 'Mediterra Art Hotel' }).locator('[data-wa]').click();
    await page.locator('[role="dialog"]').waitFor();
    assert.strictEqual(await page.locator('.qr-modal__alt').getAttribute('href'), dealsFeed.whatsappHref(refCard, '442045385838'));
    assert.strictEqual(await page.evaluate(() => document.activeElement.className.includes('qr-modal__close')), true);
    await page.keyboard.press('Escape');
    assert.strictEqual(await page.locator('[role="dialog"]').count(), 0);
    assert.strictEqual(await page.evaluate(() => document.activeElement.getAttribute('data-location')), 'deal-card');

    /* Destination pages list only their own deals. */
    await page.goto(base + 'turkey-holidays.html');
    assert.strictEqual(message(await page.locator('[data-wa][data-location="header-digits"]').getAttribute('href')),
      sourcePhrase('W-TR-HUB'));
    const turkeyCards = page.locator('[data-cms-list] .deal-card');
    await turkeyCards.first().waitFor();
    assert.deepStrictEqual((await turkeyCards.locator('.deal-card-name').allInnerTexts()).sort(),
      ['Eftalia Aqua Resort', 'Mediterra Art Hotel']);
    assert.strictEqual(await page.locator('[data-wa][data-location="cms-package"]').count(), 0,
      'CMS packages are not listed alongside current deals');
    await page.locator('.deal-card', { hasText: 'Eftalia Aqua Resort' }).locator('[data-wa]').click();
    assert.strictEqual(message(await page.locator('.qr-modal__alt').getAttribute('href')),
      dealsFeed.whatsappText(cardFor('Eftalia Aqua Resort')));
    await page.locator('.qr-modal__close').click();

    await page.goto(base + 'packages.html');
    assert.strictEqual(message(await page.locator('[data-location="packages-flights"]').getAttribute('href')),
      sourcePhrase('W-FLIGHTS'));

    /* Deal detail by public reference, and by legacy ?id=<slug>. */
    for (const [url, card] of [['deal.html?ref=TNT-TR-MEDITERRA-0514', refCard], ['deal.html?id=rhodes-belair-beach', cardFor('Belair Beach')]]) {
      await page.goto(base + url);
      const enquire = page.locator('[data-wa][data-location="deal-detail"]');
      await enquire.waitFor();
      assert.strictEqual(await page.locator('[data-deal-title]').innerText(), card.hotel);
      assert.strictEqual(message(await enquire.getAttribute('href')), dealsFeed.whatsappText(card));
      await enquire.click();
      assert.strictEqual(await page.locator('.qr-modal__alt').getAttribute('href'), await enquire.getAttribute('href'));
      await page.keyboard.press('Escape');
    }

    /* Legacy CMS package links still resolve when the deal is not in the current feed. */
    await page.goto(base + 'deal.html?id=aegean');
    const legacyLink = page.locator('[data-cms-list] [data-wa][data-location="cms-package"]');
    await legacyLink.waitFor();
    assert.strictEqual(await page.locator('#cms-title').innerText(), 'Aegean Escape');
    const legacyHref = await legacyLink.getAttribute('href');
    assert.strictEqual(message(legacyHref),
      "Hi Trip N Travel, I'd like a quote for this holiday: Aegean Escape. Package ref: TNT-aegean. My preferred dates and number of travellers are: ");
    await legacyLink.click();
    assert.strictEqual(await page.locator('.qr-modal__alt').getAttribute('href'), legacyHref);
    await page.keyboard.press('Escape');

    /* Unknown legacy ids show the not-found message with a WhatsApp fallback. */
    await page.goto(base + 'deal.html?id=no-such-holiday');
    const notFound = page.locator('[data-wa][data-location="deal-not-found"]');
    await notFound.waitFor();
    assert.strictEqual(await page.locator('[data-deal-title]').innerText(), 'Holiday not found');
    assert.strictEqual(message(await notFound.getAttribute('href')), sourcePhrase('W-DEAL'));
    assert.deepStrictEqual(external, [], 'no external requests: ' + external.join(', '));
    await context.close();

    /* The pre-filled share link goes to the AI number and opens directly */
    ({ context } = await ctx(browser, true));
    page = await context.newPage();
    await page.goto(base + 'my-trip.html');
    const share = page.locator('a[data-wa-share]');
    const shareUrl = new URL(await share.getAttribute('href'));
    assert.strictEqual(shareUrl.origin + shareUrl.pathname, 'https://wa.me/442045385838');
    assert.strictEqual(shareUrl.searchParams.get('text'), 'Have a look at Trip N Travel: https://tripntravel.co.uk');
    await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
    await share.click();
    assert.strictEqual(await page.locator('[role="dialog"]').count(), 0);
    await context.close();

    /* Enquiry form selections are in the link at click time (desktop QR) */
    ({ context } = await ctx(browser, true));
    page = await context.newPage();
    await page.goto(base + 'enquiry.html');
    await page.fill('#en-name', 'Sam Example');
    await page.fill('#en-email', 'sam@example.com');
    await page.fill('#en-phone', '07700900123');
    await page.selectOption('#enquiry-destination', 'Turkey');
    await page.fill('[data-form="enquiry"] [name="when"]', '2027-06-14');
    await page.fill('[data-form="enquiry"] [name="message"]', 'private note');
    await page.locator('a[data-wa][data-location="footer"]').click();
    const qrHref = await page.locator('.qr-modal__alt').getAttribute('href');
    const msg = decodeURIComponent(qrHref.split('text=')[1]);
    assert.strictEqual(msg, sourcePhrase('W-ENQUIRY') + "\nHi Trip N Travel, I'd like a quote for Turkey in 2027-06-14.");
    assert.ok(!/sam|example|07700|private/i.test(msg), 'contact details and notes stay out of WhatsApp');
    await context.close();

    /* Touch device: no modal, link still points at wa.me with current message */
    ({ context } = await ctx(browser, false));
    page = await context.newPage();
    await page.goto(base + 'enquiry.html');
    await page.selectOption('#enquiry-destination', 'Spain');
    const mobile = page.locator('a[data-wa][data-location="mobile-bar"]');
    await mobile.dispatchEvent('click');
    assert.strictEqual(await page.locator('[role="dialog"]').count(), 0);
    const mh = await mobile.getAttribute('href');
    assert.strictEqual(decodeURIComponent(mh.split('text=')[1]), sourcePhrase('W-ENQUIRY') + "\nHi Trip N Travel, I'd like a quote for Spain.");
    await context.close();
    console.log('whatsapp qr tests passed');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((e) => { console.error(e); process.exit(1); });
