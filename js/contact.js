/* ScaleQwik Contact Page — Tabs, URL Sync, and Vanilla JS Validation */
(() => {
  // Optional form submission endpoint configuration (leave empty until backend is connected).
  const FORM_CONFIG = {
    brandsEndpoint: "",
    creatorsEndpoint: ""
  };

  const tabs = [...document.querySelectorAll('.sq-ct-tab')];
  const panels = {
    brands: document.getElementById('brands'),
    creators: document.getElementById('creators')
  };

  function activateTab(type, updateUrl = false, focusPanel = false) {
    const target = type === 'creators' ? 'creators' : 'brands';
    tabs.forEach(tab => {
      const active = tab.dataset.tab === target;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      panel.hidden = key !== target;
    });

    // Update active state on navbar/mobile Contact dropdown links
    document.querySelectorAll('.sq-dd-item, .sq-mob-sublink').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href.includes('contact.html')) {
        link.classList.toggle('sq-nav-active', href.includes(target));
      }
    });

    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('type', target);
      url.hash = target;
      history.replaceState(null, '', url.toString());
    }

    if (focusPanel && panels[target]) {
      panels[target].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  // Tab click & keyboard arrow support
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab, true, false));
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activateTab(tabs[nextIdx].dataset.tab, true, false);
      }
    });
  });

  // Inline switch buttons inside sidebar / notices
  document.querySelectorAll('[data-switch-tab]').forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.switchTab, true, true));
  });

  // Read initial tab and optional service preselection from URL
  function syncFromUrl(scroll = false) {
    const params = new URLSearchParams(location.search);
    const paramType = (params.get('type') || '').toLowerCase();
    const hash = location.hash.replace(/^#/, '').toLowerCase();
    let type = 'brands';
    if (paramType === 'creators' || hash === 'creators') {
      type = 'creators';
    } else if (paramType === 'brands' || hash === 'brands') {
      type = 'brands';
    }
    activateTab(type, false, scroll && (hash === 'brands' || hash === 'creators'));

    const serviceParam = params.get('service');
    const serviceSelect = document.getElementById('brand-service');
    if (serviceParam && serviceSelect) {
      const normalized = serviceParam.trim().toLowerCase();
      const match = [...serviceSelect.options].find(opt => opt.value.toLowerCase() === normalized);
      if (match) serviceSelect.value = match.value;
    }
  }

  window.addEventListener('hashchange', () => syncFromUrl(true));
  syncFromUrl(false);

  // Validation helpers
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function isValidUrl(val) {
    const normalized = /^https?:\/\//i.test(val) ? val : 'https://' + val;
    try {
      const parsed = new URL(normalized);
      return (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
        /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(parsed.hostname);
    } catch {
      return false;
    }
  }

  function isValidPhone(val) {
    const cleaned = val.trim();
    if (!/^[+0-9()\-\s.]+$/.test(cleaned)) return false;
    const digits = cleaned.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  function setFieldError(input, message) {
    const wrap = input.closest('.sq-ct-field');
    if (!wrap) return;
    const errEl = wrap.querySelector('.sq-ct-error');
    if (message) {
      wrap.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
    } else {
      wrap.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  }

  function validateField(input) {
    const value = (input.value || '').trim();
    const label = input.dataset.label || 'This field';
    const required = input.hasAttribute('required');
    const type = input.dataset.validate || input.type;

    if (required && !value) {
      return `${label} is required.`;
    }
    if (!value) return '';

    if (type === 'email' && !EMAIL_RE.test(value)) {
      return 'Please enter a valid email address (for example, name@domain.com).';
    }
    if (type === 'phone' && !isValidPhone(value)) {
      return 'Please enter a valid phone number (7 to 15 digits).';
    }
    if (type === 'url' && !isValidUrl(value)) {
      return 'Please enter a valid profile URL (for example, https://instagram.com/username).';
    }
    if (type === 'dob') {
      const parsed = new Date(value + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(parsed.getTime()) || parsed >= today) {
        return 'Please enter a valid date of birth in the past.';
      }
      const age = (today - parsed) / (365.25 * 24 * 60 * 60 * 1000);
      if (age < 13) {
        return 'Applicants must be at least 13 years old.';
      }
    }
    if (type === 'followers') {
      const num = Number(value.replace(/[,+\s]/g, ''));
      if (Number.isNaN(num) || num < 0) {
        return 'Please enter a valid follower count.';
      }
    }
    if (type === 'message' && value.length < 10) {
      return 'Please include a short message (at least 10 characters).';
    }
    return '';
  }

  function showBanner(form, kind, title, message) {
    const banner = form.querySelector('.sq-ct-banner');
    if (!banner) return;
    banner.hidden = false;
    banner.classList.remove('is-error', 'is-success');
    banner.classList.add(kind === 'success' ? 'is-success' : 'is-error');
    const icon = banner.querySelector('.sq-ct-banner-icon');
    const strong = banner.querySelector('strong');
    const text = banner.querySelector('.sq-ct-banner-text');
    if (icon) icon.textContent = kind === 'success' ? '✓' : '!';
    if (strong) strong.textContent = title;
    if (text) text.textContent = message;
  }

  function hideBanner(form) {
    const banner = form.querySelector('.sq-ct-banner');
    if (banner) banner.hidden = true;
  }

  function attachFormValidation(formId, kind) {
    const form = document.getElementById(formId);
    if (!form) return;
    const fields = [...form.querySelectorAll('input, select, textarea')];

    // Real-time validation on blur and after first error on input
    fields.forEach(field => {
      field.addEventListener('blur', () => {
        if (field.value.trim() !== '' || field.closest('.sq-ct-field')?.classList.contains('has-error')) {
          setFieldError(field, validateField(field));
        }
      });
      field.addEventListener('input', () => {
        if (field.closest('.sq-ct-field')?.classList.contains('has-error')) {
          setFieldError(field, validateField(field));
        }
      });
      field.addEventListener('change', () => {
        if (field.closest('.sq-ct-field')?.classList.contains('has-error')) {
          setFieldError(field, validateField(field));
        }
      });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      hideBanner(form);

      let firstInvalid = null;
      let errorCount = 0;

      fields.forEach(field => {
        const msg = validateField(field);
        setFieldError(field, msg);
        if (msg) {
          errorCount++;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (errorCount > 0) {
        showBanner(
          form,
          'error',
          `Please review ${errorCount === 1 ? '1 highlighted field' : errorCount + ' highlighted fields'}.`,
          'Complete all required details and make sure email, phone number, and URL formats are valid before submitting.'
        );
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Build sanitized payload ready for backend submission
      const payload = {};
      new FormData(form).forEach((val, key) => {
        payload[key] = typeof val === 'string' ? val.trim() : val;
      });
      payload.formType = kind;

      const endpoint = kind === 'brands' ? FORM_CONFIG.brandsEndpoint : FORM_CONFIG.creatorsEndpoint;
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.textContent : '';

      if (endpoint) {
        try {
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
          }
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submission failed');
          form.reset();
          showBanner(
            form,
            'success',
            kind === 'brands' ? 'Inquiry received!' : 'Application submitted!',
            kind === 'brands'
              ? 'Thank you for reaching out to ScaleQwik. Our team will review your goals and follow up shortly.'
              : 'Thank you for applying to the ScaleQwik creator network. We will review your profile and reach out for relevant collaborations.'
          );
        } catch (err) {
          showBanner(
            form,
            'error',
            'Unable to send right now.',
            'Please try again in a moment once the ScaleQwik contact endpoint is available.'
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        }
        return;
      }

      // Static/preview fallback when no backend endpoint is configured yet
      form.reset();
      showBanner(
        form,
        'success',
        kind === 'brands' ? 'Brand inquiry validated and ready!' : 'Creator application validated and ready!',
        'All fields passed validation. Connect your backend endpoint in js/contact.js (FORM_CONFIG) to deliver submissions to the ScaleQwik team.'
      );
      form.querySelector('.sq-ct-banner')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  attachFormValidation('brands-form', 'brands');
  attachFormValidation('creators-form', 'creators');
})();
