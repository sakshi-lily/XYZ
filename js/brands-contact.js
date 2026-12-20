/* ScaleQwik — Contact Us Interactive Script */
(() => {
  // Set your real backend submission endpoint here (POST JSON).
  // When empty, the form validates honestly and offers a pre-filled mailto: handoff instead of faking submission.
  const BRAND_FORM_CONFIG = {
    endpoint: ''
  };
  const FALLBACK_EMAIL = (window.SCALEQWIK_CONTACT && window.SCALEQWIK_CONTACT.email) || 'shivam@scaleqwik.com';
  window.SCALEQWIK_BRAND_FORM = BRAND_FORM_CONFIG;

  const form = document.getElementById('bc-form');
  const successBox = document.getElementById('bc-success');
  const pendingBox = document.getElementById('bc-pending');
  const summaryEl = document.getElementById('bc-summary');
  const pendingSummaryEl = document.getElementById('bc-pending-summary');
  const mailtoLaunch = document.getElementById('bc-mailto-launch');
  const resetBtn = document.getElementById('bc-reset');
  const editBtn = document.getElementById('bc-edit');
  const detailsInput = document.getElementById('bc-details');
  const charCount = document.getElementById('bc-char');
  const talkBtn = document.getElementById('bc-cta-talk');
  const serviceSelect = document.getElementById('bc-service');

  // Preselect service when arriving from a service page (?service=...)
  const params = new URLSearchParams(location.search);
  const presetService = params.get('service');
  if (presetService && serviceSelect) {
    const match = [...serviceSelect.options].find(
      opt => opt.value.toLowerCase() === presetService.toLowerCase()
    );
    if (match) serviceSelect.value = match.value;
  }

  // Live character counter for project query
  if (detailsInput && charCount) {
    const updateCount = () => {
      charCount.textContent = `${detailsInput.value.length} / 2000`;
    };
    detailsInput.addEventListener('input', updateCount);
    updateCount();
  }

  // Smooth scroll to contact form from CTA button
  if (talkBtn) {
    talkBtn.addEventListener('click', () => {
      const target = document.getElementById('bc-form-anchor');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('bc-name')?.focus({ preventScroll: true }), 480);
    });
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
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

  function validateField(id) {
    const v = fid => (document.getElementById(fid)?.value || '').trim();
    if (id === 'bc-name') return setError('bc-name', v('bc-name').length < 2 ? 'Please enter your full name.' : '');
    if (id === 'bc-email') return setError('bc-email', !emailRe.test(v('bc-email')) ? 'Please enter a valid email address.' : '');
    if (id === 'bc-phone') {
      const digits = v('bc-phone').replace(/\D/g, '');
      return setError('bc-phone', digits.length < 7 || digits.length > 15 ? 'Please enter a valid mobile number (7–15 digits).' : '');
    }
    if (id === 'bc-company') return setError('bc-company', v('bc-company').length < 2 ? 'Please enter your company name.' : '');
    if (id === 'bc-service') return setError('bc-service', !v('bc-service') ? 'Please select a service.' : '');
    if (id === 'bc-details') return setError('bc-details', v('bc-details').length < 10 ? 'Please share a brief description (at least 10 characters).' : '');
    return true;
  }

  const fieldIds = ['bc-name', 'bc-email', 'bc-phone', 'bc-company', 'bc-service', 'bc-details'];

  function validateForm() {
    let ok = true;
    fieldIds.forEach(id => { ok = validateField(id) && ok; });
    return ok;
  }

  function renderSummary(container, payload) {
    if (!container) return;
    container.innerHTML = [
      ['Full Name', payload.fullName],
      ['Email', payload.businessEmail],
      ['Mobile', payload.phoneNumber],
      ['Company', payload.company],
      ['Service', payload.service]
    ].map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join('');
  }

  function buildMailtoHref(payload) {
    const subject = `ScaleQwik Inquiry: ${payload.service} — ${payload.company}`;
    const body = [
      `Hello ScaleQwik Team,`,
      ``,
      `Full Name: ${payload.fullName}`,
      `Email: ${payload.businessEmail}`,
      `Mobile Number: ${payload.phoneNumber}`,
      `Company Name: ${payload.company}`,
      `Service Interested In: ${payload.service}`,
      ``,
      `Project Details:`,
      payload.details
    ].join('\n');
    return `mailto:${encodeURIComponent(FALLBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (form) {
    fieldIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', () => validateField(id));
      el.addEventListener('input', () => {
        if (el.classList.contains('is-invalid')) validateField(id);
      });
      el.addEventListener('change', () => {
        if (el.classList.contains('is-invalid')) validateField(id);
      });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validateForm()) {
        const firstErr = form.querySelector('.is-invalid');
        if (firstErr) firstErr.focus();
        return;
      }

      const payload = {
        type: 'brand_inquiry',
        fullName: document.getElementById('bc-name').value.trim(),
        businessEmail: document.getElementById('bc-email').value.trim(),
        phoneNumber: document.getElementById('bc-phone').value.trim(),
        company: document.getElementById('bc-company').value.trim(),
        service: document.getElementById('bc-service').value,
        details: document.getElementById('bc-details').value.trim()
      };

      const submitBtn = form.querySelector('.bc-submit-btn');
      if (submitBtn) submitBtn.disabled = true;

      try {
        if (BRAND_FORM_CONFIG.endpoint) {
          const res = await fetch(BRAND_FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submission failed');

          form.hidden = true;
          if (pendingBox) pendingBox.hidden = true;
          renderSummary(summaryEl, payload);
          if (successBox) {
            successBox.hidden = false;
            successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        } else {
          // Honest fallback — never fake a backend submission success
          form.hidden = true;
          if (successBox) successBox.hidden = true;
          renderSummary(pendingSummaryEl, payload);
          if (mailtoLaunch) mailtoLaunch.href = buildMailtoHref(payload);
          if (pendingBox) {
            pendingBox.hidden = false;
            pendingBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      } catch {
        setError('bc-details', 'Could not send your inquiry right now. Please email shivam@scaleqwik.com directly.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (resetBtn && form && successBox) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      if (charCount) charCount.textContent = '0 / 2000';
      successBox.hidden = true;
      form.hidden = false;
      document.getElementById('bc-name')?.focus();
    });
  }

  if (editBtn && form && pendingBox) {
    editBtn.addEventListener('click', () => {
      pendingBox.hidden = true;
      form.hidden = false;
      document.getElementById('bc-name')?.focus();
    });
  }

  // Smooth Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.bc-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
