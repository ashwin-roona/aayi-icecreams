/* ===== MILJO MAIN JS ===== */
if (typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

AOS.init({ duration:700, easing:'ease-out-cubic', once:true, offset:60 });

/* ---- Preloader ---- */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  gsap.to(pre, {
    opacity:0, duration:0.8, delay:1.4, ease:'power2.inOut',
    onComplete: () => { pre.style.display = 'none'; initHeroSlider(); }
  });
});

/* ---- Hero Slider ---- */
function initHeroSlider() {
  const section = document.querySelector('.hero-section');
  if (!section) return;

  const slides = section.querySelectorAll('.hero-slide');
  const bgs    = section.querySelectorAll('.hero-bg');
  const dots   = section.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  const COLORS   = ['#3A045B', '#1E3A1A', '#3D1A0A'];
  const INTERVAL = 4000;
  const LEAVE_MS = 450;
  const CHAR_MS  = 52;
  const WORD_GAP = 110;
  let   current  = 0;
  let   busy     = false;
  let   timer    = null;

  /* Garnish GSAP config: entry offsets (ex,ey,er), float-bob (fy,fr,fd), entry delay (ed) */
  const GCFG = [
    { ex:-80, ey:-60, er:-20, fy:-14, fr: 5, fd:3.0, ed:0.10 },
    { ex: 80, ey:-60, er: 20, fy: 12, fr:-4, fd:3.5, ed:0.20 },
    { ex:-70, ey: 70, er: 15, fy:-10, fr: 6, fd:4.0, ed:0.30 },
    { ex: 70, ey: 70, er:-15, fy: 14, fr:-5, fd:2.8, ed:0.15 },
    { ex:-60, ey: 20, er: 12, fy:-12, fr: 4, fd:3.2, ed:0.25 },
  ];

  /* Fly garnishes in from their corner offsets, then start float-bob after entry */
  function enterGarnishes(slide) {
    slide.querySelectorAll('.garnish').forEach((g, i) => {
      const c = GCFG[i] || GCFG[0];
      gsap.killTweensOf(g);
      gsap.set(g, { opacity:0, x:c.ex, y:c.ey, rotation:c.er });
      gsap.to(g, {
        opacity:1, x:0, y:0, rotation:0,
        duration:0.6, ease:'power2.out', delay:c.ed,
        onComplete() {
          gsap.to(g, { y:c.fy, rotation:c.fr, duration:c.fd, ease:'sine.inOut', repeat:-1, yoyo:true });
        }
      });
    });
  }

  /* Kill float tween, fade out cleanly — no transform snap */
  function leaveGarnishes(slide) {
    slide.querySelectorAll('.garnish').forEach(g => {
      gsap.killTweensOf(g);
      gsap.to(g, { opacity:0, duration:0.25, ease:'power1.in', overwrite:true });
    });
  }

  /* Cache text in data-text, clear DOM so nothing shows before typing */
  slides.forEach(slide => {
    slide.querySelectorAll('.sh-w1, .sh-w2').forEach(word => {
      word.dataset.text = word.textContent.trim();
      word.textContent  = '';
    });
  });

  /* Build .hero-char spans with staggered animation-delay */
  function typeWords(slide) {
    slide.querySelectorAll('.sh-w1, .sh-w2').forEach((word, wIdx) => {
      const text = word.dataset.text || '';
      word.innerHTML       = '';
      word.style.opacity   = '1';
      word.style.transform = 'none';
      const baseDelay = 180 + wIdx * (text.length * CHAR_MS + WORD_GAP);
      [...text].forEach((ch, cIdx) => {
        const span = document.createElement('span');
        span.className   = 'hero-char';
        span.textContent = ch === ' ' ? ' ' : ch;
        span.style.animationDelay = (baseDelay + cIdx * CHAR_MS) + 'ms';
        word.appendChild(span);
      });
    });
  }

  /* Wipe typed chars and inline overrides before a slide leaves */
  function resetWords(slide) {
    slide.querySelectorAll('.sh-w1, .sh-w2').forEach(word => {
      word.innerHTML       = '';
      word.style.opacity   = '';
      word.style.transform = '';
    });
  }

  function setTheme(idx) { section.style.setProperty('--current-color', COLORS[idx]); }
  function updateDots(idx) { dots.forEach((d, i) => d.classList.toggle('is-active', i === idx)); }

  function goTo(next) {
    if (busy || next === current) return;
    busy = true;
    const prev = current;
    current = next;

    leaveGarnishes(slides[prev]);
    resetWords(slides[prev]);
    slides[prev].classList.add('is-leaving');

    bgs[prev].classList.remove('is-bg-active');
    bgs[next].classList.add('is-bg-active');
    updateDots(next);
    setTheme(next);

    setTimeout(() => {
      slides[prev].classList.remove('is-active', 'is-leaving');
      slides[next].classList.add('is-active');
      typeWords(slides[next]);
      enterGarnishes(slides[next]);
      busy = false;
    }, LEAVE_MS);
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo((current + 1) % slides.length), INTERVAL);
  }

  /* Dot + thumbnail clicks */
  section.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => {
      clearInterval(timer);
      goTo(parseInt(el.dataset.goto, 10));
      startAuto();
    });
  });

  /* Boot first slide */
  slides[0].classList.add('is-active');
  bgs[0].classList.add('is-bg-active');
  updateDots(0);
  setTheme(0);
  typeWords(slides[0]);
  enterGarnishes(slides[0]);
  startAuto();
}

/* ---- Navbar scroll ---- */
window.addEventListener('scroll', () => {
  document.getElementById('mainNav')?.classList.toggle('scrolled', window.scrollY > 40);
});

/* ---- Search overlay ---- */
function openSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  overlay.classList.add('open');
  setTimeout(() => document.getElementById('searchInput')?.focus(), 200);
}
function closeSearch() {
  document.getElementById('searchOverlay')?.classList.remove('open');
}
document.getElementById('searchToggle')?.addEventListener('click', openSearch);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

/* ---- Render grids ---- */
function renderProductsIfNeeded() {
  if (document.getElementById('featuredGrid')) renderFeatured();
  if (document.getElementById('bestsellerGrid')) renderBestsellers();
}

/* ---- Counter animation ---- */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = target >= 1000 ? (target/1000).toFixed(0)+'K+' : target+'+'; clearInterval(timer); }
      else { el.textContent = Math.floor(start) >= 1000 ? (Math.floor(start)/1000).toFixed(1)+'K+' : Math.floor(start)+'+'; }
    }, 16);
  });
}

/* Observe stat sections */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); statObserver.disconnect(); } });
}, { threshold:0.5 });
document.querySelectorAll('.stats-section,.dcf-num').forEach(el => statObserver.observe(el));

/* ---- Magnetic buttons ---- */
function initMagneticButtons() {
  document.querySelectorAll('.slide-cta,.btn-order,.btn-primary-miljo').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.25;
      gsap.to(btn, { x, y, duration:0.3, ease:'power2.out' });
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { x:0, y:0, duration:0.5, ease:'elastic.out(1,0.3)' }));
  });
}

/* ---- 3D card tilt ---- */
function initCardTilt() {
  document.querySelectorAll('.product-card,.cat-card,.testi-card,.store-card,.combo-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
      const y = -((e.clientY - r.top) / r.height - 0.5) * 14;
      gsap.to(card, { rotateX:y, rotateY:x, transformPerspective:600, duration:0.3, ease:'power2.out' });
    });
    card.addEventListener('mouseleave', () => gsap.to(card, { rotateX:0, rotateY:0, duration:0.5, ease:'elastic.out(1,0.3)' }));
  });
}

/* ---- Hero particles ---- */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    const colors = ['#6B0AC9','#E040FB','#FF9800','#00BFA5','#F5A623'];
    p.style.cssText = `
      position:absolute;
      width:${Math.random()*5+3}px;height:${Math.random()*5+3}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:50%;
      left:${Math.random()*100}%;top:${Math.random()*100}%;
      opacity:${Math.random()*0.4+0.15};
    `;
    container.appendChild(p);
    gsap.to(p, {
      y:(Math.random()-0.5)*180, x:(Math.random()-0.5)*80,
      opacity:0, duration:Math.random()*4+3,
      repeat:-1, yoyo:true, ease:'sine.inOut', delay:Math.random()*3
    });
  }
}

/* ---- Cursor glow ---- */
function initCursorGlow() {
  const glow = document.createElement('div');
  glow.id = 'cursorGlow';
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

/* ---- Newsletter submit ---- */
function subscribeNewsletter(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  if (btn) { btn.textContent = 'Subscribed! 🎉'; btn.disabled = true; setTimeout(() => { btn.textContent = 'Subscribe'; btn.disabled = false; e.target.reset(); }, 3000); }
  showToast('You\'re subscribed! Check your email 🎁');
}

/* ---- Scroll helpers ---- */
function scrollToProducts() {
  const el = document.getElementById('products') || document.getElementById('featured');
  el?.scrollIntoView({ behavior:'smooth' });
}
function scrollToCategories() {
  document.getElementById('categories')?.scrollIntoView({ behavior:'smooth' });
}

/* ---- GSAP scroll animations ---- */
function initScrollAnims() {
  if (typeof ScrollTrigger === 'undefined') return;
  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.from(el, {
      scrollTrigger:{ trigger:el, start:'top 88%' },
      opacity:0, y:35, duration:0.8, ease:'power3.out'
    });
  });
}

/* ---- Page hero animation ---- */
function animatePageHero() {
  if (!document.querySelector('.page-hero')) return;
  gsap.from('.page-hero-title', { opacity:0, y:40, duration:0.9, ease:'back.out(1.5)', delay:0.3 });
  gsap.from('.page-hero-content p', { opacity:0, y:20, duration:0.7, ease:'power2.out', delay:0.5 });
  gsap.from('.breadcrumb-miljo', { opacity:0, x:-20, duration:0.6, ease:'power2.out', delay:0.2 });
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderProductsIfNeeded();
  if (!document.getElementById('preloader')) initHeroSlider();
  initCursorGlow();
  animatePageHero();
  initScrollAnims();
  setTimeout(() => { initMagneticButtons(); initCardTilt(); }, 600);
});
