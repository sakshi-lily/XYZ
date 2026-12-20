/* ScaleQwik — Performance Marketing Interactive Script */
(() => {
  const CHANNELS = {
    google: {
      tag: 'Search · Shopping · PMax',
      title: 'High-Intent Demand Capture',
      status: 'Auto-Sync Active',
      focus: 'Query & Bid Hygiene',
      m1: 'Smart Bid Guardrails',
      m2: 'Enhanced Conversions',
      m3: 'Daily Pacing Checks',
      bars: [90, 74, 86],
      line: 'M0 76 C45 72, 70 60, 120 56 C175 51, 200 34, 255 30 C300 26, 330 16, 360 12',
      area: 'M0 76 C45 72, 70 60, 120 56 C175 51, 200 34, 255 30 C300 26, 330 16, 360 12 L360 92 L0 92 Z'
    },
    meta: {
      tag: 'Reels · Feed · Advantage+',
      title: 'Full-Funnel Paid Social Scaling',
      status: 'Creative Loop Live',
      focus: 'Hook & Audience Testing',
      m1: 'Fatigue Rotation Rules',
      m2: 'Pixel + CAPI Sync',
      m3: 'Bi-Weekly Sprints',
      bars: [84, 94, 80],
      line: 'M0 72 C55 64, 90 66, 138 48 C185 32, 225 40, 275 22 C310 14, 335 16, 360 10',
      area: 'M0 72 C55 64, 90 66, 138 48 C185 32, 225 40, 275 22 C310 14, 335 16, 360 10 L360 92 L0 92 Z'
    },
    ai: {
      tag: 'Automated Workflows',
      title: 'AI Campaign Optimization Layer',
      status: 'Rules Monitoring',
      focus: 'Spend Efficiency Alerts',
      m1: 'Anomaly Detection',
      m2: 'Budget Reallocation',
      m3: 'Continuous Learning',
      bars: [92, 88, 90],
      line: 'M0 74 C50 68, 95 52, 145 44 C195 36, 235 28, 285 18 C320 12, 342 10, 360 8',
      area: 'M0 74 C50 68, 95 52, 145 44 C195 36, 235 28, 285 18 C320 12, 342 10, 360 8 L360 92 L0 92 Z'
    },
    cro: {
      tag: 'Landing UX · A/B Testing',
      title: 'Conversion Rate Optimization',
      status: 'Experiment Queue',
      focus: 'Drop-Off Reduction',
      m1: 'Form Friction Audits',
      m2: 'Heatmap Signals',
      m3: 'Monthly Test Cycles',
      bars: [78, 82, 95],
      line: 'M0 78 C55 70, 105 62, 155 50 C205 38, 245 30, 295 24 C325 20, 345 18, 360 14',
      area: 'M0 78 C55 70, 105 62, 155 50 C205 38, 245 30, 295 24 C325 20, 345 18, 360 14 L360 92 L0 92 Z'
    }
  };

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setWidth = (id, pct) => { const el = document.getElementById(id); if (el) el.style.width = `${pct}%`; };

  // Dashboard tabs
  const dashTabs = [...document.querySelectorAll('.pm-dtab')];
  const dashBody = document.getElementById('pm-dash-body');
  dashTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const d = CHANNELS[tab.dataset.ch];
      if (!d) return;
      dashTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      dashBody?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('pm-d-tag', d.tag);
        setTxt('pm-d-title', d.title);
        setTxt('pm-d-status', d.status);
        setTxt('pm-d-focus', d.focus);
        setTxt('pm-d-m1', d.m1);
        setTxt('pm-d-m2', d.m2);
        setTxt('pm-d-m3', d.m3);
        setWidth('pm-b1', d.bars[0]);
        setWidth('pm-b2', d.bars[1]);
        setWidth('pm-b3', d.bars[2]);
        const line = document.getElementById('pm-spark-line');
        const area = document.getElementById('pm-spark-area');
        if (line) line.setAttribute('d', d.line);
        if (area) area.setAttribute('d', d.area);
        dashBody?.classList.remove('is-switching');
      }, 130);
    });
  });

  // 5-Step Process Rail
  const STEPS = {
    discover: {
      ey: 'Phase 01 · Discover',
      title: 'Audit accounts, tracking, and conversion blockers',
      desc: 'We evaluate historical ad performance, pixel and conversion API health, audience overlap, offer positioning, and landing page friction before recommending a single rupee of spend.',
      chips: ['Account Audit', 'Tracking QA', 'Funnel Baseline']
    },
    strategize: {
      ey: 'Phase 02 · Strategize',
      title: 'Architect channels, budgets, and creative hypotheses',
      desc: 'Define the right mix of Google Ads, Meta Ads, retargeting layers, and audience segments paired with structured KPI goals and an actionable testing calendar.',
      chips: ['Channel Mix', 'Budget Plan', 'Creative Matrix']
    },
    execute: {
      ey: 'Phase 03 · Execute',
      title: 'Launch clean campaigns with automated safeguards',
      desc: 'Deploy structured ad groups, conversion-focused landing pages, UTM standards, and AI-assisted pacing guardrails so clean signals flow from day one.',
      chips: ['Campaign Build', 'Pixel + CAPI', 'Bid Guardrails']
    },
    optimize: {
      ey: 'Phase 04 · Optimize',
      title: 'Refine bids, audiences, and landing conversion rates',
      desc: 'Continuously prune wasted queries, rotate fatigued creative, run landing A/B experiments, and adjust retargeting frequency based on real account data.',
      chips: ['Query Hygiene', 'Creative Refresh', 'CRO Sprints']
    },
    scale: {
      ey: 'Phase 05 · Scale',
      title: 'Compound proven winners across new audiences',
      desc: 'Expand winning campaigns into lookalikes, broader match structures, and adjacent regions while protecting acquisition efficiency and reporting clarity.',
      chips: ['Winner Expansion', 'Audience Growth', 'Executive Reporting']
    }
  };

  const stepBtns = [...document.querySelectorAll('.pm-step')];
  const stepBox = document.getElementById('pm-step-detail');
  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = STEPS[btn.dataset.step];
      if (!s) return;
      stepBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      stepBox?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('pm-sd-ey', s.ey);
        setTxt('pm-sd-title', s.title);
        setTxt('pm-sd-desc', s.desc);
        const chips = document.getElementById('pm-sd-chips');
        if (chips) chips.innerHTML = s.chips.map(c => `<span>${c}</span>`).join('');
        stepBox?.classList.remove('is-switching');
      }, 130);
    });
  });

  // Subtle Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.pm-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
