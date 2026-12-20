/* ScaleQwik — Creator Contact Us Interactive Script */
(() => {
  // Optional backend submission endpoint — leave empty for client-side preview confirmation.
  const CREATOR_FORM_CONFIG = {
    endpoint: ''
  };
  window.SCALEQWIK_CREATOR_FORM = CREATOR_FORM_CONFIG;

  const form = document.getElementById('cc-form');
  const successBox = document.getElementById('cc-success');
  const resetBtn = document.getElementById('cc-reset');
  const bioInput = document.getElementById('cc-about');
  const charCount = document.getElementById('cc-char');

  // Live Creator Passport Elements
  const passAv = document.getElementById('cc-pass-av');
  const passName = document.getElementById('cc-pass-name');
  const passRole = document.getElementById('cc-pass-role');
  const passPlat = document.getElementById('cc-pass-plat');
  const passFoll = document.getElementById('cc-pass-foll');
  const passLoc = document.getElementById('cc-pass-loc');
  const passLang = document.getElementById('cc-pass-lang');
  const progPct = document.getElementById('cc-prog-pct');
  const progFill = document.getElementById('cc-prog-fill');

  const trackedIds = [
    'cc-name', 'cc-email', 'cc-phone', 'cc-location',
    'cc-platform', 'cc-url', 'cc-followers', 'cc-category',
    'cc-language', 'cc-about'
  ];

  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'SQ';
    return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }

  function updatePassport() {
    const name = (document.getElementById('cc-name')?.value || '').trim();
    const cat = document.getElementById('cc-category')?.value || '';
    const plat = document.getElementById('cc-platform')?.value || '';
    const foll = document.getElementById('cc-followers')?.value || '';
    const loc = (document.getElementById('cc-location')?.value || '').trim();
    const lang = (document.getElementById('cc-language')?.value || '').trim();

    if (passAv) passAv.textContent = getInitials(name);
    if (passName) passName.textContent = name || 'Your Name';
    if (passRole) passRole.textContent = cat ? `${cat} Creator` : 'Content Category';
    if (passPlat) passPlat.textContent = plat || '—';
    if (passFoll) passFoll.textContent = foll || '—';
    if (passLoc) passLoc.textContent = loc || '—';
    if (passLang) passLang.textContent = lang || '—';

    let filled = 0;
    trackedIds.forEach(id => {
      if ((document.getElementById(id)?.value || '').trim().length > 0) filled++;
    });
    const pct = Math.round((filled / trackedIds.length) * 100);
    if (progPct) progPct.textContent = `${pct}%`;
    if (progFill) progFill.style.width = `${pct}%`;
  }

  trackedIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updatePassport);
      el.addEventListener('change', updatePassport);
    }
  });
  if (bioInput && charCount) {
    const updateBio = () => { charCount.textContent = `${bioInput.value.length} / 1500`; };
    bioInput.addEventListener('input', updateBio);
    updateBio();
  }
  updatePassport();

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const hostRe = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

  function isValidProfileUrl(raw) {
    try {
      const u = new URL(raw);
      return (u.protocol === 'https:' || u.protocol === 'http:') && hostRe.test(u.hostname);
    } catch {
      return false;
    }
  }

  function setError(id, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById(id + '-err');
    if (input) {
      input.classList.toggle('is-invalid', Boolean(msg));
      input.setAttribute('aria-invalid', String(Boolean(msg)));
    }
    if (err) err.textContent = msg || '';
    return !msg;
  }

  function validateForm() {
    const v = id => (document.getElementById(id)?.value || '').trim();
    let ok = true;
    ok = setError('cc-name', v('cc-name').length < 2 ? 'Please enter your full name.' : '') && ok;
    ok = setError('cc-email', !emailRe.test(v('cc-email')) ? 'Please enter a valid email address.' : '') && ok;
    const digits = v('cc-phone').replace(/\D/g, '');
    ok = setError('cc-phone', digits.length < 7 || digits.length > 15 ? 'Please enter a valid phone number.' : '') && ok;
    ok = setError('cc-location', v('cc-location').length < 2 ? 'Please enter your city or country.' : '') && ok;
    ok = setError('cc-platform', !v('cc-platform') ? 'Please select your primary platform.' : '') && ok;
    ok = setError('cc-url', !isValidProfileUrl(v('cc-url')) ? 'Enter a full profile URL starting with https:// (e.g. https://instagram.com/you).' : '') && ok;
    ok = setError('cc-followers', !v('cc-followers') ? 'Please select your follower range.' : '') && ok;
    ok = setError('cc-category', !v('cc-category') ? 'Please select a content category.' : '') && ok;
    ok = setError('cc-language', v('cc-language').length < 2 ? 'Please enter the language(s) you create in.' : '') && ok;
    ok = setError('cc-about', v('cc-about').length < 10 ? 'Tell us a little about yourself (10+ characters).' : '') && ok;
    return ok;
  }

  if (form) {
    trackedIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('blur', () => validateForm());
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validateForm()) {
        const firstErr = form.querySelector('.is-invalid');
        if (firstErr) firstErr.focus();
        return;
      }

      const payload = {
        type: 'creator_application',
        fullName: document.getElementById('cc-name').value.trim(),
        email: document.getElementById('cc-email').value.trim(),
        phoneNumber: document.getElementById('cc-phone').value.trim(),
        location: document.getElementById('cc-location').value.trim(),
        platform: document.getElementById('cc-platform').value,
        profileUrl: document.getElementById('cc-url').value.trim(),
        followers: document.getElementById('cc-followers').value,
        category: document.getElementById('cc-category').value,
        language: document.getElementById('cc-language').value.trim(),
        about: document.getElementById('cc-about').value.trim()
      };

      const submitBtn = form.querySelector('.cc-submit');
      if (submitBtn) submitBtn.disabled = true;

      try {
        if (CREATOR_FORM_CONFIG.endpoint) {
          const res = await fetch(CREATOR_FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submission failed');
        }
        form.hidden = true;
        if (successBox) {
          successBox.classList.add('is-visible');
          successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } catch {
        setError('cc-about', 'Could not submit your application right now. Please try again later.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (resetBtn && form && successBox) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      if (charCount) charCount.textContent = '0 / 1500';
      updatePassport();
      form.hidden = false;
      successBox.classList.remove('is-visible');
      document.getElementById('cc-name')?.focus();
    });
  }

  // FAQ Accordion
  const faqItems = [...document.querySelectorAll('.cc-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.cc-faq-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => {
        o.classList.remove('is-open');
        const b = o.querySelector('.cc-faq-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Animated Number Counter
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = [...document.querySelectorAll('[data-count-target]')];
  function runCounter(el) {
    const target = Number(el.dataset.countTarget);
    const suffix = el.dataset.countSuffix || '';
    if (!Number.isFinite(target) || reduced) { el.textContent = `${target}${suffix}`; return; }
    const startVal = target > 100 ? Math.round(target * 0.96) : 0;
    const dur = 2400, t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      el.textContent = `${Math.round(startVal + (target - startVal) * ease)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && counters.length && !reduced) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.25 });
    counters.forEach(el => cio.observe(el));
  }

  // Staggered Scroll Reveal
  document.querySelectorAll('.cc-benefits, .cc-opps, .cc-steps').forEach(g => {
    [...g.querySelectorAll('.cc-reveal')].forEach((el, i) => el.style.setProperty('--d', `${i * 75}ms`));
  });
  const reveals = [...document.querySelectorAll('.cc-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
