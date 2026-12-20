/* ScaleQwik — Influencer Marketing Interactive Script */
(() => {
  const IM_FORM_CONFIG = { endpoint: '' };
  const FALLBACK_EMAIL = (window.SCALEQWIK_CONTACT && window.SCALEQWIK_CONTACT.email) || 'shivam@scaleqwik.com';
  window.SCALEQWIK_IM_FORM = IM_FORM_CONFIG;

  // 1. Hero Campaign Reel Play/Pause Toggle
  const heroVideo = document.getElementById('im-hero-video');
  const vidBtn = document.getElementById('im-vid-toggle');
  if (heroVideo && vidBtn) {
    vidBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
        vidBtn.textContent = '❚❚';
        vidBtn.setAttribute('aria-label', 'Pause hero video');
        vidBtn.setAttribute('aria-pressed', 'false');
      } else {
        heroVideo.pause();
        vidBtn.textContent = '▶';
        vidBtn.setAttribute('aria-label', 'Play hero video');
        vidBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }

  // 2. Creator Niche Filters
  const filterBtns = [...document.querySelectorAll('.im-filter')];
  const creatorCards = [...document.querySelectorAll('.im-cc')];
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      creatorCards.forEach(c => {
        c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.cat !== cat);
      });
    });
  });

  // 3. AI-Powered Analytics Dashboard Tabs
  const AI_DATA = {
    discovery: {
      tag: 'Creator Discovery Engine',
      title: 'Shortlist niche-aligned creators faster.',
      desc: 'Filter profiles by topic relevance, audience geography, engagement consistency, and visual craft before outreach starts.',
      bars: [92, 86, 90]
    },
    audience: {
      tag: 'Audience Insights & Analysis',
      title: 'Validate real audience fit over vanity metrics.',
      desc: 'Inspect interest alignment, geographic reach, language match, and comment quality to protect every campaign brief.',
      bars: [95, 82, 88]
    },
    monitoring: {
      tag: 'Automated Campaign Monitoring',
      title: 'Track drafts, approvals, and go-live dates cleanly.',
      desc: 'Centralized checklists keep deliverables, usage rights, and publishing windows coordinated across every creator partner.',
      bars: [88, 96, 86]
    },
    optimization: {
      tag: 'Performance-Based Optimization',
      title: 'Double down on winning creators and formats.',
      desc: 'Compare content performance across hooks, platforms, and tiers so future budgets scale proven partnerships first.',
      bars: [90, 88, 96]
    }
  };

  const aiTabs = [...document.querySelectorAll('.im-aitab')];
  const aiBody = document.getElementById('im-ad-body');
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setBar = (id, w) => { const el = document.getElementById(id); if (el) el.style.width = `${w}%`; };

  aiTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const d = AI_DATA[tab.dataset.ai];
      if (!d) return;
      aiTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      aiBody?.classList.add('is-switching');
      setTimeout(() => {
        setTxt('im-ad-tag', d.tag);
        setTxt('im-ad-title', d.title);
        setTxt('im-ad-desc', d.desc);
        setBar('im-ab1', d.bars[0]);
        setBar('im-ab2', d.bars[1]);
        setBar('im-ab3', d.bars[2]);
        aiBody?.classList.remove('is-switching');
      }, 130);
    });
  });

  // 4. Solutions card "Discuss →" preset selector
  const reqSelect = document.getElementById('im-req');
  document.querySelectorAll('.im-sol-card a[data-preset]').forEach(a => {
    a.addEventListener('click', () => {
      if (!reqSelect) return;
      const opt = [...reqSelect.options].find(o => o.value === a.dataset.preset);
      if (opt) reqSelect.value = opt.value;
    });
  });

  // 5. FAQ Accordion
  const faqItems = [...document.querySelectorAll('.im-faq-item')];
  faqItems.forEach(item => {
    const btn = item.querySelector('.im-faq-btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      faqItems.forEach(o => {
        o.classList.remove('is-open');
        o.querySelector('.im-faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Honest Campaign Enquiry Form Validation & Handoff
  const form = document.getElementById('im-form');
  const successBox = document.getElementById('im-success');
  const pendingBox = document.getElementById('im-pending');
  const summaryEl = document.getElementById('im-summary');
  const mailtoEl = document.getElementById('im-mailto');
  const resetBtn = document.getElementById('im-reset');
  const editBtn = document.getElementById('im-edit');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function setErr(id, msg) {
    const inp = document.getElementById(id);
    const err = document.getElementById(id + '-err');
    if (inp) {
      inp.classList.toggle('is-invalid', Boolean(msg));
      inp.setAttribute('aria-invalid', String(Boolean(msg)));
    }
    if (err) err.textContent = msg || '';
    return !msg;
  }

  function validateField(id) {
    const v = k => (document.getElementById(k)?.value || '').trim();
    if (id === 'im-name') return setErr(id, v(id).length < 2 ? 'Please enter your full name.' : '');
    if (id === 'im-company') return setErr(id, v(id).length < 2 ? 'Please enter your company name.' : '');
    if (id === 'im-email') return setErr(id, !emailRe.test(v(id)) ? 'Please enter a valid business email.' : '');
    if (id === 'im-phone') {
      const digits = v(id).replace(/\D/g, '');
      return setErr(id, digits.length < 7 || digits.length > 15 ? 'Please enter a valid phone number.' : '');
    }
    if (id === 'im-industry') return setErr(id, !v(id) ? 'Please select your industry.' : '');
    if (id === 'im-req') return setErr(id, !v(id) ? 'Please select your campaign focus.' : '');
    return true;
  }

  const reqIds = ['im-name', 'im-company', 'im-email', 'im-phone', 'im-industry', 'im-req'];
  if (form) {
    reqIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', () => validateField(id));
      el.addEventListener('input', () => { if (el.classList.contains('is-invalid')) validateField(id); });
      el.addEventListener('change', () => { if (el.classList.contains('is-invalid')) validateField(id); });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      let ok = true;
      reqIds.forEach(id => { ok = validateField(id) && ok; });
      if (!ok) { form.querySelector('.is-invalid')?.focus(); return; }

      const payload = {
        type: 'influencer_campaign_enquiry',
        fullName: document.getElementById('im-name').value.trim(),
        company: document.getElementById('im-company').value.trim(),
        email: document.getElementById('im-email').value.trim(),
        phone: document.getElementById('im-phone').value.trim(),
        industry: document.getElementById('im-industry').value,
        budget: document.getElementById('im-budget').value || 'Not specified',
        requirement: document.getElementById('im-req').value,
        message: (document.getElementById('im-msg')?.value || '').trim()
      };

      const btn = form.querySelector('.im-submit');
      if (btn) btn.disabled = true;
      try {
        if (IM_FORM_CONFIG.endpoint) {
          const res = await fetch(IM_FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submission failed');
          form.hidden = true;
          if (pendingBox) pendingBox.hidden = true;
          if (successBox) successBox.hidden = false;
        } else {
          form.hidden = true;
          if (successBox) successBox.hidden = true;
          if (summaryEl) {
            summaryEl.innerHTML = [
              ['Name', payload.fullName],
              ['Company', payload.company],
              ['Industry', payload.industry],
              ['Campaign Focus', payload.requirement],
              ['Budget', payload.budget]
            ].map(([k, val]) => `<div><span>${esc(k)}</span><strong>${esc(val)}</strong></div>`).join('');
          }
          if (mailtoEl) {
            const subject = `ScaleQwik Influencer Campaign — ${payload.company}`;
            const body = [
              'Hello ScaleQwik Team,',
              '',
              `Full Name: ${payload.fullName}`,
              `Company Name: ${payload.company}`,
              `Business Email: ${payload.email}`,
              `Phone Number: ${payload.phone}`,
              `Industry: ${payload.industry}`,
              `Estimated Budget: ${payload.budget}`,
              `Campaign Requirements: ${payload.requirement}`,
              '',
              'Additional Message:',
              payload.message || 'N/A'
            ].join('\n');
            mailtoEl.href = `mailto:${encodeURIComponent(FALLBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          }
          if (pendingBox) pendingBox.hidden = false;
        }
      } catch {
        setErr('im-email', 'Could not send enquiry right now. Please email shivam@scaleqwik.com directly.');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  resetBtn?.addEventListener('click', () => { form?.reset(); if (successBox) successBox.hidden = true; if (form) form.hidden = false; document.getElementById('im-name')?.focus(); });
  editBtn?.addEventListener('click', () => { if (pendingBox) pendingBox.hidden = true; if (form) form.hidden = false; document.getElementById('im-name')?.focus(); });

  // 7. Content in Motion — 5-Video Carousel (Single-Active Autoplay, Controls, Dots, Pause Off-screen)
  const cimSection = document.getElementById('content-in-motion');
  const cimTrack = document.getElementById('im-cim-track');
  if (cimSection && cimTrack) {
    const cimCards = [...cimTrack.querySelectorAll('.im-cim-card')];
    const cimVideos = cimCards.map(c => c.querySelector('video')).filter(Boolean);
    const cimDots = [...cimSection.querySelectorAll('.im-cim-dot')];
    const cimPos = document.getElementById('im-cim-pos');
    const cimPrev = document.getElementById('im-cim-prev');
    const cimNext = document.getElementById('im-cim-next');
    const reducedM = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ICO_PLAY = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5Z"/></svg>';
    const ICO_PAUSE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z"/></svg>';
    const ICO_MUTE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
    const ICO_UNMUTE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

    let activeIdx = 0;
    let sectionVisible = false;

    const fmtT = s => (!Number.isFinite(s) || s < 0) ? '0:00' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

    function syncCimCard(card, v) {
      const frame = card.querySelector('.im-cim-frame');
      const tBtn = card.querySelector('.im-cim-toggle');
      const mBtn = card.querySelector('.im-cim-mute');
      const timeEl = card.querySelector('.im-cim-time');
      const seekEl = card.querySelector('.im-cim-seek');
      const playing = !v.paused && !v.ended;
      frame?.classList.toggle('is-playing', playing);
      if (tBtn) {
        tBtn.innerHTML = playing ? ICO_PAUSE : ICO_PLAY;
        tBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
      }
      if (mBtn) {
        mBtn.innerHTML = v.muted ? ICO_MUTE : ICO_UNMUTE;
        mBtn.setAttribute('aria-label', v.muted ? 'Unmute video' : 'Mute video');
        mBtn.setAttribute('aria-pressed', String(v.muted));
      }
      if (timeEl) timeEl.textContent = fmtT(v.currentTime);
      if (seekEl && Number.isFinite(v.duration) && v.duration > 0) {
        seekEl.value = String((v.currentTime / v.duration) * 100);
      }
    }

    function activateSlide(idx, shouldPlay = true, shouldScroll = true) {
      const count = cimCards.length;
      if (!count) return;
      activeIdx = ((idx % count) + count) % count;

      cimCards.forEach((c, i) => {
        const on = i === activeIdx;
        c.classList.toggle('is-active', on);
        const v = c.querySelector('video');
        if (!v) return;
        if (on && shouldPlay && !document.hidden) {
          v.muted = true;
          v.play().catch(() => {});
        } else if (!on && !v.paused) {
          try { v.pause(); } catch (_) {}
        }
        syncCimCard(c, v);
      });

      cimDots.forEach((d, i) => {
        const on = i === activeIdx;
        d.classList.toggle('is-active', on);
        d.setAttribute('aria-selected', String(on));
      });
      if (cimPos) cimPos.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;

      if (shouldScroll) {
        const target = cimCards[activeIdx];
        const left = target.offsetLeft - cimTrack.offsetLeft;
        cimTrack.scrollTo({ left, behavior: reducedM ? 'instant' : 'smooth' });
      }
    }

    cimCards.forEach((card, idx) => {
      const frame = card.querySelector('.im-cim-frame');
      const v = card.querySelector('video');
      const bigPlay = card.querySelector('.im-cim-bigplay');
      const tBtn = card.querySelector('.im-cim-toggle');
      const mBtn = card.querySelector('.im-cim-mute');
      const fBtn = card.querySelector('.im-cim-full');
      const seekEl = card.querySelector('.im-cim-seek');
      const errBox = card.querySelector('.im-cim-err');
      const retryBtn = card.querySelector('.im-cim-retry');
      if (!frame || !v) return;

      v.addEventListener('play', () => syncCimCard(card, v));
      v.addEventListener('pause', () => syncCimCard(card, v));
      v.addEventListener('volumechange', () => syncCimCard(card, v));
      v.addEventListener('timeupdate', () => syncCimCard(card, v));
      v.addEventListener('loadedmetadata', () => { if (errBox) errBox.hidden = true; syncCimCard(card, v); });
      v.addEventListener('error', () => { if (errBox) errBox.hidden = false; });

      const togglePlay = () => {
        if (idx !== activeIdx) {
          activateSlide(idx, true, true);
        } else if (v.paused || v.ended) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      };

      frame.addEventListener('click', e => {
        if (e.target.closest('.im-cim-ctrls') || e.target.closest('.im-cim-err') || e.target.closest('.im-cim-bigplay')) return;
        togglePlay();
      });
      bigPlay?.addEventListener('click', e => { e.stopPropagation(); activateSlide(idx, true, true); });
      tBtn?.addEventListener('click', e => { e.stopPropagation(); togglePlay(); });
      mBtn?.addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; syncCimCard(card, v); });
      seekEl?.addEventListener('click', e => e.stopPropagation());
      seekEl?.addEventListener('input', e => {
        e.stopPropagation();
        if (Number.isFinite(v.duration) && v.duration > 0) {
          v.currentTime = (parseFloat(seekEl.value) / 100) * v.duration;
        }
      });
      fBtn?.addEventListener('click', e => {
        e.stopPropagation();
        if (document.fullscreenElement === frame || document.fullscreenElement === v) {
          document.exitFullscreen?.();
        } else if (frame.requestFullscreen) {
          frame.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
        } else {
          v.webkitEnterFullscreen?.();
        }
      });
      retryBtn?.addEventListener('click', e => {
        e.stopPropagation();
        if (errBox) errBox.hidden = true;
        v.load();
        activateSlide(idx, true, false);
      });

      syncCimCard(card, v);
    });

    cimPrev?.addEventListener('click', () => activateSlide(activeIdx - 1, true, true));
    cimNext?.addEventListener('click', () => activateSlide(activeIdx + 1, true, true));
    cimDots.forEach((d, i) => d.addEventListener('click', () => activateSlide(i, true, true)));
    cimTrack.addEventListener('keydown', e => {
      if (e.target === cimTrack && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        e.preventDefault();
        activateSlide(activeIdx + (e.key === 'ArrowRight' ? 1 : -1), true, true);
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        sectionVisible = entry.isIntersecting;
        if (!sectionVisible) {
          cimVideos.forEach(v => { if (!v.paused) try { v.pause(); } catch (_) {} });
        } else if (!reducedM && !document.hidden) {
          activateSlide(activeIdx, true, false);
        }
      }, { threshold: 0.15 }).observe(cimSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cimVideos.forEach(v => { if (!v.paused) try { v.pause(); } catch (_) {} });
      } else if (sectionVisible && !reducedM) {
        activateSlide(activeIdx, true, false);
      }
    });
  }

  // 8. Scroll Reveal
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.im-reveal')];
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }
})();
