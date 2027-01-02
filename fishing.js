(() => {
  const canvas = document.querySelector('.campus-lake canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const ink = '#201318';
  const orange = '#ff791e';
  const cream = '#ffe9ba';
  const rust = '#af3c16';
  const light = '#ffb44e';
  const water = '#2f9fa7';
  const mint = '#83e4cf';

  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function line(x, y, endX, endY, width, color) {
    const steps = Math.ceil(Math.max(Math.abs(endX - x), Math.abs(endY - y)));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      box(x + t * (endX - x), y + t * (endY - y), width, width, color);
    }
  }
  function tile(x, y, w, h, color) {
    box(x + 2, y, w - 4, h, ink);
    box(x, y + 2, w, h - 4, ink);
    box(x + 2, y + 2, w - 4, h - 4, color);
  }

  function lake(t) {
    // Uneven shore edges leave the surrounding canvas transparent.
    for (let i = 0; i < 23; i++) {
      const edge = Math.round(92 * ((i - 11) / 12) ** 2);
      const x = 5 + edge + (i * 11) % 13;
      const right = 252 - edge - (i * 7) % 15;
      box(x, 91 + i * 2, right - x, 2, i < 9 ? '#185467' : '#123c50');
      for (let j = 0; j < 3; j++) {
        const wave = x + ((i * 43 + j * 71) % (right - x - 10));
        box(wave + Math.sin(t + i) * 3, 91 + i * 2, 5 + (i * j) % 12, 1, i % 4 ? water : mint);
      }
    }
    for (const [x, y] of [[35, 127], [222, 123], [194, 133], [151, 139], [181, 87]]) {
      box(x + 3 * Math.sin(t), y, 13, 1, water);
    }
    for (const x of [16, 22, 29, 226, 232, 237]) {
      const tip = 70 + x % 13;
      line(x, 101, x - 3, tip, 1, '#98ae55');
      box(x - 4, tip - 4, 3, 8, '#d57a35');
      line(x, 100, x + 5, 87, 2, '#558556');
    }
    // The little fish approaches the float, then darts away.
    const x = 178 + 21 * Math.cos(t);
    const y = 120 + 2 * Math.sin(t * 2);
    const side = Math.sin(t) > 0 ? 1 : -1;
    box(x - 5, y - 1, 11, 4, '#ef8138');
    box(x - 3, y - 2, 7, 1, light);
    box(x - side * 3, y, 1, 1, ink);
    box(x + side * 7 - 1, y - 2, 3, 6, orange);
  }

  function bridge() {
    for (const x of [33, 106]) {
      box(x, 97, 9, 22, '#542729');
      box(x + 1, 99, 3, 19, '#a1542d');
      box(x - 5, 118, 20, 1, mint);
      box(x + 1, 121, 11, 1, water);
    }
    line(40, 115, 59, 98, 4, '#67342c');
    line(104, 114, 87, 99, 4, '#67342c');
    box(9, 98, 118, 8, '#56272a');
    for (let x = 10; x < 125; x += 13) {
      box(x, 96, 12, 6, '#b65b31');
      box(x, 96, 12, 2, '#ffc064');
      box(x + 2, 99, 1, 1, ink);
    }
    for (const x of [14, 51, 114]) {
      box(x, 80, 6, 16, '#804027');
      box(x, 80, 6, 2, '#ffb25d');
    }
    for (let i = 0; i <= 37; i++) box(17 + i, 83 + 4 * Math.sin(i / 37 * Math.PI), 1, 2, '#e99952');
  }

  function tiger(t) {
    // Striped tail curls behind the hoodie.
    for (let i = 0; i < 32; i++) {
      const x = 65 - i;
      const y = 72 + 8 * Math.sin(i / 7) + Math.sin(t * 2) * i / 12;
      box(x, y, 6, 7, ink);
      box(x + 1, y + 1, 5, 5, i > 27 ? cream : i % 9 < 6 ? orange : '#743224');
    }
    for (const x of [61, 78]) {
      tile(x, 73, 15, 21, '#473039');
      tile(x - 1, 87, 21, 10, cream);
      box(x + 1, 88, 11, 5, orange);
      box(x + 1, 93, 17, 2, cream);
    }
    tile(58, 49, 36, 31, rust);
    box(64, 56, 28, 19, '#ff5c11');
    box(65, 74, 25, 2, light);
    tile(52, 48, 18, 15, '#e74711');
    box(62, 60, 2, 11, light);
    // Ears, orange face, cheek stripes and white muzzle.
    tile(52, 23, 45, 34, orange);
    tile(49, 19, 15, 16, orange);
    tile(84, 19, 14, 14, orange);
    box(53, 24, 7, 7, '#7f3328');
    box(88, 23, 6, 5, '#7f3328');
    box(60, 27, 33, 25, orange);
    box(54, 35, 10, 3, ink);
    box(54, 42, 7, 3, ink);
    box(62, 37, 4, 2, ink);
    box(77, 28, 3, 7, ink);
    box(83, 28, 2, 5, ink);
    tile(66, 43, 35, 15, cream);
    box(60, 46, 13, 6, cream);
    box(71, 42, 24, 5, orange);
    const blink = t % (2 * Math.PI) < .16;
    for (const x of [75, 91]) {
      box(x - 1, 36, 5, 2, cream);
      box(x, blink ? 42 : 39, 4, blink ? 1 : 6, ink);
      if (!blink) box(x + 1, 39, 1, 2, '#ffffff');
    }
    box(85, 45, 7, 3, ink);
    box(87, 48, 3, 2, ink);
    box(82, 50, 6, 2, ink);
    // Backwards cap.
    tile(54, 12, 39, 13, '#ff5913');
    box(60, 9, 26, 6, ink);
    box(63, 11, 21, 5, '#ff5913');
    box(71, 7, 6, 3, ink);
    box(61, 15, 6, 2, light);
    box(54, 22, 40, 4, ink);
    tile(39, 22, 24, 8, '#e74a14');
    box(76, 19, 12, 5, ink);
    box(79, 21, 6, 2, rust);
    tile(50, 21, 15, 14, orange);
    box(54, 25, 7, 6, '#6d3126');
    box(56, 27, 4, 3, light);
  }

  function rod(t) {
    const tug = Math.max(0, Math.cos(t * 2)) ** 12;
    const tip = 33 + 2 * Math.sin(t) + 5 * tug;
    const bob = 109 + 1.5 * Math.sin(3 * t) + 3 * tug;
    const floatX = 176 + 2 * Math.sin(t);
    for (let i = 0; i <= 80; i++) {
      const u = i / 80;
      const y = 70 * (1 - u) ** 2 + 2 * u * (1 - u) * 12 + tip * u ** 2;
      box(96 + i, y, 2, i < 28 ? 3 : 2, i % 21 < 3 ? orange : '#edc57d');
    }
    line(176, tip + 1, floatX, bob - 6, 1, '#e1e1c9');
    line(68, 63, 80, 70, 8, rust);
    line(79, 70, 97, 62, 8, orange);
    line(89, 76, 106, 58, 3, '#a66b45');
    tile(99, 67, 9, 9, '#e5c388');
    tile(92, 60, 12, 11, light);
    box(98, 63, 4, 2, rust);
    box(floatX - 2, bob - 6, 5, 4, '#ff5223');
    box(floatX - 2, bob - 2, 5, 3, cream);
    const radius = 6 + (t * 10) % 13;
    box(floatX - radius, bob + 1, 6, 1, mint);
    box(floatX + radius - 5, bob + 1, 6, 1, mint);
    box(floatX - 5, bob + 3, 11, 1, water);
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const intro = document.querySelector('.game-intro');
  let visible = false;
  let timer;
  function paint(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    lake(t);
    bridge();
    tiger(t);
    rod(t);
  }
  function refresh() {
    clearInterval(timer);
    paint(1);
    if (visible && !motion.matches && !document.hidden && !intro?.open) {
      timer = setInterval(() => paint(performance.now() / 950), 80);
    }
  }
  intro?.addEventListener('close', refresh);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  refresh();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
})();
