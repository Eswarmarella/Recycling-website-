/* Seetha Ramanjaneya Recycling — small interactions, no dependencies. */
(function () {
  var PHONE = '918885559456';
  function wa(text) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Quote / pickup form ---------- */
  var QF = {
    buy: {
      heading: 'Request a rate card',
      sub: 'Tell us the grade and tonnage. We reply with today’s rate, photos of the lot and dispatch date.',
      bizLabel: 'Company name', freqLabel: 'How often do you need it?', locLabel: 'Delivery location (plant address)',
      submitLabel: 'Request rate card',
      options: ['HD Chips', 'PP Chips', 'Chipped Plastic Chairs', 'HDPE FMCG White', 'HDPE FMCG Mix', 'HDPE Chemical White', 'HDPE Edible Oil Yellow', 'HDPE All Mix', 'Iron & Steel', 'Aluminium', 'Copper & Brass', 'Sorted rubber', 'Custom bulk grade'],
      freqs: ['One-time load', 'Monthly supply', 'Weekly supply']
    },
    sell: {
      heading: 'Schedule a pickup',
      sub: 'Tell us what you have and where. We confirm a rate and a collection slot.',
      bizLabel: 'Business / site name', freqLabel: 'Collection needed', locLabel: 'Collection location',
      submitLabel: 'Request pickup',
      options: ['Mixed recyclables', 'HDPE bottles & cans', 'PP crates / buckets', 'Plastic chairs & furniture', 'Iron & steel', 'Aluminium / copper / brass', 'Paper & cardboard', 'Rubber', 'Industrial recyclables'],
      freqs: ['One-time clearance', 'Weekly collection', 'Monthly collection']
    }
  };

  function fillSelect(sel, list) {
    sel.innerHTML = '';
    list.forEach(function (v) { var o = document.createElement('option'); o.value = v; o.textContent = v; sel.appendChild(o); });
  }

  function qfMessage(form) {
    var mode = form.dataset.mode, buy = mode === 'buy';
    var inputs = $$('input', form), selects = $$('select', form);
    var v = function (i) { return (inputs[i] && inputs[i].value.trim()) || '-'; };
    return [
      buy ? 'Hello, I want to BUY recycled material. Please share your rate card.' : 'Hello, I would like to schedule a material pickup.',
      (buy ? 'Company: ' : 'Business / site: ') + v(0),
      'Contact: ' + v(1),
      'Phone: ' + v(2),
      'Material: ' + (selects[0] ? selects[0].value : '-'),
      'Quantity: ' + v(3),
      (buy ? 'Supply: ' : 'Collection: ') + (selects[1] ? selects[1].value : '-'),
      (buy ? 'Delivery to: ' : 'Collection location: ') + v(4)
    ].join('\n');
  }

  function qfUpdateLink(form) {
    var link = $('a[href^="https://wa.me"]', form);
    if (link) link.href = wa(qfMessage(form));
  }

  function qfSetMode(form, mode) {
    form.dataset.mode = mode;
    var d = QF[mode];
    ['heading', 'sub', 'bizLabel', 'freqLabel', 'locLabel', 'submitLabel'].forEach(function (k) {
      var el = $('[data-k="' + k + '"]', form); if (el) el.textContent = d[k];
    });
    var selects = $$('select', form);
    if (selects[0]) fillSelect(selects[0], d.options);
    if (selects[1]) fillSelect(selects[1], d.freqs);
    $$('[data-on="qf-buy"], [data-on="qf-sell"]', form).forEach(function (b) {
      var on = b.dataset.on === 'qf-' + mode;
      b.style.background = on ? '#143628' : 'transparent';
      b.style.color = on ? '#FFFFFF' : '#1E293B';
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    var done = $('[data-if="qf-done"]', form); if (done) done.hidden = true;
    qfUpdateLink(form);
  }

  $$('.qf').forEach(function (form) {
    qfUpdateLink(form);
    form.addEventListener('input', function () { qfUpdateLink(form); });
    form.addEventListener('change', function () { qfUpdateLink(form); });
  });

  /* ---------- About: count-up numbers ---------- */
  function countUp() {
    var els = $$('[data-count]');
    if (!els.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var start = performance.now();
    function tick(now) {
      var t = reduce ? 1 : Math.min(1, (now - start) / 1600), p = 1 - Math.pow(1 - t, 3);
      els.forEach(function (el) {
        var target = parseFloat(el.dataset.count), val = target * p;
        el.textContent = el.dataset.dec ? val.toFixed(1) : Math.round(val).toLocaleString('en-IN');
      });
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  countUp();

  /* ---------- About: process steps ---------- */
  var STEPS = [
    ['Collect & Source', 'Our lorries pick up mixed recyclables from storage yards, shops and factories across Guntur, Palnadu and nearby districts.'],
    ['Weigh & Record', 'Every load is weighed on a verified scale in front of the seller, with deductions explained.'],
    ['Sort & Segregate', 'HDPE is separated by grade (FMCG White, FMCG Mix, Chemical White, Edible Oil Yellow), along with PP, metals and paper, to 90%+ purity.'],
    ['Shred & Chip', 'Plastics are chipped or baled and packed for injection moulding, extrusion or reprocessing plants.'],
    ['Supply', 'Loads of 5+ MT leave by road with a tax invoice and e-Way Bill, delivered ex-to-plant.']
  ];
  var step = 0;
  function setStep(i) {
    step = (i + STEPS.length) % STEPS.length;
    var n = $('[data-step-num]'), t = $('[data-step-title]'), d = $('[data-step-desc]');
    if (n) n.textContent = '0' + (step + 1);
    if (t) t.textContent = STEPS[step][0];
    if (d) d.textContent = STEPS[step][1];
    $$('[data-on^="step:"]').forEach(function (b) {
      var on = b.dataset.on === 'step:' + step;
      b.style.background = on ? '#143628' : '#FFFFFF';
      b.style.color = on ? '#FFFFFF' : '#1E293B';
      b.style.borderColor = on ? '#143628' : '#E2E8F0';
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      var num = b.querySelector('span'); if (num) num.style.background = on ? '#FBBF24' : '#E7F0EB';
    });
  }

  /* ---------- Materials: category tabs ---------- */
  function setTab(cat) {
    $$('[data-on^="tab:"]').forEach(function (b) {
      var on = b.dataset.on === 'tab:' + cat;
      b.style.background = on ? '#143628' : '#FFFFFF';
      b.style.color = on ? '#FFFFFF' : '#334155';
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('article[data-cat]').forEach(function (a) { a.hidden = !(cat === 'all' || a.dataset.cat === cat); });
  }

  /* ---------- WhatsApp chat button ---------- */
  function toggleWa() {
    var box = $('[data-if="wa-open"]'), btn = $('[data-on="wa-toggle"]:not([aria-label="Close chat"])');
    if (!box) return;
    box.hidden = !box.hidden;
    $$('[data-on="wa-toggle"]').forEach(function (b) {
      if (b.getAttribute('aria-label') === 'Close chat') return;
      b.setAttribute('aria-label', box.hidden ? 'Open WhatsApp chat' : 'Close WhatsApp chat');
      b.setAttribute('aria-expanded', box.hidden ? 'false' : 'true');
      var label = b.querySelector('span'); if (label) label.textContent = box.hidden ? 'WhatsApp us' : 'Close';
    });
  }
  document.addEventListener('keydown', function (e) {
    var box = $('[data-if="wa-open"]');
    if (e.key === 'Escape' && box && !box.hidden) toggleWa();
  });

  /* ---------- one click handler for everything ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-on]');
    if (!el) return;
    var parts = el.dataset.on.split(':'), act = parts[0], arg = parts[1];
    var form = el.closest('.qf');
    switch (act) {
      case 'wa-toggle': toggleWa(); break;
      case 'tab': setTab(arg); break;
      case 'step': setStep(parseInt(arg, 10)); break;
      case 'step-prev': setStep(step - 1); break;
      case 'step-next': setStep(step + 1); break;
      case 'about-replay': countUp(); break;
      case 'qf-buy': if (form) qfSetMode(form, 'buy'); break;
      case 'qf-sell': if (form) qfSetMode(form, 'sell'); break;
      case 'qf-submit':
        if (!form) break;
        var phone = $$('input', form)[2];
        if (phone && !phone.value.trim()) { phone.focus(); phone.setCustomValidity('Please enter your phone or WhatsApp number'); phone.reportValidity(); phone.setCustomValidity(''); break; }
        /* No backend yet: open the enquiry on WhatsApp so it actually reaches the business. */
        window.open(wa(qfMessage(form)), '_blank', 'noopener');
        var done = $('[data-if="qf-done"]', form); if (done) done.hidden = false;
        break;
    }
  });
})();

/* Phones: menu button */
(function () {
  var btn = document.querySelector('.menu-btn'), header = document.querySelector('.site-header');
  if (!btn || !header) return;
  btn.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
})();
