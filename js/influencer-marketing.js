/* ScaleQwik — Influencer Marketing Interactive Script */
(() => {
  const IM_FORM_CONFIG = { endpoint: '' };
  const FALLBACK_EMAIL = (window.SCALEQWIK_CONTACT && window.SCALEQWIK_CONTACT.email) || 'shivam@scaleqwik.com';
  window.SCALEQWIK_IM_FORM = IM_FORM_CONFIG;

  // 1. Hero Campaign Reel Play/Pause Toggle
  const heroVideo = document.getElementById('im-hero-video');
  const vidBtn = document.getElementById('im-vid-toggle');
  if (heroVideo && vidBtn) {
    vidBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
        vidBtn.textContent = '❚❚';
        vidBtn.setAttribute('aria-label', 'Pause hero video');
        vidBtn.setAttribute('aria-pressed', 'false');
      } else {
        heroVideo.pause();
        vidBtn.textContent = '▶';
        vidBtn.setAttribute('aria-label', 'Play hero video');
        vidBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }

  // 2. Creator Niche Filters
  const filterBtns = [...document.querySelectorAll('.im-filter')];
  const creatorCards = [...document.querySelectorAll('.im-cc')];
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      creatorCards.forEach(c => {
        c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.cat !== cat);
      });
    });
  });

  // 3. AI-Powered Analytics Dashboard Tabs
  const AI_DATA = {
    discovery: {
      tag: 'Creator Discovery Engine',
      title: 'Shortlist niche-aligned creators faster.',
      desc: 'Filter profiles by topic relevance, audience geography, engagement consistency, and visual craft before outreach starts.',
      bars: [92, 86, 90]
    },
    audience: {
      tag: 'Audience Insights & Analysis',
      title: 'Validate real audience fit over vanity metrics.',
      desc: 'Inspect interest alignment, geographic reach, language match, and comment quality to protect every campaign brief.',
      bars: [95, 82, 88]
    },
    monitoring: {
      tag: 'Automated Campaign Monitoring',
      title: 'Track drafts, approvals, and go-live dates cleanly.',
      desc: 'Centralized checklists keep deliverables, usage rights, and publishing windows coordinated across every creator partner.',
      bars: [88, 96, 86]
    },
    optimization: {
      tag: 'Performance-Based Optimization',
      title: 'Double down on winning creators and formats.',
      desc: 'Compare content performance across hooks, platforms, and tiers so future budgets scale proven partnerships first.',
      bars: [90, 88, 96]
    }
  };

  const aiTabs = [...document.querySelectorAll('.im-aitab')];
  const aiBody = document.getElementById('im-ad-body');
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setBar = (id, w) => { const el = document.getElementById(id); if (el) el.style.width = `${w}%`; };

  aiTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const d = AI_DATA[tab.dataset.ai];
      if (!d) return;
      aiTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      aiBody?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('im-ad-tag', d.tag);
        setTxt('im-ad-title', d.title);
        setTxt('im-ad-desc', d.desc);
        setBar('im-ab1', d.bars[0]);
        setBar('im-ab2', d.bars[1]);
        setBar('im-ab3', d.bars[2]);
        aiBody?.classList.remove('is-switching');
      }, 130);
    });
  });

  // 4. Solutions card "Discuss →" preset selector
  const reqSelect = document.getElementById('im-req');
  document.querySelectorAll('.im-sol-card a[data-preset]').forEach(a => {
    a.addEventListener('click', () => {
      if (!reqSelect) return;
      const opt = [...reqSelect.options].find(o => o.value === a.dataset.preset);
      if (opt) reqSelect.value = opt.value;
    });
  });

  // 5. FAQ Accordion
  const faqItems = [...document.querySelectorAll('.im-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.im-faq-btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => {
        o.classList.remove('is-open');
        o.querySelector('.im-faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Honest Campaign Enquiry Form Validation & Handoff
  const form = document.getElementById('im-form');
  const successBox = document.getElementById('im-success');
  const pendingBox = document.getElementById('im-pending');
  const summaryEl = document.getElementById('im-summary');
  const mailtoEl = document.getElementById('im-mailto');
  const resetBtn = document.getElementById('im-reset');
  const editBtn = document.getElementById('im-edit');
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
    if (id === 'im-name') return setErr(id, v(id).length < 2 ? 'Please enter your full name.' : '');
    if (id === 'im-company') return setErr(id, v(id).length < 2 ? 'Please enter your company name.' : '');
    if (id === 'im-email') return setErr(id, !emailRe.test(v(id)) ? 'Please enter a valid business email.' : '');
    if (id === 'im-phone') {
      const digits = v(id).replace(/\D/g, '');
      return setErr(id, digits.length < 7 || digits.length > 15 ? 'Please enter a valid phone number.' : '');
    }
    if (id === 'im-industry') return setErr(id, !v(id) ? 'Please select your industry.' : '');
    if (id === 'im-req') return setErr(id, !v(id) ? 'Please select your campaign focus.' : '');
    return true;
  }

  const reqIds = ['im-name', 'im-company', 'im-email', 'im-phone', 'im-industry', 'im-req'];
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
      if (!ok) { form.querySelector('.is-invalid')?.focus(); return; }

      const payload = {
        type: 'influencer_campaign_enquiry',
        fullName: document.getElementById('im-name').value.trim(),
        company: document.getElementById('im-company').value.trim(),
        email: document.getElementById('im-email').value.trim(),
        phone: document.getElementById('im-phone').value.trim(),
        industry: document.getElementById('im-industry').value,
        budget: document.getElementById('im-budget').value || 'Not specified',
        requirement: document.getElementById('im-req').value,
        message: (document.getElementById('im-msg')?.value || '').trim()
      };

      const btn = form.querySelector('.im-submit');
      if (btn) btn.disabled = true;
      try {
        if (IM_FORM_CONFIG.endpoint) {
          const res = await fetch(IM_FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submission failed');
          form.hidden = true;
          if (pendingBox) pendingBox.hidden = true;
          if (successBox) successBox.hidden = false;
        } else {
          form.hidden = true;
          if (successBox) successBox.hidden = true;
          if (summaryEl) {
            summaryEl.innerHTML = [
              ['Name', payload.fullName],
              ['Company', payload.company],
              ['Industry', payload.industry],
              ['Campaign Focus', payload.requirement],
              ['Budget', payload.budget]
            ].map(([k, val]) => `<div><span>${esc(k)}</span><strong>${esc(val)}</strong></div>`).join('');
          }
          if (mailtoEl) {
            const subject = `ScaleQwik Influencer Campaign — ${payload.company}`;
            const body = [
              'Hello ScaleQwik Team,',
              '',
              `Full Name: ${payload.fullName}`,
              `Company Name: ${payload.company}`,
              `Business Email: ${payload.email}`,
              `Phone Number: ${payload.phone}`,
              `Industry: ${payload.industry}`,
              `Estimated Budget: ${payload.budget}`,
              `Campaign Requirements: ${payload.requirement}`,
              '',
              'Additional Message:',
              payload.message || 'N/A'
            ].join('\n');
            mailtoEl.href = `mailto:${encodeURIComponent(FALLBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          }
          if (pendingBox) pendingBox.hidden = false;
        }
      } catch {
        setErr('im-email', 'Could not send enquiry right now. Please email shivam@scaleqwik.com directly.');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  resetBtn?.addEventListener('click', () => { form?.reset(); if (successBox) successBox.hidden = true; if (form) form.hidden = false; document.getElementById('im-name')?.focus(); });
  editBtn?.addEventListener('click', () => { if (pendingBox) pendingBox.hidden = true; if (form) form.hidden = false; document.getElementById('im-name')?.focus(); });

  // 7. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.im-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
