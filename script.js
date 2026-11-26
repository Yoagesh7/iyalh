document.addEventListener('DOMContentLoaded', () => {
  // 1. Copyright Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Mobile Navigation Drawer
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. The Management Blueprint Accordion Ledger
  const blueprintRows = document.querySelectorAll('[data-accordion]');
  blueprintRows.forEach((row) => {
    const head = row.querySelector('.blueprint-head');
    head.addEventListener('click', () => {
      const wasActive = row.classList.contains('active');
      blueprintRows.forEach((r) => r.classList.remove('active'));
      if (!wasActive) {
        row.classList.add('active');
      }
    });
  });

  // 5. The Tier Dial Switcher
  const dialBtns = document.querySelectorAll('[data-dial]');
  const stagePanels = {
    t1: document.getElementById('panel-t1'),
    t2: document.getElementById('panel-t2'),
    t3: document.getElementById('panel-t3'),
  };

  dialBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialTarget = btn.dataset.dial;
      dialBtns.forEach((b) => b.classList.toggle('active', b === btn));

      Object.keys(stagePanels).forEach((key) => {
        const panel = stagePanels[key];
        if (panel) {
          panel.classList.toggle('active', key === dialTarget);
        }
      });
    });
  });

  // 6. Tier Preset buttons linked to Contact Form
  const tierSelect = document.getElementById('sTier');
  document.querySelectorAll('.tier-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (tierSelect && btn.dataset.preset) {
        tierSelect.value = btn.dataset.preset;
      }
    });
  });

  // 7. Interactive Bottleneck Diagnostic
  const diagData = {
    devs: {
      pill: 'RESOLVING BOTTLENECK 01',
      title: 'Squad Gatekeeping & PRD Enactment',
      desc: 'We install a strict 7-day sprint protocol. Every task is documented in a Linear/Jira ticket with explicit acceptance criteria. We conduct daily asynchronous standups, unblock technical blockers, and gate every git pull request through code reviews.',
      ctaText: 'Fix Squad Deadlines & Code Reviews &rarr;',
      bottleneckInput: 'Freelance devs missing deadlines & inconsistent code quality',
    },
    mvp: {
      pill: 'RESOLVING BOTTLENECK 02',
      title: '14–21 Day High-Speed MVP Sprint',
      desc: 'We strip the bloat, lock down a core 5-feature release, design production Figma systems, and deploy clean full-stack code on modern cloud architecture. Ready for investor demos and pilot customer sign-ups in 3 weeks.',
      ctaText: 'Deploy Turnkey 3-Week MVP Sprint &rarr;',
      bottleneckInput: 'Need MVP or web app ready in 3 weeks for launch / investors',
    },
    burnout: {
      pill: 'RESOLVING BOTTLENECK 03',
      title: 'Fractional Head of Ops & Product Directing',
      desc: 'We step directly in as your operations layer. Founders stop acting as middle-managers between contractors and developers. You receive a weekly executive dashboard and approved sprint outputs every Friday.',
      ctaText: 'Hand Over Startup Operations Overhead &rarr;',
      bottleneckInput: 'Founder drowning in project management and contractor chasing',
    },
    scale: {
      pill: 'RESOLVING BOTTLENECK 04',
      title: 'Tier 2/3 Regional System Modernization',
      desc: 'We replace messy WhatsApp chats and spreadsheets with tailored customer order portals, CRM capture, automatic quote generation, and regional SEO authority so your business scales without chaos.',
      ctaText: 'Modernize Regional Tier 2/3 Operations &rarr;',
      bottleneckInput: 'Regional business needs order portals, CRM & automation',
    },
  };

  const diagOptions = document.querySelectorAll('.diag-option');
  const diagCard = document.getElementById('diagSolutionCard');
  const diagTitle = document.getElementById('diagTitle');
  const diagDesc = document.getElementById('diagDesc');
  const diagCta = document.getElementById('diagCta');
  const pBottleneck = document.getElementById('pBottleneck');

  diagOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.diag;
      const data = diagData[key];
      if (!data) return;

      diagOptions.forEach((b) => b.classList.toggle('active', b === btn));

      const pill = diagCard.querySelector('.diag-pill');
      if (pill) pill.textContent = data.pill;
      if (diagTitle) diagTitle.textContent = data.title;
      if (diagDesc) diagDesc.textContent = data.desc;
      if (diagCta) {
        diagCta.innerHTML = data.ctaText;
        diagCta.onclick = () => {
          if (pBottleneck) pBottleneck.value = data.bottleneckInput;
        };
      }
    });
  });

  // 8. Studio Intake Form Submit
  const form = document.getElementById('studioIntakeForm');
  const statusMsg = document.getElementById('formStatusMsg');
  if (form && statusMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusMsg.classList.add('visible');
      form.reset();
      setTimeout(() => {
        statusMsg.classList.remove('visible');
      }, 7000);
    });
  }

  // 9. Interactive Big Jelly Circle Headline Reveal Effect
  const revealWrap = document.getElementById('heroRevealWrap');
  const revealMask = document.getElementById('heroRevealMask');
  const jellyPath = document.getElementById('jellyPath');

  if (revealWrap && revealMask) {
    let mouseX = -500;
    let mouseY = -500;
    let targetX = -500;
    let targetY = -500;
    let cx = -500;
    let cy = -500;
    let prevCx = -500;
    let prevCy = -500;
    let currentR = 0;
    let targetR = 0;
    const maxRadius = 240; // BIG circle radius as requested

    // 8-point organic Jelly Blob simulation
    const numPoints = 8;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      points.push({
        angle: (i / numPoints) * Math.PI * 2,
        px: -500,
        py: -500,
        pvx: 0,
        pvy: 0,
      });
    }

    const getZoomFactor = () => {
      return parseFloat(getComputedStyle(document.body).zoom) || 1;
    };

    const updateCoords = (e) => {
      const rect = revealWrap.getBoundingClientRect();
      const z = getZoomFactor();
      targetX = (e.clientX - rect.left) / z;
      targetY = (e.clientY - rect.top) / z;
    };

    revealWrap.addEventListener('mouseenter', (e) => {
      targetR = maxRadius;
      updateCoords(e);
      mouseX = targetX;
      mouseY = targetY;
      cx = targetX;
      cy = targetY;
      prevCx = targetX;
      prevCy = targetY;
      for (let i = 0; i < numPoints; i++) {
        points[i].px = cx + Math.cos(points[i].angle) * 10;
        points[i].py = cy + Math.sin(points[i].angle) * 10;
        points[i].pvx = 0;
        points[i].pvy = 0;
      }
      revealWrap.classList.add('is-active');
    });

    revealWrap.addEventListener('mousemove', (e) => {
      updateCoords(e);
    });

    revealWrap.addEventListener('mouseleave', () => {
      targetR = 0;
      revealWrap.classList.remove('is-active');
    });

    // Touch support for mobile tap
    revealWrap.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        targetR = maxRadius;
        const rect = revealWrap.getBoundingClientRect();
        const z = getZoomFactor();
        targetX = (e.touches[0].clientX - rect.left) / z;
        targetY = (e.touches[0].clientY - rect.top) / z;
        mouseX = targetX;
        mouseY = targetY;
        cx = targetX;
        cy = targetY;
        prevCx = targetX;
        prevCy = targetY;
        revealWrap.classList.add('is-active');
      }
    }, { passive: true });

    revealWrap.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        const rect = revealWrap.getBoundingClientRect();
        const z = getZoomFactor();
        targetX = (e.touches[0].clientX - rect.left) / z;
        targetY = (e.touches[0].clientY - rect.top) / z;
      }
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      if (!revealWrap.contains(e.target)) {
        targetR = 0;
        revealWrap.classList.remove('is-active');
      }
    });

    // Spring Jelly Physics Animation Loop
    let time = 0;
    const animateReveal = () => {
      time += 16;

      // Center easing
      mouseX += (targetX - mouseX) * 0.18;
      mouseY += (targetY - mouseY) * 0.18;
      cx += (mouseX - cx) * 0.22;
      cy += (mouseY - cy) * 0.22;
      currentR += (targetR - currentR) * 0.12;

      // Velocity of center motion
      const moveVx = cx - prevCx;
      const moveVy = cy - prevCy;
      prevCx = cx;
      prevCy = cy;

      const r = Math.max(0, currentR);
      const roundedR = Math.round(r * 10) / 10;
      const offsetX = cx + 120;
      const offsetY = cy + 160;

      // Update Jelly control points with spring and momentum
      for (let i = 0; i < numPoints; i++) {
        const pt = points[i];
        const theta = pt.angle;
        // Directional stretch along velocity
        const dirDot = (Math.cos(theta) * moveVx + Math.sin(theta) * moveVy);
        const deform = dirDot * 1.2;
        // Ambient jelly jiggle wave
        const jiggle = Math.sin(time * 0.006 + i * 1.6) * (r > 30 ? 12 : 0);

        const targetPtX = offsetX + Math.cos(theta) * (r + deform + jiggle);
        const targetPtY = offsetY + Math.sin(theta) * (r + deform + jiggle);

        pt.pvx += (targetPtX - pt.px) * 0.24;
        pt.pvy += (targetPtY - pt.py) * 0.24;
        pt.pvx *= 0.72; // Jelly damping
        pt.pvy *= 0.72;
        pt.px += pt.pvx;
        pt.py += pt.pvy;
      }

      // Render smooth SVG jelly spline
      if (jellyPath) {
        if (r < 1.5) {
          jellyPath.setAttribute('d', '');
        } else {
          // Quadratic bezier loop through midpoints
          let d = '';
          const m0x = (points[numPoints - 1].px + points[0].px) / 2;
          const m0y = (points[numPoints - 1].py + points[0].py) / 2;
          d += `M ${m0x.toFixed(1)} ${m0y.toFixed(1)}`;

          for (let i = 0; i < numPoints; i++) {
            const curr = points[i];
            const next = points[(i + 1) % numPoints];
            const midX = (curr.px + next.px) / 2;
            const midY = (curr.py + next.py) / 2;
            d += ` Q ${curr.px.toFixed(1)} ${curr.py.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
          }
          d += ' Z';
          jellyPath.setAttribute('d', d);
        }
      }

      // Keep radial-gradient fallback synced
      revealWrap.style.setProperty('--mask-r', `${roundedR}px`);
      revealWrap.style.setProperty('--mask-x', `${Math.round(offsetX * 10) / 10}px`);
      revealWrap.style.setProperty('--mask-y', `${Math.round(offsetY * 10) / 10}px`);

      requestAnimationFrame(animateReveal);
    };

    requestAnimationFrame(animateReveal);
  }
});
