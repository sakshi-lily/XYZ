/* ScaleQwik — PR Services Interactive Script */
(() => {
  // 1. Hero Video Controls (autoplay, muted, loop, click-to-toggle, seek, fullscreen)
  const video = document.getElementById('pr-hero-video');
  const shell = document.querySelector('.pr-video-shell');
  const playBtn = document.getElementById('pr-vid-play');
  const muteBtn = document.getElementById('pr-vid-mute');
  const timeEl = document.getElementById('pr-vid-time');
  const seekEl = document.getElementById('pr-vid-seek');
  const fullBtn = document.getElementById('pr-vid-full');
  const errBox = document.getElementById('pr-vid-error');
  const retryBtn = document.getElementById('pr-vid-retry');

  const ICO_PLAY = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5Z"/></svg>';
  const ICO_PAUSE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z"/></svg>';
  const ICO_MUTE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
  const ICO_UNMUTE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

  function fmt(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
  }

  if (video) {
    const sync = () => {
      if (playBtn) {
        const playing = !video.paused && !video.ended;
        playBtn.innerHTML = playing ? ICO_PAUSE : ICO_PLAY;
        playBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
      }
      if (muteBtn) {
        muteBtn.innerHTML = video.muted ? ICO_MUTE : ICO_UNMUTE;
        muteBtn.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
        muteBtn.setAttribute('aria-pressed', String(video.muted));
      }
      if (timeEl) timeEl.textContent = `${fmt(video.currentTime)} / ${fmt(video.duration)}`;
      if (seekEl && Number.isFinite(video.duration) && video.duration > 0) {
        seekEl.value = String((video.currentTime / video.duration) * 100);
      }
    };

    const toggle = () => {
      if (video.paused || video.ended) video.play().catch(() => {});
      else video.pause();
    };

    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('volumechange', sync);
    video.addEventListener('timeupdate', sync);
    video.addEventListener('loadedmetadata', () => { if (errBox) errBox.hidden = true; sync(); });
    video.addEventListener('error', () => { if (errBox) errBox.hidden = false; });

    shell?.addEventListener('click', e => {
      if (e.target.closest('.pr-vid-controls') || e.target.closest('.pr-vid-error')) return;
      toggle();
    });
    playBtn?.addEventListener('click', e => { e.stopPropagation(); toggle(); });
    muteBtn?.addEventListener('click', e => { e.stopPropagation(); video.muted = !video.muted; sync(); });
    seekEl?.addEventListener('click', e => e.stopPropagation());
    seekEl?.addEventListener('input', e => {
      e.stopPropagation();
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = (parseFloat(seekEl.value) / 100) * video.duration;
      }
    });
    fullBtn?.addEventListener('click', e => {
      e.stopPropagation();
      if (document.fullscreenElement === shell || document.fullscreenElement === video) {
        document.exitFullscreen?.();
      } else if (shell?.requestFullscreen) {
        shell.requestFullscreen().catch(() => video.webkitEnterFullscreen?.());
      } else {
        video.webkitEnterFullscreen?.();
      }
    });
    retryBtn?.addEventListener('click', e => {
      e.stopPropagation();
      if (errBox) errBox.hidden = true;
      video.load();
      video.play().catch(() => {});
    });

    video.muted = true;
    video.play().catch(() => {});
    sync();
  }

  // 2. Smooth Count-Up Animation for Benchmark Numbers
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = [...document.querySelectorAll('[data-pr-count]')];
  function runCount(el) {
    const target = Number(el.dataset.prCount);
    const suffix = el.dataset.prSuffix || '';
    if (!Number.isFinite(target) || reduced) { el.textContent = `${target}${suffix}`; return; }
    const dur = 2000, t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * ease)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && counters.length && !reduced) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(el => cio.observe(el));
  }

  // 3. Scroll Reveal Animations
  const reveals = [...document.querySelectorAll('.pr-reveal')];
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
