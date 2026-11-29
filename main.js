const svg = document.getElementById('logoSvg');
const replayIntroBtn = document.getElementById('replayIntro');
const playLoopBtn = document.getElementById('playLoop');

const INTRO_CLASS = 'intro-play';
const LOOP_CLASS = 'loop-play';
const LOOP_INTERVAL = 30000;
const LOOP_DURATION = 3200;
// Último fin de animación de entrada: anillo central (delay 0.94s + 1.1s).
const INTRO_DURATION = 2040;

let loopIntervalId = null;
let loopTimeoutId = null;
let introTimeoutId = null;

function clearTimers() {
  if (loopIntervalId) clearInterval(loopIntervalId);
  if (loopTimeoutId) clearTimeout(loopTimeoutId);
  if (introTimeoutId) clearTimeout(introTimeoutId);
}

function triggerLoop() {
  svg.classList.remove(LOOP_CLASS);
  // force reflow to restart animation
  void svg.getBoundingClientRect();
  svg.classList.add(LOOP_CLASS);

  if (loopTimeoutId) clearTimeout(loopTimeoutId);
  loopTimeoutId = setTimeout(() => {
    svg.classList.remove(LOOP_CLASS);
  }, LOOP_DURATION);
}

function scheduleLoop() {
  if (loopIntervalId) clearInterval(loopIntervalId);
  loopIntervalId = setInterval(triggerLoop, LOOP_INTERVAL);
}

// Al terminar la entrada se pasa de inmediato a la suspensión.
// INTRO_CLASS se conserva: sus animaciones quedan en el estado final y el texto sigue visible.
function startLoopAfterIntro() {
  triggerLoop();
  scheduleLoop();
}

function replayIntro() {
  clearTimers();
  svg.classList.remove(INTRO_CLASS, LOOP_CLASS);
  void svg.getBoundingClientRect();
  svg.classList.add(INTRO_CLASS);

  introTimeoutId = setTimeout(startLoopAfterIntro, INTRO_DURATION);
}

replayIntroBtn.addEventListener('click', replayIntro);
playLoopBtn.addEventListener('click', triggerLoop);

window.addEventListener('beforeunload', clearTimers);

// Initial flow
window.addEventListener('load', () => {
  // Entrada, luego suspensión inmediata y repetición cada 30 s. El texto permanece en su lugar.
  introTimeoutId = setTimeout(startLoopAfterIntro, INTRO_DURATION);
});
