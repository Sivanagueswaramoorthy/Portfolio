(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     0. Lucide Icons SVG Renderer (Zero External Network Dependency)
     ------------------------------------------------------------------------ */
  const LUCIDE_PATHS = {
    terminal:
      '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    'file-down':
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'map-pin':
      '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    github:
      '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin:
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    'code-2': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    layers:
      '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    'folder-git-2':
      '<path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><path d="M18 19c-2.8 0-5-2.2-5-5v8"/><circle cx="20" cy="19" r="2"/>',
    'graduation-cap':
      '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    award:
      '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    'shield-check':
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    smartphone:
      '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    server:
      '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
    database:
      '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    wrench:
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    activity:
      '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  };

  document.querySelectorAll('[data-lucide]').forEach((el) => {
    const name = el.getAttribute('data-lucide');
    const inner = name ? LUCIDE_PATHS[name] : null;
    if (!inner) return;
    el.innerHTML =
      '<svg class="lucide lucide-' +
      name +
      '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner +
      '</svg>';
  });

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Light / Night Theme Toggle Bar
     ------------------------------------------------------------------------ */
  const rootEl = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-theme-choice]');

  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'night';
    rootEl.setAttribute('data-theme', normalized);
    themeButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-theme-choice') === normalized;
      btn.setAttribute('aria-pressed', String(isSelected));
    });
    try {
      localStorage.setItem('portfolio-theme', normalized);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  applyTheme(rootEl.getAttribute('data-theme') || 'night');

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.getAttribute('data-theme-choice');
      if (choice) {
        applyTheme(choice);
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const currentlyOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Progress Bar, Back-to-Top & Active Section Scroll-Spy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = document.querySelectorAll('main section[id], footer[id]');

  let scrollTicking = false;

  function updateScrollUI() {
    scrollTicking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = pct.toFixed(2) + '%';
    }
    if (backToTop) {
      backToTop.hidden = scrollTop < 360;
    }

    let currentId = 'about';
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute('data-nav') === currentId;
      link.classList.toggle('is-active', matches);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ------------------------------------------------------------------------
     4. Scroll Reveal & Metric Count-Up Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const counterEls = document.querySelectorAll('[data-count]');

  function formatMetricValue(val, decimals, useComma, suffix) {
    let text = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
    if (useComma) {
      const parts = text.split('.');
      parts[0] = Number(parts[0]).toLocaleString('en-US');
      text = parts.join('.');
    }
    return text + (suffix || '');
  }

  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseFloat(el.getAttribute('data-count') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const useComma = el.getAttribute('data-comma') === 'true';

    if (prefersReducedMotion || target === 0) {
      el.textContent = formatMetricValue(target, decimals, useComma, suffix);
      return;
    }

    const duration = 950;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatMetricValue(target * eased, decimals, useComma, suffix);
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = formatMetricValue(target, decimals, useComma, suffix);
      }
    }

    window.requestAnimationFrame(frame);
  }

  if (typeof IntersectionObserver === 'function' && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    counterEls.forEach((el) => animateCounter(el));
  }

  /* ------------------------------------------------------------------------
     5. Interactive Role Explorers (GeoHub & CarePulse)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.role-explorer').forEach((explorer) => {
    const tabs = Array.from(explorer.querySelectorAll('.role-tab'));
    const panels = Array.from(explorer.querySelectorAll('.role-panel'));

    function activateTab(tab) {
      const targetId = tab.getAttribute('data-target');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.hidden = !match;
        panel.classList.toggle('is-active', match);
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Interactive Skill Category Filters
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-pill');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      skillCards.forEach((card) => {
        const matches = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.hidden = !matches;
        if (matches) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Clipboard Copy & Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('.copy-trigger').forEach((trigger) => {
    trigger.addEventListener('click', async () => {
      const text = trigger.getAttribute('data-copy');
      const label = trigger.getAttribute('data-label') || 'Value';
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        showToast(label + ' copied: ' + text);
      } catch {
        showToast(label + ': ' + text);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Letter-Wise Linear Tech Stack Animation (One by One, Per-Tech Color)
     ------------------------------------------------------------------------ */
  const typewriterEl = document.getElementById('tech-typewriter');
  const eyebrowEl = typewriterEl ? typewriterEl.closest('.hero-eyebrow') : null;
  const techItems = [
    { key: 'react', label: 'React' },
    { key: 'typescript', label: 'TypeScript' },
    { key: 'python', label: 'Python' },
    { key: 'fastapi', label: 'FastAPI' },
    { key: 'kotlin', label: 'Kotlin & Jetpack Compose' },
  ];

  if (typewriterEl) {
    if (prefersReducedMotion) {
      typewriterEl.textContent = techItems.map((t) => t.label).join(' • ');
    } else {
      let itemIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const TYPE_MS = 75;
      const DELETE_MS = 40;
      const HOLD_MS = 1350;
      const GAP_MS = 260;

      function stepTypewriter() {
        const currentItem = techItems[itemIndex];
        const currentWord = currentItem.label;

        if (!deleting) {
          if (charIndex === 0) {
            typewriterEl.textContent = '';
            if (eyebrowEl) {
              eyebrowEl.setAttribute('data-tech', currentItem.key);
            }
          }
          const span = document.createElement('span');
          span.className = 'type-char';
          span.textContent = currentWord[charIndex] === ' ' ? '\u00A0' : currentWord[charIndex];
          typewriterEl.appendChild(span);
          charIndex += 1;

          if (charIndex >= currentWord.length) {
            deleting = true;
            window.setTimeout(stepTypewriter, HOLD_MS);
            return;
          }
          window.setTimeout(stepTypewriter, TYPE_MS);
        } else {
          if (typewriterEl.lastChild) {
            typewriterEl.removeChild(typewriterEl.lastChild);
          }
          charIndex -= 1;

          if (charIndex <= 0) {
            deleting = false;
            itemIndex = (itemIndex + 1) % techItems.length;
            window.setTimeout(stepTypewriter, GAP_MS);
            return;
          }
          window.setTimeout(stepTypewriter, DELETE_MS);
        }
      }

      charIndex = 0;
      stepTypewriter();
    }
  }

  /* ------------------------------------------------------------------------
     9. Project Summary Cards -> Full Details Modal
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalScrollArea = projectModal ? projectModal.querySelector('.modal-scroll-area') : null;
  const modalSwitchBtns = document.querySelectorAll('[data-modal-switch]');
  const modalDetails = document.querySelectorAll('.modal-project-detail');
  let lastFocusedTrigger = null;

  function showProjectInModal(projectId) {
    modalSwitchBtns.forEach((btn) => {
      const active = btn.getAttribute('data-modal-switch') === projectId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    modalDetails.forEach((panel) => {
      panel.hidden = panel.id !== 'modal-detail-' + projectId;
    });

    if (modalScrollArea) {
      modalScrollArea.scrollTop = 0;
    }
  }

  function openProjectModal(projectId, triggerEl) {
    if (!projectModal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    showProjectInModal(projectId);
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-project-open]').forEach((card) => {
    const projectId = card.getAttribute('data-project-open');
    card.addEventListener('click', () => {
      if (projectId) openProjectModal(projectId, card);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (projectId) openProjectModal(projectId, card);
      }
    });
  });

  modalSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetProject = btn.getAttribute('data-modal-switch');
      if (targetProject) showProjectInModal(targetProject);
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && !projectModal.hidden) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     10. Quick Message Composer -> Pre-filled Mailto + Toast
     ------------------------------------------------------------------------ */
  const quickMsgForm = document.getElementById('quick-message-form');
  const quickMsgInput = document.getElementById('quick-msg-input');

  if (quickMsgForm && quickMsgInput) {
    quickMsgForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = quickMsgInput.value.trim();
      if (!message) {
        showToast('Please enter a short message first.');
        quickMsgInput.focus();
        return;
      }
      const mailtoUrl =
        'mailto:sivanagu7771@gmail.com?subject=' +
        encodeURIComponent('Portfolio Inquiry') +
        '&body=' +
        encodeURIComponent(message);
      showToast('Opening your email draft...');
      window.location.href = mailtoUrl;
    });
  }
})();
