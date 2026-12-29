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
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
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
    'ölüdeniz', 'ozdere', 'özdere', 'altinkum', 'marmaris', 'istanbul', 'izmir', 'fethiye', 'side', 'belek', 'kemer'];
  var SPAIN_PLACES = ['spain', 'costa del sol', 'majorca', 'mallorca', 'tenerife', 'gran canaria',
    'lanzarote', 'ibiza', 'barcelona', 'madrid', 'valencia', 'alicante'];
  var GREECE_PLACES = ['greece', 'rhodes', 'santorini', 'crete', 'corfu', 'kos', 'zakynthos', 'athens', 'mykonos'];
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

  function formatDepartDay(value) {
    var day = str(value).slice(0, 10);
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
    if (!match) return '';
    return Number(match[3]) + ' ' + MONTHS[Number(match[2]) - 1];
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
    var destination = stripBannedCopy(pick(row, 'destination', 'destinationName'));
    var hotel = stripBannedCopy(pick(row, 'hotel_name', 'hotelName'));
    var stars = starLabel(pick(row, 'star_rating', 'starRating'));
    var title = stars ? hotel + ' ' + stars : hotel;
    var airport = airportLabel(pick(row, 'departure_airport', 'departureAirport'));
    var nights = Number(pick(row, 'nights'));
    var board = titleCaseBoard(pick(row, 'board_basis', 'boardBasis') || pick(row, 'board'));
    var departs = formatDepartDay(pick(row, 'departure_date', 'departureDate'));
    var rawPrice = Number(pick(row, 'price_pp_gbp', 'pricePpGbp'));
    var price = formatPrice(rawPrice);
    var rawPerNight = Number(pick(row, 'price_pp_per_night_gbp', 'pricePpPerNightGbp'));
    if ((!isFinite(rawPerNight) || rawPerNight <= 0) && isFinite(rawPrice) && rawPrice > 0 && isFinite(nights) && nights > 0) {
      rawPerNight = rawPrice / nights;
    }
    var pricePerNight = isFinite(rawPerNight) && rawPerNight > 0 ? Math.round(rawPerNight) : null;
    var meta = [];
    if (nights) meta.push(nights + (nights === 1 ? ' night' : ' nights'));
    if (board) meta.push(board);
    if (departs) meta.push('Departs ' + departs);
    return {
      id: str(pick(row, 'id') || pick(row, 'website_slug', 'websiteSlug')),
      slug: str(pick(row, 'website_slug', 'websiteSlug') || pick(row, 'id')),
      destination: destination,
      hotel: hotel,
      title: title,
      stars: stars,
      eyebrow: destination && airport ? destination + ' · ' + airport : (destination || airport),
      meta: meta.join(' · '),
      nights: nights || null,
      board: board,
      departs: departs,
      departureDate: str(pick(row, 'departure_date', 'departureDate')).slice(0, 10),
      price: price,
      priceLabel: price ? 'From £' + price + ' pp' : '',
      pricePerNight: pricePerNight,
      pricePerNightLabel: pricePerNight ? 'From £' + pricePerNight + ' pp/night' : '',
      heroImageUrl: heroUrl(row),
      atolSmallPrint: atolPrint(row),
      approvedAt: pick(row, 'approved_at', 'approvedAt') || '',
      dealRef: dealRef(pick(row, 'deal_ref', 'dealRef'))
    };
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
    return null;
  }

  function matchesDestination(card, destinationKey) {
    if (!destinationKey) return true;
    var places = placeList(destinationKey);
    var hay = (card.destination + ' ' + card.hotel).toLowerCase();
    if (!places) {
      var name = destinationKey.replace(/-packages$/, '').replace(/-/g, ' ');
      return hay.indexOf(name) !== -1;
    }
    return places.some(function (place) { return hay.indexOf(place) !== -1; });
  }

  function filterCards(cards, options) {
    options = options || {};
    return (cards || []).filter(function (card) {
      if (options.slug && card.slug !== options.slug && card.id !== options.slug) return false;
      if (options.destination && !matchesDestination(card, options.destination)) return false;
      return true;
    });
  }

  // Short public deal reference, e.g. TNT-ES-ELBA-0306. Anything else is ignored.
  function dealRef(value) {
    var ref = str(value).toUpperCase();
    return /^TNT-[A-Z]{2}-[A-Z0-9]{2,12}-\d{4}(-\d{1,2})?$/.test(ref) ? ref : '';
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
    truncateWords: truncateWords,
    atolPrint: atolPrint
  };
});
