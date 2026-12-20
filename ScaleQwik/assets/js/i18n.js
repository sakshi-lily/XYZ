/* ScaleQwik — Vanilla JS Localization Engine (13 Languages + Arabic RTL) */
(() => {
  const STORAGE_KEY = 'sq-lang';
  const LANGS = window.SQ_I18N_LANGS || [{ code: 'en', name: 'English', native: 'English', dir: 'ltr' }];
  const ROWS = window.SQ_I18N_ROWS || {};
  const IDX = { hi: 0, es: 1, fr: 2, de: 3, pt: 4, ar: 5, zh: 6, ja: 7, ko: 8, ru: 9, it: 10, nl: 11 };

  const norm = s => (s || '').replace(/\s+/g, ' ').trim();

  // Build normalized lookup table per language code
  const LOOKUP = {};
  Object.keys(IDX).forEach(code => {
    const map = new Map();
    const i = IDX[code];
    for (const key in ROWS) {
      const val = ROWS[key]?.[i];
      if (val) map.set(norm(key), val);
    }
    LOOKUP[code] = map;
  });

  // Snapshot original English text nodes & attributes so switching back is exact
  const textOrig = new WeakMap();
  const attrOrig = new WeakMap();
  let originalTitle = document.title;

  function translateText(enRaw, lang) {
    if (lang === 'en') return enRaw;
    const map = LOOKUP[lang];
    if (!map) return enRaw;
    const trimmed = norm(enRaw);
    if (!trimmed) return enRaw;

    // Exact dictionary match
    if (map.has(trimmed)) {
      const lead = enRaw.match(/^\s*/)?.[0] || '';
      const trail = enRaw.match(/\s*$/)?.[0] || '';
      return lead + map.get(trimmed) + trail;
    }

    // Handle trailing arrows/punctuation variants cleanly
    const stripped = trimmed.replace(/\s*(→|↗|↓|↑)$/, '');
    if (stripped !== trimmed && map.has(stripped)) {
      const arrow = trimmed.slice(stripped.length);
      const lead = enRaw.match(/^\s*/)?.[0] || '';
      const trail = enRaw.match(/\s*$/)?.[0] || '';
      return lead + map.get(stripped) + arrow + trail;
    }
    return enRaw;
  }

  function walkAndTranslate(lang) {
    const skip = 'SCRIPT,STYLE,CODE,NOSCRIPT,SVG,TEXTAREA,.sq-lang,.sq-mob-lang';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.parentElement) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest(skip)) return NodeFilter.FILTER_REJECT;
        if (!norm(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = walker.nextNode())) {
      if (!textOrig.has(n)) textOrig.set(n, n.nodeValue);
      const base = textOrig.get(n);
      const next = translateText(base, lang);
      if (n.nodeValue !== next) n.nodeValue = next;
    }

    // Placeholders & aria-labels
    document.querySelectorAll('[placeholder]').forEach(el => {
      if (el.closest('.sq-lang,.sq-mob-lang')) return;
      if (!attrOrig.has(el)) attrOrig.set(el, {});
      const rec = attrOrig.get(el);
      if (!('placeholder' in rec)) rec.placeholder = el.getAttribute('placeholder');
      el.setAttribute('placeholder', translateText(rec.placeholder, lang));
    });

    // Page title: "Service Name | ScaleQwik"
    if (lang === 'en') {
      document.title = originalTitle;
    } else if (originalTitle.includes('|')) {
      const [left, right] = originalTitle.split('|').map(s => s.trim());
      document.title = `${translateText(left, lang)} | ${right}`;
    }
  }

  function getSavedLang() {
    try {
      const code = localStorage.getItem(STORAGE_KEY) || 'en';
      return LANGS.some(l => l.code === code) ? code : 'en';
    } catch {
      return 'en';
    }
  }

  function setSavedLang(code) {
    try { localStorage.setItem(STORAGE_KEY, code); } catch {}
  }

  let currentLang = getSavedLang();

  function buildDesktopSwitcher() {
    const actions = document.querySelector('.nav-actions');
    if (!actions || actions.querySelector('.sq-lang')) return null;

    const wrap = document.createElement('div');
    wrap.className = 'sq-lang';
    wrap.innerHTML = `
      <button class="sq-lang-btn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Select language">
        <svg class="sq-lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
        </svg>
        <span class="sq-lang-label" id="sq-lang-cur">English</span>
        <svg class="sq-lang-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
      </button>
      <div class="sq-lang-menu" role="listbox" aria-label="Languages">
        ${LANGS.map(l => `
          <button class="sq-lang-opt" type="button" role="option" data-lang="${l.code}" aria-selected="false">
            <span class="sq-lang-name"><span>${l.native}</span><small>${l.name}</small></span>
            <span class="sq-lang-check" aria-hidden="true">✓</span>
          </button>
        `).join('')}
      </div>`;

    const themeBtn = actions.querySelector('.theme-toggle');
    if (themeBtn) actions.insertBefore(wrap, themeBtn);
    else actions.prepend(wrap);

    const btn = wrap.querySelector('.sq-lang-btn');
    const menu = wrap.querySelector('.sq-lang-menu');
    const opts = [...wrap.querySelectorAll('.sq-lang-opt')];

    const close = () => {
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    };
    const open = () => {
      wrap.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      const active = menu.querySelector('.sq-lang-opt.is-selected') || opts[0];
      if (active) active.scrollIntoView({ block: 'nearest' });
    };

    btn.addEventListener('click', e => {
      e.stopPropagation();
      wrap.classList.contains('is-open') ? close() : open();
    });

    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
        (menu.querySelector('.sq-lang-opt.is-selected') || opts[0])?.focus();
      }
    });

    opts.forEach((opt, idx) => {
      opt.addEventListener('click', () => {
        applyLanguage(opt.dataset.lang);
        close();
        btn.focus();
      });
      opt.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); opts[(idx + 1) % opts.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(idx - 1 + opts.length) % opts.length].focus(); }
        else if (e.key === 'Escape') { e.preventDefault(); close(); btn.focus(); }
      });
    });

    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) close();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) close();
    });

    return wrap;
  }

  function buildMobileSwitcher() {
    const mobNav = document.querySelector('.sq-mob-nav');
    if (!mobNav || mobNav.querySelector('.sq-mob-lang')) return null;
    const box = document.createElement('div');
    box.className = 'sq-mob-lang';
    box.innerHTML = `
      <span class="sq-mob-link" style="padding:0;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--a);" data-i18n-lang-heading>Language</span>
      <div class="sq-mob-lang-grid" role="group" aria-label="Select language">
        ${LANGS.map(l => `
          <button class="sq-mob-lang-opt" type="button" data-lang="${l.code}" aria-pressed="false">
            <span>${l.native}</span>
            <span class="sq-lang-check" aria-hidden="true">✓</span>
          </button>
        `).join('')}
      </div>`;
    mobNav.appendChild(box);
    box.querySelectorAll('.sq-mob-lang-opt').forEach(opt => {
      opt.addEventListener('click', () => applyLanguage(opt.dataset.lang));
    });
    return box;
  }

  function syncButtons(code) {
    const meta = LANGS.find(l => l.code === code) || LANGS[0];
    const lbl = document.getElementById('sq-lang-cur');
    if (lbl) lbl.textContent = meta.native;

    document.querySelectorAll('.sq-lang-opt').forEach(opt => {
      const sel = opt.dataset.lang === code;
      opt.classList.toggle('is-selected', sel);
      opt.setAttribute('aria-selected', String(sel));
    });
    document.querySelectorAll('.sq-mob-lang-opt').forEach(opt => {
      const sel = opt.dataset.lang === code;
      opt.classList.toggle('is-selected', sel);
      opt.setAttribute('aria-pressed', String(sel));
    });
    const heading = document.querySelector('[data-i18n-lang-heading]');
    if (heading) heading.textContent = translateText('Language', code);
  }

  function applyLanguage(code) {
    const meta = LANGS.find(l => l.code === code) || LANGS[0];
    currentLang = meta.code;
    setSavedLang(currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = meta.dir;
    walkAndTranslate(currentLang);
    syncButtons(currentLang);
  }

  // Expose minimal API for debugging / extensions
  window.SQ_I18N = { apply: applyLanguage, get: () => currentLang, langs: LANGS };

  // Boot cleanly
  buildDesktopSwitcher();
  buildMobileSwitcher();
  applyLanguage(currentLang);
})();
