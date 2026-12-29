const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { splitName, referenceNumber, buildLead } = require('../js/forms');
const read = file => fs.readFileSync(require.resolve('../' + file), 'utf8');

test('names retain multi-word surnames and support a single name', () => {
  assert.deepEqual(splitName('  Jo  van  der Meer '), { firstname: 'Jo', lastname: 'van der Meer' });
  assert.deepEqual(splitName('Sam'), { firstname: 'Sam', lastname: '' });
});

test('website lead contains the holiday summary and a matching reference', () => {
  const ref = referenceNumber();
  assert.match(ref, /^TNT-ENQ-[A-Z0-9]{8}$/);
  const url = 'https://tripntravel.co.uk/enquiry.html';
  const data = {
    fullName: 'Jo Smith', phone: '07700900123', email: 'jo@example.org',
    destination: 'Egypt', airport: 'Bristol', when: '2030-05-15', flexible: 'on',
    adults: '2', children: '1', ages: '6', amount: '2400', basis: 'Total for whole party',
    board: 'Half Board', message: 'Quiet room', tnt_marketing_consent: 'whatsapp', company_website: ''
  };
  const build = () => buildLead(data, ref, url, 'website-enquiry');
  assert.deepEqual(build(), {
    firstname: 'Jo', lastname: 'Smith', phone: data.phone, email: data.email,
    tnt_destination: 'Other', destinationOther: 'Egypt', when: '2030-05-15 (flexible)',
    message: [ref, 'Destination: Egypt', 'Departure airport: Bristol', 'Departure date: 2030-05-15 (flexible)',
      'Adults: 2, children: 1', 'Child ages: 6', 'Budget: £2400 (Total for whole party)', 'Board basis: Half Board', 'Quiet room'].join('\n'),
    whatsapp_marketing_consent: true, page_url: url, source: 'website-enquiry', company_website: ''
  });
  Object.assign(data, { destination: 'Other', destinationOther: 'Malta', children: '0',
    message: 'x'.repeat(2500), company_website: 'trap', tnt_marketing_consent: undefined });
  const other = build();
  assert.equal(other.destinationOther, 'Malta');
  assert.equal(other.message.length, 2000);
  assert.match(other.message, /Destination: Malta/);
  assert.doesNotMatch(other.message, /Child ages/);
  assert.equal(other.company_website, 'trap');
  assert.equal(other.whatsapp_marketing_consent, false);
});

test('trust settings and removable approval blocks', () => {
  const config = read('js/config.js');
  const tnt = vm.runInNewContext(config + '\nTNT');
  assert.doesNotMatch(config, /[\u2013\u2014]/);
  assert.ok(tnt.showPtsLine && tnt.showAiDisclosure && tnt.showContactHours);
  assert.equal(tnt.ptsLine, 'Trip N Travel is a member of Protected Trust Services (member 6393). Each package is ATOL-protected by the tour operator named on it.');
  assert.equal(tnt.contactHours, 'Monday to Friday, 9am to 5pm UK time; our AI assistant Sophie answers WhatsApp any time.');
  assert.equal(tnt.replyPromise, 'We aim to reply within 2 working hours.');
  assert.equal(tnt.registeredOffice, '36 Scotts Road, Bromley, Kent, England, BR1 3QD');
  assert.equal(tnt.companyNumber, '16525641');
  assert.ok(tnt.legalFooterLine.includes('Company no. 16525641. Registered office: ' + tnt.registeredOffice));
  for (const page of ['index', 'packages', 'deal']) {
    assert.match(read(page + '.html'), /<!-- PTS_APPROVAL_BLOCK_START -->\s*<p [^>]*data-pts-block hidden><\/p>\s*<!-- PTS_APPROVAL_BLOCK_END -->/);
  }
});
