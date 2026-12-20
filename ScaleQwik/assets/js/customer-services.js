/* ScaleQwik — Customer Services Interactive Script */
(() => {
  const scenarios = {
    pre: {
      channel: 'Ticket #4821 · Avg. 42s',
      outcome: '✓ Resolved · ★★★★★',
      msgs: [
        ['cust', 'Customer', 'Thank you, just received the order confirmation and credits.'],
        ['agent', 'ScaleQwik Specialist', 'You’re welcome — wishing you a lovely day ahead!'],
        ['cust', 'Customer', 'You too, thanks a lot!']
      ]
    },
    order: {
      channel: 'Email',
      outcome: 'Proactive carrier reassurance sent clearly',
      msgs: [
        ['cust', 'Customer', 'I ordered two days ago and tracking still shows label created.'],
        ['agent', 'ScaleQwik Specialist', 'I confirmed with the carrier — your parcel left the regional hub this morning and missed the first scan. Here is your live link, and I will check back tomorrow.'],
        ['cust', 'Customer', 'Appreciate the fast check and clear update!']
      ]
    },
    return: {
      channel: 'Voice / Follow-Up',
      outcome: 'Seamless exchange retained the customer',
      msgs: [
        ['cust', 'Customer', 'The medium is slightly snug — do I need to return and reorder from scratch?'],
        ['agent', 'ScaleQwik Specialist', 'Not at all — I reserved a Large and sent a prepaid exchange label. Your replacement ships once the drop-off scans.'],
        ['cust', 'Customer', 'That was effortless. Glad I asked!']
      ]
    }
  };
  const scenBtns = [...document.querySelectorAll('.cs-scen-btn')];
  const thread = document.getElementById('cs-thread');
  const chanTag = document.getElementById('cs-chan-tag');
  const outcome = document.getElementById('cs-outcome');
  scenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = scenarios[btn.dataset.scen];
      if (!s) return;
      scenBtns.forEach(b => { const act = b === btn; b.classList.toggle('is-active', act); b.setAttribute('aria-pressed', String(act)); });
      if (chanTag) chanTag.textContent = s.channel;
      if (outcome) outcome.textContent = s.outcome;
      if (thread) thread.innerHTML = s.msgs.map(([r, n, t]) => `<div class="cs-bubble ${r}"><small>${n}</small>${t}</div>`).join('');
    });
  });

  // Ticket Queue Filter
  const qBtns = [...document.querySelectorAll('.cs-qbtn')];
  const tickets = [...document.querySelectorAll('.cs-ticket')];
  qBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.qf || 'all';
      qBtns.forEach(b => { const act = b === btn; b.classList.toggle('is-active', act); b.setAttribute('aria-pressed', String(act)); });
      tickets.forEach(t => t.classList.toggle('is-hidden', !(f === 'all' || t.dataset.status === f)));
    });
  });

  // 5-Channel Hub
  const chData = {
    voice: ['Inbound & Outbound Voice Support', 'Warm, articulate specialists aligned to US & Canada market schedules for order care, walkthroughs, and calm resolution.'],
    chat: ['Real-Time Live Chat', 'Answer sizing, shade, shipping, and promo questions right on your storefront before high-intent shoppers bounce.'],
    email: ['Email & Helpdesk Tickets', 'Clear, thorough first-reply responses for tracking, warranties, exchanges, and B2B inquiries inside your helpdesk.'],
    social: ['Social DMs & Comments', 'Nimble, on-voice responses across Instagram, TikTok, and Facebook — protecting sentiment around creator drops.'],
    market: ['Marketplace Messaging', 'Policy-aware buyer replies on Amazon and Walmart to resolve confusion early and support listing health.']
  };
  const chBtns = [...document.querySelectorAll('.cs-ch-btn')];
  const chTitle = document.getElementById('cs-ch-title');
  const chDesc = document.getElementById('cs-ch-desc');
  chBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const d = chData[btn.dataset.ch];
      if (!d) return;
      chBtns.forEach(b => { const act = b === btn; b.classList.toggle('is-active', act); b.setAttribute('aria-pressed', String(act)); });
      if (chTitle) chTitle.textContent = d[0];
      if (chDesc) chDesc.textContent = d[1];
      const chPanel = chTitle ? chTitle.closest('.cs-ch-detail') : null;
      if (chPanel) { chPanel.classList.remove('is-swap'); void chPanel.offsetWidth; chPanel.classList.add('is-swap'); }
    });
  });

  // FAQ Accordion
  const faqItems = [...document.querySelectorAll('.cs-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.cs-faq-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => { o.classList.remove('is-open'); const b = o.querySelector('.cs-faq-btn'); if (b) b.setAttribute('aria-expanded', 'false'); });
      if (!open) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  // Animated Number Counters
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = [...document.querySelectorAll('[data-count-target]')];
  function runCounter(el) {
    const target = Number(el.dataset.countTarget);
    const suffix = el.dataset.countSuffix || '';
    if (!Number.isFinite(target) || reduced) { el.textContent = `${target}${suffix}`; return; }
    const dur = 2400, t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      el.textContent = `${Math.round(target * ease)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && counters.length && !reduced) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.35 });
    counters.forEach(el => cio.observe(el));
  }

  // Staggered Scroll Reveal
  document.querySelectorAll('.cs-life-grid, .cs-ind-grid').forEach(g => {
    [...g.querySelectorAll('.cs-reveal')].forEach((el, i) => el.style.setProperty('--d', `${i * 75}ms`));
  });
  const reveals = [...document.querySelectorAll('.cs-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
