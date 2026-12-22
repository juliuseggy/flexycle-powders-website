/* ==========================================================================
   MIONA Powders — Analytics consent
   The HubSpot tracking code is loaded ONLY after the visitor clicks
   "Accept" in this banner. Before that, and after "Decline", no request goes
   to HubSpot and no HubSpot cookie is set. The choice is kept in
   localStorage ("flx-consent": "granted" | "denied"). Any element with
   data-consent-open (the footer's "Cookie settings") reopens the banner.

   HubSpot's own cookie banner must stay switched OFF in the portal
   (Settings → Privacy & Consent → Cookies), otherwise visitors see two.

   Texts live in FLX_I18N[lang].consent (i18n.js). The banner elements carry
   data-i18n attributes, so the language switch updates them like the rest
   of the page.
   ========================================================================== */

(function () {
  var KEY = 'flx-consent';
  var HUBSPOT_SRC = 'https://js-eu1.hs-scripts.com/149693654.js';
  var HUBSPOT_COOKIES = ['__hstc', 'hubspotutk', '__hssc', '__hssrc'];
  var banner = null;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode: ask again next visit */ }
  }

  function loadHubspot() {
    if (document.getElementById('hs-script-loader')) return;
    var s = document.createElement('script');
    s.id = 'hs-script-loader';
    s.async = true;
    s.defer = true;
    s.src = HUBSPOT_SRC;
    document.head.appendChild(s);
  }

  // Expire the HubSpot cookies on this host and every parent domain they
  // may have been set on (e.g. .miona-powders.com).
  function clearHubspotCookies() {
    var parts = window.location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) domains.push('; domain=.' + parts.slice(i).join('.'));
    HUBSPOT_COOKIES.forEach(function (name) {
      domains.forEach(function (domain) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      });
    });
  }

  function text(path) {
    var lang = document.documentElement.lang === 'de' ? 'de' : 'en';
    return path.split('.').reduce(function (o, k) { return o ? o[k] : null; }, window.FLX_I18N && window.FLX_I18N[lang]) || '';
  }

  function build() {
    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'consent-title');
    banner.setAttribute('aria-describedby', 'consent-text');
    banner.hidden = true;
    banner.innerHTML =
      '<p class="consent__title" id="consent-title" data-i18n="consent.title"></p>' +
      '<p class="consent__text" id="consent-text" data-i18n-html="consent.text"></p>' +
      '<div class="consent__actions">' +
        '<button type="button" class="btn btn--outline" data-consent-choice="denied" data-i18n="consent.decline"></button>' +
        '<button type="button" class="btn btn--outline" data-consent-choice="granted" data-i18n="consent.accept"></button>' +
      '</div>';
    banner.querySelector('[data-i18n="consent.title"]').textContent = text('consent.title');
    banner.querySelector('[data-i18n-html="consent.text"]').innerHTML = text('consent.text');
    banner.querySelector('[data-i18n="consent.decline"]').textContent = text('consent.decline');
    banner.querySelector('[data-i18n="consent.accept"]').textContent = text('consent.accept');

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-consent-choice]');
      if (btn) choose(btn.getAttribute('data-consent-choice'));
    });
    document.body.appendChild(banner);
  }

  // moveFocus only when the visitor asked for the banner (footer link); on
  // first load it must not steal focus from the page.
  function open(moveFocus) {
    if (!banner) build();
    banner.hidden = false;
    if (!moveFocus) return;
    var current = read();
    var focusTarget = banner.querySelector('[data-consent-choice="' + (current || 'granted') + '"]');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  function close() {
    if (banner) banner.hidden = true;
  }

  function choose(value) {
    var previous = read();
    write(value);
    close();
    if (value === 'granted') {
      loadHubspot();
      return;
    }
    if (previous === 'granted') {
      // Withdrawal: tell HubSpot, drop its cookies, and reload so the
      // already running tracking script is gone as well.
      var hsq = window._hsq = window._hsq || [];
      hsq.push(['revokeCookieConsent']);
      clearHubspotCookies();
      window.location.reload();
    }
  }

  window.FLX_consent = {
    granted: function () { return read() === 'granted'; },
    open: function () { open(true); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-consent-open]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); open(true); });
    });
    var state = read();
    if (state === 'granted') loadHubspot();
    else if (state !== 'denied') open(false);
  });
})();
