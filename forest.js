// Fixed seeds keep the terrain and individual fireflies stable between frames.
(() => {
  const ctx = document.querySelector('.forest-art').getContext('2d');
  if (!ctx) return;
  const canvas = ctx.canvas;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 7);
  glow.addColorStop(0, '#ffec6ac0');
  glow.addColorStop(.4, '#ffcb384d');
  glow.addColorStop(1, '#ffd52d00');
  let ratio = 1;
  function paintForest(time) {
    let seed = 73;
    function random(limit) {
      seed = (seed * 16807) % 2147483647;
      return Math.floor(seed / 2147483647 * limit);
    }
    function block(x, y, width, height, color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), width, height);
    }
    const sky = ctx.createLinearGradient(0, 0, 0, 78);
    sky.addColorStop(0, '#555195');
    sky.addColorStop(.48, '#ff8b65');
    sky.addColorStop(1, '#ffdf82');
    block(0, 0, 400, 85, sky);
    for (let y = -23; y <= 23; y++) {
      const radius = Math.round(Math.sqrt(529 - y * y) * ratio);
      if (y < 4 || y % 5) block(197 - radius, 36 + y, radius * 2, 1, '#ffea9b');
    }
    for (const [x, y] of [[85, 17], [131, 34], [237, 22], [308, 11]]) {
      block(x, y, 39, 2, '#ffbc89');
      block(x + 8, y - 3, 13, 3, '#ffbc89');
    }
    for (let x = 0; x < 400; x += 3) {
      const valley = 19 - Math.abs(x - 200) / 10;
      const far = 32 + valley + 9 * Math.sin(x / 16) + 3 * Math.cos(x / 5);
      const near = 49 + valley + 6 * Math.sin(x / 12);
      block(x, far, 3, 50, '#975078');
      block(x, near, 3, 46, '#43476b');
    }

    const pine = ['#0a2431', '#10403e', '#186044', '#529441'];
    function tree(x, base, height, colors = pine) {
      const unit = Math.max(1, Math.round(height / 26));
      const wind = Math.sin(time * 1.8 - x / 43) + .35 * Math.sin(time * 3.1 + base);
      block(x - unit, base - height * .6, unit * 2, Math.ceil(height * .6), colors[0]);
      for (let tier = 3; tier >= 0; tier--) {
        const start = base - height + tier * height * .16;
        for (let row = 0; row < 6; row++) {
          const r = Math.round(height * (.018 + row * (.021 + tier * .007)));
          const y = start + row * height * .06;
          const h = Math.ceil(height * .06);
          // Bend the upper branches while the base of each trunk stays fixed.
          const left = x - r + wind * (base - y) ** 2 / height * .065;
          block(left, y, r * 2 + 1, h, colors[0]);
          if (row < 5) {
            block(left, y, r + 1, h, colors[1]);
            block(left, y, Math.ceil(r / 2), h, colors[2]);
            if (row < 3) block(left, y, unit, h, colors[3]);
          }
        }
      }
    }
    block(0, 77, 400, 183, '#153e39');
    for (let x = 0; x < 410; x += 5) {
      tree(x, 80, 12 + random(16) + Math.abs(200 - x) / 8,
        ['#1e3849', '#254959', '#376368', '#648575']);
    }
    for (let x = 0; x < 420; x += 13) tree(x, 89, 21 + random(24) + Math.abs(200 - x) / 7);

    // Meadow, stream and a plank crossing under the lower trail.
    const channel = y => Math.round(239 + 30 * Math.sin((y - 86) / 27));
    for (let y = 86; y < 260; y += 2) {
      const edge = Math.round(16 + 9 * Math.sin(y / 14));
      block(edge, y, 400 - edge * 2, 2, '#24583e');
      for (let i = 0; i < 11; i++) {
        block(random(400), y, 3 + random(13), 2, ['#205039', '#306643', '#20503d'][i % 3]);
      }
      const stream = channel(y);
      const radius = Math.round((y - 80) / 11);
      block(stream - radius - 3, y, radius * 2 + 6, 2, '#133b37');
      block(stream - radius, y, radius * 2, 2, '#227789');
      block(stream - radius, y, 2, 2, '#50bdb1');
    }
    // Follow the curve of the water and paint the bridge over the current.
    for (let i = 0; i < 30; i++) {
      const y = 90 + Math.floor((i * 17 + time * (12 + i % 5 * 2)) % 170);
      const width = Math.round((y - 80) / 11);
      const x = channel(y) + Math.sin(i * 31 + y / 22) * width * .55;
      const length = Math.max(1, Math.round(width * .6));
      block(x - length / 2, y, length, 1, i % 3 ? '#6ccfbd' : '#b7f4da');
      if (width > 5) block(x - 1, y + 2, 3, 1, '#44adbc');
    }
    for (let x = 207; x < 248; x += 5) {
      block(x, 171, 4, 24, '#854328');
      block(x, 171, 2, 24, '#e58b43');
    }
    for (const [x, y] of [[108, 153], [143, 151], [295, 163], [72, 250], [182, 246], [348, 255]]) {
      tree(x - 12, y, 29);
      tree(x, y, 42);
      tree(x + 10, y + 2, 23);
    }
    for (let y = 68; y < 310; y += 26) {
      tree(5 + random(10), y, 61 + random(36));
      tree(385 + random(12), y, 62 + random(34));
    }
    for (let x = 0; x < 420; x += 13) {
      if (x < 30 || x > 370 || (x > 88 && x < 186) || (x > 284 && x < 315)) {
        tree(x, 272, 28 + random(20));
      }
    }
    for (const [x, y] of [[39, 163], [166, 154], [276, 142], [110, 224], [309, 237], [80, 97]]) {
      for (const offset of [0, 8]) {
        block(x + offset, y, 2, 4, '#ffdfa5');
        block(x + offset - 2, y - 2, 6, 3, '#ff642d');
        block(x + offset, y - 3, 2, 2, '#ffcc6f');
      }
    }
    for (let i = 0; i < 40; i++) {
      const phase = time * (1.6 + i % 7 * .16) + i * 2.4;
      const x = random(400) + 5 * Math.sin(phase * .47);
      const y = 58 + random(198) + 3 * Math.cos(phase * .69);
      const brightness = .5 + .5 * Math.sin(phase);
      ctx.save();
      ctx.translate(Math.round(x), Math.round(y));
      ctx.globalAlpha = brightness;
      block(-7, -7, 14, 14, glow);
      ctx.globalAlpha = .25 + brightness * .75;
      block(-1, -1, 2, 2, '#ffef83');
      ctx.restore();
    }
  }
  let visible = !('IntersectionObserver' in window);
  let timer;
  function refresh() {
    clearInterval(timer);
    ratio = (canvas.clientHeight / canvas.height) / (canvas.clientWidth / canvas.width) || 1;
    paintForest(0);
    if (!motion.matches && visible && !document.hidden) {
      timer = setInterval(() => paintForest(performance.now() / 1000), 80);
    }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    }).observe(canvas);
  }
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(canvas);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  refresh();
})();
