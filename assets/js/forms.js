/* ==========================================================================
   MIONA Powders — Forms
   Contact and quote forms (data-direct) are sent straight to Web3Forms
   (web3forms.com), which forwards each submission to us by email. The
   success message only shows once Web3Forms confirms receipt.

   WEB3FORMS_KEY below is the one place the access key lives. While it is
   empty, these forms fall back to the old mailto: hand-off (data-mailto),
   so they never silently go nowhere.

   The career form (data-web3forms) posts directly to web3forms.com instead,
   since mailto: links cannot carry the CV file attachment.

   HubSpot: forms with data-hubspot="<key>" are also sent to the HubSpot
   Forms API, so every enquiry lands in the CRM as a contact. Fields carry
   data-hs="<contact property>" (data-hs="fullname" is split into firstname /
   lastname). The form GUIDs live in HUBSPOT below; while a GUID is empty,
   that form is simply not sent to HubSpot. Contact and quote forms count as
   sent when at least one of Web3Forms / HubSpot accepts them. The footer
   newsletter form only goes to HubSpot and stays hidden until its GUID is
   set. If the visitor accepted analytics cookies (consent.js), the
   hubspotutk cookie is passed along so their earlier visits join the contact.
   The career form is deliberately never sent to HubSpot.
   ========================================================================== */

(function () {
  // Access key from web3forms.com (it is public by design: it only lets a
  // form deliver mail to the address it was created for).
  var WEB3FORMS_KEY = 'f6d02337-571e-4b75-949e-147ba7c52088';

  // HubSpot portal "Miona Powders" (EU data centre). Form GUIDs: HubSpot →
  // Marketing → Forms → open the form → Share → the ID in the form URL.
  // newsletterSubscriptionId: Settings → Marketing → Email → Subscriptions.
  var HUBSPOT = {
    portalId: '149693654',
    forms: {
      general: 'b46ee945-4ca3-4319-988c-516b34770ac4',
      quote: 'b0d2e4de-2269-4730-ba07-d5629e411144',
      newsletter: '721fd228-482c-432f-9292-ae2e3dac6786'
    },
    newsletterSubscriptionId: 4236392387
  };

  // Field name → value for mail payloads. Unticked checkboxes are skipped,
  // ticked ones sharing a name are joined ("MP-20, MP-AM").
  function collectFields(form) {
    var out = [];
    var byName = {};
    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      if (!field.name || field.name === 'botcheck' || field.type === 'file') return;
      if ((field.type === 'checkbox' || field.type === 'radio') && !field.checked) return;
      var value = (field.value || '').trim();
      if (!value) return;
      if (byName[field.name]) { byName[field.name].value += ', ' + value; return; }
      var group = field.closest('[data-mail-label]');
      var entry = {
        name: field.name,
        label: field.getAttribute('data-mail-label') || (group && group.getAttribute('data-mail-label')) || field.name,
        value: value
      };
      byName[field.name] = entry;
      out.push(entry);
    });
    return out;
  }

  function buildMailto(form) {
    var to = form.getAttribute('data-mailto');
    var subject = form.getAttribute('data-subject') || document.title;
    var body = collectFields(form).map(function (f) { return f.label + ': ' + f.value; }).join('\n');
    return 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function validateForm(form) {
    var valid = true;
    var firstInvalid = null;
    form.querySelectorAll('[required]').forEach(function (field) {
      var row = field.closest('.form__row');
      var ok = field.checkValidity();
      if (row) row.classList.toggle('has-error', !ok);
      if (!ok) {
        valid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });
    form.querySelectorAll('[data-required-group]').forEach(function (group) {
      var ok = !!group.querySelector('input:checked');
      group.classList.toggle('has-error', !ok);
      if (!ok) {
        valid = false;
        if (!firstInvalid) firstInvalid = group.querySelector('input');
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function showStatus(form, variant) {
    form.querySelectorAll('.form__status').forEach(function (el) {
      el.classList.toggle('is-visible', el.classList.contains('form__status--' + variant));
    });
  }

  function watchRequiredFields(form) {
    form.querySelectorAll('[data-required-group]').forEach(function (group) {
      group.addEventListener('change', function () {
        if (group.querySelector('input:checked')) group.classList.remove('has-error');
      });
    });
    form.querySelectorAll('[required]').forEach(function (field) {
      field.addEventListener('input', function () {
        var row = field.closest('.form__row');
        if (row && field.checkValidity()) row.classList.remove('has-error');
      });
    });
  }

  function initForm(form) {
    watchRequiredFields(form);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelectorAll('.form__status').forEach(function (el) { el.classList.remove('is-visible'); });

      if (!validateForm(form)) return;

      window.location.href = buildMailto(form);
      showStatus(form, 'mailto');
      form.reset();
    });
  }

  function readCookie(name) {
    var match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function hubspotGuid(form) {
    var key = form.getAttribute('data-hubspot');
    return (key && HUBSPOT.forms[key]) || '';
  }

  function hubspotFields(form) {
    var fields = [];
    function add(name, value) { fields.push({ objectTypeId: '0-1', name: name, value: value }); }
    form.querySelectorAll('[data-hs]').forEach(function (field) {
      var value = (field.value || '').trim();
      if (!value) return;
      var prop = field.getAttribute('data-hs');
      if (prop === 'fullname') {
        var parts = value.split(/\s+/);
        var last = parts.length > 1 ? parts.pop() : '';
        add('firstname', parts.join(' '));
        if (last) add('lastname', last);
        return;
      }
      add(prop, value);
    });
    form.querySelectorAll('[data-hs-group]').forEach(function (group) {
      var values = [];
      // data-hs-value holds the HubSpot option's internal value (e.g.
      // "grade_1" for MP-20); an empty one means "no HubSpot option, skip".
      group.querySelectorAll('input:checked').forEach(function (box) {
        var v = box.hasAttribute('data-hs-value') ? box.getAttribute('data-hs-value') : box.value;
        if (v) values.push(v);
      });
      if (values.length) add(group.getAttribute('data-hs-group'), values.join(';'));
    });
    return fields;
  }

  // JSON POST to the public Forms API endpoint (no secret involved: it only
  // accepts submissions for forms that exist in our portal).
  function submitToHubspot(form, extra) {
    var guid = hubspotGuid(form);
    if (!guid) return Promise.reject(new Error('HubSpot form not configured'));
    var context = { pageUri: window.location.href, pageName: document.title };
    if (window.FLX_consent && window.FLX_consent.granted()) {
      var hutk = readCookie('hubspotutk');
      if (hutk) context.hutk = hutk;
    }
    var body = { fields: hubspotFields(form), context: context };
    if (extra) Object.keys(extra).forEach(function (k) { body[k] = extra[k]; });
    return fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + HUBSPOT.portalId + '/' + guid, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) throw new Error('HubSpot rejected the submission (' + res.status + ')');
      return true;
    });
  }

  function submitToWeb3Forms(form) {
    var payload = new FormData();
    payload.append('access_key', WEB3FORMS_KEY);
    payload.append('subject', form.getAttribute('data-subject') || document.title);
    payload.append('from_name', 'MIONA Powders website');
    collectFields(form).forEach(function (f) { payload.append(f.name, f.value); });
    return fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data || !data.success) throw new Error((data && data.message) || 'rejected');
        return true;
      });
  }

  // Resolves as soon as one task succeeds, rejects only when all have failed.
  function firstSuccess(tasks) {
    return new Promise(function (resolve, reject) {
      var failed = 0;
      tasks.forEach(function (task) {
        task.then(resolve, function (err) {
          if (window.console) console.warn('[forms]', err);
          failed += 1;
          if (failed === tasks.length) reject(err);
        });
      });
    });
  }

  // Direct submission (contact + quote forms). Sent as FormData, which is a
  // CORS "simple request" (no preflight; Web3Forms rejects JSON preflights),
  // and the JSON response says whether the mail was accepted, so the
  // success/error message is real.
  function initDirectForm(form) {
    if (!WEB3FORMS_KEY && !hubspotGuid(form)) { initForm(form); return; }
    watchRequiredFields(form);
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelectorAll('.form__status').forEach(function (el) { el.classList.remove('is-visible'); });
      if (!validateForm(form)) return;

      var bot = form.querySelector('[name="botcheck"]');
      if (bot && bot.checked) return; // honeypot ticked: silently drop spam bots

      var tasks = [];
      if (WEB3FORMS_KEY) tasks.push(submitToWeb3Forms(form));
      if (hubspotGuid(form)) tasks.push(submitToHubspot(form));

      if (submitBtn) submitBtn.disabled = true;
      firstSuccess(tasks)
        .then(function () {
          showStatus(form, 'success');
          form.reset();
        })
        .catch(function () { showStatus(form, 'error'); })
        .then(function () { if (submitBtn) submitBtn.disabled = false; });
    });
  }

  // Footer newsletter sign-up: HubSpot only, with the consent text the
  // visitor actually saw. HubSpot then sends the double opt-in email.
  function initNewsletterForm(form) {
    var wrap = form.closest('[data-newsletter]');
    if (!hubspotGuid(form)) return; // not configured: stays hidden
    if (wrap) wrap.hidden = false;

    var email = form.querySelector('input[type="email"]');
    var consent = form.querySelector('input[name="consent"]');
    var consentText = form.querySelector('[data-consent-text]');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('input', function () {
      if (email.checkValidity() && consent.checked) form.classList.remove('has-error');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelectorAll('.form__status').forEach(function (el) { el.classList.remove('is-visible'); });
      if (!email.checkValidity() || !consent.checked) {
        form.classList.add('has-error');
        (email.checkValidity() ? consent : email).focus();
        return;
      }
      var bot = form.querySelector('[name="botcheck"]');
      if (bot && bot.checked) return;

      var text = consentText ? consentText.textContent.trim() : '';
      var communications = HUBSPOT.newsletterSubscriptionId
        ? [{ value: true, subscriptionTypeId: HUBSPOT.newsletterSubscriptionId, text: text }]
        : [];

      if (submitBtn) submitBtn.disabled = true;
      submitToHubspot(form, {
        legalConsentOptions: { consent: { consentToProcess: true, text: text, communications: communications } }
      })
        .then(function () {
          showStatus(form, 'success');
          form.reset();
        })
        .catch(function (err) {
          if (window.console) console.warn('[newsletter]', err);
          showStatus(form, 'error');
        })
        .then(function () { if (submitBtn) submitBtn.disabled = false; });
    });
  }

  // Forms with a real upload endpoint (currently only the career form's file
  // attachment, via https://web3forms.com — mailto: links can't carry
  // attachments at all, so this is the only path that supports the CV file).
  //
  // This submits as a plain form POST into a hidden target iframe, not via
  // fetch(): web3forms.com sends no Access-Control-Allow-Origin header for a
  // `null` origin, so fetch() fails outright when this page is opened via
  // file:// (the site's primary real-world usage) — even though the actual
  // POST still reaches the server. A plain navigation isn't subject to CORS
  // at all, so routing it into a hidden iframe keeps the visitor on the page
  // while sidestepping the restriction entirely. The trade-off: we can only
  // detect that the iframe finished loading a response, not whether Web3Forms
  // itself reported success — so this shows the success message optimistically
  // once the submission completes, without genuine pass/fail detection.
  function initWeb3Form(form) {
    watchRequiredFields(form);
    var submitBtn = form.querySelector('button[type="submit"]');
    var iframe = document.querySelector('iframe[name="' + form.getAttribute('target') + '"]');

    form.addEventListener('submit', function (e) {
      form.querySelectorAll('.form__status').forEach(function (el) { el.classList.remove('is-visible'); });

      if (!validateForm(form)) {
        e.preventDefault();
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (iframe) {
        var settled = false;
        var timeout = setTimeout(function () {
          // No load event within a reasonable window — e.g. offline, DNS
          // failure, or an ad/privacy blocker cancelling the third-party
          // iframe navigation outright (it never fires load in that case).
          if (settled) return;
          settled = true;
          showStatus(form, 'error');
          if (submitBtn) submitBtn.disabled = false;
        }, 12000);
        iframe.addEventListener('load', function onLoad() {
          iframe.removeEventListener('load', onLoad);
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          showStatus(form, 'success');
          form.reset();
          if (submitBtn) submitBtn.disabled = false;
        });
      }
      // no preventDefault: let the browser submit the form natively
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form.form[data-web3forms]').forEach(initWeb3Form);
    document.querySelectorAll('form.form[data-direct]').forEach(initDirectForm);
    document.querySelectorAll('form.form[data-mailto]:not([data-direct])').forEach(initForm);
    document.querySelectorAll('form.newsletter[data-hubspot]').forEach(initNewsletterForm);
  });
})();
