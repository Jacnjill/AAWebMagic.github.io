/* Trip N Travel site configuration.
   Phone numbers, WhatsApp links, company details and tracking IDs are read
   from this file. Do not hard-code them in pages. */
const TNT = {
  legalName: 'TRIPNTRAVEL PRIVATE LTD',
  tradingName: 'Trip N Travel',
  companyNumber: '16525641',
  registeredIn: 'England and Wales',
  registeredOffice: '36 Scotts Road, Bromley, Kent, England, BR1 3QD',
  /* Visible on every page. The short copyright line does not replace this. */
  legalFooterLine: 'Trip N Travel is a name used by TRIPNTRAVEL PRIVATE LTD, registered in England and Wales. Company no. 16525641. Registered office: 36 Scotts Road, Bromley, Kent, England, BR1 3QD. Email: info@tripntravel.co.uk.',
  address: {
    streetAddress: '36 Scotts Road',
    addressLocality: 'Bromley',
    postalCode: 'BR1 3QD',
    addressCountry: 'GB'
  },
  vatRegistered: false,
  ptsMemberId: '6393',
  phone: '+44 20 4538 5838',
  whatsapp: '442045385838',
  whatsappDisplay: '020 4538 5838',
  websiteDisplay: 'tripntravel.co.uk',
  email: '{{PLACEHOLDER: contact email}}',
  founderName: 'Raja Ali',
  founderBase: '',
  founderPhoto: '',
  reviewUrl: '',
  /* About founder card stays the role line only until Raja supplies a bio. No staff location is published. */
  showFounderBio: false,
  contactHours: 'Monday to Friday, 9am to 5pm UK time; our AI assistant Sophie answers WhatsApp any time.',
  replyPromise: 'We aim to reply within 2 working hours.',
  showContactHours: true,
  siteUrl: 'https://tripntravel.co.uk',
  ga4Id: 'G-T3VGVEDZ7V',
  /* Privacy Notice link used above enquiry submit buttons. Root-relative so it also works on the 404 page for nested paths. */
  privacyUrl: '/privacy.html',
  /* Draft legal pages still show highlighted placeholders. A release check fails if this is true while any remain. */
  legalPagesFinal: true,
  /* The Advisor supplied the enquiry privacy line. It is on every enquiry form. */
  privacyLineFinal: true,
  showPtsLine: true,
  extraDestinations: [],
  /* Production enquiry function. HubSpot only, rate limited, and origin allow-listed. */
  websiteContentEndpoint: 'https://tntsalesai.netlify.app/.netlify/functions/website-content',
  /* Production public marketing_packages feed. Override with window.TNT_DEALS_FEED_URL or ?deals_feed=. */
  dealsFeedEnabled: true,
  dealsFeedUrl: 'https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1',
  leadEndpoint: 'https://tntsalesai.netlify.app/.netlify/functions/website-lead',
  /* Master switch for posting the enquiry form to leadEndpoint.
     This route sets no cookie and loads no HubSpot script, so it does not wait for a marketing-cookie choice. */
  hubspotEnabled: true,
  /* Internal preview only. Public pages keep {{PLACEHOLDER}} and {{VERIFY}} blocks hidden. */
  showPlaceholderBlocks: false,
  /* Public instalment wording stays the quote line until terms are confirmed in writing. */
  instalmentTermsConfirmed: false,
  googleRating: null,
  priceMaxAgeDays: 7,
  instalmentPublicLine: 'Spread the cost with a deposit and instalments',
  askForQuote: 'Ask for a current quote',
  /* Shown only when showPtsLine is true. */
  ptsLine: 'Trip N Travel is a member of Protected Trust Services (member 6393). Flight-inclusive packages are ATOL-protected by the tour operator named on your quote.',
  /* The AI-assistant sentence stays off the public pages until this is true. */
  showAiDisclosure: true,
  aiDisclosure: "Sophie is our AI travel assistant on WhatsApp. A travel adviser can take over whenever you like.",
  heroHeadline: 'Holidays planned for you, on WhatsApp',
  heroSub: 'Budget adventures, faith and heritage trips, and romantic escapes. Tell us what you want and we will put together options.'
};
