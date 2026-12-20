/* ScaleQwik — Official YouTube Showcase Modal Player (@scaleqwikai-c3b) */
(() => {
  const modal = document.getElementById('sq-yt-modal');
  const frame = document.getElementById('sq-yt-iframe');
  const titleEl = document.getElementById('sq-yt-modal-title');
  const extLink = document.getElementById('sq-yt-modal-ext');
  const closeBtn = document.getElementById('sq-yt-close');
  const cards = [...document.querySelectorAll('.sq-yt-card[data-yt-id]')];

  if (!modal || !frame || !cards.length) return;

  let lastTrigger = null;

  function openPlayer(card) {
    const id = card.getAttribute('data-yt-id');
    const url = card.getAttribute('data-yt-url') || `https://www.youtube.com/shorts/${id}`;
    const label = card.getAttribute('data-yt-title') || 'ScaleQwik AI Short';
    if (!id) return;

    document.querySelectorAll('.reel-section video').forEach(v => { try { v.pause(); } catch (_) {} });
    lastTrigger = card;
    if (titleEl) titleEl.textContent = label;
    if (extLink) extLink.href = url;
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closePlayer() {
    modal.hidden = true;
    frame.src = '';
    document.body.style.overflow = '';
    lastTrigger?.focus?.();
    lastTrigger = null;
  }

  cards.forEach(card => {
    card.addEventListener('click', e => {
      e.preventDefault();
      openPlayer(card);
    });
  });

  closeBtn?.addEventListener('click', closePlayer);
  modal.addEventListener('click', e => {
    if (e.target === modal) closePlayer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closePlayer();
  });
})();
