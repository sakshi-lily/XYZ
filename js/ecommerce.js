/* ScaleQwik — E-Commerce Interactive Script */
(() => {
  const range = document.getElementById('ec-range');
  const after = document.getElementById('ec-pane-after');
  const divider = document.getElementById('ec-divider');
  const cmpBtns = [...document.querySelectorAll('.ec-cmp-btn')];

  function setSplit(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    const leftEdge = 100 - pct;
    if (range) range.value = String(pct);
    if (after) after.style.clipPath = `inset(0 0 0 ${leftEdge}%)`;
    if (divider) divider.style.left = `${leftEdge}%`;
    cmpBtns.forEach(b => b.classList.toggle('is-active', Math.abs(Number(b.dataset.split) - pct) < 12));
  }
  if (range) range.addEventListener('input', () => setSplit(range.value));
  cmpBtns.forEach(b => b.addEventListener('click', () => setSplit(b.dataset.split)));
  setSplit(52);

  // 5-Node Growth Loop
  const loop = {
    seo: ['Node 01 · Keyword & Marketplace SEO', 'Capture high-intent search demand', 'Research competitor terms, buyer modifiers, and backend attributes so listings surface where shoppers actively compare.', ['Category & competitor keyword gap mapping', 'Title, bullet & backend indexing hygiene', 'Seasonal keyword refresh calendar']],
    creative: ['Node 02 · Listing & A+ Creative', 'Turn impressions into confident clicks', 'Upgrade product galleries with crisp infographics, comparison modules, and mobile-first A+ brand storytelling.', ['Benefit-first image gallery stack', 'Objection-answering bullet copy', 'A+ Content & Brand Store architecture']],
    ads: ['Node 03 · Advertising & PPC Optimization', 'Scale profitable marketplace visibility', 'Pair Sponsored Products, Sponsored Brands, and brand defense with disciplined search-term pruning.', ['Exact, phrase & discovery segmentation', 'Ongoing bid & placement tuning', 'Wasted-spend negative keyword hygiene']],
    inventory: ['Node 04 · Inventory Coordination', 'Protect rank by staying in stock', 'Align restock windows, promo calendars, and sales velocity trends to reduce stockout risk during peak traffic.', ['Velocity & lead-time tracking', 'Launch & seasonal promo alignment', 'Variation & catalog health monitoring']],
    rank: ['Node 05 · Performance & Seller Health', 'Compound momentum cleanly', 'Review customer feedback, return drivers, and account notifications — feeding insights right back into SEO and creative.', ['Voice-of-customer review themes', 'Return-driver updates inside FAQs', 'Creator & live-commerce traffic synergy']]
  };
  const nodes = [...document.querySelectorAll('.ec-node')];
  const center = document.getElementById('ec-wlabel');
  const lTag = document.getElementById('ec-ltag');
  const lTitle = document.getElementById('ec-ltitle');
  const lDesc = document.getElementById('ec-ldesc');
  const lList = document.getElementById('ec-llist');
  nodes.forEach(n => {
    n.addEventListener('click', () => {
      const d = loop[n.dataset.node];
      if (!d) return;
      nodes.forEach(x => { const act = x === n; x.classList.toggle('is-active', act); x.setAttribute('aria-pressed', String(act)); });
      if (center) center.textContent = n.querySelector('strong').textContent;
      if (lTag) lTag.textContent = d[0];
      if (lTitle) lTitle.textContent = d[1];
      if (lDesc) lDesc.textContent = d[2];
      if (lList) lList.innerHTML = d[3].map(i => `<li>✓ ${i}</li>`).join('');
      const detailBox = lTitle ? lTitle.closest('.ec-loop-detail') : null;
      if (detailBox) { detailBox.classList.remove('is-swap'); void detailBox.offsetWidth; detailBox.classList.add('is-swap'); }
    });
  });

  // FAQ Accordion
  const faqItems = [...document.querySelectorAll('.ec-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.ec-faq-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => { o.classList.remove('is-open'); const b = o.querySelector('.ec-faq-btn'); if (b) b.setAttribute('aria-expanded', 'false'); });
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
  document.querySelectorAll('.ec-life-grid, .ec-suite').forEach(g => {
    [...g.querySelectorAll('.ec-reveal')].forEach((el, i) => el.style.setProperty('--d', `${i * 65}ms`));
  });
  const reveals = [...document.querySelectorAll('.ec-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
