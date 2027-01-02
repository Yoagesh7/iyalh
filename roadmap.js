const levels = [
  ['Join', 'Join the club', 'Tell us where you study and what you’d like to try. Pick Student Club on the application to get started.'],
  ['Meet', 'Meet your crew', 'Introduce yourself at a meetup. Find someone who shares your interests or brings a skill you want to learn.'],
  ['Learn', 'Try a new skill', 'Join a hands-on session. Sketch a screen, write your first pitch or try building a simple web page.'],
  ['Build', 'Make a prototype', 'Choose a campus problem with your team. Build a small version of your idea and ask another student to test it.'],
  ['Show', 'Show your work', 'Give a short demo. Share what worked, where you got stuck and what you changed after hearing feedback.'],
  ['Lead', 'Lead a session', 'Help a new member get started or host a workshop. If you want to organise activities across campus, explore the Ambassador path.']
];
const levelColors = ['#ff9950', '#5de4cb', '#ffda63', '#70c6ff', '#c5a0ff', '#ff91bc'];
const map = document.querySelector('#roadmap');
map.innerHTML = `
  <div class="section-index">IYALH STUDENT CLUB / FOREST TRAIL</div>
  <div class="campus-section-head"><h2>Club <em>roadmap.</em></h2><p>Pick a checkpoint to see what you can do in the club.<br><a class="guide-link" href="club.html">How clubs work in college ↗</a></p></div>
  <div class="world">
    <div class="landscape">
      <canvas class="forest-art" width="400" height="260" aria-hidden="true"></canvas>
      <svg viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="route-colors" x1="0" y1="1" x2="0.28" y2="0">
            <stop stop-color="${levelColors[0]}"/>
            <stop offset=".42" stop-color="${levelColors[1]}"/>
            <stop offset=".74" stop-color="${levelColors[3]}"/>
            <stop offset="1" stop-color="${levelColors[4]}"/>
          </linearGradient>
        </defs>
        <path id="trail" d="M18 200H56H130V183H200H259V200H344V150H309V107H344H246V118H200H150V107H56"/>
        <use href="#trail" stroke="url(#route-colors)" stroke-width="8"/>
        <use href="#trail" stroke="#281c40" stroke-width="2" stroke-dasharray="4 4"/>
      </svg>
      ${levels.map(([label,title],i)=>`<button type="button" class="stop" aria-label="Level ${i+1}, ${title}" style="left:${[14,50,86,86,50,14][i]}%;top:${[77,70.4,77,41.2,45.4,41.2][i]}%">0${i+1}<span>${label}</span></button>`).join('')}
      <span class="player" aria-hidden="true"><i class="tiger-runner"></i></span>
      <span class="rival" aria-hidden="true" hidden><img src="assets/map-monster.svg" alt=""><i></i></span>
    </div>
    <div class="brief">
      <div aria-live="polite"><div class="section-index"></div><h3></h3><p></p></div>
      <div class="level-controls"><button type="button" aria-label="Previous level">←</button><button type="button">Next level →</button></div>
      <a href="#apply" class="button button-orange" data-select="club">Join the club ↗</a>
    </div>
  </div>`;
const nodes = [...map.querySelectorAll('.stop')];
const player = map.querySelector('.player');
const trail = map.querySelector('#trail');
const rival = map.querySelector('.rival');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// Distances along the same SVG trail used to draw the route.
const checkpoints = [38, 199, 360, 523, 678, 833];
let distance = 0;
let frame = 0;
let sequence = 0;

function place(actor, point) {
  actor.style.left = (point.x / 4) + '%';
  actor.style.top = (point.y / 2.6) + '%';
}

function visit(index, animate = true) {
  cancelAnimationFrame(frame);
  const visitId = ++sequence;
  const start = distance;
  const end = checkpoints[index];
  const destination = trail.getPointAtLength(end);
  const facing = destination.x > 300 ? -1 : 1;
  place(rival, destination);
  rival.style.setProperty('--side', facing);
  player.style.setProperty('--side', facing);
  rival.classList.remove('hit');
  player.classList.remove('running', 'striking');
  rival.hidden = !animate || reducedMotion.matches;
  if (rival.hidden) {
    distance = end;
    place(player, destination);
    return;
  }
  const duration = Math.min(3500, Math.abs(end - start) * 7);
  const began = performance.now();
  player.classList.add('running');
  function advance(now) {
    const progress = duration ? Math.min(1, (now - began) / duration) : 1;
    const before = trail.getPointAtLength(distance);
    distance = start + (end - start) * progress;
    const point = trail.getPointAtLength(distance);
    if (point.x !== before.x) player.style.setProperty('--side', Math.sign(point.x - before.x));
    place(player, point);
    if (progress < 1) {
      frame = requestAnimationFrame(advance);
      return;
    }
    player.style.setProperty('--side', facing);
    player.classList.remove('running');
    player.classList.add('striking');
    rival.classList.add('hit');
    setTimeout(() => {
      if (sequence !== visitId) return;
      rival.hidden = true;
      player.classList.remove('striking');
    }, 750);
  }
  frame = requestAnimationFrame(advance);
}
const [previous, next] = map.querySelectorAll('.level-controls button');
nodes.forEach((node, index) => node.style.setProperty('--level-color', levelColors[index]));

let current = 0;
function showLevel(index, animate = true) {
  current = index;
  map.style.setProperty('--active-level', levelColors[index]);
  nodes.forEach((node,i) => node.setAttribute('aria-pressed', String(i === index)));
  visit(index, animate);
  map.querySelector('.brief .section-index').textContent = 'LEVEL 0' + (index + 1) + ' / 06';
  map.querySelector('.brief h3').textContent = levels[index][1];
  map.querySelector('.brief p').textContent = levels[index][2];
  previous.disabled = index === 0;
  next.textContent = index === levels.length - 1 ? 'Restart ↺' : 'Next level →';
}
nodes.forEach((node,i) => node.addEventListener('click', () => showLevel(i)));
previous.onclick = () => showLevel(current - 1);
next.onclick = () => showLevel((current + 1) % levels.length);
showLevel(0, false);
if ('IntersectionObserver' in window) {
  const entrance = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    entrance.disconnect();
    if (sequence === 1 && !reducedMotion.matches) {
      distance = 0;
      visit(current);
    }
  });
  entrance.observe(map.querySelector('.landscape'));
}
reducedMotion.addEventListener('change', () => showLevel(current, false));
