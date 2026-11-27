/* MAA traffic tracking. Same file on every MAA site. GA4 property "MAA Web (all sites)".
 * 1. Loads GA4 (G-ENWH96LXV7). GA reads utm_* and referrer from the URL by itself.
 * 2. Remembers the first-touch UTMs for this visit, so links to the GHL booking page,
 *    Whop checkout and Tally carry utm_source/medium/campaign/content (+ fbclid).
 * 3. Sends click events: booking_click, checkout_click, whatsapp_click, form_open.
 * Privacy: query params that can hold personal data (name, doing, email, phone, sid)
 * are stripped from the page URL before it is sent to Google.
 */
(function () {
  var GA_ID = 'G-ENWH96LXV7';
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
  var PRIVATE = ['name', 'doing', 'email', 'phone', 'sid', 'first_name', 'last_name'];
  var STORE = 'maa_utm';

  // ----- GA4 -----
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function cleanUrl(href) {
    try {
      var u = new URL(href);
      PRIVATE.forEach(function (k) { u.searchParams.delete(k); });
      return u.toString();
    } catch (e) { return href; }
  }
  gtag('js', new Date());
  gtag('config', GA_ID, { page_location: cleanUrl(location.href) });

  // ----- First-touch UTMs for this visit -----
  var qs = new URLSearchParams(location.search), utm = {};
  KEYS.forEach(function (k) { var v = qs.get(k); if (v) utm[k] = v.slice(0, 100); });
  try {
    if (Object.keys(utm).length) sessionStorage.setItem(STORE, JSON.stringify(utm));
    else utm = JSON.parse(sessionStorage.getItem(STORE) || '{}');
  } catch (e) {}
  // No UTMs: label the source from the referrer so GHL still gets something useful
  if (!utm.utm_source && document.referrer) {
    try {
      var ref = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (ref && ref !== location.hostname.replace(/^www\./, '')) { utm.utm_source = ref; utm.utm_medium = 'referral'; }
    } catch (e) {}
  }
  window.maaUtm = utm;

  var BOOKING = /(leadconnectorhq\.com|msgsndr\.com)\/widget\/booking|\/widget\/bookings\//i;
  var CHECKOUT = /(^|\.)whop\.com$/i;
  var TALLY = /(^|\.)tally\.so$/i;

  function withUtm(href) {
    try {
      var u = new URL(href, location.href);
      Object.keys(utm).forEach(function (k) { if (!u.searchParams.get(k)) u.searchParams.set(k, utm[k]); });
      return u.toString();
    } catch (e) { return href; }
  }
  function decorate(root) {
    (root || document).querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (!/^https?:/i.test(h)) return;
      var host = '';
      try { host = new URL(h).hostname; } catch (e) { return; }
      if (BOOKING.test(h) || CHECKOUT.test(host) || TALLY.test(host)) a.href = withUtm(h);
    });
    (root || document).querySelectorAll('iframe[src]').forEach(function (f) {
      var src = f.getAttribute('src') || '';
      if (BOOKING.test(src) && Object.keys(utm).length && !/utm_source=/.test(src)) f.src = withUtm(src);
    });
  }
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    decorate();
    // Next.js and other apps render links after load
    if ('MutationObserver' in window) {
      var t;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(decorate, 300); })
        .observe(document.body, { childList: true, subtree: true });
    }
  });

  // ----- Click events -----
  function ev(name, params) {
    var p = { link_url: '', page_path: location.pathname };
    Object.keys(params || {}).forEach(function (k) { p[k] = params[k]; });
    KEYS.forEach(function (k) { if (utm[k] && k !== 'fbclid') p['first_' + k] = utm[k]; });
    gtag('event', name, p);
  }
  window.maaTrack = ev;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href],[data-apply]') : null;
    if (!a) return;
    if (a.hasAttribute('data-apply')) { ev('form_open', { link_url: 'tally' }); }
    var h = a.href || '';
    var host = '';
    try { host = new URL(h).hostname; } catch (err) { return; }
    var link = h.split('?')[0];
    if (BOOKING.test(h)) {
      if (a.href !== withUtm(h)) a.href = withUtm(h);
      ev('booking_click', { link_url: link });
    } else if (CHECKOUT.test(host)) {
      if (a.href !== withUtm(h)) a.href = withUtm(h);
      ev('checkout_click', { link_url: link });
    } else if (/(^|\.)(wa\.me|whatsapp\.com)$/i.test(host)) {
      ev('whatsapp_click', { link_url: link });
    }
  }, true);
})();
