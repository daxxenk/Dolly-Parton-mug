/* Parton Mugs — Porch Light theme */
(function () {
  'use strict';

  function formatMoney(cents, format) {
    if (typeof cents === 'string') cents = cents.replace('.', '');
    format = format || '${{amount}}';
    var match = format.match(/\{\{\s*(\w+)\s*\}\}/);
    if (!match) return (cents / 100).toFixed(2);
    function delimit(num, precision, thousands, decimal) {
      precision = precision == null ? 2 : precision;
      var n = (Number(cents) / 100).toFixed(precision).split('.');
      var whole = n[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + (thousands || ','));
      return whole + (n[1] ? (decimal || '.') + n[1] : '');
    }
    var value;
    switch (match[1]) {
      case 'amount_no_decimals': value = delimit(cents, 0); break;
      case 'amount_with_comma_separator': value = delimit(cents, 2, '.', ','); break;
      case 'amount_no_decimals_with_comma_separator': value = delimit(cents, 0, '.', ','); break;
      case 'amount_with_apostrophe_separator': value = delimit(cents, 2, "'", '.'); break;
      default: value = delimit(cents, 2);
    }
    return format.replace(match[0], value);
  }

  /* ---------- Announcement rotator ---------- */
  function initAnnouncements() {
    var items = document.querySelectorAll('.announcement__item');
    if (items.length < 2) return;
    var i = 0;
    setInterval(function () {
      items[i].classList.remove('is-active');
      i = (i + 1) % items.length;
      items[i].classList.add('is-active');
    }, 4500);
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var nav = document.getElementById('MobileNav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.hidden = open;
    });
  }

  /* ---------- Gallery ---------- */
  function showMedia(section, id) {
    if (!id) return;
    var slides = section.querySelectorAll('.product__slide');
    var target = section.querySelector('.product__slide[data-media-id="' + id + '"]');
    if (!target) return;
    slides.forEach(function (s) { s.classList.toggle('is-active', s === target); });
    section.querySelectorAll('[data-thumb]').forEach(function (t) {
      t.classList.toggle('is-active', t.getAttribute('data-thumb') === String(id));
    });
  }

  /* ---------- Product form ---------- */
  function initProduct(section) {
    section.querySelectorAll('[data-thumb]').forEach(function (btn) {
      btn.addEventListener('click', function () { showMedia(section, btn.getAttribute('data-thumb')); });
    });

    var form = section.querySelector('form.product-form');
    if (!form) return;
    var json = section.querySelector('[data-product-json]');
    var variants = json ? JSON.parse(json.textContent) : [];
    var idInput = form.querySelector('[data-variant-id]');
    var addBtn = form.querySelector('[data-add-button]');
    var addText = form.querySelector('[data-add-text]');
    var errorEl = form.querySelector('[data-form-error]');

    /* quantity buttons */
    var qtyInput = form.querySelector('.qty__input');
    form.querySelectorAll('[data-qty-minus],[data-qty-plus]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = parseInt(qtyInput.value, 10) || 1;
        v += b.hasAttribute('data-qty-plus') ? 1 : -1;
        qtyInput.value = Math.max(1, v);
      });
    });

    /* bundle selector: 1 / 2 / 3 mugs, add-ons live inside the selected card */
    var bundleQty = form.querySelector('[data-bundle-qty]');
    var addonsEl = form.querySelector('[data-addons]');
    var bundles = form.querySelectorAll('[data-bundle]');
    function selectBundle(card) {
      bundles.forEach(function (b) { b.classList.toggle('is-selected', b === card); });
      if (bundleQty) bundleQty.value = card.getAttribute('data-qty');
      var slot = card.querySelector('[data-addons-slot]');
      if (addonsEl && slot && addonsEl.parentNode !== slot) slot.appendChild(addonsEl);
    }
    bundles.forEach(function (card) {
      var radio = card.querySelector('[data-bundle-input]');
      if (radio) radio.addEventListener('change', function () { if (radio.checked) selectBundle(card); });
    });
    var initial = form.querySelector('[data-bundle] [data-bundle-input]:checked');
    if (initial) selectBundle(initial.closest('[data-bundle]'));

    /* variant selection */
    function selectedOptions() {
      return Array.prototype.map.call(form.querySelectorAll('.option-group'), function (group) {
        var checked = group.querySelector('input:checked');
        return checked ? checked.value : null;
      });
    }
    function updateAvailability(current) {
      // grey out values that have no available variant with the other current selections
      form.querySelectorAll('.option-group').forEach(function (group, index) {
        group.querySelectorAll('input[data-option-input]').forEach(function (input) {
          var probe = current.slice(); probe[index] = input.value;
          var ok = variants.some(function (v) {
            return v.available && v.options.every(function (o, i) { return o === probe[i]; });
          });
          var label = form.querySelector('label[for="' + input.id + '"]');
          if (label) label.classList.toggle('is-unavailable', !ok);
        });
      });
    }
    function onChange() {
      var opts = selectedOptions();
      form.querySelectorAll('.option-group').forEach(function (group, i) {
        var label = group.querySelector('[data-option-value]');
        if (label) label.textContent = opts[i];
      });
      var variant = variants.find(function (v) {
        return v.options.every(function (o, i) { return o === opts[i]; });
      });
      updateAvailability(opts);
      if (!variant) {
        addBtn.disabled = true; addText.textContent = 'Unavailable';
        return;
      }
      idInput.value = variant.id;
      addBtn.disabled = !variant.available;
      addText.textContent = variant.available ? (addBtn.getAttribute('data-available-text') || 'Add to cart') : 'Sold out';

      var price = section.querySelector('[data-price]');
      var compare = section.querySelector('[data-compare-price]');
      var badge = section.querySelector('[data-sale-badge]');
      var onSale = variant.compare_at_price && variant.compare_at_price > variant.price;
      if (price) price.textContent = formatMoney(variant.price, window.theme && theme.moneyFormat);
      if (compare) { compare.hidden = !onSale; if (onSale) compare.textContent = formatMoney(variant.compare_at_price, theme.moneyFormat); }
      if (badge) badge.hidden = !onSale;
      if (variant.featured_media) showMedia(section, variant.featured_media.id);

      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', variant.id);
        window.history.replaceState({}, '', url.toString());
      }
    }
    form.querySelectorAll('[data-option-input]').forEach(function (input) {
      input.addEventListener('change', onChange);
    });
    if (variants.length > 1) updateAvailability(selectedOptions());

    /* AJAX add to cart, falls back to normal form submit */
    if (!window.fetch || !window.theme) return;
    form.addEventListener('submit', function (e) {
      var submitter = e.submitter;
      if (submitter && submitter !== addBtn) return; // let other buttons behave normally
      e.preventDefault();
      if (errorEl) errorEl.hidden = true;
      addBtn.classList.add('is-loading');
      var original = addText.textContent;
      addText.textContent = 'Reserving…';
      if (!addBtn.hasAttribute('data-available-text') || /add to cart/i.test(original)) addText.textContent = 'Adding…';

      var request;
      var addonInputs = form.querySelectorAll('[data-addon-input]:checked');
      if (bundleQty) {
        var fd = new FormData(form);
        var properties = {};
        fd.forEach(function (value, key) {
          var m = key.match(/^properties\[(.+)\]$/);
          if (m) properties[m[1]] = value;
        });
        var items = [{ id: Number(idInput.value), quantity: Number(bundleQty.value) || 1, properties: properties }];
        addonInputs.forEach(function (a) { items.push({ id: Number(a.value), quantity: 1 }); });
        request = {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
          body: JSON.stringify({ items: items })
        };
      } else {
        request = {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
          body: new FormData(form)
        };
      }
      fetch(theme.routes.cartAdd + '.js', request)
        .then(function (r) { return r.json().then(function (data) { return { ok: r.ok, data: data }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.data.description || res.data.message || 'Something went wrong.');
          showToast(res.data);
          return refreshCount();
        })
        .catch(function (err) {
          if (errorEl) { errorEl.textContent = err.message; errorEl.hidden = false; }
        })
        .finally(function () {
          addBtn.classList.remove('is-loading');
          addText.textContent = original;
        });
    });
  }

  function refreshCount() {
    return fetch(theme.routes.cart + '.js', { headers: { 'Accept': 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (cart) {
        document.querySelectorAll('[data-cart-count]').forEach(function (el) {
          el.textContent = cart.item_count;
          el.classList.toggle('is-empty', cart.item_count === 0);
          el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
          var link = el.closest('a');
          if (link) link.setAttribute('aria-label', 'Cart, ' + cart.item_count + ' items');
        });
      });
  }

  var toastTimer;
  function showToast(item) {
    var toast = document.getElementById('CartToast');
    if (!toast) return;
    var text = document.getElementById('CartToastText');
    var lines = item && item.items ? item.items : [item];
    if (text) text.textContent = lines.map(function (l) {
      return l.quantity + ' × ' + l.product_title + (l.variant_title && l.variant_title !== 'Default Title' ? ' — ' + l.variant_title : '');
    }).join(', ');
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 6000);
  }

  /* ---------- Sale countdown ---------- */
  function initCountdowns() {
    document.querySelectorAll('[data-countdown]').forEach(function (el) {
      var end = Date.parse(el.getAttribute('data-countdown'));
      var out = el.querySelector('[data-countdown-time]');
      if (isNaN(end) || !out) { el.hidden = true; return; }
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      function tick() {
        var left = Math.floor((end - Date.now()) / 1000);
        if (left <= 0) { el.hidden = true; clearInterval(timer); return; }
        var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), sec = left % 60;
        out.textContent = (d > 0 ? d + 'd ' : '') + pad(h) + ':' + pad(m) + ':' + pad(sec);
      }
      var timer = setInterval(tick, 1000);
      tick();
    });
  }

  function init() {
    initCountdowns();
    initAnnouncements();
    initMenu();
    document.querySelectorAll('[data-section] .product, .product-section').forEach(function (el) {
      var section = el.closest('.product-section');
      if (section && !section.__inited) { section.__inited = true; initProduct(section); }
    });
    var close = document.querySelector('[data-toast-close]');
    if (close) close.addEventListener('click', function () { document.getElementById('CartToast').hidden = true; });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  document.addEventListener('shopify:section:load', function (e) {
    var section = e.target.querySelector('.product-section');
    if (section) initProduct(section);
  });
})();
