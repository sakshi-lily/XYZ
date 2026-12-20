/* ScaleQwik Services Page Interactions */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const details = [...document.querySelectorAll('.sq-svc-detail')];
  const pills = [...document.querySelectorAll('.sq-svc-jump-pill')];

  function highlightSection(id) {
    if (!id) return;
    details.forEach(sec => sec.classList.toggle('is-highlighted', sec.id === id));
    pills.forEach(pill => {
      const target = (pill.getAttribute('href') || '').replace(/^#/, '');
      pill.classList.toggle('is-active', target === id);
    });
  }

  function scrollToHash(smooth = true) {
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    highlightSection(id);
    requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: (!smooth || motion.matches) ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  }

  // Handle clicking jump pills and card "Learn More" buttons
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target && target.classList.contains('sq-svc-detail')) {
      link.addEventListener('click', e => {
        e.preventDefault();
        history.pushState(null, '', href);
        highlightSection(id);
        target.scrollIntoView({
          behavior: motion.matches ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    }
  });

  // Update active jump pill as user scrolls through service sections
  if ('IntersectionObserver' in window && details.length) {
    const activeObserver = new IntersectionObserver(entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        pills.forEach(pill => {
          const target = (pill.getAttribute('href') || '').replace(/^#/, '');
          pill.classList.toggle('is-active', target === visible.target.id);
        });
      }
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] });

    details.forEach(sec => activeObserver.observe(sec));
  }

  // Gentle scroll reveal for cards, details, why items, and process steps
  const reveals = [...document.querySelectorAll('.sq-svc-reveal, .sq-sp-reveal')];
  if ('IntersectionObserver' in window && !motion.matches) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => revealObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  window.addEventListener('hashchange', () => scrollToHash(true));
  if (location.hash) {
    // Allow layout & stylesheet to settle before jumping directly to the section
    setTimeout(() => scrollToHash(true), 80);
  }
})();
