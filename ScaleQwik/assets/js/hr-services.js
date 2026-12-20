/* ScaleQwik — HR Services Interactive Script */
(() => {
  // 1. Arch Cards Smooth Horizontal Scroll Arrows (Tablet / Mobile)
  const archRow = document.getElementById('hr-arch-row');
  const prevBtn = document.getElementById('hr-arch-prev');
  const nextBtn = document.getElementById('hr-arch-next');
  if (archRow && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => archRow.scrollBy({ left: -248, behavior: 'smooth' }));
    nextBtn.addEventListener('click', () => archRow.scrollBy({ left: 248, behavior: 'smooth' }));
  }

  // 2. Interactive AI-Powered HR Automation Switcher
  const AI_MODULES = {
    screen: {
      tag: 'AI Screening Module',
      title: 'Shortlist high-fit applicants before the first call.',
      desc: 'Structured role scorecards organize resumes by relevant skills, experience depth, and availability — cutting hours of manual inbox sorting so hiring teams meet better candidates sooner.',
      flow: [['Input', 'Role Criteria & Resumes'], ['Automation', 'Structured Skill Matching'], ['Outcome', 'Priority Interview List']],
      bars: [88, 94, 86]
    },
    workflow: {
      tag: 'Recruitment Workflows',
      title: 'Keep every interview stage moving on schedule.',
      desc: 'Automated status reminders, feedback forms, and scheduling loops reduce drop-offs between recruiters, hiring managers, and candidates from application through offer acceptance.',
      flow: [['Input', 'Open Requisition'], ['Automation', 'Stage Triggers & Alerts'], ['Outcome', 'Faster Offer Turnaround']],
      bars: [92, 85, 90]
    },
    data: {
      tag: 'Employee Data Hub',
      title: 'One clean, centralized source for workforce records.',
      desc: 'Maintain updated profiles, role changes, leave balances, attendance entries, and department hierarchies inside structured systems instead of scattered spreadsheets.',
      flow: [['Input', 'Joiners & Updates'], ['Automation', 'Validated Central Sync'], ['Outcome', 'Audit-Ready HR Records']],
      bars: [86, 96, 92]
    },
    docs: {
      tag: 'HR Documentation Engine',
      title: 'Generate consistent letters, policies & checklists.',
      desc: 'Standardized templates speed up offer letters, onboarding guides, NDAs, policy acknowledgments, and exit checklists while keeping approvals properly tracked.',
      flow: [['Input', 'Approved Role Details'], ['Automation', 'Template Assembly'], ['Outcome', 'Ready-to-Sign Pack']],
      bars: [94, 92, 84]
    },
    analytics: {
      tag: 'Workforce Insights',
      title: 'Turn everyday HR activity into clear leadership views.',
      desc: 'Track hiring velocity, onboarding completion, attendance trends, and team feedback summaries to support proactive staffing and retention decisions.',
      flow: [['Input', 'HR Activity Streams'], ['Automation', 'Clean KPI Rollups'], ['Outcome', 'Actionable Team Insights']],
      bars: [84, 90, 96]
    }
  };

  const tabs = [...document.querySelectorAll('.hr-ai-tab')];
  const board = document.getElementById('hr-ai-board');
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setBar = (id, w) => { const el = document.getElementById(id); if (el) el.style.width = `${w}%`; };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const m = AI_MODULES[tab.dataset.ai];
      if (!m) return;
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      board?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('hr-ab-tag', m.tag);
        setTxt('hr-ab-title', m.title);
        setTxt('hr-ab-desc', m.desc);
        const flow = document.getElementById('hr-ab-flow');
        if (flow) {
          flow.innerHTML = m.flow.map(([k, v], i) =>
            `<div><small>${k}</small><strong>${v}</strong></div>${i < 2 ? '<span aria-hidden="true">→</span>' : ''}`
          ).join('');
        }
        setBar('hr-p1', m.bars[0]);
        setBar('hr-p2', m.bars[1]);
        setBar('hr-p3', m.bars[2]);
        board?.classList.remove('is-switching');
      }, 130);
    });
  });

  // 3. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.hr-reveal')];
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
