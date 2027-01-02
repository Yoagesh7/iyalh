const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
if (menu && nav) {
  // Earlier pages used two bars without a text label.
  let label = menu.querySelector('span');
  if (!label) {
    label = document.createElement('span');
    label.textContent = 'Menu';
    menu.replaceChildren(label, document.createElement('i'));
  }
  const compact = window.matchMedia('(max-width: 1100px)');
  const setOpen = open => {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close' : 'Menu';
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menu.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('is-open') && !event.target.closest('header.nav')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (nav.classList.contains('is-open') && !event.target.closest('header.nav')) setOpen(false);
  });
  compact.addEventListener('change', () => setOpen(false));
}

const revealItems = document.querySelectorAll('.statement, .model, .full-works, .journey, .manifesto, .contact, .about-page-story, .about-beliefs, .about-page-cta, .service-card, .work-grid article, .journey-steps article, .network-card, .belief-grid article');
revealItems.forEach(item => item.classList.add('reveal'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
  let progressFrame = 0;
  const updateScrollProgress = () => {
    if (progressFrame) return;
    progressFrame = requestAnimationFrame(() => {
      const page = document.documentElement;
      const range = page.scrollHeight - window.innerHeight;
      const amount = range > 0 ? window.scrollY / range : 0;
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
      progressFrame = 0;
    });
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress);
  updateScrollProgress();
}

// Saturn ring: slide the words along the top and bottom arcs of the ring.
const wordRings = [...document.querySelectorAll('.planet-ring text')].map(text => {
  const path = text.querySelector('textPath');
  const track = document.querySelector(path.getAttribute('href'));
  const length = track.getTotalLength();
  text.setAttribute('textLength', (length * 2).toFixed(1));
  return { path, length };
});
if (wordRings.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const started = performance.now();
  const driftWords = now => {
    const travelled = ((now - started) / 1000) * 40;
    wordRings.forEach(ring => ring.path.setAttribute('startOffset', (travelled % ring.length).toFixed(1)));
    requestAnimationFrame(driftWords);
  };
  requestAnimationFrame(driftWords);
}
