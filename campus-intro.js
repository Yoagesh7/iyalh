(() => {
  const intro = document.querySelector('.game-intro');
  // Links to registration and specific campus sections should open directly.
  if (location.hash || !intro.showModal) return;
  const ctx = intro.querySelector('canvas').getContext('2d');
  if (!ctx) return;
  const ink = '#180f1c';
  const shadow = '#422439';
  const rust = '#985034';
  const amber = '#ff9847';
  const ivory = '#ffdfaa';
  const beige = '#d19d72';
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  function panel(x, y, w, h, color, light, dark) {
    rect(x + 2, y, w - 4, h, ink);
    rect(x, y + 2, w, h - 4, ink);
    rect(x + 2, y + 2, w - 4, h - 4, dark);
    rect(x + 2, y + 2, w - 7, h - 7, light);
    rect(x + 4, y + 4, w - 9, h - 9, color);
  }

  // A sunset through the dorm window.
  rect(0, 0, 480, 300, ink);
  rect(0, 0, 480, 190, '#45283b');
  for (let x = 0; x < 480; x += 18) rect(x, 0, 1, 190, '#382033');
  panel(-12, -18, 193, 169, '#352440', rust, shadow);
  const sunset = ctx.createLinearGradient(0, 0, 0, 118);
  sunset.addColorStop(0, '#392649');
  sunset.addColorStop(.56, '#cb4e37');
  sunset.addColorStop(1, '#ffac49');
  rect(0, 0, 170, 141, sunset);
  for (let y = -21; y <= 21; y++) {
    const r = Math.round(Math.sqrt(441 - y * y));
    if (y < 0 || y % 4) rect(53 - r, 75 + y, r * 2, 1, '#ffda80');
  }
  for (let i = 0; i < 12; i++) {
    const top = 87 + (i * 19) % 33;
    rect(i * 14, top, 15, 141 - top, '#301c32');
    for (let j = 0; j < 3; j++) rect(i * 14 + 3, top + 5 + j * 6, 3, 2, amber);
  }
  rect(81, 0, 6, 141, ink);
  rect(0, 42, 164, 5, ink);
  rect(0, 144, 169, 6, ink);
  rect(0, 144, 169, 1, amber);
  // Shelves, books and a small trailing plant.
  for (const y of [68, 130]) {
    rect(343, y, 137, 9, ink);
    rect(343, y, 137, 2, rust);
    for (let i = 0; i < 9; i++) {
      const height = 24 + (i * 17 + y) % 24;
      const x = 356 + i * 9;
      rect(x, y - height, 8, height, [rust, '#856049', '#312135', '#a4472e'][i % 4]);
      rect(x, y - height + 5, 8, 2, '#dc9061');
      rect(x, y - 6, 8, 1, ink);
    }
  }
  rect(440, 49, 28, 19, '#b35335');
  rect(437, 46, 34, 6, amber);
  for (let i = 0; i < 19; i++) {
    const x = 446 + Math.round(17 * Math.sin(i));
    const y = i < 9 ? 20 + i * 2 : 42 + (i - 9) * 7;
    rect(x, y, 12, 7, '#233331');
    rect(x + 2, y, 8, 3, '#738447');
  }

  // Wood grain and the desk's front edge.
  rect(0, 183, 480, 97, '#8c422d');
  for (let y = 184; y < 277; y += 13) {
    rect(0, y, 480, 2, '#592532');
    rect(0, y + 2, 480, 1, '#c56836');
    for (let i = 0; i < 8; i++) rect((y * 31 + i * 67) % 480, y + 5 + i % 6, 26, 1, rust);
  }
  rect(0, 278, 480, 3, '#e7833c');
  rect(0, 281, 480, 9, '#522433');
  rect(104, 196, 265, 23, '#582532');
  // Computer base, disk drive, stepped CRT enclosure and bevel.
  panel(139, 182, 202, 34, beige, ivory, rust);
  rect(256, 201, 68, 7, ink);
  rect(262, 202, 48, 1, rust);
  for (let x = 150; x < 205; x += 5) rect(x, 199, 2, 9, shadow);
  panel(133, 26, 214, 171, beige, ivory, rust);
  panel(142, 35, 196, 146, shadow, rust, ivory);
  rect(149, 42, 182, 135, ink);
  rect(145, 184, 22, 5, shadow);
  rect(147, 185, 4, 3, amber);
  rect(314, 181, 9, 7, ink);
  for (let x = 276; x < 305; x += 4) rect(x, 183, 2, 6, rust);
  // Mechanical keyboard with a contrasting return key.
  panel(139, 224, 202, 43, beige, ivory, rust);
  rect(145, 230, 188, 29, ink);
  for (let row = 0; row < 4; row++) {
    for (let key = 0; key < 17; key++) {
      const x = 146 + key * 11;
      const y = 231 + row * 7;
      rect(x, y, 10, 6, rust);
      rect(x, y, 9, 4, key === 16 || !row && !key ? amber : ivory);
    }
  }
  rect(189, 252, 78, 5, beige);
  rect(189, 252, 78, 2, ivory);
  rect(367, 204, 3, 26, ink);
  rect(341, 202, 29, 3, ink);
  panel(354, 226, 29, 33, beige, ivory, rust);
  rect(367, 229, 2, 10, shadow);
  rect(357, 239, 21, 2, shadow);
  // Coffee mug and stacked notebooks.
  rect(45, 214, 85, 9, ink);
  panel(52, 192, 77, 15, ivory, amber, rust);
  panel(44, 204, 84, 14, beige, rust, shadow);
  panel(63, 157, 40, 37, '#d85823', amber, rust);
  rect(67, 159, 30, 4, ink);
  rect(101, 165, 12, 4, amber);
  rect(109, 169, 4, 11, rust);
  rect(101, 180, 11, 4, rust);
  rect(75, 170, 3, 3, ink);
  rect(87, 170, 3, 3, ink);
  rect(79, 177, 7, 2, ink);

  const [start, map] = intro.querySelectorAll('.game-options button');
  const enter = () => {
    intro.close();
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('.campus-hero h1')?.focus({ preventScroll: true });
  };
  start.addEventListener('click', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !intro.animate) {
      enter();
      return;
    }
    start.disabled = map.disabled = true;
    const room = intro.querySelector('.game-room');
    const screen = intro.querySelector('.crt').getBoundingClientRect();
    const scale = Math.max(innerWidth / screen.width, innerHeight / screen.height) * 1.06;
    const offset = innerHeight / 2 - (screen.top + screen.height / 2);
    room.style.transformOrigin = '50% 36.5%';
    room.animate([
      { transform: 'translateY(0) scale(1)' },
      { transform: `translateY(${offset}px) scale(${scale})` }
    ], { duration: 800, easing: 'cubic-bezier(.55,0,.22,1)', fill: 'forwards' });
    const fade = intro.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: 430, duration: 370, fill: 'forwards'
    });
    fade.onfinish = () => {
      if (intro.open) enter();
    };
  });
  intro.querySelector('.skip-intro').addEventListener('click', enter);
  map.addEventListener('click', () => {
    intro.close();
    location.hash = 'roadmap';
    document.querySelector('#roadmap .stop[aria-pressed="true"]')?.focus({ preventScroll: true });
  });
  intro.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      (document.activeElement === start ? map : start).focus();
    }
  });
  intro.showModal();
})();
