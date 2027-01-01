const levels = [
  ['Join', 'Join the club', 'Tell us where you study and what you’d like to try. Pick Student Club on the application to get started.'],
  ['Meet', 'Meet your crew', 'Introduce yourself at a meetup. Find someone who shares your interests or brings a skill you want to learn.'],
  ['Learn', 'Try a new skill', 'Join a hands-on session. Sketch a screen, write your first pitch or try building a simple web page.'],
  ['Build', 'Make a prototype', 'Choose a campus problem with your team. Build a small version of your idea and ask another student to test it.'],
  ['Show', 'Show your work', 'Give a short demo. Share what worked, where you got stuck and what you changed after hearing feedback.'],
  ['Lead', 'Lead a session', 'Help a new member get started or host a workshop. If you want to organise activities across campus, explore the Ambassador path.']
];
const map = document.querySelector('#roadmap');
map.innerHTML = `
  <div class="section-index">IYALH STUDENT CLUB / WORLD 01</div>
  <div class="campus-section-head"><h2>Club <em>roadmap.</em></h2><p>Pick a checkpoint to see what you can do in the club.<br><a class="guide-link" href="club.html">How clubs work in college ↗</a></p></div>
  <div class="world">
    <div class="landscape">
      <svg viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <path id="trail" d="M56 200H130V183H200H259V200H344V150H309V107H344H246V118H200H150V107H56"/>
        <use href="#trail" stroke="#ff8c40" stroke-width="8"/>
        <use href="#trail" stroke="#542315" stroke-width="2" stroke-dasharray="4 4"/>
      </svg>
      ${levels.map(([label,title],i)=>`<button type="button" class="stop" aria-label="Level ${i+1}, ${title}" style="left:${[14,50,86,86,50,14][i]}%;top:${[77,70.4,77,41.2,45.4,41.2][i]}%">0${i+1}<span>${label}</span></button>`).join('')}
      <img class="player" src="assets/tiger-mascot.png" alt="">
    </div>
    <div class="brief">
      <div aria-live="polite"><div class="section-index"></div><h3></h3><p></p></div>
      <div class="level-controls"><button type="button" aria-label="Previous level">←</button><button type="button">Next level →</button></div>
      <a href="#apply" class="button button-orange" data-select="club">Join the club ↗</a>
    </div>
  </div>`;
const nodes = [...map.querySelectorAll('.stop')];
const player = map.querySelector('.player');
const [previous, next] = map.querySelectorAll('.level-controls button');
let current = 0;
function showLevel(index) {
  current = index;
  nodes.forEach((node,i) => node.setAttribute('aria-pressed', String(i === index)));
  player.style.left = nodes[index].style.left;
  player.style.top = nodes[index].style.top;
  map.querySelector('.brief .section-index').textContent = 'LEVEL 0' + (index + 1) + ' / 06';
  map.querySelector('.brief h3').textContent = levels[index][1];
  map.querySelector('.brief p').textContent = levels[index][2];
  previous.disabled = index === 0;
  next.textContent = index === levels.length - 1 ? 'Restart ↺' : 'Next level →';
}
nodes.forEach((node,i) => node.addEventListener('click', () => showLevel(i)));
previous.onclick = () => showLevel(current - 1);
next.onclick = () => showLevel((current + 1) % levels.length);
showLevel(0);
