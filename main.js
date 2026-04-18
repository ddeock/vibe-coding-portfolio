/* ============================================================
   main.js – leFolio Portfolio Interactions
   ============================================================ */

// ── 1. Navbar scroll shadow ──────────────────────────────────
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  highlightActiveNav();
};
window.addEventListener('scroll', onScroll, { passive: true });

// ── 2. Mobile hamburger menu ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen.toString());
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when a nav link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// ── 3. Active nav link on scroll ────────────────────────────
const sections = document.querySelectorAll('section[id], main > section');
const navItems = document.querySelectorAll('.nav-link');

function highlightActiveNav() {
  const scrollY = window.scrollY + 100;
  let current = '';
  sections.forEach(sec => {
    if (sec.offsetTop <= scrollY) current = sec.id;
  });
  navItems.forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === current);
  });
}

// ── 4. Slide dot animation ───────────────────────────────────
const dots = document.querySelectorAll('.dot');
let activeDot = 0;

function rotateDots() {
  dots[activeDot].classList.remove('active');
  activeDot = (activeDot + 1) % dots.length;
  dots[activeDot].classList.add('active');
}
setInterval(rotateDots, 2200);

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    dots[activeDot].classList.remove('active');
    activeDot = i;
    dot.classList.add('active');
  });
});

// ── 5. Intersection Observer – reveal on scroll ──────────────
const revealEls = document.querySelectorAll(
  '.service-card, .project-card, .about-text, .hero-content, .hero-image-wrap, .contact-inner, .skill-card, .skills-text'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
  revealObserver.observe(el);
});

// ── 6. Contact form submit ───────────────────────────────────
const contactForm = document.getElementById('contact-form');
const submitBtn   = document.getElementById('submit-btn');

contactForm.addEventListener('submit', async e => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Simple validation
  if (!name || !email || !message) {
    showToast('⚠️ Please fill in all fields.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('⚠️ Please enter a valid email address.');
    return;
  }

  // Simulate sending
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled    = true;

  await new Promise(r => setTimeout(r, 1200));

  submitBtn.textContent = 'Send Message';
  submitBtn.disabled    = false;
  contactForm.reset();
  showToast('✅ Message sent! I\'ll get back to you soon.');
});

// ── 7. Toast helper ──────────────────────────────────────────
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3400);
}

// ── 8. Service card hover ripple ─────────────────────────────
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.setProperty('--ripple-scale', '1');
  });
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--ripple-scale', '0');
  });
});

// ── 9. Smooth cursor glow (desktop only) ─────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:9999;
    width:28px; height:28px; border-radius:50%;
    background:radial-gradient(circle, rgba(108,58,232,0.22) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:left 0.08s linear, top 0.08s linear, opacity 0.4s;
    opacity:0;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left    = e.clientX + 'px';
    glow.style.top     = e.clientY + 'px';
    glow.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
}

// ── 10. Page-load entry animation ────────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
