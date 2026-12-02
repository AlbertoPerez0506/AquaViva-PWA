import { readAppState, writeAppState, addHistory, readHistory, clearProgress, getStorageStatus } from './db.js';
import { createArcadeController } from './arcade.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const GAME_IDS = ['drop', 'pipes', 'river'];
const allGamesComplete = () => GAME_IDS.every(id => state.completedGames.includes(id));
const DEFAULT_STATE = {
  onboardingSeen: false,
  lessonViewed: false,
  completedGames: [],
  examAttempts: [],
  bestScore: null,
  streak: 0,
  lastActiveDate: null,
  settings: { theme: 'system', sound: true }
};
let state = structuredClone(DEFAULT_STATE);
let currentView = 'home';
let onboardingIndex = 0;
let audioContext;

const sound = {
  play(frequency = 560, duration = .07, type = 'sine') {
    if (!state.settings.sound) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.055, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(); oscillator.stop(audioContext.currentTime + duration);
    } catch { /* Audio is an optional enhancement; the app remains usable without it. */ }
  },
  correct() { this.play(720, .09); },
  wrong() { this.play(210, .12, 'triangle'); },
  complete() { this.play(880, .16); }
};

function applyTheme() {
  const preference = state.settings.theme || 'system';
  const resolved = preference === 'system'
    ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : preference;
  document.documentElement.dataset.theme = resolved;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#101e1d' : '#f5fbfa');
  $('#theme-select').value = preference;
  $('#theme-icon use').setAttribute('href', resolved === 'dark' ? '#i-sun' : '#i-moon');
}

async function persist() {
  await writeAppState(state);
  renderProgress();
}

function toast(message, type = 'success') {
  const region = $('#toast-region');
  const item = document.createElement('div');
  item.className = `toast ${type}`;
  item.innerHTML = `<svg class="icon"><use href="${type === 'error' ? '#i-x' : '#i-check'}"/></svg><span></span>`;
  $('span', item).textContent = message;
  region.append(item);
  window.setTimeout(() => item.remove(), 2900);
}

function setView(name) {
  if (name === 'exam' && !allGamesComplete()) {
    toast('Completa los tres juegos para desbloquear el examen.', 'error');
    setView('games');
    return;
  }
  currentView = name;
  $$('.view').forEach(view => view.classList.toggle('is-active', view.dataset.view === name));
  $$('.nav-item').forEach(item => item.classList.toggle('is-active', item.dataset.tab === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (name === 'progress') renderHistory();
  sound.play(430, .045);
}

function updateOnboarding() {
  $$('.onboard-slide').forEach((slide, index) => slide.classList.toggle('is-active', index === onboardingIndex));
  $$('#onboard-dots button').forEach((dot, index) => dot.classList.toggle('is-active', index === onboardingIndex));
  $('#next-onboarding').innerHTML = onboardingIndex === 2 ? 'Entrar a AquaViva <svg class="icon"><use href="#i-arrow"/></svg>' : 'Continuar <svg class="icon"><use href="#i-arrow"/></svg>';
}

async function finishOnboarding() {
  state.onboardingSeen = true;
  await persist();
  $('#onboarding').classList.add('is-hidden');
  $('#app-shell').classList.remove('is-hidden');
  toast('¡Bienvenido! Tu aventura comienza ahora.');
}


function renderGameTiles() {
  const grid = $('#view-games .games-grid');
  if (!grid) return;
  const games = [
    {
      id: 'drop', number: 'JUEGO 01 · FÍSICA', title: 'Gota al vaso',
      description: 'Corta la cuerda, activa mecanismos y usa la gravedad para rescatar cada gota.',
      duration: '3–5 min', detail: '6 niveles',
      art: '<svg viewBox="0 0 180 110" aria-hidden="true"><path d="M88 8v38" stroke="#785640" stroke-width="4" stroke-linecap="round"/><path d="M88 42c18 22 22 34 0 43-22-9-18-21 0-43Z" fill="#54c9d3" stroke="#0c7581" stroke-width="3"/><path d="M62 91h52l-6 13H68Z" fill="#d5f4ec" stroke="#3d8880" stroke-width="4"/><path d="M126 20h22m-11-11v22" stroke="#dcae50" stroke-width="3" stroke-linecap="round"/></svg>'
    },
    {
      id: 'pipes', number: 'JUEGO 02 · PUZLE', title: 'Plomería relámpago',
      description: 'Gira tuberías, conecta la toma y consigue que el agua llegue hasta la ducha.',
      duration: '4–6 min', detail: '6 redes',
      art: '<svg viewBox="0 0 180 110" aria-hidden="true"><path d="M20 22h50v66h90" fill="none" stroke="#e8eee2" stroke-width="17" stroke-linejoin="round"/><path d="M20 22h50v66h90" fill="none" stroke="#3b7974" stroke-width="7" stroke-linejoin="round"/><path d="M45 14v16m38 22v16m37 33v-16" stroke="#e8bd4e" stroke-width="8" stroke-linecap="round"/><circle cx="20" cy="22" r="11" fill="#d7aa4d" stroke="#6f5931" stroke-width="4"/><circle cx="160" cy="88" r="11" fill="#9ddf78" stroke="#416c4c" stroke-width="4"/></svg>'
    },
    {
      id: 'river', number: 'JUEGO 03 · ARCADE', title: 'Guardianes del río',
      description: 'Pilota tu canoa, recoge residuos y esquiva obstáculos para proteger el humedal.',
      duration: '1 min', detail: '12 residuos',
      art: '<svg viewBox="0 0 180 110" aria-hidden="true"><path d="M5 24c30-17 50 18 80 0s50-12 90 5M5 75c30-16 50 16 80 0s50-12 90 6" fill="none" stroke="#59bdb2" stroke-width="5" stroke-linecap="round"/><path d="M90 20c-21 23-32 47-30 65 20 12 42 12 62 0 2-18-9-42-32-65Z" fill="#c68e58" stroke="#61442e" stroke-width="4"/><path d="M90 37v36m-20-19 40 15" stroke="#f5dc9b" stroke-width="4" stroke-linecap="round"/><path d="m144 16 9 4-3 18-13-1-4-16Z" fill="#8ed5bf" stroke="#276e68" stroke-width="3"/></svg>'
    }
  ];
  grid.innerHTML = games.map(game => `
    <article class="game-tile game-${game.id}">
      <div class="game-tile-top"><span class="game-number">${game.number}</span><span class="game-complete-mark" id="mark-${game.id}">○</span></div>
      <div class="game-art game-art-${game.id}">${game.art}</div>
      <h2>${game.title}</h2><p>${game.description}</p>
      <div class="game-tile-meta"><span><svg class="icon"><use href="#i-clock"/></svg> ${game.duration}</span><span>${game.detail}</span></div>
      <button class="button button-light" data-game="${game.id}">Jugar ahora <svg class="icon"><use href="#i-arrow"/></svg></button>
    </article>`).join('');
}

function renderProgress() {
  const games = GAME_IDS.filter(id => state.completedGames.includes(id)).length;
  const percent = Math.round(((state.lessonViewed ? 1 : 0) + games + (state.examAttempts.length ? 1 : 0)) / 5 * 100);
  const complete = percent;
  $('#progress-percent').textContent = `${complete}%`;
  $('#progress-fill').style.width = `${complete}%`;
  $('#progress-count').textContent = `${(state.lessonViewed ? 1 : 0) + games + (state.examAttempts.length ? 1 : 0)}/5`;
  $('#progress-caption').textContent = complete === 100 ? '¡Completaste tu recorrido!' : 'Avanza a tu ritmo. Los juegos son de acceso libre.';
  $('#streak-count').textContent = state.streak || 0;
  $('#lesson-status').textContent = state.lessonViewed ? 'Lección marcada como vista' : 'Lección por explorar';
  $('#lesson-badge').textContent = state.lessonViewed ? 'VISTA' : 'EN CURSO';
  $('#games-completed-label').textContent = `${games} de 3 desafíos`;
  $('#games-progress-mini').textContent = `${games}/3`;
  $('#progress-big').textContent = `${complete}%`;
  $('#progress-ring-value').textContent = `${complete}%`;
  $('#progress-ring').style.background = `conic-gradient(var(--lime) ${complete * 3.6}deg, rgba(255,255,255,.22) 0deg)`;
  $('#progress-description').textContent = complete === 100 ? '¡Has completado todas las actividades!' : 'Tu aventura de aprendizaje sigue en marcha.';
  $('#stat-lesson').textContent = state.lessonViewed ? '1/1' : '0/1';
  $('#stat-games').textContent = `${games}/3`;
  $('#stat-exams').textContent = state.examAttempts.length;
  $('#best-score').textContent = state.bestScore === null ? '—' : `${state.bestScore}/100`;

  const unlocked = games === 3;
  $('#exam-home-badge').textContent = unlocked ? 'DISPONIBLE' : 'BLOQUEADO';
  $('#exam-home-cta').innerHTML = unlocked ? 'Comenzar examen <svg class="icon"><use href="#i-arrow"/></svg>' : 'Completa los juegos <svg class="icon"><use href="#i-lock"/></svg>';
  $('#unlock-dots').innerHTML = [0, 1, 2].map(index => `<i class="${index < games ? 'is-done' : ''}"></i>`).join('');
  $('#go-exam').disabled = !unlocked;
  $('#nav-game-dot').hidden = games === 3;
  GAME_IDS.forEach(id => {
    const complete = state.completedGames.includes(id);
    $(`#mark-${id}`).textContent = complete ? '✓' : '○';
    $(`[data-game="${id}"]`).closest('.game-tile')?.classList.toggle('is-complete', complete);
    $(`[data-game="${id}"]`).textContent = complete ? 'Volver a jugar' : 'Jugar ahora';
  });
}

async function renderHistory() {
  const entries = await readHistory(30).catch(() => []);
  $('#history-count').textContent = `${entries.length} registros`;
  const list = $('#history-list');
  if (!entries.length) {
    list.innerHTML = '<div class="empty-state">Todavía no hay actividad. ¡Empieza con un reto!</div>';
    return;
  }
  const icons = { lesson: '#i-book', drop: '#i-droplet', pipes: '#i-settings', river: '#i-leaf', exam: '#i-trophy', sort: '#i-gamepad', cycle: '#i-droplet', detective: '#i-search' };
  list.innerHTML = entries.map(item => `
    <div class="history-item"><span class="history-icon"><svg class="icon"><use href="${icons[item.type] || '#i-sparkles'}"/></svg></span>
      <div class="history-copy"><b>${item.title}</b><small>${new Date(item.createdAt).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>
      ${item.score !== undefined ? `<strong class="history-score">${item.score}/${item.total}</strong>` : '<span class="badge badge-green">VISTO</span>'}
    </div>`).join('');
}

async function registerActivity(type, title, result = {}) {
  await addHistory({ type, title, ...result });
  const today = new Date().toDateString();
  if (state.lastActiveDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    state.streak = state.lastActiveDate === yesterday ? (state.streak || 0) + 1 : 1;
    state.lastActiveDate = today;
  }
  await persist();
}

const gamesController = createArcadeController({
  toast,
  sounds: sound,
  onGameComplete: async (gameId, result) => {
    if (gameId === 'exam') {
      state.examAttempts.unshift({ ...result, createdAt: new Date().toISOString() });
      state.bestScore = Math.max(state.bestScore ?? 0, result.percentage);
      await registerActivity('exam', 'Evaluación final', { score: result.percentage, total: 100, passed: result.passed });
      return;
    }
    if (!GAME_IDS.includes(gameId)) throw new Error(`Identificador de juego desconocido: ${gameId}`);
    if (!state.completedGames.includes(gameId)) state.completedGames.push(gameId);
    const names = { drop: 'Gota al vaso', pipes: 'Plomería relámpago', river: 'Guardianes del río' };
    await registerActivity(gameId, names[gameId], { score: result.score, total: result.total });
    renderProgress();
  }
});

function openTipSheet() {
  $('#tip-sheet').classList.add('is-open');
  $('#tip-sheet').setAttribute('aria-hidden', 'false');
  $('#sheet-backdrop').classList.add('is-visible');
}
function closeTipSheet() {
  $('#tip-sheet').classList.remove('is-open');
  $('#tip-sheet').setAttribute('aria-hidden', 'true');
  $('#sheet-backdrop').classList.remove('is-visible');
}

function initTooltips() {
  const tooltip = $('#tooltip');
  $$('[data-tooltip]').forEach(node => {
    const show = () => {
      tooltip.textContent = node.dataset.tooltip;
      const rect = node.getBoundingClientRect();
      tooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - 198, rect.left + rect.width / 2 - 90))}px`;
      tooltip.style.top = `${Math.max(8, rect.top - 42)}px`;
      tooltip.classList.add('is-visible');
    };
    node.addEventListener('mouseenter', show);
    node.addEventListener('focus', show);
    node.addEventListener('mouseleave', () => tooltip.classList.remove('is-visible'));
    node.addEventListener('blur', () => tooltip.classList.remove('is-visible'));
  });
}

function splitHeroTitle() {
  const title = $('.scramble-title');
  if (!title || title.dataset.splitReady) return;
  title.dataset.splitReady = 'true';
  const html = title.innerHTML;
  // Split only the initial text node; preserve the separately styled word.
  const textNode = title.firstChild;
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;
  const fragment = document.createDocumentFragment();
  [...textNode.textContent].forEach((char, index) => {
    const span = document.createElement('span');
    span.className = 'split-char';
    span.style.setProperty('--char-index', index);
    span.textContent = char === ' ' ? '\u00a0' : char;
    fragment.append(span);
  });
  title.replaceChild(fragment, textNode);
  title.insertAdjacentHTML('beforeend', html.slice(textNode.textContent.length));
}

function initScramble() {
  const heading = $('.scramble-title');
  if (!heading) return;
  const target = [...'El futuro también '];
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  const letters = $$('.split-char', heading);
  if (!letters.length) return;
  let frame = 0;
  const scramble = () => {
    const progress = frame / 15;
    letters.forEach((letter, index) => {
      if (target[index] === ' ' || index < progress * target.length) letter.textContent = target[index] === ' ' ? '\u00a0' : target[index];
      else letter.textContent = chars[Math.floor(Math.random() * chars.length)];
    });
    frame++;
    if (frame <= 15) window.setTimeout(scramble, 45);
    else letters.forEach((letter, index) => { letter.textContent = target[index] === ' ' ? '\u00a0' : target[index]; });
  };
  window.setTimeout(scramble, 800);
}

function initPointerFeatures() {
  // Swipe between onboarding slides on touch devices.
  const stage = $('#onboarding-stage');
  let startX = null;
  stage.addEventListener('touchstart', event => { startX = event.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (startX === null) return;
    const delta = event.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 45) {
      onboardingIndex = Math.max(0, Math.min(2, onboardingIndex + (delta < 0 ? 1 : -1)));
      updateOnboarding();
    }
    startX = null;
  }, { passive: true });
}

async function init() {
  // Wait briefly for IndexedDB and the splash animation; then choose onboarding or home.
  state = await readAppState(DEFAULT_STATE).catch(error => {
    console.warn('AquaViva: se utilizará el estado temporal del navegador.', error);
    toast('No se pudo abrir el almacenamiento local.', 'error');
    return structuredClone(DEFAULT_STATE);
  });
  state = { ...structuredClone(DEFAULT_STATE), ...state, settings: { ...DEFAULT_STATE.settings, ...(state.settings || {}) } };
  // Las finalizaciones antiguas pertenecían a minijuegos que fueron sustituidos.
  // No deben desbloquear el examen de los nuevos desafíos sin haberlos jugado.
  state.completedGames = [...new Set((Array.isArray(state.completedGames) ? state.completedGames : []).filter(id => GAME_IDS.includes(id)))];
  state.examAttempts = Array.isArray(state.examAttempts) ? state.examAttempts : [];
  renderGameTiles();
  applyTheme();
  $('#sound-toggle').setAttribute('aria-pressed', String(Boolean(state.settings.sound)));
  renderProgress();
  splitHeroTitle();
  initTooltips();
  initPointerFeatures();
  window.setTimeout(() => {
    $('#splash').classList.add('is-leaving');
    window.setTimeout(() => {
      $('#splash').classList.add('is-hidden');
      if (state.onboardingSeen) $('#app-shell').classList.remove('is-hidden');
      else $('#onboarding').classList.remove('is-hidden');
      initScramble();
    }, 330);
  }, 650);

  const storage = await getStorageStatus();
  if (!storage.available) console.warn('IndexedDB no está disponible:', storage.error);
}

// Main interactions (event delegation keeps the markup simple and maintainable).
document.addEventListener('click', async event => {
  const tab = event.target.closest('[data-tab]');
  if (tab) { setView(tab.dataset.tab); return; }

  const action = event.target.closest('[data-action]');
  if (action) {
    const actions = {
      'open-learn': () => setView('learn'),
      'open-games': () => setView('games'),
      'open-exam': () => { if (allGamesComplete()) gamesController.startExam(); else { setView('games'); toast('Completa los tres desafíos para desbloquear el examen.'); } },
      'open-progress': () => setView('progress'),
      'open-tip': openTipSheet
    };
    actions[action.dataset.action]?.();
    return;
  }

  const gameButton = event.target.closest('[data-game]');
  if (gameButton) { gamesController.openGame(gameButton.dataset.game); return; }
});

$('#next-onboarding').addEventListener('click', () => {
  sound.play(620, .06);
  if (onboardingIndex < 2) { onboardingIndex++; updateOnboarding(); }
  else finishOnboarding();
});
$('#skip-onboarding').addEventListener('click', finishOnboarding);
$$('#onboard-dots button').forEach((dot, index) => dot.addEventListener('click', () => { onboardingIndex = index; updateOnboarding(); }));

$('#complete-lesson').addEventListener('click', async () => {
  if (state.lessonViewed) { toast('Esta lección ya está marcada como vista.'); return; }
  state.lessonViewed = true;
  await registerActivity('lesson', 'Módulo: El agua que nos conecta');
  toast('¡Lección marcada como vista!');
});
$('#go-exam').addEventListener('click', () => { if (allGamesComplete()) gamesController.startExam(); });
$('#theme-toggle').addEventListener('click', async () => {
  state.settings.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  await persist(); applyTheme(); toast(`Tema ${state.settings.theme === 'dark' ? 'oscuro' : 'claro'} activado.`);
});
$('#theme-select').addEventListener('change', async event => { state.settings.theme = event.target.value; await persist(); applyTheme(); toast('Preferencia de apariencia guardada.'); });
$('#sound-toggle').addEventListener('click', async () => {
  state.settings.sound = !state.settings.sound;
  $('#sound-toggle').setAttribute('aria-pressed', String(state.settings.sound));
  await persist(); toast(`Sonidos ${state.settings.sound ? 'activados' : 'silenciados'}.`);
  if (state.settings.sound) sound.play();
});
$('#fab-tip').addEventListener('click', openTipSheet);
$('#show-daily-tip').addEventListener('click', openTipSheet);
$('#close-sheet').addEventListener('click', closeTipSheet);
$('#sheet-backdrop').addEventListener('click', closeTipSheet);
$('#tip-understood').addEventListener('click', () => { closeTipSheet(); toast('¡Cada pequeña acción suma!'); });
$$('[data-close-modal]').forEach(button => button.addEventListener('click', () => $('#game-modal').close()));
$('#game-modal').addEventListener('click', event => { if (event.target === $('#game-modal')) $('#game-modal').close(); });

$('#reset-progress').addEventListener('click', async () => {
  if (!window.confirm('¿Seguro que deseas borrar todo el progreso y el historial de AquaViva?')) return;
  await clearProgress();
  state = structuredClone(DEFAULT_STATE);
  applyTheme(); renderProgress(); await renderHistory();
  toast('Tu progreso se restableció correctamente.');
  setView('home');
});

window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
  if (state.settings.theme === 'system') applyTheme();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(error => console.warn('Service Worker:', error)));
}

init().catch(error => {
  console.error('AquaViva no pudo iniciar:', error);
  $('#splash').classList.add('is-hidden');
  $('#app-shell').classList.remove('is-hidden');
  toast('La aplicación inició con funciones limitadas.', 'error');
});
