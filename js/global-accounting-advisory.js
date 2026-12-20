/* ScaleQwik — Global Accounting & Advisory Interactive Suite */
(() => {
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Hero Executive Ledger Suite Tabs (3 KPI cards — zero pie/donut charts)
  const tabViews = {
    overview: {
      sub: 'Real-time Finance & Compliance',
      k1: ['Total Revenue', '$1.24M', '▲ +18.6%', 'is-up'],
      k2: ['Total Expenses', '$862K', '▼ -8.2%', 'is-down'],
      k3: ['Net Profit', '$382K', '▲ +26.4%', 'is-up'],
      region: 'global'
    },
    reporting: {
      sub: 'IFRS & Consolidated Reporting Packs',
      k1: ['Mapped Entities', '12', '▲ +3 YoY', 'is-up'],
      k2: ['Close Cycle', '5 Days', '▼ -4 days', 'is-down'],
      k3: ['Pack Readiness', '98.4%', '▲ +6.1%', 'is-up'],
      region: 'uk'
    },
    compliance: {
      sub: 'Audit Readiness & Internal Controls',
      k1: ['Matched Vouchers', '4,820', '▲ 99.2%', 'is-up'],
      k2: ['Open Queries', '3', '▼ -72%', 'is-down'],
      k3: ['Control Score', '96/100', '▲ +11 pts', 'is-up'],
      region: 'aspac'
    },
    forecast: {
      sub: 'Rolling Cash Flow & Margin Outlook',
      k1: ['Runway Forecast', '18 Mo', '▲ +4 Mo', 'is-up'],
      k2: ['FX Exposure', '$142K', '▼ -14.5%', 'is-down'],
      k3: ['Target Margin', '31.8%', '▲ +3.4%', 'is-up'],
      region: 'us'
    }
  };

  const lTabs = [...document.querySelectorAll('.ga-ltab')];
  let setHeroRegion = () => {};

  lTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const v = tabViews[tab.dataset.view];
      if (!v) return;
      lTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      setText('ga-view-subtitle', v.sub);
      [['k1', v.k1], ['k2', v.k2], ['k3', v.k3]].forEach(([k, [lbl, val, delta, cls]]) => {
        setText(`ga-${k}-lbl`, lbl);
        setText(`ga-${k}-val`, val);
        const dEl = document.getElementById(`ga-${k}-delta`);
        if (dEl) {
          dEl.textContent = delta;
          dEl.className = cls;
        }
      });
      const kpiRow = document.querySelector('.ga-kpi-row');
      if (kpiRow) {
        kpiRow.classList.remove('is-swap');
        void kpiRow.offsetWidth;
        kpiRow.classList.add('is-swap');
      }
      setHeroRegion(v.region);
    });
  });

  // 2. Hero Glowing Dot-Matrix World Map (<canvas> — sharp, lightweight, zero pie charts)
  const canvas = document.getElementById('ga-hero-map-canvas');
  const hmapBox = document.querySelector('.ga-hmap-box');
  const regPills = [...document.querySelectorAll('.ga-reg-pill[data-hregion]')];

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const polys = [
      // North America
      [[-168,66],[-140,70],[-112,72],[-82,66],[-58,53],[-66,43],[-82,25],[-97,19],[-88,10],[-105,22],[-118,32],[-130,52],[-152,60]],
      // Greenland
      [[-72,82],[-22,82],[-18,68],[-44,59],[-62,66]],
      // South America
      [[-80,12],[-60,10],[-44,0],[-35,-9],[-40,-24],[-54,-36],[-68,-54],[-74,-40],[-71,-18],[-80,-4]],
      // UK & Ireland
      [[-10,50],[-10,58],[-2,59],[2,52],[-4,50]],
      // Continental Europe + Scandinavia
      [[-9,36],[-2,44],[6,52],[10,60],[22,70],[42,68],[48,54],[42,40],[26,38],[14,42],[2,44],[-9,38]],
      // Africa
      [[-17,34],[10,36],[33,30],[44,12],[50,4],[40,-14],[30,-34],[16,-34],[8,-14],[-2,4],[-16,14]],
      // Madagascar
      [[44,-14],[50,-16],[48,-25],[43,-24]],
      // Asia + Middle East + India + SE Asia
      [[34,42],[44,68],[80,74],[126,74],[168,66],[172,56],[144,44],[124,40],[120,24],[108,16],[104,4],[96,12],[82,8],[74,20],[62,24],[52,18],[44,24],[34,34]],
      // Japan
      [[130,31],[141,44],[145,42],[136,33]],
      // Indonesia / SE Asia islands
      [[96,2],[118,-6],[128,-2],[118,4],[104,-4]],
      // Australia
      [[113,-14],[132,-12],[144,-12],[153,-26],[148,-38],[132,-34],[115,-34],[112,-22]],
      // New Zealand
      [[166,-36],[176,-38],[172,-46],[166,-44]]
    ];

    function inside(x, y, poly) {
      let yes = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [a, b] = poly[i], [c, d] = poly[j];
        if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) yes = !yes;
      }
      return yes;
    }

    const landDots = [];
    for (let lat = -56; lat <= 78; lat += 2.7) {
      for (let lon = -168; lon <= 176; lon += 2.9) {
        if (polys.some(p => inside(lon, lat, p))) {
          landDots.push({ lon, lat, phase: (lon * 0.13 + lat * 0.21) });
        }
      }
    }

    const hubs = [
      { id: 'us', lon: -96, lat: 39, label: 'US' },
      { id: 'global', lon: -62, lat: -14, label: 'Americas' },
      { id: 'uk', lon: 2, lat: 51, label: 'UK' },
      { id: 'aspac', lon: 77, lat: 25, label: 'India' },
      { id: 'aspac', lon: 138, lat: -25, label: 'ASPAC' }
    ];

    const arcs = [
      { from: hubs[0], to: hubs[2], regions: ['us', 'uk', 'global'], lift: 0.22 },
      { from: hubs[1], to: hubs[2], regions: ['uk', 'global'], lift: 0.24 },
      { from: hubs[0], to: hubs[1], regions: ['us', 'global'], lift: 0.14 },
      { from: hubs[2], to: hubs[3], regions: ['uk', 'aspac', 'global'], lift: 0.16 },
      { from: hubs[3], to: hubs[4], regions: ['aspac', 'global'], lift: 0.18 },
      { from: hubs[0], to: hubs[3], regions: ['us', 'aspac', 'global'], lift: 0.28 }
    ];

    let activeRegion = 'global';
    let w = 640, h = 340, raf = 0, tStart = performance.now();

    function project(lon, lat) {
      const padX = w * 0.03;
      const padY = h * 0.07;
      const x = padX + ((lon + 170) / 348) * (w - padX * 2);
      const y = padY + ((80 - lat) / 140) * (h - padY * 2);
      return [x, y];
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(260, rect.width);
      h = Math.max(160, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now());
    }

    function render(now) {
      const elapsed = (now - tStart) / 1000;
      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric center glow
      const glow = ctx.createRadialGradient(w * 0.48, h * 0.46, 10, w * 0.48, h * 0.46, w * 0.56);
      glow.addColorStop(0, 'rgba(166, 98, 255, 0.22)');
      glow.addColorStop(0.6, 'rgba(98, 38, 198, 0.08)');
      glow.addColorStop(1, 'rgba(16, 4, 42, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Dot-matrix continents
      const dotR = Math.max(0.95, Math.min(1.65, w / 420));
      for (const d of landDots) {
        const [x, y] = project(d.lon, d.lat);
        const tw = reduced ? 0 : Math.sin(elapsed * 1.4 + d.phase) * 0.14;
        const alpha = 0.46 + tw;
        ctx.fillStyle = `rgba(182, 118, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing curved connecting arcs
      arcs.forEach((a, idx) => {
        const isHit = activeRegion === 'global' || a.regions.includes(activeRegion);
        const [x1, y1] = project(a.from.lon, a.from.lat);
        const [x2, y2] = project(a.to.lon, a.to.lat);
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const cx = (x1 + x2) / 2;
        const cy = (y1 + y2) / 2 - dist * a.lift;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(cx, cy, x2, y2);
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, isHit ? 'rgba(255, 210, 255, 0.92)' : 'rgba(176, 128, 255, 0.2)');
        grad.addColorStop(0.5, isHit ? 'rgba(218, 152, 255, 0.95)' : 'rgba(160, 108, 245, 0.18)');
        grad.addColorStop(1, isHit ? 'rgba(255, 255, 255, 0.94)' : 'rgba(176, 128, 255, 0.2)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHit ? 1.85 : 1;
        if (isHit) {
          ctx.shadowColor = 'rgba(208, 134, 255, 0.8)';
          ctx.shadowBlur = 10;
        }
        ctx.stroke();

        // Moving glowing pulse orb along active arcs
        if (isHit && !reduced) {
          const u = ((elapsed * 0.28 + idx * 0.23) % 1);
          const inv = 1 - u;
          const px = inv * inv * x1 + 2 * inv * u * cx + u * u * x2;
          const py = inv * inv * y1 + 2 * inv * u * cy + u * u * y2;
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#f0a6ff';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(px, py, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Glowing pulsing location hubs
      hubs.forEach((hub, idx) => {
        const isHit = activeRegion === 'global' || hub.id === activeRegion || (hub.id === 'global' && activeRegion === 'global');
        const [x, y] = project(hub.lon, hub.lat);
        const pulse = reduced ? 0.5 : (Math.sin(elapsed * 2.4 + idx * 1.1) * 0.5 + 0.5);

        ctx.save();
        if (isHit) {
          // Outer soft halo
          const halo = ctx.createRadialGradient(x, y, 2, x, y, 22 + pulse * 10);
          halo.addColorStop(0, 'rgba(255, 224, 255, 0.85)');
          halo.addColorStop(0.35, 'rgba(186, 108, 255, 0.45)');
          halo.addColorStop(1, 'rgba(150, 72, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, 22 + pulse * 10, 0, Math.PI * 2);
          ctx.fill();

          // Expanding pulse ring
          ctx.strokeStyle = `rgba(242, 214, 255, ${(0.55 - pulse * 0.42).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(x, y, 6 + pulse * 11, 0, Math.PI * 2);
          ctx.stroke();

          // Core white beacon
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#f0a6ff';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(x, y, 4.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(202, 174, 255, 0.42)';
          ctx.beginPath();
          ctx.arc(x, y, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (!reduced) raf = requestAnimationFrame(render);
    }

    setHeroRegion = (key) => {
      activeRegion = key || 'global';
      if (hmapBox) hmapBox.setAttribute('data-active-region', activeRegion);
      regPills.forEach(p => {
        const on = p.dataset.hregion === activeRegion;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-pressed', String(on));
      });
      if (reduced) render(performance.now());
    };

    regPills.forEach(p => {
      p.addEventListener('click', () => setHeroRegion(p.dataset.hregion));
      p.addEventListener('mouseenter', () => {
        if (matchMedia('(hover: hover)').matches) setHeroRegion(p.dataset.hregion);
      });
    });

    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas.parentElement);
    else window.addEventListener('resize', resize);
    resize();
    if (!reduced) raf = requestAnimationFrame(render);
  }

  // 3. Interactive Services Explorer
  const services = {
    bookkeeping: {
      tag: 'Daily Operations · 01',
      title: 'Bookkeeping & General Ledger Management',
      desc: 'Clean categorization across sales channels, advertising spend, marketplace settlements, and multi-currency bank accounts so leadership always works from accurate numbers.',
      bullets: [
        'Daily transaction coding & bank feed hygiene',
        'Payment gateway & marketplace payout matching',
        'Multi-currency account tracking & ledger reviews',
        'Structured chart-of-accounts maintenance'
      ],
      bars: [['Bank Match', 94], ['Coding Rules', 90], ['Voucher Trail', 96]]
    },
    apar: {
      tag: 'Working Capital · 02',
      title: 'Accounts Payable & Receivable Management',
      desc: 'Keep cash cycles healthy with timely tracking of vendor invoices, creator payouts, customer receivables, credit notes, and structured aging summaries.',
      bullets: [
        'Supplier & creator bill capture and scheduling',
        'Customer invoicing & receipt reconciliation',
        'Weekly AP / AR aging snapshot reports',
        'Approval-ready payment batch preparation'
      ],
      bars: [['Bill Capture', 92], ['Aging Clarity', 88], ['Settlements', 93]]
    },
    closing: {
      tag: 'Monthly Cadence · 03',
      title: 'Month-End Closing & Management Packs',
      desc: 'Predictable closing checklists covering accruals, deferrals, reconciliations, Balance Sheet & P&L preparation, and concise variance commentary.',
      bullets: [
        'Standardized month-end close checklists',
        'Accruals, prepayments & intercompany tie-outs',
        'Executive P&L, Balance Sheet & Cash Flow packs',
        'Variance notes highlighting key movements'
      ],
      bars: [['Checklist QA', 96], ['Reconcile', 91], ['Pack Ready', 95]]
    },
    ifrs: {
      tag: 'Global Standards · 04',
      title: 'IFRS Advisory & Compliance Schedules',
      desc: 'Support international reporting accuracy with structured IFRS-aligned schedules, policy documentation, and multi-entity consolidation preparation.',
      bullets: [
        'IFRS-aware reporting & disclosure schedules',
        'Multi-entity ledger mapping & consolidation',
        'Internal control documentation & reviews',
        'Cross-border compliance coordination (UK & ASPAC)'
      ],
      bars: [['IFRS Map', 93], ['Controls', 89], ['Disclosure', 94]]
    },
    audit: {
      tag: 'External Readiness · 05',
      title: 'Audit Support & Working Papers',
      desc: 'Reduce audit stress with cleanly indexed trial balances, supporting invoices, bank confirmations, and responsive query support for your licensed external auditors.',
      bullets: [
        'Clean trial balances & lead schedules',
        'Indexed invoice, contract & bank proof archives',
        'PBC (Prepared by Client) list coordination',
        'Structured responses for external auditor queries'
      ],
      bars: [['Trial Balance', 95], ['Proof Index', 97], ['PBC Prep', 92]]
    },
    analysis: {
      tag: 'Strategic Insight · 06',
      title: 'Financial Analysis & Reporting Advisory',
      desc: 'Transform clean accounting records into practical decision support — tracking channel margins, budget-vs-actual variance, and cash-flow outlooks.',
      bullets: [
        'Channel & product-line margin visibility',
        'Budget vs. actual variance diagnostics',
        'Rolling cash-flow & runway projections',
        'Founder-ready executive review summaries'
      ],
      bars: [['Margins', 90], ['Forecasts', 87], ['Briefings', 94]]
    }
  };

  const expBtns = [...document.querySelectorAll('.ga-exp-btn')];
  const expPanel = document.getElementById('ga-exp-panel');
  const epList = document.getElementById('ga-ep-list');
  const epBars = document.getElementById('ga-ep-bars');

  expBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = services[btn.dataset.srv];
      if (!s) return;
      expBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      setText('ga-ep-tag', s.tag);
      setText('ga-ep-title', s.title);
      setText('ga-ep-desc', s.desc);
      if (epList) epList.innerHTML = s.bullets.map(x => `<li>${x}</li>`).join('');
      if (epBars) {
        epBars.innerHTML = s.bars.map(([k, w]) => `<div><span>${k}</span><i><b style="width:${w}%"></b></i></div>`).join('');
      }
      if (expPanel) {
        expPanel.classList.remove('is-swap');
        void expPanel.offsetWidth;
        expPanel.classList.add('is-swap');
      }
    });
  });

  // 4. ERP Ecosystem Switcher
  const erps = {
    tally: ['Tally Prime & ERP Workflows', 'Voucher recording, ledger hygiene, AP/AR tracking, and periodic trial-balance packs for growing operations running on Tally.'],
    sap: ['SAP Financial Operations Support', 'Cost-center coordination, AP/AR documentation, GL reconciliations, and structured month-end close schedules inside SAP environments.'],
    oracle: ['Oracle NetSuite & ERP Coordination', 'Multi-entity ledger tracking, intercompany schedules, consolidated reporting packs, and organized audit-trail documentation.'],
    quickbooks: ['QuickBooks Online & Desktop', 'Bookkeeping, chart-of-accounts cleanup, merchant payout matching, and monthly P&L / Balance Sheet reporting for growing brands.'],
    xero: ['Xero Cloud Accounting Workflows', 'Multi-currency bank feed hygiene, creator and vendor bills, reconciliations, and advisor-ready management reporting inside Xero.']
  };
  const erpCards = [...document.querySelectorAll('.ga-erp-card')];
  erpCards.forEach(card => {
    card.addEventListener('click', () => {
      const d = erps[card.dataset.erp];
      if (!d) return;
      erpCards.forEach(c => {
        const on = c === card;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', String(on));
      });
      setText('ga-erp-title', d[0]);
      setText('ga-erp-desc', d[1]);
      const p = document.getElementById('ga-erp-detail');
      if (p) { p.classList.remove('is-swap'); void p.offsetWidth; p.classList.add('is-swap'); }
    });
  });

  // 5. Below-the-fold Interactive Global Coverage Map (SVG)
  const regions = {
    global: {
      badge: 'Multi-Entity Network',
      title: 'Global Coverage',
      desc: 'Unified bookkeeping, IFRS-aligned consolidation, and audit-ready packs connecting parent companies and regional subsidiaries across time zones.',
      list: [
        'Intercompany reconciliations & group schedules',
        'Multi-currency ledger mapping (GBP, INR, USD, SGD, AUD, EUR)',
        'Centralized close calendar coordinated from Gurugram'
      ],
      currencies: ['GBP', 'INR', 'USD', 'SGD', 'AUD', 'EUR'],
      cta: 'Discuss Global Scope ↗'
    },
    us: {
      badge: 'North America · US',
      title: 'United States Coverage',
      desc: 'Clean transaction coding, payment-gateway reconciliation, AP/AR controls, and investor-ready monthly packs tailored for US-operating brands and subsidiaries.',
      list: [
        'Multi-channel revenue & Stripe/marketplace tie-outs',
        'QuickBooks, Xero, NetSuite & Oracle workflows',
        'Month-end accruals, variance notes & leadership packs'
      ],
      currencies: ['USD', 'EUR'],
      cta: 'Discuss US Scope ↗'
    },
    uk: {
      badge: 'United Kingdom & Europe',
      title: 'UK & Europe Coverage',
      desc: 'Structured UK-facing bookkeeping, IFRS-aware reporting schedules, and cleanly indexed audit working papers designed for growing multi-entity businesses.',
      list: [
        'IFRS interpretation & statutory reporting prep',
        'Multi-currency GBP/EUR bank & payout reconciliations',
        'Audit-ready trial balances & PBC documentation'
      ],
      currencies: ['GBP', 'EUR'],
      cta: 'Discuss UK Scope ↗'
    },
    aspac: {
      badge: 'Asia-Pacific & India Hub',
      title: 'ASPAC Coverage',
      desc: 'Dedicated delivery anchored in Gurugram supporting fast-growing APAC operations across Tally, SAP, Oracle, QuickBooks, and Xero environments.',
      list: [
        'High-volume ledger hygiene & voucher indexing',
        'Cross-border AP/AR & creator settlement controls',
        'Regional close alignment across India, SG & ANZ'
      ],
      currencies: ['INR', 'SGD', 'AUD', 'USD'],
      cta: 'Discuss ASPAC Scope ↗'
    }
  };

  const mapStage = document.querySelector('.ga-map-stage');
  const mapTabs = [...document.querySelectorAll('.ga-map-tab')];
  const mapChips = [...document.querySelectorAll('.ga-pin-chip[data-region-btn]')];
  const mapNodes = [...document.querySelectorAll('.ga-node[data-node]')];
  const mapPanel = document.getElementById('ga-map-panel');
  const mpList = document.getElementById('ga-mp-list');
  const mpCurr = document.getElementById('ga-mp-curr');

  function selectRegion(key) {
    const r = regions[key];
    if (!r || !mapStage) return;
    mapStage.setAttribute('data-active-region', key);
    mapTabs.forEach(t => {
      const on = t.dataset.region === key;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    mapChips.forEach(c => c.classList.toggle('is-active', c.dataset.regionBtn === key));
    setText('ga-mp-badge', r.badge);
    setText('ga-mp-title', r.title);
    setText('ga-mp-desc', r.desc);
    setText('ga-mp-cta', r.cta);
    if (mpList) mpList.innerHTML = r.list.map(x => `<li>${x}</li>`).join('');
    if (mpCurr) mpCurr.innerHTML = r.currencies.map(x => `<span>${x}</span>`).join('');
    if (mapPanel) {
      mapPanel.classList.remove('is-swap');
      void mapPanel.offsetWidth;
      mapPanel.classList.add('is-swap');
    }
  }

  mapTabs.forEach(t => t.addEventListener('click', () => selectRegion(t.dataset.region)));
  mapChips.forEach(c => c.addEventListener('click', () => selectRegion(c.dataset.regionBtn)));
  mapNodes.forEach(n => {
    n.addEventListener('click', () => selectRegion(n.dataset.node));
    n.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectRegion(n.dataset.node);
      }
    });
  });
  if (mapStage) selectRegion('global');

  // 6. Close-Readiness Diagnostic + Animated SVG Semicircle Gauge
  const chks = [...document.querySelectorAll('.ga-chk input')];
  const gaugeArc = document.getElementById('ga-gauge-arc');
  const ARC_LEN = 276;

  function updateDiag() {
    const n = chks.filter(x => x.checked).length;
    setText('ga-gauge-score', `${n} / 4`);
    if (gaugeArc) {
      const pct = n === 0 ? 0.08 : n / 4;
      gaugeArc.setAttribute('stroke-dashoffset', String(Math.round(ARC_LEN * (1 - pct))));
      gaugeArc.setAttribute('stroke', n === 0 ? '#cbb2ff' : n <= 2 ? '#a982fa' : '#ffffff');
    }
    if (n === 0) {
      setText('ga-res-tag', 'Quick Diagnostic');
      setText('ga-res-title', 'Select any bottlenecks');
      setText('ga-res-desc', 'Check the finance tasks slowing your team down to preview a recommended ScaleQwik scope.');
    } else if (n <= 2) {
      setText('ga-res-tag', `${n} area${n > 1 ? 's' : ''} flagged`);
      setText('ga-res-title', 'Targeted Close & Reporting Support');
      setText('ga-res-desc', 'A focused monthly reconciliation and reporting cadence will tighten visibility cleanly.');
    } else {
      setText('ga-res-tag', `${n} areas flagged`);
      setText('ga-res-title', 'Full Accounting Operations Program');
      setText('ga-res-desc', 'Bringing bookkeeping, AP/AR, close checklists, and management reporting under one structured team restores calm clarity.');
    }
  }
  chks.forEach(c => c.addEventListener('change', updateDiag));
  updateDiag();

  // 7. Scroll Reveal Animations
  const reveals = [...document.querySelectorAll('.ga-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
