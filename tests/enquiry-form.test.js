const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { splitName, referenceNumber, holidaySummary, buildLead } = require('../js/forms');
const read = file => fs.readFileSync(require.resolve('../' + file), 'utf8');

test('names retain multi-word surnames and support a single name', () => {
  assert.deepEqual(splitName('  Jo  van  der Meer '), { firstname: 'Jo', lastname: 'van der Meer' });
  assert.deepEqual(splitName('Sam'), { firstname: 'Sam', lastname: '' });
});

test('the lead carries structured holiday details and the browser reference', () => {
  const ref = referenceNumber();
  assert.match(ref, /^TNT-ENQ-[A-Z0-9]{8}$/);
  const url = 'https://tripntravel.co.uk/enquiry.html';
  const data = {
    fullName: 'Jo Smith', phone: '07700900123', email: 'jo@example.org',
    destination: 'Egypt', airport: 'Bristol', when: '2030-05-15', flexible: 'on',
    adults: '2', children: '1', ages: '6', amount: '2400', basis: 'Total for whole party',
    board: 'Half Board', message: ' Quiet room ', tnt_marketing_consent: 'whatsapp', company_website: '',
    enquiryConsent: 'on'
  };
  const build = () => buildLead(data, url, 'website-enquiry', ref);
  assert.deepEqual(build(), {
    firstname: 'Jo', lastname: 'Smith', phone: data.phone, email: data.email,
    tnt_destination: 'Other',
    whatsapp_marketing_consent: true, page_url: url, source: 'website-enquiry', company_website: '',
    destination: 'Egypt', airport: 'Bristol', when: '2030-05-15', flexible: true,
    adults: 2, children: 1, ages: '6', budgetAmount: 2400, budgetBasis: 'total',
    board: 'Half Board', flightOnly: false, notes: 'Quiet room', reference: ref
  });
  assert.equal(holidaySummary(data, ref), [ref, 'Destination: Egypt', 'Departure airport: Bristol', 'Departure date: 2030-05-15 (flexible)',
      'Adults: 2, children: 1', 'Child ages: 6', 'Budget: £2400 (Total for whole party)', 'Board basis: Half Board', 'Quiet room'].join('\n'));

  // Other destination and airport send the typed value. Disabled fields are absent from FormData.
  Object.assign(data, { destination: 'Other', destinationOther: ' Malta ', airport: 'Other', airportOther: 'Exeter',
    children: '0', ages: undefined, flexible: undefined, basis: 'Per person',
    message: 'x'.repeat(2500), company_website: 'trap', tnt_marketing_consent: undefined });
  const other = build();
  assert.equal(other.destination, 'Malta');
  assert.equal(other.airport, 'Exeter');
  assert.equal(other.destinationOther, undefined);
  assert.equal(other.flexible, false);
  assert.equal(other.children, 0);
  assert.equal(other.ages, '');
  assert.equal(other.budgetBasis, 'per_person');
  assert.equal(other.flightOnly, false);
  assert.equal(other.notes, data.message);
  assert.equal(other.company_website, 'trap');
  assert.equal(other.whatsapp_marketing_consent, false);
  assert.equal(other.enquiryConsent, undefined, 'the consent tick itself is not forwarded as a holiday field');

  // Flights only: the board select is disabled, so no board is sent.
  data.flightOnly = 'on';
  delete data.board;
  assert.equal(build().flightOnly, true);
  assert.equal(build().board, '');
  assert.ok(holidaySummary(data, ref).endsWith(data.message));
  assert.match(holidaySummary(data, ref), /Destination: Malta/);
  assert.match(holidaySummary(data, ref), /Flights only/);
  assert.doesNotMatch(holidaySummary(data, ref), /Child ages/);
});

test('enquiry page marks required and optional fields and says details are saved', () => {
  const page = read('enquiry.html');
  const form = page.slice(page.indexOf('<form'), page.indexOf('</form>'));
  const labels = form.match(/<label\b[\s\S]*?<\/label>/g);
  let checked = 0;
  for (const label of labels) {
    const control = (label.match(/<(?:input|select|textarea)\b[^>]*>/) || [])[0];
    if (!control) continue;
    checked++;
    // Hidden "Other" and child-age fields become required by script when shown.
    const required = /\srequired\b/.test(control) || label.startsWith('<label hidden>');
    if (required) assert.match(label, /\(required[^)]*\)/, 'required field needs a visible marker: ' + label.slice(0, 90));
    else assert.match(label, /\(optional\)/i, 'optional field must say optional: ' + label.slice(0, 90));
  }
  assert.ok(checked >= 15, 'every enquiry field was checked');
  for (const name of ['destinationOther', 'airportOther', 'ages']) {
    assert.match(form, new RegExp('<label hidden>[^<]*<span class="req">\\(required\\)</span> <input name="' + name + '"'),
      name + ' is required when shown, so its label says so');
  }
  assert.match(form, /for="en-consent">[\s\S]*?<span class="req">\(required\)<\/span><\/label>/);
  assert.doesNotMatch(page, /does not save your holiday details|hasn.t saved your holiday details|saved as .Other/);
  assert.match(form, /we save your contact details, your holiday details and an enquiry reference/);
  const panel = page.slice(page.indexOf('data-confirmation'), page.indexOf('</div>', page.indexOf('data-confirmation')));
  assert.match(panel, /Your reference is <strong data-reference><\/strong>/);
  assert.match(panel, /saved your contact details, your holiday details and this reference/);
  assert.match(panel, /<p data-details-saved hidden>We’ve saved your contact details/, 'the saved copy is hidden until the endpoint confirms it');
  assert.match(panel, /<p class="enquiry-ref" data-details-unsaved hidden>We received your enquiry\. Your reference is <strong data-reference-copy><\/strong>\. Please send your holiday details to Sophie on WhatsApp so we can be sure we have them\.<\/p>/);
  assert.match(form, /name="company_website"/, 'the honeypot stays');
  assert.match(form, /data-privacy-notice/, 'the privacy notice stays');
});

test('the committed lead endpoint stays on production', () => {
  assert.match(read('js/config.js'), /leadEndpoint: 'https:\/\/tntsalesai\.netlify\.app\/\.netlify\/functions\/website-lead'/);
});

test('trust settings and removable approval blocks', () => {
  const config = read('js/config.js');
  const tnt = vm.runInNewContext(config + '\nTNT');
  assert.doesNotMatch(config, /[\u2013\u2014]/);
  assert.ok(tnt.showPtsLine && tnt.showAiDisclosure && tnt.showContactHours);
  assert.equal(tnt.ptsLine, 'Trip N Travel is a member of Protected Trust Services (member 6393). Flight-inclusive packages are ATOL-protected by the tour operator named on your quote.');
  assert.equal(tnt.contactHours, 'Monday to Friday, 9am to 5pm UK time; our AI assistant Sophie answers WhatsApp any time.');
  assert.equal(tnt.replyPromise, 'We aim to reply within 2 working hours.');
  assert.equal(tnt.registeredOffice, '36 Scotts Road, Bromley, Kent, England, BR1 3QD');
  assert.equal(tnt.companyNumber, '16525641');
  assert.ok(tnt.legalFooterLine.includes('Company no. 16525641. Registered office: ' + tnt.registeredOffice));
  for (const page of ['index', 'packages', 'deal']) {
    assert.match(read(page + '.html'), /<!-- PTS_APPROVAL_BLOCK_START -->\s*<p [^>]*data-pts-block hidden><\/p>\s*<!-- PTS_APPROVAL_BLOCK_END -->/);
  }
});
