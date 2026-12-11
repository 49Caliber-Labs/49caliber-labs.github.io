/**
 * Live Fleet Hydrator — Reads canonical /assets/data/fleet-manifest.json and updates
 * all [data-fleet] badges/counters dynamically across 49caliber.com & oriongeneral.com
 * so daily app launches never leave stale static counts.
 */
(function () {
  var scriptEl = document.currentScript;
  var manifestUrl =
    (scriptEl && scriptEl.getAttribute('data-manifest')) ||
    'https://49caliber.com/assets/data/fleet-manifest.json';

  function applyCounts(c, os, total) {
    document.querySelectorAll('[data-fleet]').forEach(function (el) {
      var mode = el.getAttribute('data-fleet');
      if (mode === 'total') el.textContent = String(total);
      else if (mode === 'commercial') el.textContent = String(c);
      else if (mode === 'open-source') el.textContent = String(os);
      else if (mode === 'split') el.textContent = c + ' Commercial + ' + os + ' Open-Source';
      else if (mode === 'pill') el.textContent = total + ' Live Apps (' + c + ' Commercial • ' + os + ' Open-Source)';
      else if (mode === 'nav') el.textContent = total + ' Live Apps';
      else if (mode === 'headline') el.textContent = c + ' Commercial & ' + os + ' Open-Source Apps Live';
    });
  }

  fetch(manifestUrl, { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data) return;
      var apps = Array.isArray(data.apps) ? data.apps : [];
      var c = data.counts && typeof data.counts.commercial === 'number'
        ? data.counts.commercial
        : apps.filter(function (a) { return a.type === 'commercial'; }).length;
      var os = data.counts && typeof data.counts.openSource === 'number'
        ? data.counts.openSource
        : apps.filter(function (a) { return a.type === 'open_source'; }).length;
      var total = c + os;
      applyCounts(c, os, total);
    })
    .catch(function () {});
})();
