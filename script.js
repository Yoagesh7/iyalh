const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
menu?.addEventListener('click', () => {
  nav.classList.toggle('is-open');
  const open = nav.classList.contains('is-open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) {
    nav.style.cssText = 'display:flex;position:absolute;top:72px;left:0;right:0;background:#ff6508;color:#17110d;border-bottom:1px solid rgba(23,17,13,.2);padding:22px;flex-direction:column;align-items:flex-start;gap:20px;';
  } else {
    nav.removeAttribute('style');
  }
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  nav.removeAttribute('style');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Open menu');
}));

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
