/* ScaleQwik — Performance Marketing Growth Lab Interactive Script */
(() => {
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const swap = el => { if (!el) return; el.classList.remove('pm-swap'); void el.offsetWidth; el.classList.add('pm-swap'); };

  // 1. Hero Multi-Channel Cockpit Switcher
  const CHANNELS = {
    google: {
      sub: 'Google Ads · Workflow Preview',
      heading: 'Demand Capture vs. Qualified Signals',
      area: 'M0,108 C65,98 118,86 176,72 C238,58 288,60 342,36 C378,20 398,18 420,12 L420,132 L0,132 Z',
      lineA: 'M0,108 C65,98 118,86 176,72 C238,58 288,60 342,36 C378,20 398,18 420,12',
      lineB: 'M0,116 C70,112 132,102 192,88 C252,74 310,68 362,50 C392,40 406,36 420,30',
      dotY: 12,
      kpis: [['Bid Hygiene', 'Active', 94], ['Query Focus', 'Exact + PMax', 88], ['Tag Integrity', 'Enhanced', 96]]
    },
    meta: {
      sub: 'Meta Ads · Workflow Preview',
      heading: 'Creative Velocity & Signal Learning',
      area: 'M0,100 C58,82 114,92 178,60 C236,34 294,44 352,22 C384,12 402,16 420,10 L420,132 L0,132 Z',
      lineA: 'M0,100 C58,82 114,92 178,60 C236,34 294,44 352,22 C384,12 402,16 420,10',
      lineB: 'M0,112 C62,106 126,96 184,78 C244,62 302,60 356,42 C388,32 404,28 420,24',
      dotY: 10,
      kpis: [['Hook Testing', 'Weekly Sprints', 92], ['Advantage+', 'Calibrated', 89], ['CAPI Match', 'Server-Side', 95]]
    },
    seo: {
      sub: 'SEO & Search Intent · Workflow Preview',
      heading: 'Compounding Organic Discovery Curve',
      area: 'M0,112 C72,106 138,94 198,78 C256,62 314,42 366,24 C394,16 408,14 420,10 L420,132 L0,132 Z',
      lineA: 'M0,112 C72,106 138,94 198,78 C256,62 314,42 366,24 C394,16 408,14 420,10',
      lineB: 'M0,118 C74,114 142,106 202,94 C262,82 318,68 370,54 C396,46 408,44 420,40',
      dotY: 10,
      kpis: [['Crawl Health', 'Audited', 97], ['Topic Depth', 'Intent Clusters', 86], ['Core Vitals', 'Optimized', 91]]
    },
    tracking: {
      sub: 'Conversion Tracking · Workflow Preview',
      heading: 'Event Integrity & Attribution Coverage',
      area: 'M0,88 C68,78 128,62 190,46 C250,32 308,22 364,14 C392,11 406,10 420,9 L420,132 L0,132 Z',
      lineA: 'M0,88 C68,78 128,62 190,46 C250,32 308,22 364,14 C392,11 406,10 420,9',
      lineB: 'M0,102 C68,94 130,82 190,68 C250,54 308,44 364,34 C392,28 406,26 420,24',
      dotY: 9,
      kpis: [['Pixel + CAPI', 'Deduplicated', 98], ['GA4 Funnels', 'Mapped', 94], ['UTM Schema', 'Unified', 95]]
    }
  };

  const cTabs = [...document.querySelectorAll('.pm-ctab')];
  cTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const d = CHANNELS[tab.dataset.ch];
      if (!d) return;
      cTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      setTxt('pm-ck-sub', d.sub);
      setTxt('pm-ch-heading', d.heading);
      document.getElementById('pm-area-a')?.setAttribute('d', d.area);
      document.getElementById('pm-line-a')?.setAttribute('d', d.lineA);
      document.getElementById('pm-line-b')?.setAttribute('d', d.lineB);
      document.getElementById('pm-dot-a')?.setAttribute('cy', String(d.dotY));
      d.kpis.forEach(([lbl, val, pct], i) => {
        const n = i + 1;
        setTxt(`pm-k${n}-l`, lbl);
        setTxt(`pm-k${n}-v`, val);
        const bar = document.getElementById(`pm-k${n}-b`);
        if (bar) bar.style.width = `${pct}%`;
      });
    });
  });

  // 2. Interactive Tapered Funnel Stage Explorer
  const STAGES = {
    awareness: {
      tag: 'Stage 01 · Top Funnel',
      title: 'Capture Qualified Attention Without Wasting Spend',
      desc: 'Audience exclusions, hook-first creative variations, and exact-intent keyword targeting prevent broad campaigns from burning budget on irrelevant clicks.',
      list: [
        'Platform-native hooks engineered for thumb-stop attention',
        'Negative keyword & placement exclusion guardrails',
        'Demographic, geo & buying-intent audience layering'
      ],
      kpi: 'Key Signals: CTR · View-Through · Query Share'
    },
    clicks: {
      tag: 'Stage 02 · Consideration',
      title: 'Guide High-Intent Buyers to Relevant Offers',
      desc: 'Match every search term, social hook, and remarketing angle directly to message-aligned landing pages so shoppers stay oriented and confident.',
      list: [
        'Segmented Search, Shopping & Paid Social messaging',
        'Sequential warm-audience remarketing paths',
        'Creative fatigue alerts before CPC climbs'
      ],
      kpi: 'Key Signals: Qualified Click Rate · CPC · Scroll Depth'
    },
    engage: {
      tag: 'Stage 03 · CRO Layer',
      title: 'Turn Visits Into Actions With Faster, Clearer Pages',
      desc: 'Tighten mobile speed, value propositions, trust proofs, and form friction through disciplined A/B testing so every paid visit works harder.',
      list: [
        'Above-the-fold offer clarity & mobile UX polish',
        'Form/checkout friction audits and copy testing',
        'Heatmap & drop-off checkpoint diagnostics'
      ],
      kpi: 'Key Signals: Landing CVR · Bounce Rate · Add-to-Cart'
    },
    convert: {
      tag: 'Stage 04 · Revenue & Scale',
      title: 'Feed Clean Conversion Signals Back Into Bidding',
      desc: 'Deduplicated server-side events and clean attribution empower Google & Meta algorithms to bid smarter and scale winning campaigns profitably.',
      list: [
        'Server-side CAPI & GA4 event deduplication',
        'Cohort, LTV & blended CAC reporting clarity',
        'Structured budget-scaling guardrails on winners'
      ],
      kpi: 'Key Signals: CPA / CAC · Qualified Leads · ROAS'
    }
  };

  const fBtns = [...document.querySelectorAll('.pm-fstage')];
  const fPanel = document.getElementById('pm-funnel-detail');
  const fList = document.getElementById('pm-fd-list');
  fBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = STAGES[btn.dataset.stage];
      if (!s) return;
      fBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      setTxt('pm-fd-tag', s.tag);
      setTxt('pm-fd-title', s.title);
      setTxt('pm-fd-desc', s.desc);
      setTxt('pm-fd-kpi', s.kpi);
      if (fList) fList.innerHTML = s.list.map(item => `<li>${item}</li>`).join('');
      swap(fPanel);
    });
  });

  // 3. Campaign Strategy Scenario Switcher
  const SCENARIOS = {
    d2c: {
      tag: 'Playbook · Ecommerce & D2C',
      title: 'Full-Funnel Revenue & Repeat-Buyer Scaling',
      desc: 'Pairs creator-made UGC ads on Meta with high-intent Google Shopping & brand defense search — supported by cart-recovery remarketing and checkout CRO.',
      pillars: ['Meta Advantage+', 'Google Shopping', 'Dynamic Retargeting', 'Checkout CRO'],
      bars: [['Meta Reels & Feed', 42], ['Google Shopping & Search', 34], ['Retargeting & Retention', 14], ['SEO & CRO Testing', 10]],
      focus: 'Blended CAC · Conversion Rate · Return on Ad Spend'
    },
    b2b: {
      tag: 'Playbook · B2B Lead Generation',
      title: 'Pipeline-Focused Demand & High-Intent Capture',
      desc: 'Targets active solution seekers via exact-match Google Search, LinkedIn/Meta thought-leadership retargeting, CRM-synced lead scoring, and fast landing forms.',
      pillars: ['Exact Search Intent', 'CRM Feedback Loops', 'Retargeting Sequences', 'Landing CRO'],
      bars: [['Google High-Intent Search', 48], ['Paid Social Retargeting', 24], ['SEO Comparison Pages', 18], ['CRO & Lead Scoring', 10]],
      focus: 'SQL Quality · Cost Per Qualified Lead · Pipeline Velocity'
    },
    launch: {
      tag: 'Playbook · New Product Launch',
      title: 'Coordinated Teaser, Drop & Retargeting Waves',
      desc: 'Builds waitlist momentum with high-impact Reels & creator storytelling before shifting budget dynamically toward top-converting hooks and search demand.',
      pillars: ['Creator UGC Seeds', 'Waitlist Capture', 'Launch Search Defense', 'Offer Testing'],
      bars: [['Paid Social Awareness', 46], ['Search & Brand Capture', 22], ['Waitlist Retargeting', 20], ['Landing Experiments', 12]],
      focus: 'Waitlist Signups · Launch-Week Conversion · Creative Winners'
    }
  };

  const sTabs = [...document.querySelectorAll('.pm-stab')];
  const sCard = document.getElementById('pm-scen-card');
  const sPillars = document.getElementById('pm-sc-pillars');
  const allocBars = document.getElementById('pm-alloc-bars');
  sTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const sc = SCENARIOS[tab.dataset.sc];
      if (!sc) return;
      sTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      setTxt('pm-sc-tag', sc.tag);
      setTxt('pm-sc-title', sc.title);
      setTxt('pm-sc-desc', sc.desc);
      setTxt('pm-sc-focus', sc.focus);
      if (sPillars) sPillars.innerHTML = sc.pillars.map(p => `<span>${p}</span>`).join('');
      if (allocBars) {
        allocBars.innerHTML = sc.bars.map(([lbl, pct]) => `<div><span class="pm-ab-lbl">${lbl}</span><i><b style="width:${pct}%"></b></i><strong>${pct}%</strong></div>`).join('');
      }
      swap(sCard);
    });
  });

  // 4. Five-Stage Execution Velocity Rail
  const STEPS = {
    discover: ['Phase 01 · Discover', 'Audit accounts, tracking, and conversion blockers', 'We inspect historical ad performance, pixel and conversion API health, audience overlap, offer positioning, and landing-page friction before spending a single rupee.'],
    strategize: ['Phase 02 · Strategize', 'Architect channel mix, creative hooks, and testing rules', 'We map budgets across high-intent search, paid social, remarketing, and SEO — pairing every dollar with clear creative tests and attribution KPIs.'],
    execute: ['Phase 03 · Execute', 'Launch campaigns with clean server-side measurement', 'Tracking QA, UTM naming, structured ad groups, and conversion-focused landing variations go live cleanly from day one.'],
    optimize: ['Phase 04 · Optimize', 'Run weekly creative sprints and automated guardrails', 'Pacing rules curb waste while winning hooks, queries, and page variants earn more budget continuously.'],
    scale: ['Phase 05 · Scale', 'Expand profitable audiences, geographies, and formats', 'Once acquisition economics prove repeatable, we scale systematically without breaking efficiency or tracking clarity.']
  };
  const rBtns = [...document.querySelectorAll('.pm-rstep')];
  const rDetail = document.getElementById('pm-rdetail');
  rBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const st = STEPS[btn.dataset.step];
      if (!st) return;
      rBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      setTxt('pm-rd-tag', st[0]);
      setTxt('pm-rd-title', st[1]);
      setTxt('pm-rd-desc', st[2]);
      swap(rDetail);
    });
  });

  // 5. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.pm-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
