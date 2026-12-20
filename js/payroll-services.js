/* ScaleQwik — Payroll Services Interactive Script */
(() => {
  // Optional real backend endpoint (POST JSON). When empty, form validates honestly and offers pre-filled mailto: handoff.
  const PAYROLL_FORM_CONFIG = { endpoint: '' };
  const FALLBACK_EMAIL = (window.SCALEQWIK_CONTACT && window.SCALEQWIK_CONTACT.email) || 'shivam@scaleqwik.com';
  window.SCALEQWIK_PAYROLL_FORM = PAYROLL_FORM_CONFIG;

  // 1. Hero Dashboard Tabs
  const VIEWS = {
    overview: {
      stage: 'Calculation & Review',
      focus: 'Structured Verification',
      label: 'Salary Processing Steps',
      status: 'Checklist Ready',
      bars: [['Attendance Sync', 94], ['Earnings & Tax', 88], ['Variance Review', 82], ['Payslip Dispatch', 76]],
      chips: ['PF & ESI Ready', 'TDS Log', 'Digital Payslips']
    },
    compliance: {
      stage: 'Statutory Tracking',
      focus: 'PF · ESI · PT · TDS',
      label: 'Compliance Readiness Checks',
      status: 'Calendar Synced',
      bars: [['PF Schedules', 90], ['ESI Returns Prep', 84], ['Prof. Tax Logs', 86], ['TDS Calculations', 92]],
      chips: ['Filing Calendar', 'Deduction Logs', 'Advisor Handoff']
    },
    approvals: {
      stage: 'Maker-Checker Gate',
      focus: 'Transparent Sign-Off',
      label: 'Approval & Dispatch Flow',
      status: 'Audit-Trail Active',
      bars: [['Data Intake', 96], ['Payroll Register', 88], ['Finance Sign-Off', 80], ['Bank File Prep', 78]],
      chips: ['Variance Notes', 'Version History', 'GL Summary']
    }
  };

  const dTabs = [...document.querySelectorAll('.pay-dtab')];
  const dBody = document.getElementById('pay-dash-body');
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  dTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const v = VIEWS[tab.dataset.view];
      if (!v) return;
      dTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      dBody?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('pay-v-stage', v.stage);
        setTxt('pay-v-focus', v.focus);
        setTxt('pay-v-label', v.label);
        setTxt('pay-v-status', v.status);
        const bars = document.getElementById('pay-v-bars');
        if (bars) {
          bars.innerHTML = v.bars.map(([k, p]) =>
            `<div><span>${k}</span><i><b style="width:${p}%"></b></i></div>`
          ).join('');
        }
        const foot = document.getElementById('pay-v-foot');
        if (foot) {
          foot.innerHTML = v.chips.map(c => `<span class="pay-fchip">${c}</span>`).join('');
        }
        dBody?.classList.remove('is-switching');
      }, 130);
    });
  });

  // 2. Service card "Learn More" links pre-select payroll requirement dropdown
  const reqSelect = document.getElementById('pay-req');
  document.querySelectorAll('.pay-learn[data-preset]').forEach(link => {
    link.addEventListener('click', () => {
      const preset = link.dataset.preset;
      if (reqSelect && preset) {
        const match = [...reqSelect.options].find(o => o.value === preset);
        if (match) reqSelect.value = match.value;
      }
    });
  });

  // 3. Honest Form Validation & Submission Handoff
  const form = document.getElementById('pay-form');
  const successBox = document.getElementById('pay-success');
  const pendingBox = document.getElementById('pay-pending');
  const summaryEl = document.getElementById('pay-summary');
  const mailtoEl = document.getElementById('pay-mailto-link');
  const resetBtn = document.getElementById('pay-reset');
  const editBtn = document.getElementById('pay-edit');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function setErr(id, msg) {
    const inp = document.getElementById(id);
    const err = document.getElementById(id + '-err');
    if (inp) {
      inp.classList.toggle('is-invalid', Boolean(msg));
      inp.setAttribute('aria-invalid', String(Boolean(msg)));
    }
    if (err) err.textContent = msg || '';
    return !msg;
  }

  function validateField(id) {
    const v = k => (document.getElementById(k)?.value || '').trim();
    if (id === 'pay-company') return setErr(id, v(id).length < 2 ? 'Please enter your company name.' : '');
    if (id === 'pay-person') return setErr(id, v(id).length < 2 ? 'Please enter a contact person name.' : '');
    if (id === 'pay-email') return setErr(id, !emailRe.test(v(id)) ? 'Please enter a valid business email.' : '');
    if (id === 'pay-phone') {
      const digits = v(id).replace(/\D/g, '');
      return setErr(id, digits.length < 7 || digits.length > 15 ? 'Please enter a valid phone number.' : '');
    }
    if (id === 'pay-size') return setErr(id, !v(id) ? 'Please select employee count.' : '');
    if (id === 'pay-req') return setErr(id, !v(id) ? 'Please select a payroll requirement.' : '');
    return true;
  }

  const reqIds = ['pay-company', 'pay-person', 'pay-email', 'pay-phone', 'pay-size', 'pay-req'];
  if (form) {
    reqIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', () => validateField(id));
      el.addEventListener('input', () => { if (el.classList.contains('is-invalid')) validateField(id); });
      el.addEventListener('change', () => { if (el.classList.contains('is-invalid')) validateField(id); });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      let ok = true;
      reqIds.forEach(id => { ok = validateField(id) && ok; });
      if (!ok) {
        form.querySelector('.is-invalid')?.focus();
        return;
      }

      const payload = {
        type: 'payroll_consultation',
        company: document.getElementById('pay-company').value.trim(),
        contactPerson: document.getElementById('pay-person').value.trim(),
        email: document.getElementById('pay-email').value.trim(),
        phone: document.getElementById('pay-phone').value.trim(),
        employees: document.getElementById('pay-size').value,
        requirement: document.getElementById('pay-req').value,
        message: (document.getElementById('pay-msg')?.value || '').trim()
      };

      const btn = form.querySelector('.pay-submit');
      if (btn) btn.disabled = true;

      try {
        if (PAYROLL_FORM_CONFIG.endpoint) {
          const res = await fetch(PAYROLL_FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submission failed');
          form.hidden = true;
          if (pendingBox) pendingBox.hidden = true;
          if (successBox) successBox.hidden = false;
        } else {
          // Honest validated handoff — never fake backend submission success
          form.hidden = true;
          if (successBox) successBox.hidden = true;
          if (summaryEl) {
            summaryEl.innerHTML = [
              ['Company', payload.company],
              ['Contact', payload.contactPerson],
              ['Email', payload.email],
              ['Team Size', payload.employees],
              ['Requirement', payload.requirement]
            ].map(([k, val]) => `<div><span>${esc(k)}</span><strong>${esc(val)}</strong></div>`).join('');
          }
          if (mailtoEl) {
            const subject = `ScaleQwik Payroll Consultation — ${payload.company}`;
            const body = [
              'Hello ScaleQwik Team,',
              '',
              `Company Name: ${payload.company}`,
              `Contact Person: ${payload.contactPerson}`,
              `Business Email: ${payload.email}`,
              `Phone Number: ${payload.phone}`,
              `Number of Employees: ${payload.employees}`,
              `Payroll Requirement: ${payload.requirement}`,
              '',
              'Additional Message:',
              payload.message || 'N/A'
            ].join('\n');
            mailtoEl.href = `mailto:${encodeURIComponent(FALLBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          }
          if (pendingBox) pendingBox.hidden = false;
        }
      } catch {
        setErr('pay-email', 'Could not send enquiry right now. Please email shivam@scaleqwik.com directly.');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  resetBtn?.addEventListener('click', () => {
    form?.reset();
    if (successBox) successBox.hidden = true;
    if (form) form.hidden = false;
    document.getElementById('pay-company')?.focus();
  });
  editBtn?.addEventListener('click', () => {
    if (pendingBox) pendingBox.hidden = true;
    if (form) form.hidden = false;
    document.getElementById('pay-company')?.focus();
  });

  // 4. FAQ Accordion
  const items = [...document.querySelectorAll('.pay-faq-item')];
  items.forEach(item => {
    const btn = item.querySelector('.pay-faq-btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      items.forEach(o => {
        o.classList.remove('is-open');
        o.querySelector('.pay-faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 5. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.pay-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
