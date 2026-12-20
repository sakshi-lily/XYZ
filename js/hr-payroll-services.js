/* ScaleQwik — Combined HR & Payroll Services Interactive Script */
(() => {
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  // 1. Hero Unified Console Tabs
  const views = {
    overview: {
      sub: 'Hiring, Onboarding & Monthly Payroll',
      t1: ['Team Pipeline', 'Hiring → Active'],
      t2: ['Payroll Cycle', 'Auto-Synced'],
      lbl: 'People & Pay Workflow',
      status: 'Synced',
      bars: [['Talent & Docs', 94], ['Attendance Sync', 90], ['Salary & Tax', 96], ['Payslips & Logs', 92]]
    },
    hr: {
      sub: 'Talent Acquisition, Onboarding & Ops',
      t1: ['Recruitment', 'AI Screening'],
      t2: ['Documentation', 'Digital Packs'],
      lbl: 'HR Operations Flow',
      status: 'Active',
      bars: [['Smart Sourcing', 95], ['Onboarding', 91], ['HR Policies', 88], ['Engagement', 86]]
    },
    payroll: {
      sub: 'Salary Processing, Compliance & Reports',
      t1: ['Disbursement', 'Audit-Ready'],
      t2: ['Statutory Logs', 'PF / ESI / TDS'],
      lbl: 'Payroll Checklist',
      status: 'Ready',
      bars: [['Earnings Calc', 96], ['Tax Deductions', 93], ['Variance Check', 89], ['Bank & Slips', 94]]
    }
  };

  const cTabs = [...document.querySelectorAll('.hp-ctab')];
  const barList = document.getElementById('hp-bar-list');

  cTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const v = views[tab.dataset.cview];
      if (!v) return;
      cTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      setText('hp-c-sub', v.sub);
      setText('hp-t1-lbl', v.t1[0]);
      setText('hp-t1-val', v.t1[1]);
      setText('hp-t2-lbl', v.t2[0]);
      setText('hp-t2-val', v.t2[1]);
      setText('hp-cb-lbl', v.lbl);
      setText('hp-cb-status', v.status);
      if (barList) {
        barList.innerHTML = v.bars.map(([k, w]) => `<div><span>${k}</span><i><b style="width:${w}%"></b></i></div>`).join('');
        barList.classList.remove('hp-swap');
        void barList.offsetWidth;
        barList.classList.add('hp-swap');
      }
    });
  });

  // 2. Service Pillar Filter (All / HR Services / Payroll Services)
  const swBtns = [...document.querySelectorAll('.hp-sw-btn')];
  const cards = [...document.querySelectorAll('.hp-card[data-pillar]')];
  swBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      swBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      cards.forEach(c => {
        const show = f === 'all' || c.dataset.pillar === f;
        c.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 3. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.hp-reveal')];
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
