/* Public marketing_packages feed for website package cards.
   Staging-first JSON adapter. Internal commercial fields never leave this module. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TNTDealsFeed = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var DEFAULT_FEED_URL = 'https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1';
  var SAMPLE_FEED_PATH = 'data/deals-sample.json';
  var WHATSAPP_NUMBER = '442045385838';
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY_MS = 86400000;
  var PARTY_SIZE = 2;
  var BASIS_LABEL = 'Based on 2 adults sharing';
  var DETAIL_PATH = '/deal.html';
  var SORTS = ['price-asc', 'price-desc', 'date-asc'];
  var INTERNAL_FIELDS = ['cost_pp_gbp', 'margin_pp_gbp', 'margin_floor_gbp', 'source_ref'];
  var BOARD = {
    room_only: 'Room only',
    bed_and_breakfast: 'Bed and breakfast',
    half_board: 'Half board',
    full_board: 'Full board',
    all_inclusive: 'All Inclusive',
    self_catering: 'Self catering'
  };
  var TURKEY_PLACES = ['turkey', 'antalya', 'alanya', 'bodrum', 'dalaman', 'oludeniz',
    'ölüdeniz', 'ozdere', 'özdere', 'altinkum', 'marmaris', 'istanbul', 'izmir', 'fethiye', 'side', 'belek', 'kemer', 'lara', 'konakli', 'kiris'];
  var SPAIN_PLACES = ['spain', 'costa del sol', 'majorca', 'mallorca', 'tenerife', 'gran canaria',
    'lanzarote', 'ibiza', 'barcelona', 'madrid', 'valencia', 'alicante', 'fuerteventura', 'nuevo horizonte', 'esquinzo'];
  var GREECE_PLACES = ['greece', 'rhodes', 'santorini', 'crete', 'corfu', 'kos', 'zakynthos', 'zante', 'athens', 'mykonos', 'ixia', 'ialyssos', 'laganas'];
  var EGYPT_PLACES = ['egypt', 'hurghada', 'sharm el sheikh', 'marsa alam', 'makadi', 'el gouna', 'luxor'];
  /* Inclusions are only shown when the feed copy states them in so many words. */
  var INCLUSIONS = [
    { label: 'Return flights included', pattern: /\breturn flights?\s+(?:are\s+)?included\b/i },
    { label: 'Transfers included', pattern: /\b(?:return\s+)?(?:airport\s+)?transfers?\s+(?:are\s+)?included\b/i },
    { label: 'Hold luggage included', pattern: /\b(?:hold|checked)\s+(?:luggage|bags?|baggage)\s+(?:is\s+|are\s+)?included\b/i }
  ];
  var SUPPLIER_PARTS = [
    ['tu', 'i'], ['je', 't2'], ['easy', 'jet'], ['major', ' travel'], ['stu', 'ba'],
    ['tb', 'o'], ['every', 'holiday'], ['hotel', 'beds'], ['beds', 'online']
  ];
  var FINANCE_PARTS = [
    ['instal', 'ment'], ['install', 'ment'], ['fin', 'ance'], ['monthly', ' payments'],
    ['klar', 'na'], ['pay', ' monthly']
  ];

  function str(value) {
    return value == null ? '' : String(value).replace(/\s+/g, ' ').trim();
  }

  function first(row, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (row[keys[i]] != null && row[keys[i]] !== '') return row[keys[i]];
    }
    return null;
  }

  function truthyFlag(value) {
    return value === true || value === 'true' || value === 1 || value === '1';
  }

  function pick(row, snake, camel) {
    return first(row, camel ? [snake, camel] : [snake]);
  }

  function stripDashes(text) {
    return str(text).replace(/[\u2012\u2013\u2014\u2015]/g, ', ').replace(/\s+,/g, ',').replace(/,\s*,/g, ',');
  }

  function termPattern(parts) {
    var term = parts.join('').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp('\\b' + term + '\\b', 'ig');
  }

  function stripBannedCopy(text) {
    var value = stripDashes(text);
    SUPPLIER_PARTS.concat(FINANCE_PARTS).forEach(function (parts) {
      value = value.replace(termPattern(parts), '').replace(/\s{2,}/g, ' ').trim();
    });
    return value.replace(/\s+,/g, ',').replace(/,\s*,+/g, ',').replace(/^,|,$/g, '').trim();
  }

  function titleCaseBoard(value) {
    var raw = str(value);
    if (!raw) return '';
    var key = raw.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]+/g, '_').replace(/^_|_$/g, '');
    if (BOARD[key]) return BOARD[key];
    if (/^all inclusive$/i.test(raw)) return 'All Inclusive';
    return raw.replace(/\w\S*/g, function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
  }

  // "2027-01-24" -> "24 Jan 2027". Anything else is ignored.
  function formatDepartDay(value) {
    var day = str(value).slice(0, 10);
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
    if (!match || Number(match[2]) < 1 || Number(match[2]) > 12) return '';
    return Number(match[3]) + ' ' + MONTHS[Number(match[2]) - 1] + ' ' + match[1];
  }

  // Calendar arithmetic in UTC so the result never shifts with the visitor's time zone.
  function addDays(isoDay, days) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str(isoDay).slice(0, 10));
    var count = Number(days);
    if (!match || !isFinite(count)) return '';
    var date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) + Math.round(count) * DAY_MS);
    return date.toISOString().slice(0, 10);
  }

  function returnDate(departureDate, nights) {
    var count = Number(nights);
    if (!isFinite(count) || count <= 0) return '';
    return addDays(departureDate, count);
  }

  // An ISO timestamp as a UK calendar day, e.g. "2026-12-29T09:23:46+00:00" -> "29 Dec 2026".
  function formatStamp(value) {
    var raw = str(value);
    if (!raw) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return formatDepartDay(raw);
    var time = Date.parse(raw);
    if (!isFinite(time)) return '';
    var day = new Date(time).toISOString().slice(0, 10);
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(new Date(time));
      var get = function (type) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return '';
      };
      if (get('year') && get('month') && get('day')) day = get('year') + '-' + get('month') + '-' + get('day');
    } catch (e) {}
    return formatDepartDay(day);
  }

  function monthKey(isoDay) {
    var match = /^(\d{4})-(\d{2})-\d{2}$/.exec(str(isoDay).slice(0, 10));
    return match ? match[1] + '-' + match[2] : '';
  }

  function monthLabel(key) {
    var match = /^(\d{4})-(\d{2})$/.exec(str(key));
    if (!match || Number(match[2]) < 1 || Number(match[2]) > 12) return '';
    return MONTHS[Number(match[2]) - 1] + ' ' + match[1];
  }

  // Whole pounds with thousands separators; pence only when the feed has them.
  function formatMoney(value) {
    var amount = Number(value);
    if (!isFinite(amount) || amount <= 0) return '';
    var rounded = Math.round(amount * 100) / 100;
    var whole = Math.floor(rounded);
    var pence = Math.round((rounded - whole) * 100);
    var text = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return '£' + text + (pence ? '.' + (pence < 10 ? '0' : '') + pence : '');
  }

  function totalFor(pricePerPerson, people) {
    var amount = Number(pricePerPerson);
    var count = people == null ? PARTY_SIZE : Number(people);
    if (!isFinite(amount) || amount <= 0 || !isFinite(count) || count <= 0) return 0;
    return Math.round(amount * count * 100) / 100;
  }

  /* Display fixes for places the feed labels loosely. Limak Limra sits in Kiriş, Kemer
     (Kiriş Neighborhood, Sahil Street No: 11, Kemer/Antalya), not in the Dalaman area. */
  function normaliseDestination(row) {
    row = row || {};
    var destination = stripBannedCopy(pick(row, 'destination', 'destinationName'));
    var hotel = str(pick(row, 'hotel_name', 'hotelName'));
    if (/limak\s+limra/i.test(hotel) && (!destination || /dalaman/i.test(destination))) {
      return 'Kiriş, Kemer (Antalya Area)';
    }
    return destination;
  }

  function inclusionsFor(row) {
    var text = [str(pick(row, 'customer_summary', 'customerSummary')), str(pick(row, 'customer_headline', 'customerHeadline'))].join(' ');
    var sentences = text.split(/[.!?;]+/);
    return INCLUSIONS.filter(function (rule) {
      return sentences.some(function (sentence) {
        return rule.pattern.test(sentence) && !/\bnot\s+included\b|\bexcluded\b/i.test(sentence);
      });
    }).map(function (rule) { return rule.label; });
  }

  /* Booking facts for the detail page. A value is shown only when a public feed field or a
     labelled line in the customer summary states it. Otherwise the page says "Confirmed at quote".
     Supplier names are stripped, and cost or margin fields are never read. */
  var CONFIRMED_AT_QUOTE = 'Confirmed at quote';
  var AVAILABILITY_NOTE = 'Availability and the final price are confirmed when we quote. Nothing is booked until you agree.';

  function summaryText(row) {
    return [str(pick(row, 'customer_summary', 'customerSummary')), str(pick(row, 'customer_headline', 'customerHeadline'))].join('. ');
  }

  // "Room type: Sea view double." in the summary -> "Sea view double".
  function labelled(row, labels) {
    var text = summaryText(row);
    for (var i = 0; i < labels.length; i++) {
      // A full stop between digits is a decimal point (£49.99), not the end of the line.
      var match = new RegExp('(?:^|[.;!?]\\s*)' + labels[i] + '\\s*:\\s*((?:[^.;!?]|\\.(?=\\d))+)', 'i').exec(text);
      if (match && str(match[1])) return str(match[1]);
    }
    return '';
  }

  /* A booking fact is shown only when it is a real, confirmed customer detail.
     Values that mention cost, margin, commission or other trade internals are dropped
     whole (never trimmed), as are supplier and finance terms and placeholders such as TBC. */
  var INTERNAL_WORDS = /\b(?:costs?|costing|margins?|commissions?|net\s+rates?|nett?|mark\s*-?\s*ups?|profits?|wholesale|trade\s+(?:price|rate)s?|suppliers?|source\s*(?:_|\s)?refs?|agent\s+(?:price|rate|fee)s?|floor\s+(?:price|rate)s?)\b/i;
  var PLACEHOLDER = /^(?:tbc|tba|tbd|to\s+be\s+(?:confirmed|advised|announced|decided)|n\s*\/?\s*a|none|unknown|pending|various|varies|see\s+(?:below|above)|on\s+request|ask|yes|no|true|false|x+|[-?.*]+)$/i;
  var PLACEHOLDER_WORD = /\b(?:tbc|tba|tbd|to\s+be\s+(?:confirmed|advised|announced)|unconfirmed|not\s+yet\s+(?:known|confirmed))\b/i;
  var INCLUDED_ONLY = /^(?:(?:is|are)\s+)?(?:not\s+)?included$/i;

  function hasBannedTerm(text) {
    return SUPPLIER_PARTS.concat(FINANCE_PARTS).some(function (parts) {
      return termPattern(parts).test(text);
    });
  }

  // opts.allowIncluded: "Included" is a real answer for bags and transfers only.
  // opts.require: a pattern the value must contain, such as a clock time or an amount.
  function factValue(value, opts) {
    opts = opts || {};
    var text = stripDashes(value).replace(/^,|,$/g, '').trim();
    if (!text) return '';
    if (INTERNAL_WORDS.test(text) || hasBannedTerm(text)) return '';
    if (PLACEHOLDER.test(text) || PLACEHOLDER_WORD.test(text)) return '';
    if (INCLUDED_ONLY.test(text) && !opts.allowIncluded) return '';
    if (opts.require && !opts.require.test(text)) return '';
    return text;
  }

  function feedText(row, keys, opts) {
    var value = first(row, keys);
    return value == null || typeof value === 'object' || typeof value === 'boolean' ? '' : factValue(value, opts);
  }

  function flagValue(row, keys) {
    var value = first(row, keys);
    if (value === true || value === 'true') return 'Included';
    if (value === false || value === 'false') return 'Not included';
    return typeof value === 'string' ? factValue(value, { allowIncluded: true }) : '';
  }

  var INCLUDED = { allowIncluded: true };
  var CLOCK_TIME = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d\b|\b(?:1[0-2]|0?[1-9])\s?(?:am|pm)\b/i;
  var AMOUNT = /£\s?\d|\b\d+(?:[.,]\d+)?\s?(?:gbp|pounds?)\b/i;
  var HAS_DIGIT = /\d/;

  function bagsFact(row) {
    var fromFeed = feedText(row, ['baggage', 'baggage_allowance', 'baggageAllowance', 'bags', 'luggage'], INCLUDED);
    if (fromFeed) return fromFeed;
    var fromLabel = factValue(labelled(row, ['Bags', 'Baggage', 'Luggage']), INCLUDED);
    if (fromLabel) return fromLabel;
    var sentences = summaryText(row).split(/[.!?;]+/);
    for (var i = 0; i < sentences.length; i++) {
      var sentence = sentences[i];
      if (/\bnot\s+included\b|\bexcluded\b/i.test(sentence)) continue;
      var weight = /\b(\d{1,2})\s?kg\s+(?:hold|checked)\s+(?:luggage|bags?|baggage)\s+(?:is\s+|are\s+)?included\b/i.exec(sentence);
      if (weight) return weight[1] + 'kg hold luggage included';
      if (INCLUSIONS[2].pattern.test(sentence)) return 'Hold luggage included';
    }
    return '';
  }

  function transfersFact(row) {
    var fromFeed = flagValue(row, ['transfers_included', 'transfersIncluded', 'transfers']);
    if (fromFeed) return fromFeed;
    var fromLabel = factValue(labelled(row, ['Transfers']), INCLUDED);
    if (fromLabel) return fromLabel;
    return inclusionsFor(row).indexOf('Transfers included') !== -1 ? 'Included' : '';
  }

  // Only an actual clock time counts. "Flights: Included" is not a flight time.
  function flightTimesFact(row) {
    var timed = { require: CLOCK_TIME };
    var joined = feedText(row, ['flight_times', 'flightTimes'], timed);
    if (joined) return joined;
    var out = feedText(row, ['outbound_flight_time', 'outboundFlightTime'], timed);
    var back = feedText(row, ['return_flight_time', 'returnFlightTime'], timed);
    if (out && back) return 'Out ' + out + ', back ' + back;
    if (out) return 'Out ' + out;
    if (back) return 'Back ' + back;
    return factValue(labelled(row, ['Flight times', 'Flights']), timed);
  }

  function depositFact(row) {
    var perPerson = formatMoney(first(row, ['deposit_pp_gbp', 'depositPpGbp']));
    if (perPerson) return perPerson + ' pp';
    var total = formatMoney(first(row, ['deposit_gbp', 'depositGbp']));
    if (total) return total;
    return factValue(labelled(row, ['Deposit']), { require: AMOUNT });
  }

  function balanceFact(row) {
    var day = formatDepartDay(first(row, ['balance_due_date', 'balanceDueDate']));
    if (day) return day;
    return factValue(labelled(row, ['Balance due date', 'Balance due', 'Balance date']), { require: HAS_DIGIT });
  }

  function bookingFacts(row) {
    row = row || {};
    return [
      { label: 'Room type', value: feedText(row, ['room_type', 'roomType']) || factValue(labelled(row, ['Room type', 'Room'])) },
      { label: 'Bags', value: bagsFact(row) },
      { label: 'Transfers', value: transfersFact(row) },
      { label: 'Flight times', value: flightTimesFact(row) },
      { label: 'Airline', value: feedText(row, ['airline', 'airline_name', 'airlineName']) || factValue(labelled(row, ['Airline'])) },
      { label: 'Deposit', value: depositFact(row) },
      { label: 'Balance due', value: balanceFact(row) }
    ].map(function (fact) {
      return { label: fact.label, value: fact.value, confirmed: !!fact.value, shown: fact.value || CONFIRMED_AT_QUOTE };
    });
  }

  function detailHref(card) {
    if (card && card.dealRef) return DETAIL_PATH + '?ref=' + encodeURIComponent(card.dealRef);
    if (card && card.slug) return DETAIL_PATH + '?id=' + encodeURIComponent(card.slug);
    return '';
  }

  function formatPrice(value) {
    var amount = Number(value);
    if (!isFinite(amount) || amount <= 0) return '';
    var rounded = Math.round(amount * 100) / 100;
    return rounded % 1 ? rounded.toFixed(2) : String(Math.round(rounded));
  }

  function truncateWords(text, max) {
    var words = stripBannedCopy(text).split(' ').filter(Boolean);
    if (words.length <= max) return words.join(' ');
    return words.slice(0, max).join(' ');
  }

  function starLabel(value) {
    var stars = Number(value);
    if (!isFinite(stars) || stars <= 0) return '';
    var shown = stars % 1 ? String(Math.round(stars * 10) / 10) : String(Math.round(stars));
    return shown + ' star';
  }

  function airportLabel(value) {
    var airport = stripBannedCopy(value);
    if (!airport) return '';
    return /^from\s+/i.test(airport) ? airport.replace(/^from\s+/i, 'From ') : 'From ' + airport;
  }

  function atolPrint(row) {
    var exact = stripDashes(pick(row, 'atol_small_print', 'atolSmallPrint'));
    if (exact) return exact;
    var holder = str(pick(row, 'atol_holder_name', 'atolHolderName'));
    var number = str(pick(row, 'atol_number', 'atolNumber'));
    if (!holder || !number) return '';
    return 'Flight-inclusive packages are financially protected by the ATOL scheme via '
      + holder + ' (ATOL ' + number + '). Tripntravel acts as agent.';
  }

  function heroUrl(row) {
    var url = str(pick(row, 'hero_image_url', 'heroImageUrl'));
    if (!url) return '';
    if (/carousel/i.test(url)) return '';
    if (url.charAt(0) === '/' || /^images\//.test(url) || /^data\//.test(url)) return url;
    if (/^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/marketing-packages\/.+/i.test(url)) return url;
    return '';
  }

  function isPublicRow(row, now) {
    if (!row || typeof row !== 'object') return false;
    if (row.status != null && row.status !== '' && ['approved', 'published'].indexOf(String(row.status)) === -1) return false;
    if ('publish_website' in row || 'publishWebsite' in row) {
      if (!truthyFlag(pick(row, 'publish_website', 'publishWebsite'))) return false;
    }
    if ('photos_approved' in row || 'photosApproved' in row) {
      if (!truthyFlag(pick(row, 'photos_approved', 'photosApproved'))) return false;
    }
    var expires = pick(row, 'expires_at', 'expiresAt');
    if (expires) {
      var time = Date.parse(expires);
      if (!isFinite(time) || time <= now.getTime()) return false;
    }
    var destination = str(pick(row, 'destination', 'destinationName'));
    var hotel = str(pick(row, 'hotel_name', 'hotelName'));
    var price = Number(pick(row, 'price_pp_gbp', 'pricePpGbp'));
    return Boolean(destination && hotel && isFinite(price) && price > 0);
  }

  function approvedTime(row) {
    var stamp = Date.parse(pick(row, 'approved_at', 'approvedAt') || '');
    return isFinite(stamp) ? stamp : 0;
  }

  function publicCard(row) {
    var destination = normaliseDestination(row);
    var country = stripBannedCopy(pick(row, 'country'));
    var hotel = stripBannedCopy(pick(row, 'hotel_name', 'hotelName'));
    var stars = starLabel(pick(row, 'star_rating', 'starRating'));
    var title = stars ? hotel + ' ' + stars : hotel;
    var airportName = stripBannedCopy(pick(row, 'departure_airport', 'departureAirport')).replace(/^from\s+/i, '');
    var airport = airportLabel(airportName);
    var nights = Number(pick(row, 'nights'));
    if (!isFinite(nights) || nights <= 0) nights = 0;
    var board = titleCaseBoard(pick(row, 'board_basis', 'boardBasis') || pick(row, 'board'));
    var departureDate = str(pick(row, 'departure_date', 'departureDate')).slice(0, 10);
    var departs = formatDepartDay(departureDate);
    var back = returnDate(departureDate, nights);
    var returns = formatDepartDay(back);
    var rawPrice = Number(pick(row, 'price_pp_gbp', 'pricePpGbp'));
    var price = formatPrice(rawPrice);
    var rawPerNight = Number(pick(row, 'price_pp_per_night_gbp', 'pricePpPerNightGbp'));
    if ((!isFinite(rawPerNight) || rawPerNight <= 0) && isFinite(rawPrice) && rawPrice > 0 && nights > 0) {
      rawPerNight = rawPrice / nights;
    }
    var pricePerNight = isFinite(rawPerNight) && rawPerNight > 0 ? Math.round(rawPerNight) : null;
    var total = price ? totalFor(rawPrice) : 0;
    var nightsLabel = nights ? nights + (nights === 1 ? ' night' : ' nights') : '';
    var checkedAt = pick(row, 'updated_at', 'updatedAt') || pick(row, 'approved_at', 'approvedAt') || '';
    var checked = formatStamp(checkedAt);
    var expiresAt = pick(row, 'expires_at', 'expiresAt') || '';
    var expires = formatStamp(expiresAt);
    var meta = [];
    if (nightsLabel) meta.push(nightsLabel);
    if (board) meta.push(board);
    if (departs) meta.push('Departs ' + departs);
    var dates = '';
    if (departs && returns) dates = departs + ' to ' + returns + (nightsLabel ? ' (' + nightsLabel + ')' : '');
    else if (departs) dates = 'Departs ' + departs + (nightsLabel ? ' (' + nightsLabel + ')' : '');
    var card = {
      id: str(pick(row, 'id') || pick(row, 'website_slug', 'websiteSlug')),
      slug: str(pick(row, 'website_slug', 'websiteSlug') || pick(row, 'id')),
      country: country,
      destination: destination,
      hotel: hotel,
      title: title,
      stars: stars,
      starRating: Number(pick(row, 'star_rating', 'starRating')) || null,
      airport: airportName,
      airportLabel: airport,
      eyebrow: destination && airport ? destination + ' · ' + airport : (destination || airport),
      meta: meta.join(' · '),
      nights: nights || null,
      nightsLabel: nightsLabel,
      board: board,
      departs: departs,
      departureDate: departureDate,
      departureMonth: monthKey(departureDate),
      returnDate: back,
      returns: returns,
      datesLabel: dates,
      price: price,
      priceValue: isFinite(rawPrice) && rawPrice > 0 ? rawPrice : 0,
      priceLabel: price ? 'From £' + price + ' pp' : '',
      pricePpLabel: price ? formatMoney(rawPrice) + ' pp' : '',
      partySize: PARTY_SIZE,
      basisLabel: BASIS_LABEL,
      total: total,
      totalLabel: total ? formatMoney(total) + ' total for ' + PARTY_SIZE : '',
      priceSummary: price ? formatMoney(rawPrice) + ' pp · ' + formatMoney(total) + ' total for ' + PARTY_SIZE : '',
      pricePerNight: pricePerNight,
      pricePerNightLabel: pricePerNight ? 'From £' + pricePerNight + ' pp/night' : '',
      inclusions: inclusionsFor(row),
      bookingFacts: bookingFacts(row),
      heroImageUrl: heroUrl(row),
      atolSmallPrint: atolPrint(row),
      approvedAt: pick(row, 'approved_at', 'approvedAt') || '',
      priceChecked: checked,
      priceCheckedLabel: checked ? 'Price checked on ' + checked : '',
      expiresAt: expiresAt,
      expires: expires,
      expiresLabel: expires ? 'Offer expires ' + expires : '',
      shortRef: shortRef(pick(row, 'short_ref', 'shortRef')),
      dealRef: dealRef(pick(row, 'deal_ref', 'dealRef'))
    };
    card.detailHref = detailHref(card);
    return card;
  }

  function extractRows(payload) {
    if (Array.isArray(payload)) return payload;
    if (payload && Array.isArray(payload.packages)) return payload.packages;
    if (payload && Array.isArray(payload.rows)) return payload.rows;
    if (payload && Array.isArray(payload.data)) return payload.data;
    return [];
  }

  function feedEnabled(payload) {
    if (!payload || Array.isArray(payload)) return true;
    if (payload.enabled === false || payload.disabled === true) return false;
    return true;
  }

  function selectPublicCards(payload, now) {
    now = now instanceof Date ? now : new Date();
    if (!feedEnabled(payload)) return [];
    return extractRows(payload)
      .filter(function (row) { return isPublicRow(row, now); })
      .sort(function (a, b) { return approvedTime(b) - approvedTime(a); })
      .map(publicCard)
      .filter(function (card) { return card.destination && card.hotel && card.price; });
  }

  function placeList(destinationKey) {
    if (destinationKey === 'turkey-packages') return TURKEY_PLACES;
    if (destinationKey === 'spain-packages') return SPAIN_PLACES;
    if (destinationKey === 'greece-packages') return GREECE_PLACES;
    if (destinationKey === 'egypt-packages') return EGYPT_PLACES;
    return null;
  }

  function normaliseCountry(value) {
    return str(value).toLowerCase().replace(/^t[üu]rkiye$/, 'turkey');
  }

  function matchesDestination(card, destinationKey) {
    if (!destinationKey) return true;
    var places = placeList(destinationKey);
    var name = destinationKey.replace(/-packages$/, '').replace(/-/g, ' ');
    if (normaliseCountry(card.country).replace(/-/g, ' ') === name) return true;
    // Hotel names can overlap with resorts in other countries.
    var hay = normaliseCountry(card.destination);
    if (!card.country) hay += ' ' + str(card.hotel).toLowerCase();
    if (!places) return hay.indexOf(name) !== -1;
    var words = ' ' + hay.replace(/[^a-z0-9öüışçğ]+/g, ' ') + ' ';
    return places.some(function (place) { return words.indexOf(' ' + place + ' ') !== -1; });
  }

  function filterCards(cards, options) {
    options = options || {};
    return (cards || []).filter(function (card) {
      if (options.slug && card.slug !== options.slug && card.id !== options.slug) return false;
      if (options.destination && !matchesDestination(card, options.destination)) return false;
      return true;
    });
  }

  function shortRef(value) {
    return typeof value === 'string' && /^[A-Z]{3}-[0-9A-HJKMNP-TV-Z]{4}$/.test(value) ? value : '';
  }

  // Legacy public deal reference, e.g. TNT-ES-ELBA-0306.
  function dealRef(value) {
    var ref = str(value).toUpperCase();
    return /^TNT-[A-Z]{2}-[A-Z0-9]{2,12}-\d{4}(-\d{1,2})?$/.test(ref) ? ref : '';
  }

  // Finds one public deal by its reference (case-insensitive), then by website slug or id.
  function findDeal(payload, query, now) {
    query = query || {};
    var ref = str(query.ref).toUpperCase();
    var id = str(query.id || query.slug).toLowerCase();
    if (!ref && !id) return null;
    var cards = selectPublicCards(payload, now);
    var match = null;
    if (ref) {
      var code = ref.replace(/[\s_-]+/g, '-');
      var shortCode = shortRef(code.replace(/-[WFCA]$/, ''));
      match = cards.filter(function (card) {
        return card.dealRef === code || (shortCode && card.shortRef === shortCode);
      })[0] || null;
      if (!match) id = id || ref.toLowerCase();
    }
    if (!match && id) {
      match = cards.filter(function (card) {
        return card.slug.toLowerCase() === id || card.id.toLowerCase() === id;
      })[0] || null;
    }
    return match;
  }

  function uniqueSorted(values) {
    var seen = {};
    return values.filter(function (value) {
      if (!value || seen[value]) return false;
      seen[value] = true;
      return true;
    }).sort(function (a, b) { return a.localeCompare(b, 'en-GB'); });
  }

  /* Per-person price bands. Only bands that hold at least one shown deal are offered. */
  var PRICE_BANDS = [[0, 500], [500, 750], [750, 1000], [1000, 1500], [1500, 0]];

  function priceBandLabel(min, max) {
    if (!min) return 'Under ' + formatMoney(max) + ' pp';
    if (!max) return formatMoney(min) + ' pp and over';
    return formatMoney(min) + ' to ' + formatMoney(max - 1) + ' pp';
  }

  function parsePriceBand(value) {
    var match = /^(\d+)-(\d*)$/.exec(str(value));
    if (!match) return null;
    return { min: Number(match[1]), max: match[2] ? Number(match[2]) : 0 };
  }

  function inPriceBand(card, band) {
    var price = Number(card.priceValue);
    return price >= band.min && (!band.max || price < band.max);
  }

  // Filter choices built from the cards on the page, so only real options are offered.
  function filterOptions(cards) {
    cards = cards || [];
    var months = uniqueSorted(cards.map(function (card) { return card.departureMonth; }));
    var prices = PRICE_BANDS.map(function (pair) {
      return { value: pair[0] + '-' + (pair[1] || ''), label: priceBandLabel(pair[0], pair[1]) };
    }).filter(function (option) {
      var band = parsePriceBand(option.value);
      return cards.some(function (card) { return inPriceBand(card, band); });
    });
    return {
      countries: uniqueSorted(cards.map(function (card) { return card.country; })),
      airports: uniqueSorted(cards.map(function (card) { return card.airport; })),
      months: months.map(function (key) { return { value: key, label: monthLabel(key) }; }),
      prices: prices,
      boards: uniqueSorted(cards.map(function (card) { return card.board; }))
    };
  }

  // Lowest current per-person price among public deals, or null when the feed has none.
  function lowestPrice(cards) {
    var values = (cards || []).map(function (card) { return Number(card.priceValue); })
      .filter(function (value) { return isFinite(value) && value > 0; });
    return values.length ? Math.min.apply(null, values) : null;
  }

  function dateValue(card) {
    var time = Date.parse((card.departureDate || '') + 'T00:00:00Z');
    return isFinite(time) ? time : Infinity;
  }

  function normaliseSort(sort) {
    return SORTS.indexOf(sort) === -1 ? 'price-asc' : sort;
  }

  function applyFilters(cards, options) {
    options = options || {};
    var country = normaliseCountry(options.country);
    var airport = str(options.airport);
    var month = str(options.month);
    var board = str(options.board);
    var band = parsePriceBand(options.price);
    var sort = normaliseSort(options.sort);
    var list = (cards || []).filter(function (card) {
      if (country && !matchesDestination(card, country + '-packages')) return false;
      if (airport && card.airport !== airport) return false;
      if (month && card.departureMonth !== month) return false;
      if (board && card.board !== board) return false;
      if (band && !inPriceBand(card, band)) return false;
      return true;
    });
    var byPrice = function (a, b) { return a.priceValue - b.priceValue; };
    var byDate = function (a, b) { return dateValue(a) - dateValue(b); };
    return list.slice().sort(function (a, b) {
      if (sort === 'price-desc') return byPrice(b, a) || byDate(a, b);
      if (sort === 'date-asc') return byDate(a, b) || byPrice(a, b);
      return byPrice(a, b) || byDate(a, b);
    });
  }

  function hasActiveFilters(options) {
    options = options || {};
    return Boolean(str(options.country) || str(options.airport) || str(options.month)
      || str(options.board) || parsePriceBand(options.price));
  }

  function resultCountLabel(shown, total) {
    return 'Showing ' + shown + ' of ' + total + (total === 1 ? ' holiday' : ' holidays');
  }

  function whatsappText(card) {
    var bits = [
      stripBannedCopy(card.destination),
      stripBannedCopy(card.hotel),
      card.nights ? card.nights + (card.nights === 1 ? ' night' : ' nights') : '',
      card.departs ? 'departing ' + card.departs : '',
      card.price ? 'from £' + card.price + ' pp' : ''
    ].filter(Boolean);
    var text = stripBannedCopy("Hi Trip N Travel, I would like to enquire about " + bits.join(', ') + '.');
    if (shortRef(card.shortRef)) return text + ' (ref ' + card.shortRef + '-W)';
    return card.dealRef ? text + ' Ref: ' + card.dealRef : text;
  }

  function whatsappHref(card, number) {
    return 'https://wa.me/' + (number || WHATSAPP_NUMBER) + '?text=' + encodeURIComponent(whatsappText(card));
  }

  function queryState(search) {
    var params = new URLSearchParams(search || '');
    return {
      preview: params.get('deals_preview') === 'sample',
      feedOverride: str(params.get('deals_feed'))
    };
  }

  function allowedFeedUrl(url, origin) {
    var value = str(url);
    if (!value) return '';
    if (value.charAt(0) === '/' || /^data\//.test(value) || /^[\w.-]+\//.test(value)) return value;
    try {
      var parsed = new URL(value, origin || 'https://tripntravel.co.uk');
      if (parsed.protocol === 'https:') return parsed.href;
      if (origin && parsed.origin === origin) return parsed.href;
    } catch (e) {}
    return '';
  }

  function resolveFeedUrl(options) {
    options = options || {};
    var query = queryState(options.search);
    if (query.preview) return { mode: 'sample', url: SAMPLE_FEED_PATH };
    if (options.enabled === false) return { mode: 'disabled', url: '' };
    var override = allowedFeedUrl(query.feedOverride || options.windowUrl || '', options.origin);
    var configured = allowedFeedUrl(options.configUrl || DEFAULT_FEED_URL, options.origin);
    return { mode: 'live', url: override || configured || DEFAULT_FEED_URL };
  }

  function stripInternal(row) {
    var copy = {};
    Object.keys(row || {}).forEach(function (key) {
      if (INTERNAL_FIELDS.indexOf(key) === -1) copy[key] = row[key];
    });
    return copy;
  }

  return {
    DEFAULT_FEED_URL: DEFAULT_FEED_URL,
    SAMPLE_FEED_PATH: SAMPLE_FEED_PATH,
    INTERNAL_FIELDS: INTERNAL_FIELDS,
    selectPublicCards: selectPublicCards,
    filterCards: filterCards,
    whatsappText: whatsappText,
    whatsappHref: whatsappHref,
    resolveFeedUrl: resolveFeedUrl,
    queryState: queryState,
    allowedFeedUrl: allowedFeedUrl,
    stripInternal: stripInternal,
    formatDepartDay: formatDepartDay,
    formatDate: formatDepartDay,
    formatStamp: formatStamp,
    formatMoney: formatMoney,
    addDays: addDays,
    returnDate: returnDate,
    totalFor: totalFor,
    monthKey: monthKey,
    monthLabel: monthLabel,
    normaliseDestination: normaliseDestination,
    inclusionsFor: inclusionsFor,
    bookingFacts: bookingFacts,
    CONFIRMED_AT_QUOTE: CONFIRMED_AT_QUOTE,
    AVAILABILITY_NOTE: AVAILABILITY_NOTE,
    detailHref: detailHref,
    findDeal: findDeal,
    filterOptions: filterOptions,
    lowestPrice: lowestPrice,
    applyFilters: applyFilters,
    hasActiveFilters: hasActiveFilters,
    resultCountLabel: resultCountLabel,
    BASIS_LABEL: BASIS_LABEL,
    PARTY_SIZE: PARTY_SIZE,
    WHATSAPP_NUMBER: WHATSAPP_NUMBER,
    truncateWords: truncateWords,
    atolPrint: atolPrint
  };
});
