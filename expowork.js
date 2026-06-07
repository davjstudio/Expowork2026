/* ══════════════════════════════════════════
   EXPOWORK 2026-I · JS
══════════════════════════════════════════ */

// ── CURSOR ──
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});
(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

function addCursorEffect(el) {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    ring.style.transform   = 'translate(-50%,-50%) scale(1.5)';
    ring.style.opacity = '0.2';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    ring.style.transform   = 'translate(-50%,-50%) scale(1)';
    ring.style.opacity = '0.45';
  });
}

// ── SELECTOR DE CARRERA ──
const selector  = document.getElementById('selector');
const mainPage  = document.getElementById('mainPage');
const heroEm    = document.getElementById('heroEm');
const heroBadge = document.getElementById('heroBadge');
const heroSub   = document.getElementById('heroSub');
const switchBtn = document.getElementById('switchBtn');

const content = {
  sistemas: {
    badge: '💻 Ingeniería de Sistemas',
    em:    'Ingeniería de Sistemas',
    sub:   'EXPOWORK 2026-I es el espacio académico donde los mejores proyectos de especialidad de la UCV Campus Los Olivos se presentan ante jurados del sector.',
    theme: null,
  },
  ciber: {
    badge: '🛡️ Ingeniería de Ciberseguridad',
    em:    'Ciberseguridad',
    sub:   'Proyectos de seguridad, criptografía, hardening y análisis forense de la UCV Campus Los Olivos compiten ante jurados especializados del sector.',
    theme: 'ciber',
  }
};

function enterCarrera(type) {
  const c = content[type];
  // Aplicar tema
  if (c.theme) document.body.setAttribute('data-theme', c.theme);
  else document.body.removeAttribute('data-theme');

  // Actualizar hero
  heroEm.textContent    = c.em;
  heroBadge.textContent = c.badge;
  heroSub.textContent   = c.sub;

  // Ocultar selector, mostrar página
  selector.classList.add('hidden');
  mainPage.style.display = 'block';

  // Arrancar observers de scroll
  setTimeout(initScrollBehavior, 100);
  window.scrollTo(0,0);
}

document.getElementById('btnSistemas').addEventListener('click', () => enterCarrera('sistemas'));
document.getElementById('btnCiber').addEventListener('click',    () => enterCarrera('ciber'));

// Botón cambiar carrera (nav desktop + FAB mobile)
function volverSelector() {
  mainPage.style.display = 'none';
  selector.classList.remove('hidden');
  window.scrollTo(0,0);
}
switchBtn.addEventListener('click', volverSelector);
document.getElementById('fabSwitch').addEventListener('click', volverSelector);

// ── SCROLL PROGRESS ──
const scrollBar = document.getElementById('scrollBar');
function updateScrollBar() {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scrollBar.style.width = Math.min(pct, 100) + '%';
}

// ── NAV SHRINK ──
const navbar = document.getElementById('navbar');
function updateNav() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}

// ── REVEAL ON SCROLL ──
let revealObserver;
function initScrollBehavior() {
  window.addEventListener('scroll', updateScrollBar);
  window.addEventListener('scroll', updateNav);
  window.addEventListener('scroll', parallaxHero);

  // Cursor effects en interactivos
  document.querySelectorAll('a, button, .card-item, .cat-row, .crit-row, .tl-item, .base-item, .sel-half').forEach(addCursorEffect);

  // Reveal observer
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Counter
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter-val').forEach(el => counterObs.observe(el));

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', ev => {
      ev.preventDefault();
      const t = document.querySelector(link.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Stagger en grids
  document.querySelectorAll('.cards-stack .card-item, .cats-list .cat-row, .crit-list .crit-row, .tl-wrap .tl-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 70}ms`;
  });
}

// ── COUNTER ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = target / (1200 / 16);
  const t = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(t); }
    el.textContent = Math.floor(current);
  }, 16);
}

// ── PARALLAX ──
function parallaxHero() {
  const y = window.scrollY;
  document.querySelectorAll('.hero-bg-circle').forEach((c, i) => {
    c.style.transform = `translateY(${y * (0.07 + i * 0.035)}px)`;
  });
}

// Cursor en selector (antes de entrar)
document.querySelectorAll('.sel-half').forEach(addCursorEffect);