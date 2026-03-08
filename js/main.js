/* ============================================================
   BEATBEAT — Main JavaScript
   ============================================================ */

'use strict';

/* ---- Navigation scroll & mobile toggle ---- */
const nav       = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    const [s1, s2, s3] = navToggle.querySelectorAll('span');
    if (isOpen) {
      s1.style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
      s2.style.cssText = 'opacity:0; transform:scaleX(0)';
      s3.style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
    } else {
      [s1, s2, s3].forEach(s => s.style.cssText = '');
    }
  });

  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
      navToggle.querySelectorAll('span').forEach(s => s.style.cssText = '');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---- Active nav link highlighting ---- */
(function () {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link:not(.nav__cta)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (!page && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ---- Scroll-triggered animations (Intersection Observer) ---- */
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    // Stagger siblings
    const parent   = entry.target.parentElement;
    const siblings = parent ? Array.from(parent.querySelectorAll('[data-animate]')) : [];
    const idx      = siblings.indexOf(entry.target);
    entry.target.style.transitionDelay = `${Math.min(idx * 0.08, 0.4)}s`;
    entry.target.classList.add('visible');
    animObserver.unobserve(entry.target);
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-animate]').forEach(el => animObserver.observe(el));

/* ---- Animated stat counters ---- */
function animateCounter(el) {
  const raw     = el.dataset.target;
  const isFloat = raw.includes('.');
  const target  = parseFloat(raw);
  const suffix  = el.dataset.suffix || '';
  const prefix  = el.dataset.prefix || '';
  const duration = 1800;
  const steps    = 60;
  const increment = target / steps;
  let current = 0;
  let step    = 0;

  const timer = setInterval(() => {
    step++;
    current = Math.min(increment * step, target);
    el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.round(current)) + suffix;
    if (step >= steps) clearInterval(timer);
  }, duration / steps);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter(entry.target);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* ---- Smooth anchor scrolling ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id     = anchor.getAttribute('href');
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Contact form handler ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn     = contactForm.querySelector('button[type="submit"]');
    const origTxt = btn.innerHTML;

    btn.innerHTML  = '✓ Nachricht gesendet!';
    btn.disabled   = true;
    btn.style.background = 'linear-gradient(135deg,#10B981,#059669)';

    setTimeout(() => {
      btn.innerHTML = origTxt;
      btn.disabled  = false;
      btn.style.background = '';
      contactForm.reset();
    }, 3500);
  });
}

/* ---- Newsletter notify form ---- */
const notifyForm = document.getElementById('notifyForm');
if (notifyForm) {
  notifyForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn     = notifyForm.querySelector('button[type="submit"]');
    const origTxt = btn.innerHTML;
    btn.innerHTML  = '✓ Eingetragen!';
    btn.disabled   = true;
    btn.style.background = 'linear-gradient(135deg,#10B981,#059669)';
    setTimeout(() => {
      btn.innerHTML = origTxt;
      btn.disabled  = false;
      btn.style.background = '';
      notifyForm.reset();
    }, 3000);
  });
}

/* ---- FAQ accordion ---- */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item    = btn.closest('.faq-item');
    const isOpen  = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));

    // Open clicked (toggle)
    if (!isOpen) item.classList.add('open');
  });
});

/* ---- Parallax orbs (subtle) ---- */
const orbs = document.querySelectorAll('.orb');
if (orbs.length && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 0.4;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });
}
