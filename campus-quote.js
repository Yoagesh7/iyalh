/* iyalh Campus — auto-rotating motivation quotes */
(function () {
  var root = document.querySelector('[data-quote-carousel]');
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll('[data-quote]'));
  var dots = Array.prototype.slice.call(root.querySelectorAll('[data-quote-to]'));
  if (slides.length < 2) return;

  var currentEl = root.querySelector('[data-quote-current]');
  var noteEl = root.querySelector('[data-quote-note]');
  var liveEl = root.querySelector('[data-quote-live]');
  var DELAY = 5200;
  var index = 0;
  var timer = null;
  var hovering = false;
  var focused = false;
  var inView = true;
  var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function render(announce) {
    slides.forEach(function (slide, i) {
      var on = i === index;
      slide.classList.toggle('is-active', on);
      if (on) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    dots.forEach(function (dot, i) {
      var on = i === index;
      dot.classList.toggle('is-active', on);
      if (on) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (currentEl) currentEl.textContent = pad(index + 1);
    if (noteEl) noteEl.textContent = pad(index + 1);
    if (announce && liveEl) {
      var text = (slides[index].innerText || slides[index].textContent).replace(/\s+/g, ' ').trim();
      liveEl.textContent = 'Motivation ' + (index + 1) + ' of ' + slides.length + ': ' + text;
    }
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (hovering || focused || !inView || document.hidden) return;
    if (motion && motion.matches) return;
    timer = setInterval(function () {
      index = (index + 1) % slides.length;
      render(false);
    }, DELAY);
  }

  function goTo(i, announce) {
    index = ((i % slides.length) + slides.length) % slides.length;
    render(announce);
    start();
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goTo(parseInt(dot.getAttribute('data-quote-to'), 10) || 0, true);
    });
  });

  root.addEventListener('mouseenter', function () {
    hovering = true;
    stop();
  });
  root.addEventListener('mouseleave', function () {
    hovering = false;
    start();
  });
  root.addEventListener('focusin', function () {
    focused = true;
    stop();
  });
  root.addEventListener('focusout', function (e) {
    if (!root.contains(e.relatedTarget)) {
      focused = false;
      start();
    }
  });

  document.addEventListener('visibilitychange', start);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        inView = entry.isIntersecting;
        start();
      });
    }, { threshold: 0.25 }).observe(root);
  }

  if (motion) {
    var onMotionChange = function () { start(); };
    if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
    else if (motion.addListener) motion.addListener(onMotionChange);
  }

  render(false);
  start();
})();
