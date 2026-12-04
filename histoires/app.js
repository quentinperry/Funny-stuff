/* =========================================================
   Logique de l'application : accueil, lecture, narration.
   ========================================================= */

const $ = (id) => document.getElementById(id);
document.getElementById('shared-defs').innerHTML = SVG_DEFS;

const READ_KEY = 'histoires-lues';
const VOICE_KEY = 'histoires-voix';
const readSet = new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]'));

let current = null;   // histoire ouverte
let pageIndex = 0;

/* ---------- Accueil ---------- */
function renderHome() {
  const list = $('story-list');
  list.innerHTML = '';
  STORIES.forEach((story) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'story-card';
    btn.style.setProperty('--card-color', story.color);
    btn.innerHTML =
      `<div class="cover">${svgScene(story.pages[0].scene(), story.title)}</div>` +
      `<div class="card-title">${story.title}</div>` +
      (readSet.has(story.id) ? `<span class="read-badge" title="Déjà lue">⭐</span>` : '');
    btn.addEventListener('click', () => openStory(story));
    list.appendChild(btn);
  });
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}

/* ---------- Lecteur ---------- */
function openStory(story) {
  current = story;
  pageIndex = 0;
  document.documentElement.style.setProperty('--accent', story.color);
  $('reader-title').textContent = story.title;
  $('dots').innerHTML = story.pages.map(() => '<span></span>').join('');
  $('the-end').hidden = true;
  showScreen('reader');
  renderPage(null);
  history.pushState({ story: story.id }, '', '#' + story.id);
}

function renderPage(direction) {
  const page = current.pages[pageIndex];
  $('illustration').innerHTML = svgScene(page.scene(), page.text);
  $('page-text').textContent = page.text;
  $('btn-prev').disabled = pageIndex === 0;
  [...$('dots').children].forEach((d, i) => d.classList.toggle('on', i === pageIndex));

  const stage = $('stage');
  stage.classList.remove('enter-next', 'enter-prev');
  if (direction) {
    void stage.offsetWidth; // relance l'animation
    stage.classList.add(direction === 1 ? 'enter-next' : 'enter-prev');
  }
  speak(page.text);
}

function go(delta) {
  if (!current || !$('the-end').hidden) return;
  const next = pageIndex + delta;
  if (next < 0) return;
  if (next >= current.pages.length) return finishStory();
  pageIndex = next;
  renderPage(delta);
}

function finishStory() {
  stopSpeaking();
  readSet.add(current.id);
  localStorage.setItem(READ_KEY, JSON.stringify([...readSet]));
  $('the-end').hidden = false;
  speak("Fin ! Bravo, c'était une belle histoire !");
}

function goHome() {
  stopSpeaking();
  current = null;
  renderHome();
  showScreen('home');
  if (location.hash) history.pushState({}, '', location.pathname);
}

/* ---------- Narration (synthèse vocale) ---------- */
const synth = window.speechSynthesis;
let voiceOn = localStorage.getItem(VOICE_KEY) !== 'off';
let frVoice = null;

function pickVoice() {
  if (!synth) return;
  const voices = synth.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith('fr'));
  frVoice = voices.find((v) => /fr[-_]fr/i.test(v.lang) && /google|amélie|amelie|audrey|marie|thomas|hortense|denise/i.test(v.name))
    || voices.find((v) => /fr[-_]fr/i.test(v.lang)) || voices[0] || null;
}

function updateVoiceBtn() {
  const btn = $('btn-voice');
  if (!synth) { btn.hidden = true; return; }
  btn.textContent = voiceOn ? '🔊' : '🔇';
  btn.classList.toggle('off', !voiceOn);
  btn.setAttribute('aria-label', voiceOn ? 'Couper la voix' : 'Lire à voix haute');
}

function speak(text) {
  if (!synth) return;
  stopSpeaking();
  if (!voiceOn) return;
  const u = new SpeechSynthesisUtterance(text.replace(/[«»…]/g, (c) => (c === '…' ? '...' : '')));
  u.lang = 'fr-FR';
  if (frVoice) u.voice = frVoice;
  u.rate = 0.85;
  u.pitch = 1.15;
  u.onstart = () => $('btn-voice').classList.add('speaking');
  u.onend = u.onerror = () => $('btn-voice').classList.remove('speaking');
  synth.speak(u);
}

function stopSpeaking() {
  if (synth) synth.cancel();
  $('btn-voice').classList.remove('speaking');
}

if (synth) {
  pickVoice();
  synth.onvoiceschanged = pickVoice;
}

/* ---------- Événements ---------- */
$('btn-next').addEventListener('click', () => go(1));
$('btn-prev').addEventListener('click', () => go(-1));
$('btn-home').addEventListener('click', goHome);
$('btn-other').addEventListener('click', goHome);
$('btn-again').addEventListener('click', () => openStory(current));
$('surprise').addEventListener('click', () => openStory(STORIES[Math.floor(Math.random() * STORIES.length)]));
$('btn-voice').addEventListener('click', () => {
  voiceOn = !voiceOn;
  localStorage.setItem(VOICE_KEY, voiceOn ? 'on' : 'off');
  updateVoiceBtn();
  if (voiceOn && current) speak(current.pages[pageIndex].text);
  else stopSpeaking();
});

// Toucher l'image ou le texte relit la page
$('stage').addEventListener('click', () => {
  if (voiceOn && current) speak(current.pages[pageIndex].text);
});

document.addEventListener('keydown', (e) => {
  if (!current) return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft') go(-1);
  else if (e.key === 'Escape') goHome();
});

// Glisser le doigt pour tourner les pages
let touchX = null, touchY = null;
$('stage').addEventListener('touchstart', (e) => {
  touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
}, { passive: true });
$('stage').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  touchX = null;
});

// Bouton « retour » du navigateur / téléphone
window.addEventListener('popstate', () => {
  const story = STORIES.find((s) => '#' + s.id === location.hash);
  if (story) openStory(story); else if (current) goHome();
});

/* ---------- Démarrage ---------- */
updateVoiceBtn();
renderHome();
const initial = STORIES.find((s) => '#' + s.id === location.hash);
if (initial) {
  current = initial; pageIndex = 0;
  document.documentElement.style.setProperty('--accent', initial.color);
  $('reader-title').textContent = initial.title;
  $('dots').innerHTML = initial.pages.map(() => '<span></span>').join('');
  showScreen('reader');
  renderPage(null);
}
