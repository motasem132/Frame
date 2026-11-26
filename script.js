/* ═══════════════════════════════════════════════════════════
   FRAME — script.js
   All interactive functionality, config, and animations
   ═══════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────
   CONFIG — edit everything here
────────────────────────────────────── */
const CONFIG = {
  appName:   'Frame',
  slogan:    'Focus on what matters',
  version:   'v1.0',

  platforms: [
    {
      name: 'Windows',
      icon: `<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.401H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>`,
      href: '#download-windows',
      primary: true
    },
    {
      name: 'macOS',
      icon: `<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 1.01-2.85-.9.04-2 .6-2.65 1.36-.58.67-.99 1.74-.95 2.78 1.01.08 1.97-.54 2.59-1.29z"/></svg>`,
      href: '#download-macos',
      primary: false
    },
    {
      name: 'Linux',
      icon: `<svg width="30" height="30" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M220.8 123.3c1 .5 1.8 1.7 3 1.7 1.1 0 2.8-.4 2.9-1.5.2-1.4-1.9-2.3-3.2-2.9-1.7-.7-3.9-1-5.5-.1-.4.2-.8.7-.6 1.1.3 1.3 2.3 1.1 3.4 1.7zm-21.9 1.7c1.2 0 2-1.2 3-1.7 1.1-.6 3.1-.4 3.5-1.6.2-.4-.2-.9-.6-1.1-1.6-.9-3.8-.6-5.5.1-1.3.6-3.4 1.5-3.2 2.9.1 1 1.8 1.5 2.8 1.4zM420 403.8c-3.6-4-5.3-11.6-7.2-19.7-1.8-8.1-3.9-16.8-10.5-22.4-1.3-1.1-2.6-2.1-4-2.9-1.3-.8-2.7-1.5-4.1-2 9.2-27.3 5.6-54.5-3.7-79.1-11.4-30.1-31.3-56.4-46.5-74.4-17.1-21.5-33.7-41.9-33.4-72C311.1 85.4 315.7.1 234.8 0 132.4-.2 158 103.4 156.9 135.2c-1.7 23.4-6.4 41.8-22.5 64.7-18.9 22.5-45.5 58.8-58.1 96.7-6 17.9-8.8 36.1-6.2 53.3-6.5 5.8-11.4 14.7-16.6 20.2-4.2 4.3-10.3 5.9-17 8.3s-14 6-18.5 14.5c-2.1 3.9-2.8 8.1-2.8 12.4 0 3.9.6 7.9 1.2 11.8 1.2 8.1 2.5 15.7.8 20.8-5.2 14.4-5.9 24.4-2.2 31.7 3.8 7.3 11.4 10.5 20.1 12.3 17.3 3.6 40.8 2.7 59.3 12.5 19.8 10.4 39.9 14.1 55.9 10.4 11.6-2.6 21.1-9.6 25.9-20.2 12.5-.1 26.3-5.4 48.3-6.6 14.9-1.2 33.6 5.3 55.1 4.1.6 2.3 1.4 4.6 2.5 6.7v.1c8.3 16.7 23.8 24.3 40.3 23 16.6-1.3 34.1-11 48.3-27.9 13.6-16.4 36-23.2 50.9-32.2 7.4-4.5 13.4-10.1 13.9-18.3.4-8.2-4.4-17.3-15.5-29.7zM223.7 87.3c9.8-22.2 34.2-21.8 44-.4 6.5 14.2 3.6 30.9-4.3 40.4-1.6-.8-5.9-2.6-12.6-4.9 1.1-1.2 3.1-2.7 3.9-4.6 4.8-11.8-.2-27-9.1-27.3-7.3-.5-13.9 10.8-11.8 23-4.1-2-9.4-3.5-13-4.4-1-6.9-.3-14.6 2.9-21.8zM183 75.8c10.1 0 20.8 14.2 19.1 33.5-3.5 1-7.1 2.5-10.2 4.6 1.2-8.9-3.3-20.1-9.6-19.6-8.4.7-9.8 21.2-1.8 28.1 1 .8 1.9-.2-5.9 5.5-15.6-14.6-10.5-52.1 8.4-52.1zm-13.6 60.7c6.2-4.6 13.6-10 14.1-10.5 4.7-4.4 13.5-14.2 27.9-14.2 7.1 0 15.6 2.3 25.9 8.9 6.3 4.1 11.3 4.4 22.6 9.3 8.4 3.5 13.7 9.7 10.5 18.2-2.6 7.1-11 14.4-22.7 18.1-11.1 3.6-19.8 16-38.2 14.9-3.9-.2-7-1-9.6-2.1-8-3.5-12.2-10.4-20-15-8.6-4.8-13.2-10.4-14.7-15.3-1.4-4.9 0-9 4.2-12.3zm3.3 334c-2.7 35.1-43.9 34.4-75.3 18-29.9-15.8-68.6-6.5-76.5-21.9-2.4-4.7-2.4-12.7 2.6-26.4v-.2c2.4-7.6.6-16-.6-23.9-1.2-7.8-1.8-15 .9-20 3.5-6.7 8.5-9.1 14.8-11.3 10.3-3.7 11.8-3.4 19.6-9.9 5.5-5.7 9.5-12.9 14.3-18 5.1-5.5 10-8.1 17.7-6.9 8.1 1.2 15.1 6.8 21.9 16l19.6 35.6c9.5 19.9 43.1 48.4 41 68.9zm-1.4-25.9c-4.1-6.6-9.6-13.6-14.4-19.6 7.1 0 14.2-2.2 16.7-8.9 2.3-6.2 0-14.9-7.4-24.9-13.5-18.2-38.3-32.5-38.3-32.5-13.5-8.4-21.1-18.7-24.6-29.9s-3-23.3-.3-35.2c5.2-22.9 18.6-45.2 27.2-59.2 2.3-1.7.8 3.2-8.7 20.8-8.5 16.1-24.4 53.3-2.6 82.4.6-20.7 5.5-41.8 13.8-61.5 12-27.4 37.3-74.9 39.3-112.7 1.1.8 4.6 3.2 6.2 4.1 4.6 2.7 8.1 6.7 12.6 10.3 12.4 10 28.5 9.2 42.4 1.2 6.2-3.5 11.2-7.5 15.9-9 9.9-3.1 17.8-8.6 22.3-15 7.7 30.4 25.7 74.3 37.2 95.7 6.1 11.4 18.3 35.5 23.6 64.6 3.3-.1 7 .4 10.9 1.4 13.8-35.7-11.7-74.2-23.3-84.9-4.7-4.6-4.9-6.6-2.6-6.5 12.6 11.2 29.2 33.7 35.2 59 2.8 11.6 3.3 23.7.4 35.7 16.4 6.8 35.9 17.9 30.7 34.8-2.2-.1-3.2 0-4.2 0 3.2-10.1-3.9-17.6-22.8-26.1-19.6-8.6-36-8.6-38.3 12.5-12.1 4.2-18.3 14.7-21.4 27.3-2.8 11.2-3.6 24.7-4.4 39.9-.5 7.7-3.6 18-6.8 29-32.1 22.9-76.7 32.9-114.3 7.2zm257.4-11.5c-.9 16.8-41.2 19.9-63.2 46.5-13.2 15.7-29.4 24.4-43.6 25.5s-26.5-4.8-33.7-19.3c-4.7-11.1-2.4-23.1 1.1-36.3 3.7-14.2 9.2-28.8 9.9-40.6.8-15.2 1.7-28.5 4.2-38.7 2.6-10.3 6.6-17.2 13.7-21.1.3-.2.7-.3 1-.5.8 13.2 7.3 26.6 18.8 29.5 12.6 3.3 30.7-7.5 38.4-16.3 9-.3 15.7-.9 22.6 5.1 9.9 8.5 7.1 30.3 17.1 41.6 10.6 11.6 14 19.5 13.7 24.6zM173.3 148.7c2 1.9 4.7 4.5 8 7.1 6.6 5.2 15.8 10.6 27.3 10.6 11.6 0 22.5-5.9 31.8-10.8 4.9-2.6 10.9-7 14.8-10.4s5.9-6.3 3.1-6.6-2.6 2.6-6 5.1c-4.4 3.2-9.7 7.4-13.9 9.8-7.4 4.2-19.5 10.2-29.9 10.2s-18.7-4.8-24.9-9.7c-3.1-2.5-5.7-5-7.7-6.9-1.5-1.4-1.9-4.6-4.3-4.9-1.4-.1-1.8 3.7 1.7 6.5z"/></svg>`,
      href: '#download-linux',
      primary: false
    },
  ],

  faq: [
    {
      q: 'Does it work with YouTube content?',
      a: 'Frame surfaces publicly available video content. It is designed to let you search and watch without the distracting interface — no account required.'
    },
    {
      q: 'Is my data collected?',
      a: 'Yes, Frame collects limited usage and search data to help users reach the right result faster and to improve the search engine over time. This is not used to build a personalized recommendation system, a behavioral profile, or an ad-targeting model. The goal is to improve relevance and reduce the time needed to find what the user is looking for — not to trap them in a smart recommendation loop.'
    },
    {
      q: 'Which platforms are supported?',
      a: 'Frame is a desktop application available for Windows, macOS, and Linux. All downloads are on this page.'
    },
    {
      q: 'Why no comments, recommendations, or Shorts?',
      a: 'These features are intentionally absent. They are the primary tools platforms use to maximize time-on-site — not to help you. Frame is built around a single question: did you find what you came for?'
    },
  ],

  demoData: {
    'Focus': [
      { title: 'How to Build Deep Focus — Cal Newport', channel: 'Cal Newport', date: '2024/03/12', duration: '18:42' },
      { title: 'The Science of Focus and Deep Work',  channel: 'Huberman Lab', date: '2023/11/08', duration: '1:12:05' },
      { title: 'Building a Distraction-Free Workspace', channel: 'Thomas Frank', date: '2024/01/20', duration: '12:30' },
    ],
    'Deep Work': [
      { title: 'Deep Work: Rules for Focused Success', channel: 'Cal Newport', date: '2024/02/14', duration: '22:15' },
      { title: 'How I Do Deep Work Every Day',         channel: 'Ali Abdaal',  date: '2023/10/30', duration: '15:48' },
      { title: 'The Deep Work Method (Full Guide)',    channel: 'Mike & Matty', date: '2024/03/05', duration: '34:22' },
    ],
    'motivation': [
      { title: "David Goggins — Can't Hurt Me Summary", channel: 'Productivity Game', date: '2024/01/10', duration: '10:22' },
      { title: 'Why You Lack Motivation (and How to Fix It)', channel: 'Rian Doris', date: '2023/12/18', duration: '19:07' },
      { title: 'The Psychology of Self-Motivation',  channel: 'Scott Geller', date: '2022/08/04', duration: '14:55' },
    ],
  },
};

/* ──────────────────────────────────────
   OS DETECTION
────────────────────────────────────── */
function detectOS() {
  // 1. URL test parameter (e.g. ?os=linux or ?os=macos)
  const urlParams = new URLSearchParams(window.location.search);
  const testOS = urlParams.get('os');
  if (testOS) {
    if (/mac/i.test(testOS)) return 'macOS';
    if (/linux/i.test(testOS)) return 'Linux';
    if (/win/i.test(testOS)) return 'Windows';
  }

  // 2. Modern User-Agent Client Hints
  const platformHint = (navigator.userAgentData && navigator.userAgentData.platform)
    ? navigator.userAgentData.platform.toLowerCase()
    : '';
  if (platformHint.includes('mac')) return 'macOS';
  if (platformHint.includes('linux')) return 'Linux';
  if (platformHint.includes('win')) return 'Windows';

  // 3. navigator.platform fallback
  const platform = (navigator.platform || '').toLowerCase();
  if (platform.includes('mac')) return 'macOS';
  if (platform.includes('linux') && !platform.includes('android')) return 'Linux';
  if (platform.includes('win')) return 'Windows';

  // 4. navigator.userAgent fallback
  const ua = (navigator.userAgent || '').toLowerCase();
  if (ua.includes('macintosh') || (ua.includes('mac os') && !ua.includes('iphone') && !ua.includes('ipad'))) return 'macOS';
  if (ua.includes('linux') && !ua.includes('android')) return 'Linux';

  return 'Windows';
}

function applyOSDownloadButtons() {
  const os = detectOS();
  const platform = CONFIG.platforms.find(p => p.name.toLowerCase() === os.toLowerCase()) || CONFIG.platforms[0];

  const heroLabel = document.getElementById('heroDownloadLabel');
  const heroBtn   = document.getElementById('heroDownloadBtn');
  const navBtn    = document.getElementById('navDownloadBtn');
  const heroMeta  = document.getElementById('heroPlatforms');
  const heroVer   = document.getElementById('heroVersion');

  if (heroLabel) heroLabel.textContent = `Download for ${platform.name}`;
  if (heroBtn) {
    heroBtn.href = '#download';
    heroBtn.setAttribute('aria-label', `Download Frame for ${platform.name}`);
  }
  if (navBtn) {
    navBtn.href = '#download';
    navBtn.setAttribute('aria-label', `Download Frame for ${platform.name}`);
  }
  if (heroMeta) heroMeta.textContent = CONFIG.platforms.map(p => p.name).join(', ');
  if (heroVer)  heroVer.textContent  = CONFIG.version;
}

/* ──────────────────────────────────────
   BUILD PLATFORM CARDS
────────────────────────────────────── */
function buildPlatformCards() {
  const wrap = document.getElementById('platformCards');
  if (!wrap) return;
  const currentOS = detectOS();

  wrap.innerHTML = '';
  CONFIG.platforms.forEach(p => {
    const isDetected = p.name.toLowerCase() === currentOS.toLowerCase();
    const a = document.createElement('a');
    a.href = p.href;
    a.id = `download-${p.name.toLowerCase()}`;
    a.className = `platform-card${isDetected ? ' is-detected' : ''}`;
    a.setAttribute('aria-label', `Download Frame for ${p.name}`);
    a.innerHTML = `
      ${isDetected ? '<span class="platform-badge">Your OS</span>' : ''}
      <div class="platform-icon" aria-hidden="true">${p.icon}</div>
      <div class="platform-name">${p.name}</div>
      <div class="platform-dl-label">↓ Download</div>
    `;
    wrap.appendChild(a);
  });
}

/* ──────────────────────────────────────
   BUILD FAQ
────────────────────────────────────── */
function buildFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;
  CONFIG.faq.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'faq-item';
    div.innerHTML = `
      <button class="faq-question" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}">
        <span>${item.q}</span>
        <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="faq-answer" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
        <div class="faq-answer-inner">${item.a}</div>
      </div>
    `;
    list.appendChild(div);

    const btn = div.querySelector('.faq-question');
    const ans = div.querySelector('.faq-answer');
    const inner = div.querySelector('.faq-answer-inner');

    btn.addEventListener('click', () => {
      const isOpen = div.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        el.querySelector('.faq-answer').style.maxHeight = '0';
      });
      if (!isOpen) {
        div.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        ans.style.maxHeight = inner.scrollHeight + 'px';
      }
    });
  });
}

/* ──────────────────────────────────────
   NAVBAR SCROLL BEHAVIOUR
────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Hamburger
  const burger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ──────────────────────────────────────
   SCROLL-REVEAL (IntersectionObserver)
────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const revealElement = (el) => {
    if (el.classList.contains('visible')) return;
    const delay = parseInt(el.dataset.delay || '0', 10);
    if (delay > 0) {
      setTimeout(() => el.classList.add('visible'), delay);
    } else {
      el.classList.add('visible');
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        revealElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '50px 0px 50px 0px' });

  const checkInitial = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh * 0.95 && rect.bottom >= 0) {
        revealElement(el);
        try { observer.unobserve(el); } catch (e) {}
      } else {
        observer.observe(el);
      }
    });
  };

  checkInitial();
  window.addEventListener('load', checkInitial, { once: true });
}

/* ──────────────────────────────────────
   SIGNATURE MOMENT ANIMATION (Auto-Loop)
────────────────────────────────────── */
function initSignature() {
  const snapStage = document.getElementById('snapStage');
  const chaosFeed = document.getElementById('chaosFeed');
  const frameState = document.getElementById('frameState');
  if (!snapStage || !chaosFeed || !frameState) return;

  let loopTimeout = null;
  let isRunning = false;

  function toFrame() {
    if (!isRunning) return;
    chaosFeed.classList.add('hidden');
    loopTimeout = setTimeout(() => {
      if (!isRunning) return;
      frameState.classList.add('visible');
      // Keep clean Frame state visible for 3.5 seconds
      loopTimeout = setTimeout(toChaos, 3500);
    }, 450);
  }

  function toChaos() {
    if (!isRunning) return;
    frameState.classList.remove('visible');
    loopTimeout = setTimeout(() => {
      if (!isRunning) return;
      chaosFeed.classList.remove('hidden');
      // Keep chaos visible for 4.5 seconds so user can read everything
      loopTimeout = setTimeout(toFrame, 4500);
    }, 450);
  }

  function startLoop() {
    if (isRunning) return;
    isRunning = true;
    // Initial pause (4s) so user has plenty of time to view the chaos feed
    loopTimeout = setTimeout(toFrame, 4000);
  }

  function stopLoop() {
    isRunning = false;
    if (loopTimeout) {
      clearTimeout(loopTimeout);
      loopTimeout = null;
    }
  }

  // Animate only when section is in view
  const snapObs = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting) {
      startLoop();
    } else {
      stopLoop();
    }
  }, { threshold: 0.35 });

  snapObs.observe(snapStage);
}

/* ──────────────────────────────────────
   LIVE DEMO (Pagination)
────────────────────────────────────── */
let typingTimer = null;

function typeInto(input, text, cb) {
  clearTimeout(typingTimer);
  input.value = '';
  let i = 0;
  function typeChar() {
    if (i < text.length) {
      input.value += text[i++];
      typingTimer = setTimeout(typeChar, 60);
    } else {
      if (cb) cb();
    }
  }
  typeChar();
}

function renderDemoResults(query, page) {
  const resultsEl = document.getElementById('demoResults');
  const paginationEl = document.getElementById('demoPagination');
  if (!resultsEl || !paginationEl) return;

  const normalised = Object.keys(CONFIG.demoData).find(k => k.toLowerCase() === query.toLowerCase()) || Object.keys(CONFIG.demoData)[0];
  const cards = CONFIG.demoData[normalised] || CONFIG.demoData[Object.keys(CONFIG.demoData)[0]];
  const totalPages = 4;
  const currentPage = page || 1;

  // Results
  resultsEl.innerHTML = '';
  cards.forEach((card, i) => {
    const gradients = [
      'linear-gradient(135deg,#1a3a2a,#0d1f17)',
      'linear-gradient(135deg,#1a2a3a,#0d1520)',
      'linear-gradient(135deg,#2a1a3a,#170d1f)',
    ];
    const el = document.createElement('div');
    el.className = 'demo-result-card';
    el.style.animationDelay = `${i * 80}ms`;
    el.innerHTML = `
      <div class="demo-thumb" style="background:${gradients[i % gradients.length]}">
        <div class="demo-thumb-bar">${card.duration}</div>
      </div>
      <div class="demo-card-info">
        <div class="demo-title">${card.title}</div>
        <div class="demo-meta">${card.channel} &nbsp;&middot;&nbsp; ${card.date}</div>
      </div>
    `;
    resultsEl.appendChild(el);
  });

  // Pagination
  paginationEl.hidden = false;
  paginationEl.innerHTML = '';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'demo-pg-arrow';
  prevBtn.innerHTML = '‹';
  prevBtn.setAttribute('aria-label', 'Previous page');
  prevBtn.disabled = currentPage === 1;
  prevBtn.addEventListener('click', () => { if (currentPage > 1) renderDemoResults(query, currentPage - 1); });
  paginationEl.appendChild(prevBtn);

  for (let p = 1; p <= totalPages; p++) {
    const btn = document.createElement('button');
    btn.className = 'demo-pg-btn' + (p === currentPage ? ' active' : '');
    btn.textContent = p;
    btn.setAttribute('aria-label', `Page ${p}`);
    btn.setAttribute('aria-current', p === currentPage ? 'page' : 'false');
    btn.addEventListener('click', () => renderDemoResults(query, p));
    paginationEl.appendChild(btn);
  }

  const nextBtn = document.createElement('button');
  nextBtn.className = 'demo-pg-arrow';
  nextBtn.innerHTML = '›';
  nextBtn.setAttribute('aria-label', 'Next page');
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.addEventListener('click', () => { if (currentPage < totalPages) renderDemoResults(query, currentPage + 1); });
  paginationEl.appendChild(nextBtn);
}

function initDemo() {
  const input    = document.getElementById('demoInput');
  const searchBtn = document.getElementById('demoSearchBtn');
  const chips    = document.querySelectorAll('.demo-chip');
  if (!input) return;

  function doSearch() {
    const q = input.value.trim();
    if (!q) return;
    renderDemoResults(q, 1);
  }

  searchBtn && searchBtn.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query;
      typeInto(input, q, () => renderDemoResults(q, 1));
    });
  });
}


/* ──────────────────────────────────────
   SMOOTH SCROLL for anchor links
────────────────────────────────────── */
function smoothScrollTo(targetY, duration) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * ease);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');

      // Logo / scroll-to-top links
      if (href === '#') {
        e.preventDefault();
        smoothScrollTo(0, 800);
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        smoothScrollTo(top, 800);
      }
    });
  });
}

/* ──────────────────────────────────────
   INIT
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyOSDownloadButtons();
  buildPlatformCards();
  buildFAQ();
  initNavbar();
  initScrollReveal();
  initSignature();
  initDemo();
  initSmoothScroll();
});
