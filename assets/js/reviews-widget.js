(function () {
  var API_BASE = 'https://api-fsnjepkrlq-uc.a.run.app/api/reviews';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderStars(rating) {
    var r = Math.max(1, Math.min(5, Number(rating) || 5));
    return '★'.repeat(r) + '☆'.repeat(5 - r);
  }

  function formatDate(ms) {
    if (!ms) return '';
    try {
      return new Date(ms).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch (_) {
      return '';
    }
  }

  function mountWidget(el) {
    var product = el.getAttribute('data-product') || '';
    var limit = parseInt(el.getAttribute('data-limit') || '3', 10);
    var heading = el.getAttribute('data-heading') || 'Verified User & Player Reviews';
    var url = product ? API_BASE + '?product=' + encodeURIComponent(product) : API_BASE;
    var writeHref = product ? '/reviews.html?product=' + encodeURIComponent(product) : '/reviews.html';

    el.innerHTML =
      '<div style="border:1px solid #1E293B;background:rgba(15,23,42,0.85);border-radius:14px;padding:18px 20px;margin-top:16px;">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">' +
      '<div>' +
      '<div style="font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#F59E0B;">' +
      escapeHtml(heading) +
      '</div>' +
      '<div class="rv-summary" style="font-size:13px;color:#CBD5E1;margin-top:2px;">Loading live reviews...</div>' +
      '</div>' +
      '<a href="' + escapeHtml(writeHref) + '" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:9px;background:#F59E0B;color:#020617;font-size:12px;font-weight:800;text-decoration:none;">Leave a Review &rarr;</a>' +
      '</div>' +
      '<div class="rv-list" style="display:grid;gap:10px;"></div>' +
      '</div>';

    var summaryEl = el.querySelector('.rv-summary');
    var listEl = el.querySelector('.rv-list');

    fetch(url)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        if (!data || !data.ok) {
          summaryEl.textContent = 'Reviews temporarily unavailable.';
          return;
        }
        var count = data.summary ? data.summary.count : 0;
        var avg = data.summary ? data.summary.averageRating : 0;
        if (count === 0) {
          summaryEl.textContent = 'No published reviews yet — used it this season? Be the first to review.';
          listEl.innerHTML = '';
          return;
        }
        summaryEl.innerHTML =
          '<span style="color:#FBBF24;font-weight:700;">' +
          avg.toFixed(1) +
          ' / 5.0 ★</span> &bull; ' +
          count +
          (count === 1 ? ' published review' : ' published reviews');

        var items = (data.reviews || []).slice(0, limit);
        listEl.innerHTML = items
          .map(function (item) {
            var badge = item.verifiedBuyer
              ? '<span style="padding:2px 7px;border-radius:999px;background:rgba(16,185,129,0.16);border:1px solid rgba(16,185,129,0.4);color:#6EE7B7;font-size:10px;font-weight:700;">Verified Buyer</span>'
              : '<span style="padding:2px 7px;border-radius:999px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.35);color:#7DD3FC;font-size:10px;font-weight:700;">' +
                escapeHtml(item.reviewerRole || 'Community User') +
                '</span>';
            return (
              '<div style="border:1px solid #1E293B;background:#020617;border-radius:10px;padding:12px 14px;">' +
              '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="color:#FBBF24;font-size:13px;letter-spacing:1px;">' +
              renderStars(item.rating) +
              '</span>' +
              '<strong style="color:#F8FAFC;font-size:13px;">' +
              escapeHtml(item.reviewerName) +
              '</strong>' +
              badge +
              '</div>' +
              '<span style="font-size:11px;color:#94A3B8;">' +
              escapeHtml(item.productName) +
              (item.createdAtMs ? ' &bull; ' + formatDate(item.createdAtMs) : '') +
              '</span>' +
              '</div>' +
              '<p style="margin:0;color:#E2E8F0;font-size:13px;line-height:1.55;">' +
              escapeHtml(item.body) +
              '</p>' +
              '</div>'
            );
          })
          .join('');
      })
      .catch(function () {
        summaryEl.textContent = 'Unable to load reviews right now.';
      });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var nodes = document.querySelectorAll('[data-reviews-widget]');
    for (var i = 0; i < nodes.length; i++) {
      mountWidget(nodes[i]);
    }
  });
})();
