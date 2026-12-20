/* ScaleQwik — Global Accounting & Advisory Interactive Script */
(() => {
  const views = {
    pnl: {
      rows: [['Revenue by Channel', 'Structured'], ['Creator & Vendor Spend', 'Categorized'], ['Platform & Logistics Fees', 'Reconciled'], ['Margin Summary', 'Ready']],
      bars: [38, 52, 48, 64, 74, 70, 86]
    },
    balance: {
      rows: [['Cash & Bank Accounts', 'Reconciled'], ['AR & AP Aging', 'Current'], ['Inventory & Prepaids', 'Reviewed'], ['Equity Schedules', 'Documented']],
      bars: [60, 56, 68, 66, 76, 82, 88]
    },
    cash: {
      rows: [['Marketplace Payouts', 'Tracked'], ['Supplier Settlements', 'Scheduled'], ['Multi-Currency Notes', 'Logged'], ['Liquidity Outlook', 'Prepared']],
      bars: [54, 44, 62, 58, 76, 68, 80]
    },
    close: {
      rows: [['Gateway Reconciliations', 'Complete'], ['Accruals & Deferrals', 'Reviewed'], ['Invoice Archive', 'Indexed'], ['Leadership Pack', 'Ready']],
      bars: [46, 56, 66, 74, 82, 90, 96]
    }
  };
  const lTabs = [...document.querySelectorAll('.ga-ltab')];
  const rowsEl = document.getElementById('ga-rows');
  const barsEl = document.getElementById('ga-bars');
  lTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const v = views[tab.dataset.view];
      if (!v) return;
      lTabs.forEach(t => {
        const act = t === tab;
        t.classList.toggle('is-active', act);
        t.setAttribute('aria-pressed', String(act));
      });
      if (rowsEl) {
        rowsEl.innerHTML = v.rows.map(([l, s]) => `<div class="ga-row"><span>${l}</span><em>${s}</em></div>`).join('');
        rowsEl.classList.remove('is-swap');
        void rowsEl.offsetWidth;
        rowsEl.classList.add('is-swap');
      }
      if (barsEl) [...barsEl.querySelectorAll('i')].forEach((b, i) => { b.style.height = v.bars[i] + '%'; });
    });
  });

  // ERP System Cards
  const erps = {
    tally: ['Tally Prime & ERP Workflows', 'Voucher recording, ledger hygiene, AP/AR tracking, and periodic trial-balance packs for growing operations running on Tally.'],
    sap: ['SAP Financial Operations Support', 'Cost-center coordination, AP/AR documentation, GL reconciliations, and structured month-end close schedules inside SAP environments.'],
    oracle: ['Oracle NetSuite & ERP Coordination', 'Multi-entity ledger tracking, intercompany schedules, consolidated reporting packs, and organized audit-trail documentation.'],
    quickbooks: ['QuickBooks Online & Desktop', 'Bookkeeping, chart-of-accounts cleanup, merchant payout matching, and monthly P&L / Balance Sheet reporting for growing brands.'],
    xero: ['Xero Cloud Accounting Workflows', 'Multi-currency bank feed hygiene, creator and vendor bills, reconciliations, and advisor-ready management reporting inside Xero.']
  };
  const erpCards = [...document.querySelectorAll('.ga-erp-card')];
  const erpTitle = document.getElementById('ga-erp-title');
  const erpDesc = document.getElementById('ga-erp-desc');
  erpCards.forEach(card => {
    card.addEventListener('click', () => {
      const d = erps[card.dataset.erp];
      if (!d) return;
      erpCards.forEach(c => {
        const act = c === card;
        c.classList.toggle('is-active', act);
        c.setAttribute('aria-pressed', String(act));
      });
      if (erpTitle) erpTitle.textContent = d[0];
      if (erpDesc) erpDesc.textContent = d[1];
      const erpPanel = erpTitle ? erpTitle.closest('.ga-erp-detail') : null;
      if (erpPanel) { erpPanel.classList.remove('is-swap'); void erpPanel.offsetWidth; erpPanel.classList.add('is-swap'); }
    });
  });

  // Diagnostic Self-Check
  const chks = [...document.querySelectorAll('.ga-chk input')];
  const tag = document.getElementById('ga-res-tag');
  const title = document.getElementById('ga-res-title');
  const desc = document.getElementById('ga-res-desc');
  function updateDiag() {
    const n = chks.filter(x => x.checked).length;
    if (!tag || !title || !desc) return;
    if (n === 0) { tag.textContent = 'Quick Diagnostic'; title.textContent = 'Select any bottlenecks'; desc.textContent = 'Check the finance tasks slowing your team down to preview a recommended ScaleQwik scope.'; }
    else if (n <= 2) { tag.textContent = `${n} area${n > 1 ? 's' : ''} flagged`; title.textContent = 'Targeted Close & Reporting Support'; desc.textContent = 'A focused monthly reconciliation and reporting cadence will tighten visibility cleanly.'; }
    else { tag.textContent = `${n} areas flagged`; title.textContent = 'Full Accounting Operations Program'; desc.textContent = 'Bringing bookkeeping, AP/AR, close checklists, and management reporting under one structured team will restore calm clarity.'; }
  }
  chks.forEach(c => c.addEventListener('change', updateDiag));

  // FAQ Accordion
  const faqItems = [...document.querySelectorAll('.ga-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.ga-faq-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => { o.classList.remove('is-open'); const b = o.querySelector('.ga-faq-btn'); if (b) b.setAttribute('aria-expanded', 'false'); });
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
  document.querySelectorAll('.ga-life-grid, .ga-bento, .ga-regions').forEach(g => {
    [...g.querySelectorAll('.ga-reveal')].forEach((el, i) => el.style.setProperty('--d', `${i * 75}ms`));
  });
  const reveals = [...document.querySelectorAll('.ga-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
