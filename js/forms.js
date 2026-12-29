(function () {
  function status(node, text) {
    if (node) node.textContent = text;
  }

  function openWhatsApp(message) {
    window.open(TNTLogic.waHref(TNT.whatsapp, message), '_blank', 'noopener');
  }

  function splitName(value) {
    var parts = value.trim().split(/\s+/);
    return { firstname: parts.shift(), lastname: parts.join(' ') };
  }

  function referenceNumber() {
    var bytes = crypto.getRandomValues(new Uint8Array(4));
    return 'TNT-ENQ-' + Array.from(bytes, function (byte) {
      return byte.toString(16).padStart(2, '0');
    }).join('').toUpperCase();
  }

  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  /* The holiday details as the visitor chose them. "Other" becomes the typed value,
     so Egypt stays Egypt and a typed destination such as Malta is kept as typed. */
  function holidayDetails(data) {
    var children = Number(data.children) || 0;
    var flightOnly = !!data.flightOnly;
    return {
      destination: data.destination === 'Other' ? clean(data.destinationOther) : clean(data.destination),
      airport: data.airport === 'Other' ? clean(data.airportOther) : clean(data.airport),
      when: clean(data.when),
      flexible: !!data.flexible,
      adults: Number(data.adults) || 0,
      children: children,
      ages: children ? clean(data.ages) : '',
      budgetAmount: Number(data.amount) || 0,
      budgetBasis: data.basis === 'Total for whole party' ? 'total' : 'per_person',
      board: flightOnly ? '' : clean(data.board),
      flightOnly: flightOnly,
      notes: clean(data.message)
    };
  }

  function holidaySummary(data, reference) {
    var trip = holidayDetails(data);
    var lines = [
      reference,
      'Destination: ' + trip.destination,
      'Departure airport: ' + trip.airport,
      'Departure date: ' + trip.when + (trip.flexible ? ' (flexible)' : ''),
      'Adults: ' + trip.adults + ', children: ' + trip.children,
      trip.children ? 'Child ages: ' + trip.ages : '',
      'Budget: £' + data.amount + ' (' + data.basis + ')',
      trip.flightOnly ? 'Flights only' : 'Board basis: ' + trip.board,
      trip.notes
    ];
    return lines.filter(Boolean).join('\n');
  }

  /* Contact fields plus the structured holiday details and the browser reference.
     tnt_destination keeps the older CRM picklist value alongside the exact destination. */
  function buildLead(data, pageUrl, source, reference) {
    var name = splitName(data.fullName);
    var trip = holidayDetails(data);
    var body = {
      firstname: name.firstname,
      phone: data.phone.trim(),
      tnt_destination: ['Spain', 'Turkey', 'Greece', 'Not sure'].includes(data.destination)
        ? data.destination : 'Other',
      whatsapp_marketing_consent: !!data.tnt_marketing_consent,
      page_url: pageUrl,
      source: source,
      company_website: data.company_website || ''
    };
    Object.keys(trip).forEach(function (key) { body[key] = trip[key]; });
    body.reference = reference || '';
    if (name.lastname) body.lastname = name.lastname;
    if (data.email.trim()) body.email = data.email.trim();
    return body;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { splitName, referenceNumber, holidayDetails, holidaySummary, buildLead };
    return;
  }

  /* Our own function. It sets no cookie and loads no HubSpot script, so this route does not depend on marketing-cookie consent. */
  function leadAllowed() {
    var endpoint = typeof TNT.leadEndpoint === 'string' ? TNT.leadEndpoint.trim() : '';
    return !!(TNT.hubspotEnabled && TNTLogic.isRealId(endpoint));
  }

  /* Only say the holiday details were saved when the endpoint says so (detailsSaved === true).
     An older endpoint that omits the field, or the local stub, gets the honest "received" copy. */
  function confirmEnquiry(form, summary, lead, detailsSaved) {
    var panel = document.querySelector('[data-confirmation]');
    var lines = summary.split('\n');
    var reference = lead.reference || lines[0];
    var saved = detailsSaved === true;
    lines.shift();
    panel.querySelector('[data-saved-destination]').textContent = lead.destination || '';
    panel.querySelector('[data-reference]').textContent = reference;
    panel.querySelector('[data-reference-copy]').textContent = reference;
    panel.querySelector('[data-reference-line]').hidden = !saved;
    panel.querySelector('[data-details-saved]').hidden = !saved;
    panel.querySelector('[data-details-unsaved]').hidden = saved;
    panel.querySelector('[data-summary]').textContent = lines.join('\n');
    // Also omit contact details repeated in the visitor's notes.
    var shared = summary;
    [lead.phone, lead.email].forEach(function (value) {
      if (value) shared = shared.split(value).join('');
    });
    panel.querySelector('[data-reference-link]').href = TNTLogic.waHref(TNT.whatsapp,
      'Hello Sophie, please help me with this holiday.\n' + shared);
    form.hidden = true;
    panel.hidden = false;
    panel.focus();
  }

  async function submitLead(opts) {
    if (opts.lead && window.TNT_STUB_LEAD_SUBMIT === true) {
      confirmEnquiry(opts.form, opts.summary, opts.lead, false);
      return;
    }
    var sent = false;
    var tried = false;
    var detailsSaved = false;
    if (opts.lead && leadAllowed()) {
      tried = true;
      try {
        var endpoint = TNT.leadEndpoint.trim();
        var res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(opts.lead)
        });
        sent = !!res.ok;
        if (sent) {
          var reply = null;
          try { reply = await res.json(); } catch (e) { reply = null; }
          detailsSaved = !!(reply && reply.detailsSaved === true);
        }
      } catch (e) {
        sent = false;
      }
    }
    if (sent) {
      confirmEnquiry(opts.form, opts.summary, opts.lead, detailsSaved);
    } else if (tried) {
      openWhatsApp(opts.message);
      status(opts.status, 'We could not send the form. WhatsApp should open with your message. Please press send there.');
    } else {
      openWhatsApp(opts.message);
      status(opts.status, 'WhatsApp should open with your message. Please press send there. We have not stored this on a form tool.');
    }
    TNTConsent.lead({ method: sent ? 'email' : 'whatsapp', trip_type: opts.tripType || '' });
  }

  document.addEventListener('submit', async function (ev) {
    var form = ev.target.closest('[data-form]');
    if (!form) return;
    ev.preventDefault();
    var kind = form.getAttribute('data-form');
    var box = form.querySelector('[data-status]');
    if ((kind === 'contact' || kind === 'enquiry') && !(form.enquiryConsent && form.enquiryConsent.checked)) {
      status(box, 'Tick the box to agree to Trip N Travel contacting you about this enquiry.');
      return;
    }
    var message = '';
    var lead = null;
    if (kind === 'contact') {
      message = [
        TNTLogic.sourcePhrase('W-CONTACT-FORM'),
        'Name: ' + form.name.value.trim(),
        'Phone: ' + form.phone.value.trim(),
        'Message: ' + form.message.value.trim(),
        'Holiday offers by WhatsApp: ' + (form.offersWhatsapp.checked ? 'yes' : 'no')
      ].join('\n');
    } else if (kind === 'enquiry') {
      var data = Object.fromEntries(new FormData(form));
      var reference = referenceNumber();
      var summary = holidaySummary(data, reference);
      lead = buildLead(data, location.href, form.id || 'website-enquiry', reference);
      message = [
        TNTLogic.sourcePhrase('W-ENQUIRY-FORM'),
        'Name: ' + data.fullName.trim(),
        'Phone: ' + lead.phone,
        lead.email ? 'Email: ' + lead.email : '',
        summary,
        'Holiday offers by WhatsApp: ' + (lead.whatsapp_marketing_consent ? 'yes' : 'no')
      ].filter(Boolean).join('\n');
    } else if (kind === 'umrah') {
      message = [
        TNTLogic.sourcePhrase('W-MUSLIM-UMRAH'),
        'Umrah interest only. This is not a booking.',
        'Name: ' + form.name.value.trim(),
        'Phone: ' + form.phone.value.trim(),
        'Holiday offers by WhatsApp: ' + (form.offersWhatsapp.checked ? 'yes' : 'no')
      ].join('\n');
    } else return;
    var button = form.querySelector('[type="submit"]');
    if (button.disabled) return;
    button.disabled = true;
    try {
      await submitLead({ form: form, message: message, lead: lead, summary: summary, status: box, tripType: kind });
    } finally {
      button.disabled = false;
    }
  });

  var enquiry = document.querySelector('[data-form="enquiry"]');
  if (enquiry) {
    var controls = enquiry.elements;
    var preset = new URLSearchParams(location.search).get('destination');
    if (preset) controls.destination.value = preset;

    function toggleField(input, show) {
      input.parentElement.hidden = !show;
      input.disabled = !show;
      input.required = show;
    }

    function updateFields() {
      toggleField(controls.destinationOther, controls.destination.value === 'Other');
      toggleField(controls.airportOther, controls.airport.value === 'Other');
      var count = Number(controls.namedItem('children').value);
      toggleField(controls.ages, count > 0);
      var ages = controls.ages.value.trim().split(/[\s,]+/);
      var valid = ages.length === count && ages.every(function (age) {
        return /^\d{1,2}$/.test(age) && Number(age) < 18;
      });
      controls.ages.setCustomValidity(count && !valid ? 'Enter one age from 0 to 17 for each child, separated by commas.' : '');
      controls.board.disabled = controls.flightOnly.checked;
    }
    enquiry.addEventListener('input', updateFields);
    enquiry.addEventListener('change', updateFields);
    updateFields();
  }

  function linkPrivacyNotice() {
    var url = TNT.privacyUrl || '';
    if (!TNTLogic.isRealId(url) || !/^(https?:\/\/|\/)?[A-Za-z0-9._~/-]+$/.test(url)) return;
    document.querySelectorAll('[data-privacy-notice]').forEach(function (node) {
      var text = node.textContent || '';
      var phrase = 'Privacy Notice';
      var at = text.indexOf(phrase);
      if (at < 0) return;
      node.textContent = '';
      node.appendChild(document.createTextNode(text.slice(0, at)));
      var link = document.createElement('a');
      link.href = url;
      link.textContent = phrase;
      node.appendChild(link);
      node.appendChild(document.createTextNode(text.slice(at + phrase.length)));
    });
  }

  linkPrivacyNotice();
  window.TNTForms = { submitLead: submitLead, linkPrivacyNotice: linkPrivacyNotice, leadAllowed: leadAllowed };
})();
