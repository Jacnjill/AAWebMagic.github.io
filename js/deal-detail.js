/* Deal detail page: /deal.html?ref=TNT-ES-ELBA-0306 (legacy ?id=<slug or id> still works).
   Reads the public deals feed and shows only what the feed says. Text is always set with textContent. */
(function () {
  const root = document.querySelector('[data-deal-detail]');
  if (!root) return;

  const feed = window.TNTDealsFeed;
  const params = new URLSearchParams(location.search);
  const ref = (params.get('ref') || '').trim();
  const id = (params.get('id') || params.get('slug') || '').trim();
  const heading = document.querySelector('[data-deal-title]');
  const LOAD_FAILED = "Our latest deals are taking a moment to load. Message us on WhatsApp and we will send you today's options straight away.";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function waButton(label, location, text) {
    const link = el('a', 'btn btn-wa', label);
    link.href = 'https://wa.me/' + TNT.whatsapp;
    link.dataset.wa = '';
    link.dataset.location = location;
    if (text) link.dataset.waText = text;
    return link;
  }

  function backLink(label) {
    const link = el('a', 'deal-detail-back', label || 'Back to all holidays');
    link.href = '/packages.html';
    return link;
  }

  function settle(children) {
    root.replaceChildren(...children);
    root.removeAttribute('aria-busy');
    TNTSite.refresh(root);
  }

  function showMessage(title, copy, location) {
    if (heading) heading.textContent = title;
    const box = el('div', 'deal-detail-message');
    box.append(el('p', '', copy));
    const actions = el('div', 'deal-detail-actions');
    const all = el('a', 'btn btn-ghost', 'See all holidays');
    all.href = '/packages.html';
    actions.append(all, waButton('Message us on WhatsApp', location));
    box.append(actions);
    settle([box]);
  }

  function showNotFound() {
    showMessage('Holiday not found',
      'We could not find that holiday. It may have sold out, or the offer may have ended. See all our current holidays, or message us on WhatsApp and we will send you similar options.',
      'deal-not-found');
  }

  async function resolveMissingDeal() {
    if (id && !ref && window.TNTLegacyDealDetail) {
      if (heading) heading.textContent = 'Holiday details';
      root.replaceChildren(el('p', '', 'Looking up this holiday…'));
      if (await window.TNTLegacyDealDetail(id)) {
        settle([]);
        return;
      }
    }
    showNotFound();
  }

  function fact(list, label, value) {
    if (!value) return;
    const row = el('div', 'deal-detail-fact');
    row.append(el('dt', '', label), el('dd', '', value));
    list.append(row);
  }

  function render(card) {
    const name = card.hotel || card.title;
    if (heading) heading.textContent = name;
    document.title = name + ' | Trip N Travel';

    const article = el('article', 'deal-detail');
    if (card.dealRef) article.dataset.ref = card.dealRef;
    if (card.heroImageUrl) {
      const frame = el('div', 'deal-detail-media');
      const img = document.createElement('img');
      img.src = card.heroImageUrl;
      img.alt = name + ' holiday';
      img.width = 1200;
      img.height = 900;
      img.decoding = 'async';
      frame.append(img);
      article.append(frame);
    }

    const body = el('div', 'deal-detail-body');
    const place = [card.destination, card.country && card.destination.toLowerCase().indexOf(card.country.toLowerCase()) === -1 ? card.country : '']
      .filter(Boolean).join(', ');
    if (place) body.append(el('p', 'deal-detail-place', place));
    if (card.stars) body.append(el('p', 'deal-detail-stars', card.stars + ' hotel'));

    const price = el('div', 'deal-detail-price');
    price.append(el('p', 'deal-detail-basis', card.basisLabel));
    price.append(el('p', 'deal-detail-pp', card.pricePpLabel));
    if (card.totalLabel) price.append(el('p', 'deal-detail-total', card.totalLabel + ' adults'));
    if (card.priceCheckedLabel) price.append(el('p', 'deal-detail-checked', card.priceCheckedLabel));
    if (card.expiresLabel) price.append(el('p', 'deal-detail-expires', card.expiresLabel));
    body.append(price);

    const facts = el('dl', 'deal-detail-facts');
    fact(facts, 'Departs', card.departs);
    fact(facts, 'Returns', card.returns);
    fact(facts, 'Nights', card.nightsLabel);
    fact(facts, 'Board', card.board);
    fact(facts, 'Flying from', card.airport);
    fact(facts, 'Travellers', card.basisLabel);
    fact(facts, 'Price per person', card.pricePpLabel);
    fact(facts, 'Per person per night', card.pricePerNight ? '£' + card.pricePerNight + ' pp per night' : '');
    fact(facts, 'Total for 2 adults', card.total ? feed.formatMoney(card.total) : '');
    fact(facts, 'Included', (card.inclusions || []).join(', '));
    fact(facts, 'Price checked', card.priceChecked);
    fact(facts, 'Offer expires', card.expires);
    fact(facts, 'Deal reference', card.dealRef);
    body.append(facts);

    /* Each line shows a value only when the feed confirms it; otherwise "Confirmed at quote". */
    const booking = el('dl', 'deal-detail-facts deal-detail-booking');
    booking.setAttribute('aria-label', 'Room, flights and payments');
    (card.bookingFacts || feed.bookingFacts({})).forEach(item => {
      const row = el('div', 'deal-detail-fact' + (item.confirmed ? '' : ' is-at-quote'));
      row.append(el('dt', '', item.label), el('dd', '', item.shown));
      booking.append(row);
    });
    body.append(booking);
    body.append(el('p', 'deal-detail-availability', feed.AVAILABILITY_NOTE));

    const actions = el('div', 'deal-detail-actions');
    const enquire = waButton('Enquire on WhatsApp', 'deal-detail', feed.whatsappText(card));
    enquire.href = feed.whatsappHref(card, TNT.whatsapp);
    actions.append(enquire, backLink());
    body.append(actions);
    if (card.atolSmallPrint) body.append(el('p', 'deal-card-atol deal-detail-atol', card.atolSmallPrint));
    article.append(body);
    settle([article]);
  }

  if (!feed || (!ref && !id)) {
    if (!ref && !id) showNotFound();
    else showMessage('Holiday details', LOAD_FAILED, 'deal-load-failed');
    return;
  }

  const resolved = feed.resolveFeedUrl({
    search: location.search,
    origin: location.origin,
    enabled: TNT.dealsFeedEnabled !== false,
    windowUrl: window.TNT_DEALS_FEED_URL,
    configUrl: TNT.dealsFeedUrl
  });
  if (resolved.mode === 'disabled' || !resolved.url) {
    resolveMissingDeal().catch(() => showMessage('Holiday details', LOAD_FAILED, 'deal-load-failed'));
    return;
  }

  let done = false;
  const slow = setTimeout(() => {
    if (!done) showMessage('Holiday details', LOAD_FAILED, 'deal-load-slow');
  }, 6000);

  fetch(resolved.url, { credentials: 'omit', signal: AbortSignal.timeout?.(10000) })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('feed ' + response.status)))
    .then(payload => {
      done = true;
      clearTimeout(slow);
      const card = feed.findDeal(payload, { ref: ref, id: id });
      if (card) render(card);
      else return resolveMissingDeal();
    })
    .catch(() => {
      done = true;
      clearTimeout(slow);
      showMessage('Holiday details', LOAD_FAILED, 'deal-load-failed');
    });
})();
