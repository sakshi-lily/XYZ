/* ScaleQwik — Global Accounting & Advisory Interactive Suite */
(() => {
  // 1. Hero Executive Ledger Suite Switcher (SVG Spline + Donut + Statement Rows)
  const views = {
    pnl: {
      sub: 'Profit & Loss · Illustrative View',
      chartName: 'Quarterly Margin Trajectory',
      status: 'Reconciled',
      area: 'M0,92 C48,84 82,74 128,62 C176,50 218,56 266,34 C308,16 332,20 360,12 L360,118 L0,118 Z',
      line: 'M0,92 C48,84 82,74 128,62 C176,50 218,56 266,34 C308,16 332,20 360,12',
      dotY: 12,
      donutA: '155 258',
      donutB: '68 258',
      donutOffset: '-155',
      donutVal: 'IFRS',
      donutSub: 'Ready',
      rows: [
        ['Revenue by Channel', 'Structured'],
        ['Creator & Vendor Spend', 'Categorized'],
        ['Platform & Logistics Fees', 'Reconciled'],
        ['Margin Commentary', 'Ready']
      ]
    },
    balance: {
      sub: 'Balance Sheet · Illustrative View',
      chartName: 'Working Capital Stability',
      status: 'Balanced',
      area: 'M0,74 C52,68 96,52 146,54 C198,56 232,36 286,28 C322,23 340,22 360,18 L360,118 L0,118 Z',
      line: 'M0,74 C52,68 96,52 146,54 C198,56 232,36 286,28 C322,23 340,22 360,18',
      dotY: 18,
      donutA: '176 258',
      donutB: '56 258',
      donutOffset: '-176',
      donutVal: 'GL',
      donutSub: 'Verified',
      rows: [
        ['Cash & Bank Accounts', 'Reconciled'],
        ['AR & AP Aging', 'Current'],
        ['Inventory & Prepaids', 'Reviewed'],
        ['Equity Schedules', 'Documented']
      ]
    },
    cash: {
      sub: 'Cash Flow · Illustrative View',
      chartName: 'Liquidity & Payout Timing',
      status: 'Tracked',
      area: 'M0,84 C44,72 90,82 138,56 C188,30 226,48 274,30 C312,16 336,24 360,16 L360,118 L0,118 Z',
      line: 'M0,84 C44,72 90,82 138,56 C188,30 226,48 274,30 C312,16 336,24 360,16',
      dotY: 16,
      donutA: '140 258',
      donutB: '82 258',
      donutOffset: '-140',
      donutVal: 'FX',
      donutSub: 'Logged',
      rows: [
        ['Marketplace Payouts', 'Tracked'],
        ['Supplier Settlements', 'Scheduled'],
        ['Multi-Currency Notes', 'Logged'],
        ['Liquidity Outlook', 'Prepared']
      ]
    },
    close: {
      sub: 'Month-End Close · Illustrative View',
      chartName: 'Close Checklist Progress',
      status: 'On Track',
      area: 'M0,98 C58,82 106,64 156,48 C206,32 254,22 304,14 C330,10 346,10 360,9 L360,118 L0,118 Z',
      line: 'M0,98 C58,82 106,64 156,48 C206,32 254,22 304,14 C330,10 346,10 360,9',
      dotY: 9,
      donutA: '192 258',
      donutB: '48 258',
      donutOffset: '-192',
      donutVal: 'FY',
      donutSub: 'Archive',
      rows: [
        ['Gateway Reconciliations', 'Complete'],
        ['Accruals & Deferrals', 'Reviewed'],
        ['Invoice Archive', 'Indexed'],
        ['Leadership Pack', 'Ready']
      ]
    }
  };

  const lTabs = [...document.querySelectorAll('.ga-ltab')];
  const rowsEl = document.getElementById('ga-rows');
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  lTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const v = views[tab.dataset.view];
      if (!v) return;
      lTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      setText('ga-view-subtitle', v.sub);
      setText('ga-chart-name', v.chartName);
      setText('ga-chart-status', v.status);
      setText('ga-donut-val', v.donutVal);
      setText('ga-donut-sub', v.donutSub);

      document.getElementById('ga-area-path')?.setAttribute('d', v.area);
      document.getElementById('ga-line-path')?.setAttribute('d', v.line);
      document.getElementById('ga-dot-end')?.setAttribute('cy', String(v.dotY));

      const da = document.getElementById('ga-donut-a');
      const db = document.getElementById('ga-donut-b');
      if (da) da.setAttribute('stroke-dasharray', v.donutA);
      if (db) {
        db.setAttribute('stroke-dasharray', v.donutB);
        db.setAttribute('stroke-dashoffset', v.donutOffset);
      }

      if (rowsEl) {
        rowsEl.innerHTML = v.rows.map(([l, s]) => `<div class="ga-row"><span>${l}</span><em>${s}</em></div>`).join('');
        rowsEl.classList.remove('is-swap');
        void rowsEl.offsetWidth;
        rowsEl.classList.add('is-swap');
      }
    });
  });

  // 2. Interactive Services Explorer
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

  // 3. ERP Ecosystem Switcher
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

  // 4. Close-Readiness Diagnostic + Animated SVG Semicircle Gauge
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

  // 5. Scroll Reveal Animations
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
