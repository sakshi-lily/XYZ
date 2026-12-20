/* ScaleQwik — PR Services Interactive Script */
(() => {
  const PR_FORM_CONFIG = { endpoint: '' };
  const FALLBACK_EMAIL = (window.SCALEQWIK_CONTACT && window.SCALEQWIK_CONTACT.email) || 'shivam@scaleqwik.com';
  window.SCALEQWIK_PR_FORM = PR_FORM_CONFIG;

  // 1. AI-Powered PR & Media Intelligence Switcher
  const AI_MODES = {
    research: {
      chip: 'Media Research',
      stage: 'Stage: Research',
      h: 'Discover relevant beats & editorial angles faster.',
      p: 'Organize publications by industry beat, geography, and recent topic focus so outreach lists stay sharp and contextually relevant.',
      inLbl: 'Brand Brief & Beat Criteria',
      midLbl: 'Topic Clustering & Alerts',
      outLbl: 'Curated Pitch List',
      line: 'M0 92 L60 76 L120 82 L180 54 L240 48 L300 30 L360 22'
    },
    coverage: {
      chip: 'Coverage Monitoring',
      stage: 'Stage: Monitoring',
      h: 'Keep track of published features in one place.',
      p: 'Consolidate confirmed press mentions, article links, and publication context in a structured feed for easy stakeholder review.',
      inLbl: 'Campaign Keywords',
      midLbl: 'Article Capture Queue',
      outLbl: 'Verified Coverage Log',
      line: 'M0 86 L60 66 L120 70 L180 42 L240 50 L300 28 L360 18'
    },
    mentions: {
      chip: 'Mention Tracking',
      stage: 'Stage: Tracking',
      h: 'Spot brand conversations as they unfold.',
      p: 'Track online news articles, founder quotes, and industry references across digital channels without manual spreadsheet chasing.',
      inLbl: 'Brand & Product Names',
      midLbl: 'Web Mention Indexing',
      outLbl: 'Actionable Mention Digest',
      line: 'M0 94 L60 72 L120 58 L180 62 L240 36 L300 34 L360 24'
    },
    sentiment: {
      chip: 'Sentiment Insights',
      stage: 'Stage: Insights',
      h: 'Understand tone trends with editorial context.',
      p: 'Surface positive, neutral, and sensitive theme clusters so PR leads can spot emerging questions and respond thoughtfully.',
      inLbl: 'Captured Coverage Feed',
      midLbl: 'Tone & Theme Tagging',
      outLbl: 'Reviewed Sentiment Brief',
      line: 'M0 78 L60 68 L120 54 L180 46 L240 52 L300 32 L360 20'
    },
    reporting: {
      chip: 'Automated Reporting',
      stage: 'Stage: Reporting',
      h: 'Turn raw updates into clear executive briefs.',
      p: 'Assemble campaign highlights, live links, key takeaways, and next-step recommendations cleanly for internal and leadership reviews.',
      inLbl: 'Approved Mention Records',
      midLbl: 'Summary Formatting',
      outLbl: 'Client-Ready PR Report',
      line: 'M0 90 L60 80 L120 64 L180 50 L240 40 L300 26 L360 16'
    },
    workflows: {
      chip: 'Content Workflows',
      stage: 'Stage: Creation',
      h: 'Streamline briefs, drafts, and approval loops.',
      p: 'Coordinate press release outlines, quote reviews, and pitch schedules efficiently while keeping final voice and sign-off human-led.',
      inLbl: 'Launch Facts & Quotes',
      midLbl: 'Structured Draft Checklist',
      outLbl: 'Approved Media Kit',
      line: 'M0 88 L60 74 L120 60 L180 48 L240 38 L300 30 L360 22'
    }
  };

  const aiTabs = [...document.querySelectorAll('.pr-aitab')];
  const dashBody = document.getElementById('pr-dash-body');
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  aiTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const m = AI_MODES[tab.dataset.ai];
      if (!m) return;
      aiTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      dashBody?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('pr-ai-chip', m.chip);
        setTxt('pr-ai-stage', m.stage);
        setTxt('pr-ai-h', m.h);
        setTxt('pr-ai-p', m.p);
        setTxt('pr-ai-in', m.inLbl);
        setTxt('pr-ai-mid', m.midLbl);
        setTxt('pr-ai-out', m.outLbl);
        const line = document.getElementById('pr-spark-line');
        const area = document.getElementById('pr-spark-area');
        if (line) line.setAttribute('d', m.line);
        if (area) area.setAttribute('d', `${m.line} L360 110 L0 110 Z`);
        dashBody?.classList.remove('is-switching');
      }, 130);
    });
  });

  // 2. Editorial Showcase Filter Tabs
  const showTabs = [...document.querySelectorAll('.pr-stab')];
  const showCards = [...document.querySelectorAll('.pr-ecard')];
  showTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.show;
      showTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      showCards.forEach(card => {
        card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.show !== filter);
      });
    });
  });

  // 3. Service Card "Discuss this service →" preset selection
  const reqSelect = document.getElementById('pr-req');
  document.querySelectorAll('.pr-slink[data-preset]').forEach(link => {
    link.addEventListener('click', () => {
      if (!reqSelect) return;
      const opt = [...reqSelect.options].find(o => o.value === link.dataset.preset);
      if (opt) reqSelect.value = opt.value;
    });
  });

  // 4. FAQ Accordion (7 items)
  const faqItems = [...document.querySelectorAll('.pr-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.pr-faq-btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => {
        o.classList.remove('is-open');
        o.querySelector('.pr-faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 5. Honest PR Enquiry Form Validation & Handoff (no fake success)
  const form = document.getElementById('pr-form');
  const successBox = document.getElementById('pr-success');
  const pendingBox = document.getElementById('pr-pending');
  const summaryEl = document.getElementById('pr-summary');
  const mailtoEl = document.getElementById('pr-mailto');
  const resetBtn = document.getElementById('pr-reset');
  const editBtn = document.getElementById('pr-edit');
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
    if (id === 'pr-name') return setErr(id, v(id).length < 2 ? 'Please enter your full name.' : '');
    if (id === 'pr-company') return setErr(id, v(id).length < 2 ? 'Please enter your company name.' : '');
    if (id === 'pr-email') return setErr(id, !emailRe.test(v(id)) ? 'Please enter a valid business email.' : '');
    if (id === 'pr-phone') {
      const digits = v(id).replace(/\D/g, '');
      return setErr(id, digits.length < 7 || digits.length > 15 ? 'Please enter a valid phone number.' : '');
    }
    if (id === 'pr-industry') return setErr(id, !v(id) ? 'Please select your industry.' : '');
    if (id === 'pr-req') return setErr(id, !v(id) ? 'Please select your PR requirements.' : '');
    return true;
  }

  const reqIds = ['pr-name', 'pr-company', 'pr-email', 'pr-phone', 'pr-industry', 'pr-req'];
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
        type: 'pr_services_enquiry',
        fullName: document.getElementById('pr-name').value.trim(),
        company: document.getElementById('pr-company').value.trim(),
        email: document.getElementById('pr-email').value.trim(),
        phone: document.getElementById('pr-phone').value.trim(),
        industry: document.getElementById('pr-industry').value,
        requirement: document.getElementById('pr-req').value,
        message: (document.getElementById('pr-msg')?.value || '').trim()
      };

      const btn = form.querySelector('.pr-submit');
      if (btn) btn.disabled = true;
      try {
        if (PR_FORM_CONFIG.endpoint) {
          const res = await fetch(PR_FORM_CONFIG.endpoint, {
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
              ['PR Focus', payload.requirement]
            ].map(([k, val]) => `<div><span>${esc(k)}</span><strong>${esc(val)}</strong></div>`).join('');
          }
          if (mailtoEl) {
            const subject = `ScaleQwik PR Enquiry — ${payload.company}`;
            const body = [
              'Hello ScaleQwik PR Team,',
              '',
              `Full Name: ${payload.fullName}`,
              `Company Name: ${payload.company}`,
              `Business Email: ${payload.email}`,
              `Phone Number: ${payload.phone}`,
              `Industry: ${payload.industry}`,
              `PR Requirements: ${payload.requirement}`,
              '',
              'Additional Message:',
              payload.message || 'N/A'
            ].join('\n');
            mailtoEl.href = `mailto:${encodeURIComponent(FALLBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          }
          if (pendingBox) pendingBox.hidden = false;
        }
      } catch {
        setErr('pr-email', 'Could not send enquiry right now. Please email shivam@scaleqwik.com directly.');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  resetBtn?.addEventListener('click', () => { form?.reset(); if (successBox) successBox.hidden = true; if (form) form.hidden = false; document.getElementById('pr-name')?.focus(); });
  editBtn?.addEventListener('click', () => { if (pendingBox) pendingBox.hidden = true; if (form) form.hidden = false; document.getElementById('pr-name')?.focus(); });

  // 6. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.pr-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
