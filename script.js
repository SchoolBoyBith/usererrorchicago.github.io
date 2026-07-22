(function () {
  'use strict';

  /* ── REPLACE THESE WITH YOUR FORMSPREE FORM IDs ── */
  var SCHEDULE_FORM_ID = 'xnjyygvd';
  var CONTACT_FORM_ID  = 'xnjyygvd';
  /* ─────────────────────────────────────────────── */

  var selectedTime = '';

  /* ── TESTIMONIALS ──
     To add a review: copy one line below, paste it in, and edit the text/name/stars.
     stars: number from 1-5. That's it, no HTML needed. ── */
  var TESTIMONIALS = [
    { quote: 'Grant was amazing to work with and made sure I understood what was happening and when. I gave him a winwing throttle (something not very common) with liquid damage and he was up for the challenge. In just 4 days he opened it up and cleaned it, and it works like it is brand new. He picked it up and dropped it off from my house. 10/10 would recommend.', name: 'Ayden “Shriker” Villalobos', stars: 5 },
    { quote: 'Brought in my PS5 for a Liquid Metal replacement. Got it within the hour and my console is back to normal. Thank you Grant.', name: 'Sentric', stars: 5 },
    { quote: 'Absolutely amazing service. Had the backlight go out on my laptop and Grant got it fixed up for me no problem. Service overall was quick, well priced, and excellently communicated every step of the way. Definitely gonna be my future go to.', name: 'Logan Bleeker', stars: 5 }
  ];

  function renderTestimonials() {
    var mount = document.getElementById('ue-testimonials');
    if (!mount) return;
    mount.innerHTML = TESTIMONIALS.map(function(t) {
      var filled = Math.max(0, Math.min(5, t.stars));
      var stars = '★'.repeat(filled) + '☆'.repeat(5 - filled);
      var safeQuote = String(t.quote).replace(/</g, '&lt;');
      var safeName = String(t.name).replace(/</g, '&lt;');
      return '<div class="testimonial-card fade-up">' +
        '<div class="testimonial-stars" aria-label="' + t.stars + ' out of 5 stars">' + stars + '</div>' +
        '<p class="testimonial-quote">' + safeQuote + '</p>' +
        '<p class="testimonial-author">— ' + safeName + '</p>' +
      '</div>';
    }).join('');
  }

  /* ── SERVICE DATA ── */
  var SERVICES = [
    { cat:'playstation', group:'PS5', name:'Disc drive replacement', price:'$99' },
    { cat:'playstation', group:'PS5', name:'HDMI port replacement', price:'$100' },
    { cat:'playstation', group:'PS5', name:'Cleaning & thermal paste replacement', price:'$65' },
    { cat:'playstation', group:'PS5', name:'SSD upgrade (drive not included)', price:'$49' },
    { cat:'playstation', group:'PS5', name:'Power / board-level repair', price:'From $40 diag', diag:true },
    { cat:'xbox', group:'Xbox Series X', name:'HDMI port replacement', price:'$100' },
    { cat:'xbox', group:'Xbox Series X', name:'Disc drive replacement', price:'$99' },
    { cat:'xbox', group:'Xbox Series X', name:'Cleaning & thermal paste replacement', price:'$65' },
    { cat:'xbox', group:'Xbox Series X', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'xbox', group:'Xbox Series S', name:'HDMI port replacement', price:'$90' },
    { cat:'xbox', group:'Xbox Series S', name:'Cleaning & thermal paste replacement', price:'$65' },
    { cat:'xbox', group:'Xbox Series S', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'playstation', group:'PS4', name:'HDMI port replacement', price:'$85' },
    { cat:'playstation', group:'PS4', name:'Disc drive repair / replacement', price:'$75' },
    { cat:'playstation', group:'PS4', name:'Cleaning & thermal paste replacement', price:'$55' },
    { cat:'playstation', group:'PS4', name:'USB port replacement', price:'$55' },
    { cat:'playstation', group:'PS4', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'xbox', group:'Xbox One', name:'HDMI port replacement', price:'$85' },
    { cat:'xbox', group:'Xbox One', name:'Disc drive repair / replacement', price:'$70' },
    { cat:'xbox', group:'Xbox One', name:'Cleaning & thermal paste replacement', price:'$55' },
    { cat:'xbox', group:'Xbox One', name:'USB port replacement', price:'$50' },
    { cat:'xbox', group:'Xbox One', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'switch', group:'Nintendo Switch 2', name:'Screen replacement', price:'$149' },
    { cat:'switch', group:'Nintendo Switch 2', name:'Joy-Con 2 stick drift — per side', price:'$45' },
    { cat:'switch', group:'Nintendo Switch 2', name:'Joy-Con 2 stick drift — both', price:'$75' },
    { cat:'switch', group:'Nintendo Switch 2', name:'Charging port replacement', price:'$75' },
    { cat:'switch', group:'Nintendo Switch 2', name:'Battery replacement', price:'$65' },
    { cat:'switch', group:'Nintendo Switch 2', name:'Motherboard / board-level repair', price:'From $40 diag', diag:true },
    { cat:'switch', group:'Nintendo Switch OLED', name:'Screen replacement', price:'$139' },
    { cat:'switch', group:'Nintendo Switch OLED', name:'Joy-Con drift — per side', price:'$40' },
    { cat:'switch', group:'Nintendo Switch OLED', name:'Joy-Con drift — both', price:'$70' },
    { cat:'switch', group:'Nintendo Switch OLED', name:'Charging port replacement', price:'$65' },
    { cat:'switch', group:'Nintendo Switch OLED', name:'Battery replacement', price:'$55' },
    { cat:'switch', group:'Nintendo Switch OLED', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'switch', group:'Nintendo Switch V1 / V2', name:'Screen replacement', price:'$89' },
    { cat:'switch', group:'Nintendo Switch V1 / V2', name:'Joy-Con drift — per side', price:'$45' },
    { cat:'switch', group:'Nintendo Switch V1 / V2', name:'Joy-Con drift — both', price:'$75' },
    { cat:'switch', group:'Nintendo Switch V1 / V2', name:'Charging port replacement', price:'$55' },
    { cat:'switch', group:'Nintendo Switch V1 / V2', name:'Battery replacement', price:'$49' },
    { cat:'switch', group:'Nintendo Switch V1 / V2', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'switch', group:'Nintendo Switch Lite', name:'Screen replacement', price:'$85' },
    { cat:'switch', group:'Nintendo Switch Lite', name:'Stick drift — per side', price:'$50' },
    { cat:'switch', group:'Nintendo Switch Lite', name:'Stick drift — both', price:'$85' },
    { cat:'switch', group:'Nintendo Switch Lite', name:'Charging port replacement', price:'$50' },
    { cat:'switch', group:'Nintendo Switch Lite', name:'Battery replacement', price:'$49' },
    { cat:'switch', group:'Nintendo Switch Lite', name:'OSOD / board-level repair', price:'From $40 diag', diag:true },
    { cat:'handheld', group:'Steam Deck', name:'Screen replacement', price:'$119' },
    { cat:'handheld', group:'Steam Deck', name:'Stick drift — per side', price:'$45' },
    { cat:'handheld', group:'Steam Deck', name:'Stick drift — both', price:'$80' },
    { cat:'handheld', group:'Steam Deck', name:'Battery replacement', price:'$79' },
    { cat:'handheld', group:'Steam Deck', name:'USB-C charging port replacement', price:'$110' },
    { cat:'handheld', group:'Steam Deck', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'handheld', group:'ROG Ally / Legion Go', name:'Screen replacement', price:'$129' },
    { cat:'handheld', group:'ROG Ally / Legion Go', name:'Stick drift — per side', price:'$50' },
    { cat:'handheld', group:'ROG Ally / Legion Go', name:'Stick drift — both', price:'$90' },
    { cat:'handheld', group:'ROG Ally / Legion Go', name:'Battery replacement', price:'$85' },
    { cat:'handheld', group:'ROG Ally / Legion Go', name:'USB-C charging port replacement', price:'$120' },
    { cat:'handheld', group:'ROG Ally / Legion Go', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'controller', group:'Controllers', name:'DualSense drift / button repair', price:'$55' },
    { cat:'controller', group:'Controllers', name:'DualSense trigger / haptic repair', price:'$65' },
    { cat:'controller', group:'Controllers', name:'Xbox Series controller drift', price:'$55' },
    { cat:'controller', group:'Controllers', name:'Joy-Con 2 drift — per side', price:'$45' },
    { cat:'controller', group:'Controllers', name:'Joy-Con 2 drift — both', price:'$75' },
    { cat:'laptop', group:'Laptop / Desktop', name:'Screen replacement', price:'From $89' },
    { cat:'laptop', group:'Laptop / Desktop', name:'Keyboard replacement', price:'From $75' },
    { cat:'laptop', group:'Laptop / Desktop', name:'Battery replacement', price:'From $79' },
    { cat:'laptop', group:'Laptop / Desktop', name:'SSD upgrade / OS reinstall', price:'From $65' },
    { cat:'laptop', group:'Laptop / Desktop', name:'RAM upgrade', price:'From $45' },
    { cat:'laptop', group:'Laptop / Desktop', name:'Diagnostics / software repair', price:'$40' },
    { cat:'laptop', group:'Laptop / Desktop', name:'Board-level / power repair', price:'From $40 diag', diag:true },
    { cat:'retro', group:'Retro consoles', name:'Cleaning & maintenance', price:'From $55' },
    { cat:'retro', group:'Retro consoles', name:'Capacitor replacement (recap)', price:'From $65' },
    { cat:'retro', group:'Retro consoles', name:'HDMI mod (GameCube, N64, etc.)', price:'From $120' },
    { cat:'retro', group:'Retro consoles', name:'Disc drive repair / laser swap', price:'From $75' },
    { cat:'retro', group:'Retro consoles', name:'Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retro', group:'Retro consoles', name:'PS3 — HDMI port replacement', price:'$75' },
    { cat:'retro', group:'Retro consoles', name:'PS3 — Disc drive repair / replacement', price:'$70' },
    { cat:'retro', group:'Retro consoles', name:'PS3 — Cleaning & thermal paste replacement', price:'$55' },
    { cat:'retro', group:'Retro consoles', name:'PS3 — Yellow Light of Death (YLOD) repair', price:'From $40 diag', diag:true },
    { cat:'retro', group:'Retro consoles', name:'PS3 — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retro', group:'Retro consoles', name:'Xbox 360 — HDMI port replacement', price:'$70' },
    { cat:'retro', group:'Retro consoles', name:'Xbox 360 — Disc drive repair / replacement', price:'$65' },
    { cat:'retro', group:'Retro consoles', name:'Xbox 360 — Cleaning & thermal paste replacement', price:'$65' },
    { cat:'retro', group:'Retro consoles', name:'Xbox 360 — Red Ring of Death (RROD) repair', price:'From $40 diag', diag:true },
    { cat:'retro', group:'Retro consoles', name:'Xbox 360 — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retro', group:'Retro consoles', name:'Xbox — Disc drive repair / replacement', price:'$65' },
    { cat:'retro', group:'Retro consoles', name:'Xbox — Cleaning & maintenance', price:'$60' },
    { cat:'retro', group:'Retro consoles', name:'Xbox — Clock capacitor replacement', price:'$55' },
    { cat:'retro', group:'Retro consoles', name:'Xbox — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy / GBC — Screen replacement', price:'From $65' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy / GBC — IPS screen upgrade', price:'From $85' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy / GBC — Power jack replacement', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy / GBC — Cleaning & capacitor check', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy / GBC — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'GBA / GBA SP — Screen replacement', price:'From $65' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'GBA / GBA SP — IPS screen upgrade', price:'From $85' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'GBA / GBA SP — Charging port replacement (SP)', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'GBA / GBA SP — Cleaning & restoration', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'GBA / GBA SP — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DS / DS Lite — Screen replacement (top or bottom)', price:'From $65' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DS / DS Lite — Hinge repair', price:'$60' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DS / DS Lite — Charging port replacement', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DS / DS Lite — Button / D-pad repair', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DS / DS Lite — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DSi / DSi XL — Screen replacement', price:'From $70' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DSi / DSi XL — Charging port replacement', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'DSi / DSi XL — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PSP — Screen replacement', price:'From $75' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PSP — UMD drive repair', price:'$65' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PSP — Analog stick replacement', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PSP — Charging port replacement', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PSP — Battery replacement', price:'$45' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PSP — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PS Vita — Screen replacement', price:'From $75' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PS Vita — Analog stick replacement', price:'$55 / $90', note:'per side / both' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PS Vita — Charging port replacement', price:'$60' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PS Vita — Battery replacement', price:'$60' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'PS Vita — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Gear — Screen replacement / LCD mod', price:'From $85' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Gear — Capacitor replacement (recap)', price:'$75' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Gear — Power board repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Gear — Board-level repair', price:'From $40 diag', diag:true },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy Micro — Screen replacement', price:'From $75' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy Micro — Charging port replacement', price:'$55' },
    { cat:'retrohandheld', group:'Retro Handhelds', name:'Game Boy Micro — Board-level repair', price:'From $40 diag', diag:true },
  ];

  /* ── RENDER SERVICES ── */
  function renderServices(list) {
    var el = document.getElementById('ue-services');
    if (!el) return;
    if (!list.length) {
      el.innerHTML = '<div class="ue-no-results">No services match your search.</div>';
      return;
    }
    var groups = {}, order = [];
    list.forEach(function(s) {
      if (!groups[s.group]) { groups[s.group] = []; order.push(s.group); }
      groups[s.group].push(s);
    });
    var hasDiag = list.some(function(s) { return s.diag; });
    var html = hasDiag
      ? '<div class="ue-diag-note"><strong>$40 diagnostic fee</strong> applies to all board-level and motherboard repairs — credited toward the total if you proceed.</div>'
      : '';
    var seen = {};
    order.forEach(function(g) {
      if (seen[g]) return; seen[g] = true;
      html += '<div class="ue-group"><div class="ue-group-label">' + g + '</div>';
      groups[g].forEach(function(s) {
        html += '<div class="ue-row">'
          + '<div class="ue-svc-name">' + s.name
          + (s.diag ? '<span class="ue-badge">diag req.</span>' : '')
          + '</div>'
          + '<div class="ue-svc-price">' + s.price + '</div>'
          + '</div>';
      });
      html += '</div>';
    });
    el.innerHTML = html;
  }

  /* ── FILTER ── */
  window.ueFilter = function() {
    var q   = (document.getElementById('ue-search').value || '').toLowerCase();
    var cat = document.getElementById('ue-cat').value;
    renderServices(SERVICES.filter(function(s) {
      return (!cat || s.cat === cat)
          && (!q   || s.name.toLowerCase().indexOf(q) !== -1
                   || s.group.toLowerCase().indexOf(q) !== -1);
    }));
  };

  /* ── TABS ── */
  window.ueTab = function(name, btn) {
    document.querySelectorAll('#ue-portal .ue-panel').forEach(function(p) {
      p.classList.remove('active');
    });
    document.querySelectorAll('#ue-portal .ue-tab-btn').forEach(function(b) {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.getElementById('ue-' + name).classList.add('active');
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
  };

  /* ── TIME SLOT ── */
  window.ueTime = function(el) {
    document.querySelectorAll('.ue-slot').forEach(function(t) { t.classList.remove('selected'); });
    el.classList.add('selected');
    selectedTime = el.getAttribute('data-val');
  };

  /* ── FORM SUBMIT ── */
  function setLoading(prefix, on) {
    var spinner = document.getElementById(prefix + '-spinner');
    var btn     = document.getElementById(prefix + '-btn');
    if (spinner) spinner.style.display = on ? 'block' : 'none';
    if (btn)     btn.disabled = on;
  }

  function postForm(formId, data, successId, errorId, prefix, onSuccess) {
    setLoading(prefix, true);
    fetch('https://formspree.io/f/' + formId, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(function(r) { return r.json().then(function(j) { return { ok: r.ok, json: j }; }); })
    .then(function(res) {
      setLoading(prefix, false);
      var el = document.getElementById(res.ok ? successId : errorId);
      if (el) el.style.display = 'block';
      if (res.ok) {
        var btn = document.getElementById(prefix + '-btn');
        if (btn) btn.style.display = 'none';
        if (typeof onSuccess === 'function') onSuccess();
      } else {
        var btn2 = document.getElementById(prefix + '-btn');
        if (btn2) btn2.disabled = false;
      }
    })
    .catch(function() {
      setLoading(prefix, false);
      var el = document.getElementById(errorId);
      if (el) el.style.display = 'block';
      var btn = document.getElementById(prefix + '-btn');
      if (btn) btn.disabled = false;
    });
  }

  /* ── CONFIRMATION MODAL ── */
  window.ueCloseModal = function() {
    var overlay = document.getElementById('ue-modal-overlay');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  function ueOpenModal() {
    var overlay = document.getElementById('ue-modal-overlay');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') window.ueCloseModal();
  });
  document.addEventListener('click', function(e) {
    if (e.target && e.target.id === 'ue-modal-overlay') window.ueCloseModal();
  });

  window.ueSubmitSchedule = function() {
    var name    = (document.getElementById('s-name').value    || '').trim();
    var phone   = (document.getElementById('s-phone').value   || '').trim();
    var email   = (document.getElementById('s-email').value   || '').trim();
    var address = (document.getElementById('s-address').value || '').trim();
    var device  = (document.getElementById('s-device').value  || '').trim();
    var date    = (document.getElementById('s-date').value    || '');
    var notes   = (document.getElementById('s-notes').value   || '').trim();
    if (!name || !phone || !email || !address || !device || !date || !selectedTime) {
      alert('Please fill in all required fields and select a time window.');
      return;
    }
    postForm(SCHEDULE_FORM_ID, {
      name: name, phone: phone, email: email, pickup_address: address,
      device_and_issue: device, preferred_date: date,
      preferred_time: selectedTime, notes: notes || '(none)'
    }, 's-success', 's-error', 's', ueOpenModal);
  };

  window.ueSubmitContact = function() {
    var name    = (document.getElementById('c-name').value    || '').trim();
    var email   = (document.getElementById('c-email').value   || '').trim();
    var phone   = (document.getElementById('c-phone2').value  || '').trim();
    var subject = (document.getElementById('c-subject').value || '');
    var msg     = (document.getElementById('c-msg').value     || '').trim();
    if (!name || !email || !msg) {
      alert('Please fill in your name, email, and message.');
      return;
    }
    postForm(CONTACT_FORM_ID, {
      name: name, email: email,
      phone: phone || '(not provided)',
      subject: subject || '(not selected)',
      message: msg
    }, 'c-success', 'c-error', 'c');
  };

  /* ── NAV MOBILE ── */
  window.toggleMenu = function() {
    var m = document.getElementById('nav-mobile');
    if (m) m.classList.toggle('open');
  };

  /* ── SCROLL FADE ── */
  function initScrollFade() {
    var els = document.querySelectorAll('.fade-up');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function(el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = el.parentElement ? el.parentElement.querySelectorAll('.fade-up') : [el];
          var idx = Array.prototype.indexOf.call(siblings, el);
          setTimeout(function() { el.classList.add('visible'); }, idx * 80);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function(el) { obs.observe(el); });
  }

  /* ── FOOTER YEAR ── */
  var fy = document.getElementById('footer-year');
  if (fy) fy.textContent = new Date().getFullYear();

  /* ── INIT ── */
  renderServices(SERVICES);
  renderTestimonials();
  var today = new Date().toISOString().split('T')[0];
  var dateEl = document.getElementById('s-date');
  if (dateEl) dateEl.min = today;
  initScrollFade();

})();
