/* AquaViva Arcade — experiencias de juego a pantalla completa.
   Canvas 2D + DOM accesible, sin dependencias externas ni iconos remotos. */

const W = 600;
const H = 900;
const $ = (selector, root = document) => root.querySelector(selector);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const random = (min, max) => min + Math.random() * (max - min);
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const raf = () => new Promise(resolve => requestAnimationFrame(resolve));

const ICONS = {
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM16 5h3v14h-3z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 4 13 8-13 8z"/></svg>',
  restart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.64-6.36L3 8"/><path d="M3 3v5h5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',
  wind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h7a3 3 0 1 1-3 3"/></svg>',
  drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2S5 10 5 14a7 7 0 0 0 14 0c0-4-7-12-7-12Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.9 6 6.6.9-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6-4.8-4.7L9.1 8 12 2Z"/></svg>'
};

const EXAM_QUESTIONS = [
  { prompt: '¿Por qué el agua es indispensable para la vida?', options: ['Solo sirve para beber', 'Participa en funciones vitales y sostiene los ecosistemas', 'No tiene relación con las plantas'], answer: 1, explanation: 'El agua interviene en procesos biológicos y sostiene los ecosistemas.' },
  { prompt: '¿Qué sucede durante la evaporación?', options: ['El vapor se convierte en nube', 'El agua líquida pasa a vapor por el calor', 'La lluvia se filtra en el suelo'], answer: 1, explanation: 'La energía térmica transforma el agua líquida en vapor.' },
  { prompt: '¿Cómo se llama el proceso en el que el vapor forma gotas en las nubes?', options: ['Condensación', 'Infiltración', 'Escorrentía'], answer: 0, explanation: 'La condensación ocurre cuando el vapor se enfría y forma gotas.' },
  { prompt: '¿Cuál de estas acciones puede contaminar ríos y lagos?', options: ['Recoger residuos', 'Verter aceite usado al fregadero', 'Cerrar una llave'], answer: 1, explanation: 'El aceite puede contaminar grandes cantidades de agua.' },
  { prompt: '¿Qué hábito reduce el desperdicio en el baño?', options: ['Cerrar la llave al cepillarse', 'Dejar correr el agua', 'Ignorar las fugas'], answer: 0, explanation: 'Cerrar la llave evita el consumo mientras no se necesita.' },
  { prompt: '¿Por qué conviene reparar una fuga?', options: ['Porque aumenta la presión', 'Porque el agua goteando no cuenta', 'Porque evita pérdidas continuas de agua'], answer: 2, explanation: 'Las fugas pequeñas también producen desperdicio acumulado.' },
  { prompt: '¿Qué es la precipitación?', options: ['El agua cae desde las nubes', 'El agua se convierte en vapor', 'El agua se almacena en una botella'], answer: 0, explanation: 'La precipitación incluye lluvia, nieve y granizo.' },
  { prompt: '¿Qué opción ayuda a ahorrar agua al lavar ropa?', options: ['Hacer muchos ciclos pequeños', 'Usar cargas completas cuando sea posible', 'Dejar el grifo abierto'], answer: 1, explanation: 'Las cargas completas aprovechan mejor cada ciclo de lavado.' },
  { prompt: '¿Qué es la infiltración?', options: ['El agua se filtra hacia el suelo', 'El agua se evapora por el sol', 'El agua cae como nieve'], answer: 0, explanation: 'La infiltración permite que parte del agua penetre en el suelo.' },
  { prompt: '¿Cuál es una práctica responsable en la naturaleza?', options: ['Dejar basura en la playa', 'Verter detergente en un arroyo', 'Recoger residuos y evitar contaminar cuerpos de agua'], answer: 2, explanation: 'Mantener limpios los espacios naturales protege los hábitats y la calidad del agua.' }
];

const DROP_LEVELS = [
  { name: 'El primer rescate', subtitle: 'Una cuerda, una gota y un vaso.', anchor: { x: 294, y: 164 }, length: 182, angle: .56, angularVelocity: .05, cup: { x: 245, y: 742, w: 132 }, fan: null, stars: [{ x: 190, y: 500 }, { x: 300, y: 630 }, { x: 430, y: 472 }], platforms: [], hazards: [] },
  { name: 'Corriente a favor', subtitle: 'Activa el ventilador para cambiar la trayectoria.', anchor: { x: 300, y: 154 }, length: 188, angle: .5, angularVelocity: .04, cup: { x: 370, y: 744, w: 132 }, fan: { x: 140, y: 555, dir: 1, radius: 330, active: false, strength: 850 }, stars: [{ x: 188, y: 500 }, { x: 330, y: 620 }, { x: 465, y: 472 }], platforms: [{ x: 205, y: 664, w: 175, h: 18, bounce: .4 }], hazards: [] },
  { name: 'Rebote de precisión', subtitle: 'Aprovecha la plataforma sin perder la gota.', anchor: { x: 190, y: 155 }, length: 190, angle: .66, angularVelocity: -.03, cup: { x: 378, y: 744, w: 130 }, fan: { x: 140, y: 540, dir: 1, radius: 320, active: false, strength: 900 }, stars: [{ x: 185, y: 468 }, { x: 365, y: 590 }, { x: 462, y: 692 }], platforms: [{ x: 130, y: 625, w: 220, h: 18, bounce: .68 }], hazards: [{ x: 420, y: 455, r: 34 }] },
  { name: 'Abre la compuerta', subtitle: 'El interruptor libera el camino hacia el vaso.', anchor: { x: 420, y: 152 }, length: 192, angle: -.58, angularVelocity: .02, cup: { x: 150, y: 744, w: 136 }, fan: { x: 472, y: 575, dir: -1, radius: 230, active: false, strength: 850 }, gate: { x: 292, y: 460, w: 22, h: 210, open: false }, switch: { x: 110, y: 675, active: false }, stars: [{ x: 438, y: 420 }, { x: 310, y: 565 }, { x: 205, y: 690 }], platforms: [{ x: 312, y: 664, w: 180, h: 18, bounce: .55 }], hazards: [] },
  { name: 'La última gota', subtitle: 'Combina corriente, rebote y precisión.', anchor: { x: 300, y: 142 }, length: 198, angle: .63, angularVelocity: .035, cup: { x: 310, y: 745, w: 142 }, fan: { x: 490, y: 560, dir: -1, radius: 340, active: false, strength: 1000 }, gate: { x: 420, y: 455, w: 22, h: 215, open: false }, switch: { x: 520, y: 665, active: false }, stars: [{ x: 180, y: 445 }, { x: 345, y: 590 }, { x: 450, y: 700 }], platforms: [{ x: 160, y: 655, w: 205, h: 18, bounce: .72 }], hazards: [{ x: 275, y: 480, r: 36 }, { x: 475, y: 350, r: 27 }] }
];

const PIPE_LEVELS = [
  { name: 'La tubería del patio', path: [[2,0],[2,1],[1,1],[1,2],[1,3],[2,3],[2,4]] },
  { name: 'Ducha en la azotea', path: [[4,0],[3,0],[2,0],[2,1],[2,2],[3,2],[4,2],[4,3],[4,4]] },
  { name: 'Cruza el jardín', path: [[0,0],[0,1],[1,1],[2,1],[2,2],[2,3],[1,3],[1,4]] },
  { name: 'Circuito del invernadero', path: [[3,0],[3,1],[2,1],[1,1],[1,2],[1,3],[2,3],[3,3],[3,4]] },
  { name: 'La red de la comunidad', path: [[4,0],[4,1],[3,1],[2,1],[2,2],[2,3],[1,3],[0,3],[0,4],[1,4],[2,4],[3,4],[4,4]] },
  { name: 'La gran reparación', path: [[2,0],[1,0],[0,0],[0,1],[0,2],[1,2],[2,2],[2,3],[3,3],[4,3],[4,4]] }
];

export function createArcadeController({ onGameComplete, sounds }) {
  let shell = null;
  let current = null;
  let frame = 0;
  let previousFocus = null;
  let keyboardHandler = null;
  let keyupHandler = null;
  let resizeHandler = null;
  let themeObserver = null;
  let isPaused = false;

  function cancelLoop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  function stopFrame() {
    cancelLoop();
    if (keyboardHandler) {
      document.removeEventListener('keydown', keyboardHandler);
      keyboardHandler = null;
    }
    if (keyupHandler) {
      document.removeEventListener('keyup', keyupHandler);
      keyupHandler = null;
    }
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler);
      resizeHandler = null;
    }
  }

  function svgIcon(name) { return ICONS[name] || ''; }

  function createShell(gameId, title, levelLabel) {
    previousFocus = document.activeElement;
    stopFrame();
    isPaused = false;
    document.body.classList.add('arcade-active');
    shell = document.createElement('section');
    shell.className = 'arcade-screen';
    shell.dataset.theme = document.documentElement.dataset.theme || 'light';
    shell.id = 'arcade-screen';
    shell.setAttribute('role', 'application');
    shell.setAttribute('aria-label', title);
    shell.innerHTML = `
      <header class="arcade-header">
        <button class="arcade-icon-button arcade-exit" type="button" aria-label="Salir del juego" title="Salir">${svgIcon('close')}</button>
        <div class="arcade-brand"><span class="arcade-brand-kicker">AQUAVIVA ARCADE</span><strong>${title}</strong></div>
        <span class="arcade-level-chip" id="arcade-level">${levelLabel}</span>
        <button class="arcade-icon-button" id="arcade-fullscreen" type="button" aria-label="Alternar pantalla completa" title="Pantalla completa">${svgIcon('expand')}</button>
        <button class="arcade-icon-button" id="arcade-pause" type="button" aria-label="Pausar juego" title="Pausar">${svgIcon('pause')}</button>
      </header>
      <div class="arcade-layout">
        <main class="arcade-main" id="arcade-main">
          <div class="arcade-mount" id="arcade-mount"></div>
        </main>
        <aside class="arcade-sidebar" id="arcade-sidebar">
          <div class="arcade-sidebar-mark" aria-hidden="true">${svgIcon('drop')}</div>
          <span class="arcade-sidebar-kicker">MISIÓN ACTIVA</span>
          <h2 id="arcade-sidebar-title">${title}</h2>
          <p id="arcade-sidebar-copy">Cada decisión ayuda a proteger el agua.</p>
          <div class="arcade-sidebar-rule"></div>
          <div class="arcade-sidebar-tip"><strong>CONTROLES</strong><span id="arcade-controls-copy">Usa el tacto o el teclado.</span></div>
          <div class="arcade-sidebar-tip"><strong>OBJETIVO</strong><span id="arcade-goal-copy">Completa el desafío.</span></div>
        </aside>
      </div>
      <div class="arcade-live-status" id="arcade-live-status" role="status" aria-live="polite"></div>
      <div class="arcade-pause-layer" id="arcade-pause-layer" hidden>
        <div class="arcade-pause-card">
          <span class="arcade-sidebar-kicker">PAUSA</span><h2>Respira. El río sigue aquí.</h2>
          <p>Tu partida está detenida.</p>
          <button class="arcade-primary-button" id="arcade-resume">${svgIcon('play')} Continuar</button>
          <button class="arcade-secondary-button" id="arcade-pause-exit">Salir al menú</button>
        </div>
      </div>`;
    document.body.append(shell);

    themeObserver = new MutationObserver(() => {
      if (shell?.isConnected) shell.dataset.theme = document.documentElement.dataset.theme || 'light';
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    $('.arcade-exit', shell).addEventListener('click', closeGame);
    $('#arcade-fullscreen', shell).addEventListener('click', toggleFullscreen);
    $('#arcade-pause', shell).addEventListener('click', togglePause);
    $('#arcade-resume', shell).addEventListener('click', togglePause);
    $('#arcade-pause-exit', shell).addEventListener('click', closeGame);
    document.addEventListener('fullscreenchange', syncFullscreenButton);
    syncFullscreenButton();
    // El diseño CSS ya ocupa todo el viewport si Fullscreen API no existe (iOS/PWA).
    if (shell.requestFullscreen && document.fullscreenEnabled) {
      try {
        const result = shell.requestFullscreen();
        result?.catch?.(() => {});
      } catch { /* La vista inmersiva CSS continúa como alternativa. */ }
    }
    $('#arcade-mount', shell).focus?.({ preventScroll: true });
  }

  function syncFullscreenButton() {
    if (!shell?.isConnected) return;
    const button = $('#arcade-fullscreen', shell);
    const enabled = Boolean(document.fullscreenElement);
    button.setAttribute('aria-label', enabled ? 'Salir de pantalla completa' : 'Alternar pantalla completa');
    button.title = enabled ? 'Salir de pantalla completa' : 'Pantalla completa';
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (shell?.requestFullscreen) await shell.requestFullscreen();
      else announce('Tu navegador ya muestra el juego ocupando toda la pantalla disponible.');
    } catch {
      announce('El navegador mantiene el modo inmersivo de AquaViva.');
    }
  }

  function togglePause() {
    if (!current || current.finished) return;
    isPaused = !isPaused;
    $('#arcade-pause-layer', shell).hidden = !isPaused;
    $('#arcade-pause', shell).innerHTML = svgIcon(isPaused ? 'play' : 'pause');
    $('#arcade-pause', shell).setAttribute('aria-label', isPaused ? 'Continuar juego' : 'Pausar juego');
    if (isPaused) cancelLoop();
    else current.resume?.();
  }

  function announce(message) {
    const status = $('#arcade-live-status', shell);
    if (status) status.textContent = message;
  }

  function setSidebar(copy, controls, goal) {
    $('#arcade-sidebar-copy', shell).textContent = copy;
    $('#arcade-controls-copy', shell).textContent = controls;
    $('#arcade-goal-copy', shell).textContent = goal;
  }

  function setLevel(label) {
    $('#arcade-level', shell).textContent = label;
  }

  function mount(markup) {
    if (!shell?.isConnected) {
      throw new Error('AquaViva Arcade: no existe un shell activo para montar el juego.');
    }
    const node = $('#arcade-mount', shell);
    if (!node) {
      throw new Error('AquaViva Arcade: no se encontró el contenedor #arcade-mount.');
    }
    node.replaceChildren();
    node.insertAdjacentHTML('afterbegin', markup);
    return node;
  }

  function closeGame() {
    stopFrame();
    current = null;
    isPaused = false;
    document.removeEventListener('fullscreenchange', syncFullscreenButton);
    themeObserver?.disconnect();
    themeObserver = null;
    if (document.fullscreenElement && document.exitFullscreen) {
      try { document.exitFullscreen().catch?.(() => {}); } catch { /* no-op */ }
    }
    shell?.remove();
    shell = null;
    document.body.classList.remove('arcade-active');
    previousFocus?.focus?.({ preventScroll: true });
    previousFocus = null;
  }

  function startLoop(tick) {
    cancelLoop();
    let last = performance.now();
    const run = now => {
      if (!shell?.isConnected || !current || current.finished || isPaused) return;
      const dt = clamp((now - last) / 1000, 0, .034);
      last = now;
      tick(now, dt);
      if (shell?.isConnected && current && !current.finished && !isPaused) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
  }

  async function saveGame(gameId, result, title) {
    announce('Guardando progreso en este dispositivo…');
    try {
      await onGameComplete(gameId, result);
      announce('Progreso guardado. Puedes volver a jugar cuando quieras.');
    } catch (error) {
      console.error('AquaViva Arcade: no se pudo guardar el resultado.', error);
      announce('No se pudo guardar el avance. Comprueba el almacenamiento del navegador.');
    }
  }

  function resultPanel({ eyebrow, title, description, score, button, action, stars = 0, meta = '' }) {
    stopFrame();
    const target = $('#arcade-mount', shell);
    target.querySelector('#arcade-result')?.remove();
    target.insertAdjacentHTML('beforeend', `
      <div class="arcade-result-backdrop" id="arcade-result">
        <section class="arcade-result-card" role="status">
          <div class="arcade-result-emblem">${svgIcon('drop')}</div>
          <span class="arcade-result-eyebrow">${eyebrow}</span>
          <h2>${title}</h2>
          <p>${description}</p>
          ${stars ? `<div class="arcade-star-row">${Array.from({ length: 3 }, (_, i) => `<span class="${i < stars ? 'is-earned' : ''}">${svgIcon('star')}</span>`).join('')}</div>` : ''}
          ${score !== undefined ? `<strong class="arcade-result-score">${score}<small> PTS</small></strong>` : ''}
          ${meta ? `<span class="arcade-result-meta">${meta}</span>` : ''}
          <span class="arcade-save-state" id="arcade-save-state">Guardando resultado…</span>
          <button class="arcade-primary-button" id="arcade-result-action">${svgIcon('arrow')} ${button}</button>
        </section>
      </div>`);
    $('#arcade-result-action', target).addEventListener('click', action);
  }

  async function completeGame(gameId, score, total, title, stars = 0) {
    if (!current || current.completed) return;
    // endRiver() detiene la partida antes de mostrar el resultado; permite guardar
    // esa victoria una sola vez al confirmar "Completar desafío".
    current.finished = true;
    current.completed = true;
    sounds.complete();
    const points = Math.round(clamp(score / Math.max(1, total) * 100, 0, 100));
    resultPanel({
      eyebrow: 'DESAFÍO COMPLETADO',
      title,
      description: `Has conseguido ${score} de ${total}. Tu avance queda registrado en AquaViva.`,
      score: points,
      stars,
      button: 'Volver a los juegos',
      action: async () => closeGame(),
      meta: `${score} / ${total} objetivos`,
    });
    await saveGame(gameId, { score, total, percentage: points }, title);
    const save = $('#arcade-save-state', shell);
    if (save) save.textContent = 'Progreso guardado en este dispositivo';
  }

  function context(canvas) {
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    return ctx;
  }

  function scalePoint(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * W / rect.width,
      y: (event.clientY - rect.top) * H / rect.height,
    };
  }

  function roundedRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, width, height, r);
    else {
      ctx.moveTo(x + r, y); ctx.lineTo(x + width - r, y); ctx.quadraticCurveTo(x + width, y, x + width, y + r);
      ctx.lineTo(x + width, y + height - r); ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      ctx.lineTo(x + r, y + height); ctx.quadraticCurveTo(x, y + height, x, y + height - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    }
    ctx.closePath();
  }

  function drawStar(ctx, x, y, radius, rotation = -Math.PI / 2) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? radius * .43 : radius;
      const a = rotation + i * Math.PI / 5;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawScrew(ctx, x, y, radius = 8) {
    const g = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, radius);
    g.addColorStop(0, '#f4f1da'); g.addColorStop(.5, '#a5aaa0'); g.addColorStop(1, '#515b57');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(28,42,39,.5)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - radius * .45, y); ctx.lineTo(x + radius * .45, y); ctx.stroke();
  }

  // ---------------------------------------------------------------------------
  // GAME 01 — GOTA AL VASO: cuerda, estrellas, gravedad, plataformas y ventilador.
  // ---------------------------------------------------------------------------

  function startDropGame() {
    current = { id: 'drop', level: 0, points: 0, retries: 0, finished: false, elapsed: 0, particles: [], totalStars: 0 };
    createShell('drop', 'Gota al vaso', 'NIVEL 1 / 5');
    setSidebar('Rescata la gota y reúne las tres estrellas antes de llegar al vaso.', 'Desliza sobre la cuerda para cortarla. Toca el ventilador para encenderlo.', 'Recoge tres estrellas y aterriza dentro del vaso.');
    renderDropLevel();
  }

  function renderDropLevel() {
    stopFrame();
    const game = current;
    const config = structuredClone(DROP_LEVELS[game.level]);
    game.config = config;
    game.drop = {
      attached: true, angle: config.angle, angularVelocity: config.angularVelocity,
      x: config.anchor.x + Math.sin(config.angle) * config.length,
      y: config.anchor.y + Math.cos(config.angle) * config.length,
      vx: 0, vy: 0, radius: 22,
    };
    game.stars = config.stars.map((star, index) => ({ ...star, collected: false, phase: index * 1.7 }));
    game.elapsed = 0;
    game.levelWon = false;
    game.splashing = false;
    game.drag = null;
    setLevel(`NIVEL ${game.level + 1} / ${DROP_LEVELS.length}`);
    const mountNode = mount(`
      <section class="drop-game-layout">
        <div class="drop-hud">
          <div><span>NIVEL</span><strong id="drop-level-name">${config.name}</strong></div>
          <div class="drop-hud-stat"><span>ESTRELLAS</span><strong id="drop-stars">0 / 3</strong></div>
          <div class="drop-hud-stat"><span>INTENTOS</span><strong id="drop-retries">${game.retries}</strong></div>
        </div>
        <div class="drop-scene-frame">
          <canvas id="drop-scene" class="arcade-canvas drop-scene" width="${W}" height="${H}" aria-label="Escena de juego de física Gota al vaso"></canvas>
          <div class="drop-tool-hint" id="drop-tool-hint">DESLIZA SOBRE LA CUERDA PARA CORTAR</div>
        </div>
        <div class="drop-control-row">
          <button class="arcade-secondary-button drop-restart" id="drop-restart">${svgIcon('restart')} Reiniciar nivel</button>
          <p id="drop-status" class="drop-status" role="status">${config.subtitle}</p>
        </div>
        ${config.fan ? `<button class="drop-fan-switch" id="drop-fan-switch" aria-pressed="false">${svgIcon('wind')} <span><b>VENTILADOR</b><small>APAGADO · TOCA PARA ENCENDER</small></span><i class="drop-switch-knob"></i></button>` : ''}
        ${config.gate ? `<button class="drop-gate-switch" id="drop-gate-switch" aria-pressed="false"><span class="drop-switch-light"></span><span><b>COMPUERTA</b><small>TOCA PARA ABRIR EL PASO</small></span></button>` : ''}
      </section>`);
    const canvas = $('#drop-scene', mountNode);
    const ctx = context(canvas);

    if (config.fan) {
      $('#drop-fan-switch', mountNode).addEventListener('click', () => {
        config.fan.active = !config.fan.active;
        const button = $('#drop-fan-switch', mountNode);
        button.classList.toggle('is-on', config.fan.active);
        button.setAttribute('aria-pressed', String(config.fan.active));
        $('small', button).textContent = config.fan.active ? 'ENCENDIDO · CORRIENTE ACTIVA' : 'APAGADO · TOCA PARA ENCENDER';
        announce(config.fan.active ? 'Ventilador encendido. La corriente de aire ya empuja la gota.' : 'Ventilador apagado. La corriente de aire se ha detenido.');
        sounds.play(config.fan.active ? 690 : 300, .08, 'triangle');
      });
    }
    if (config.gate) {
      $('#drop-gate-switch', mountNode).addEventListener('click', () => {
        config.gate.open = !config.gate.open;
        if (config.switch) config.switch.active = config.gate.open;
        $('#drop-gate-switch', mountNode).classList.toggle('is-on', config.gate.open);
        $('#drop-gate-switch', mountNode).setAttribute('aria-pressed', String(config.gate.open));
        $('small', $('#drop-gate-switch', mountNode)).textContent = config.gate.open ? 'COMPUERTA ABIERTA' : 'TOCA PARA ABRIR EL PASO';
        sounds.correct();
      });
    }
    $('#drop-restart', mountNode).addEventListener('click', () => {
      game.retries++;
      renderDropLevel();
    });

    let pointer = null;
    canvas.addEventListener('pointerdown', event => {
      const point = scalePoint(canvas, event);
      if (config.fan && distance(point, config.fan) < 72) {
        $('#drop-fan-switch', mountNode)?.click();
        return;
      }
      if (config.gate && distance(point, config.switch) < 62) {
        $('#drop-gate-switch', mountNode)?.click();
        return;
      }
      if (!game.drop.attached) return;
      pointer = point;
      canvas.setPointerCapture?.(event.pointerId);
    });
    canvas.addEventListener('pointerup', event => {
      if (!pointer || !game.drop.attached) { pointer = null; return; }
      const end = scalePoint(canvas, event);
      const cutDistance = segmentDistance(pointer, end, config.anchor, game.drop);
      if (cutDistance < 27 || segmentDistance(pointer, end, config.anchor, game.drop) < 35 && distance(pointer, end) > 8) {
        cutRope(game);
      }
      pointer = null;
    });
    canvas.addEventListener('pointercancel', () => { pointer = null; });
    const updateCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      const width = Math.round(rect.width * ratio), height = Math.round(rect.height * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        // Se conserva el sistema virtual de 600 x 900 usando un transform.
        canvas.width = width; canvas.height = height;
      }
    };
    resizeHandler = updateCanvas;
    window.addEventListener('resize', resizeHandler);
    game.resume = () => startLoop((now, dt) => {
      game.elapsed += dt;
      updateDropPhysics(game, dt);
      drawDropScene(ctx, canvas, game);
      updateDropHud(game);
    });
    startLoop((now, dt) => {
      game.elapsed += dt;
      updateDropPhysics(game, dt);
      drawDropScene(ctx, canvas, game);
      updateDropHud(game);
    });
    updateCanvas();
  }

  function segmentDistance(a, b, c, d) {
    const cross = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    const on = (p, q, r) => q.x >= Math.min(p.x, r.x) - .001 && q.x <= Math.max(p.x, r.x) + .001 && q.y >= Math.min(p.y, r.y) - .001 && q.y <= Math.max(p.y, r.y) + .001;
    const o1 = cross(a,b,c), o2 = cross(a,b,d), o3 = cross(c,d,a), o4 = cross(c,d,b);
    const intersects = ((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))
      || (Math.abs(o1) < .001 && on(a,c,b)) || (Math.abs(o2) < .001 && on(a,d,b))
      || (Math.abs(o3) < .001 && on(c,a,d)) || (Math.abs(o4) < .001 && on(c,b,d));
    if (intersects) return 0;
    const pointToLine = (p, q, r) => {
      const dx = r.x - q.x, dy = r.y - q.y;
      const t = clamp(((p.x - q.x) * dx + (p.y - q.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      return Math.hypot(p.x - q.x - t * dx, p.y - q.y - t * dy);
    };
    return Math.min(pointToLine(a,c,d), pointToLine(b,c,d), pointToLine(c,a,b), pointToLine(d,a,b));
  }

  function cutRope(game) {
    const drop = game.drop, config = game.config;
    if (!drop.attached) return;
    drop.attached = false;
    drop.vx = Math.cos(drop.angle) * drop.angularVelocity * config.length * 1.7;
    drop.vy = -Math.sin(drop.angle) * drop.angularVelocity * config.length * 1.7;
    if (Math.abs(drop.vx) < 75) drop.vx += (config.cup.x + config.cup.w / 2 - drop.x) * .28;
    announce('Cuerda cortada. Guía la gota con la corriente de aire.');
    $('#drop-tool-hint', shell).textContent = 'GOTA LIBRE · ACTIVA LA CORRIENTE SI LA NECESITAS';
    sounds.play(560, .1, 'triangle');
  }

  function updateDropPhysics(game, dt) {
    const config = game.config, drop = game.drop;
    const gravity = 760;
    if (drop.attached) {
      drop.angularVelocity += -(gravity / config.length) * Math.sin(drop.angle) * dt;
      // The fan also pushes the pendulum before the rope is cut. Previously the
      // attached-state early return meant the switch changed visually but had no
      // physical effect until after cutting the rope.
      if (config.fan?.active) {
        const fan = config.fan;
        const dx = drop.x - fan.x;
        const dist = Math.hypot(dx, drop.y - fan.y);
        // The pendulum can sit above the fan's visible cone. Use a wider
        // influence radius while attached so airflow is perceptible before cutting.
        const inAirStream = dx * fan.dir > -30 && dist < fan.radius * 1.15;
        if (inAirStream) {
          const falloff = clamp(1 - dist / (fan.radius * 1.15), .12, 1);
          drop.angularVelocity += Math.cos(drop.angle) * fan.dir
            * fan.strength * falloff / config.length * dt * .72;
        }
      }
      drop.angularVelocity *= .999;
      drop.angle += drop.angularVelocity * dt;
      drop.x = config.anchor.x + Math.sin(drop.angle) * config.length;
      drop.y = config.anchor.y + Math.cos(drop.angle) * config.length;
      return;
    }
    const previous = { x: drop.x, y: drop.y };
    drop.vy += gravity * dt;
    if (config.fan?.active) {
      const fan = config.fan;
      const dx = drop.x - fan.x, dy = drop.y - fan.y;
      const dist = Math.hypot(dx, dy);
      const cone = dx * fan.dir > -30 && dist < fan.radius && dy > -fan.radius * .65 && dy < fan.radius * .8;
      if (cone) {
        const falloff = clamp(1 - dist / fan.radius, .12, 1);
        drop.vx += fan.dir * fan.strength * falloff * dt;
        drop.vy -= 65 * falloff * dt;
      }
    }
    drop.vx *= .998;
    drop.x += drop.vx * dt;
    drop.y += drop.vy * dt;

    config.platforms.forEach(platform => {
      if (drop.x + drop.radius > platform.x && drop.x - drop.radius < platform.x + platform.w
          && previous.y + drop.radius <= platform.y + 8 && drop.y + drop.radius >= platform.y && drop.vy > 0) {
        drop.y = platform.y - drop.radius;
        drop.vy = -Math.abs(drop.vy) * platform.bounce;
        drop.vx *= .92;
      }
    });
    if (config.gate && !config.gate.open) {
      const gate = config.gate;
      if (drop.x + drop.radius > gate.x && drop.x - drop.radius < gate.x + gate.w && drop.y + drop.radius > gate.y && drop.y - drop.radius < gate.y + gate.h) {
        const left = drop.x < gate.x + gate.w / 2;
        drop.x = left ? gate.x - drop.radius : gate.x + gate.w + drop.radius;
        drop.vx = left ? -Math.abs(drop.vx) * .38 : Math.abs(drop.vx) * .38;
      }
    }
    if (config.hazards.some(hazard => Math.hypot(drop.x - hazard.x, drop.y - hazard.y) < drop.radius + hazard.r)) {
      dropSplash(game, 'La gota chocó con un obstáculo. Prueba otro momento para cortar.');
      return;
    }
    if (drop.x < 18 || drop.x > W - 18 || drop.y > H - 34) {
      dropSplash(game, 'La gota se salió del recorrido. Puedes intentarlo otra vez.');
      return;
    }
    game.stars.forEach((star, index) => {
      if (!star.collected && distance(drop, star) < 38) {
        star.collected = true;
        game.totalStars++;
        for (let i = 0; i < 16; i++) game.particles.push({ x: star.x, y: star.y, vx: random(-150,150), vy: random(-180,80), life: random(.35,.8), max: .8 });
        sounds.correct();
      }
    });
    const cup = config.cup;
    const insideCup = drop.y + drop.radius > cup.y + 8 && drop.x > cup.x + 21 && drop.x < cup.x + cup.w - 21 && drop.y < cup.y + 90;
    if (insideCup) winDropLevel(game);
  }

  function dropSplash(game, message) {
    if (game.finished || game.levelWon || game.splashing) return;
    game.splashing = true;
    game.retries++;
    const status = $('#drop-status', shell);
    if (status) status.textContent = message + ' Reintentando…';
    sounds.wrong();
    setTimeout(() => {
      if (current !== game || !shell?.isConnected || game.finished || game.levelWon) return;
      renderDropLevel();
    }, 850);
  }

  function winDropLevel(game) {
    if (game.levelWon || game.finished) return;
    game.levelWon = true;
    stopFrame();
    const stars = game.stars.filter(item => item.collected).length;
    const bonus = stars * 110 + Math.max(0, 120 - game.retries * 15);
    game.points += bonus;
    const last = game.level === DROP_LEVELS.length - 1;
    resultPanel({
      eyebrow: 'VASO LLENO',
      title: last ? '¡Gota a salvo!' : '¡Nivel superado!',
      description: `Rescataste la gota y reuniste ${stars} de 3 estrellas. ${game.config.name}.`,
      score: bonus,
      stars,
      button: last ? 'Completar desafío' : 'Siguiente nivel',
      action: async () => {
        if (last) await completeGame('drop', game.points, DROP_LEVELS.length * 450, 'Gota al vaso', stars);
        else { game.level++; renderDropLevel(); }
      },
      meta: `Intentos en el nivel: ${game.retries + 1}`,
    });
  }

  function updateDropHud(game) {
    const stars = $('#drop-stars', shell);
    const retries = $('#drop-retries', shell);
    if (stars) stars.textContent = `${game.stars.filter(s => s.collected).length} / 3`;
    if (retries) retries.textContent = String(game.retries);
  }

  function drawCardboard(ctx) {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#f0c995'); bg.addColorStop(.48, '#dba46a'); bg.addColorStop(1, '#be8050');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.save();
    roundedRect(ctx, 24, 25, W - 48, H - 50, 35);
    const paper = ctx.createLinearGradient(0, 40, W, H);
    paper.addColorStop(0, '#f4d8ad'); paper.addColorStop(.5, '#e7bd89'); paper.addColorStop(1, '#d7a574');
    ctx.fillStyle = paper; ctx.fill();
    ctx.strokeStyle = 'rgba(107,65,35,.32)'; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,245,215,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(42, 90); ctx.lineTo(42, H - 90); ctx.moveTo(W - 42, 90); ctx.lineTo(W - 42, H - 90); ctx.stroke();

    // Textura sutil de fibra de cartón.
    for (let i = 0; i < 145; i++) {
      const x = 48 + (i * 73 % 504);
      const y = 65 + (i * 137 % 770);
      ctx.strokeStyle = i % 3 ? 'rgba(125,75,40,.07)' : 'rgba(255,244,214,.15)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18 + i % 17, y + (i % 2 ? 1 : -1)); ctx.stroke();
    }
    // Parches de papel con canto doblado.
    [[85,370,195,170], [345,250,170,135], [70,625,205,135]].forEach(([x,y,w,h], i) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(i === 1 ? .04 : -.025);
      ctx.fillStyle = 'rgba(190,135,79,.22)'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(137,85,48,.14)'; ctx.lineWidth = 2; ctx.strokeRect(0, 0, w, h);
      for (let line = 15; line < h; line += 23) {
        ctx.strokeStyle = 'rgba(137,85,48,.1)'; ctx.beginPath(); ctx.moveTo(8, line); ctx.lineTo(w - 9, line); ctx.stroke();
      }
      ctx.restore();
    });
    // Pliegues del embalaje.
    ctx.strokeStyle = 'rgba(116,72,39,.16)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(300, 20); ctx.lineTo(300, 78); ctx.moveTo(300, H - 70); ctx.lineTo(300, H - 18); ctx.stroke();
    ctx.restore();
  }

  function drawDropCharacter(ctx, x, y, radius, time) {
    ctx.save(); ctx.translate(x, y + Math.sin(time * 5) * 1.2);
    ctx.shadowColor = 'rgba(15,99,117,.28)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    const grad = ctx.createLinearGradient(-radius, -radius, radius, radius);
    grad.addColorStop(0, '#c8f7fa'); grad.addColorStop(.36, '#46cbdc'); grad.addColorStop(1, '#13899d');
    ctx.fillStyle = grad; ctx.strokeStyle = '#0a6578'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, -radius * 1.45); ctx.bezierCurveTo(radius * .42, -radius * .62, radius * 1.06, -radius * .12, radius, radius * .48);
    ctx.bezierCurveTo(radius * .92, radius * 1.25, radius * .5, radius * 1.52, 0, radius * 1.52);
    ctx.bezierCurveTo(-radius * .5, radius * 1.52, -radius * .92, radius * 1.25, -radius, radius * .48);
    ctx.bezierCurveTo(-radius * 1.06, -radius * .12, -radius * .42, -radius * .62, 0, -radius * 1.45);
    ctx.fill(); ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-radius * .36, radius * .08, radius * .13, radius * .28, -.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#063c4a';
    ctx.beginPath(); ctx.arc(-radius * .3, radius * .35, radius * .11, 0, Math.PI * 2); ctx.arc(radius * .28, radius * .35, radius * .11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#063c4a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, radius * .63, radius * .23, .15, Math.PI - .15); ctx.stroke();
    ctx.restore();
  }

  function drawFan(ctx, fan, time) {
    const { x, y, radius, active, dir } = fan;
    const cone = ctx.createLinearGradient(x, y, x + dir * radius, y + 20);
    cone.addColorStop(0, active ? 'rgba(51,179,190,.32)' : 'rgba(255,255,255,.07)');
    cone.addColorStop(1, 'rgba(51,179,190,0)');
    ctx.save();
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(x, y - 42); ctx.lineTo(x + dir * radius, y - 130); ctx.lineTo(x + dir * radius, y + 130); ctx.lineTo(x, y + 42); ctx.closePath(); ctx.fill();
    if (active) {
      for (let i = 0; i < 8; i++) {
        const phase = (time * 125 + i * 86) % radius;
        const px = x + dir * phase;
        const py = y + Math.sin(time * 3 + i * 1.8) * (22 + phase * .28);
        ctx.strokeStyle = `rgba(255,255,255,${.58 - phase / radius * .35})`;
        ctx.lineWidth = 4 - phase / radius * 2;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + dir * 22, py - 12, px + dir * 42, py); ctx.stroke();
      }
    }
    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(63,47,28,.25)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#65736e'; ctx.strokeStyle = '#374d47'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#aab9ae'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.rotate(time * (active ? 10 : .5));
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      const blade = ctx.createLinearGradient(0, -7, 0, -42);
      blade.addColorStop(0, '#f3d18a'); blade.addColorStop(1, '#a56f36');
      ctx.fillStyle = blade; ctx.beginPath(); ctx.ellipse(0, -27, 11, 23, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(81,55,30,.35)'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = '#d8e4d8'; ctx.strokeStyle = '#6c7c70'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = active ? '#9fe36b' : '#d5a45e';
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#74502f'; ctx.font = '900 16px "Nunito Sans",sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(active ? 'CORRIENTE ACTIVA' : 'VENTILADOR APAGADO', x, y + 82);
    ctx.textAlign = 'left';
  }

  function drawSwitch(ctx, sw, time) {
    ctx.save(); ctx.translate(sw.x, sw.y);
    ctx.shadowColor = 'rgba(76,52,28,.22)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#566863'; ctx.strokeStyle = '#314843'; ctx.lineWidth = 5;
    roundedRect(ctx, -38, -30, 76, 60, 13); ctx.fill(); ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = sw.active ? '#99db6c' : '#d9b064';
    roundedRect(ctx, -23, -21, 46, 42, 10); ctx.fill();
    ctx.fillStyle = sw.active ? '#f7ffdc' : '#fff0cd';
    ctx.beginPath(); ctx.arc(sw.active ? 10 : -10, 0, 12, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#74502f'; ctx.font = '900 14px "Nunito Sans",sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(sw.active ? 'ABIERTO' : 'INTERRUPTOR', sw.x, sw.y + 54); ctx.textAlign = 'left';
  }

  function drawDropScene(ctx, canvas, game) {
    const dpr = canvas.width / W;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCardboard(ctx);
    const config = game.config, drop = game.drop;
    // Marcadores superiores de las tres estrellas.
    for (let i = 0; i < 3; i++) {
      ctx.save(); ctx.shadowColor = game.stars[i].collected ? '#f5d341' : 'transparent'; ctx.shadowBlur = 14;
      drawStar(ctx, 245 + i * 55, 78, 18);
      ctx.fillStyle = game.stars[i].collected ? '#ffe16d' : 'rgba(255,255,255,.22)';
      ctx.strokeStyle = game.stars[i].collected ? '#cb932d' : 'rgba(120,81,47,.5)'; ctx.lineWidth = 3; ctx.fill(); ctx.stroke(); ctx.restore();
    }
    // Vaso transparente sobre la superficie de cartón.
    const cup = config.cup;
    ctx.save();
    ctx.shadowColor = 'rgba(67,55,43,.22)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
    ctx.fillStyle = 'rgba(218,247,242,.28)'; ctx.strokeStyle = '#6e9fa0'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(cup.x, cup.y); ctx.lineTo(cup.x + 13, cup.y + 112);
    ctx.quadraticCurveTo(cup.x + cup.w / 2, cup.y + 135, cup.x + cup.w - 13, cup.y + 112);
    ctx.lineTo(cup.x + cup.w, cup.y); ctx.stroke();
    ctx.fillStyle = 'rgba(72,191,198,.22)'; ctx.fillRect(cup.x + 11, cup.y + 48, cup.w - 22, 65);
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(cup.x + cup.w / 2, cup.y, cup.w / 2, 15, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // Plataformas con acabado de madera.
    config.platforms.forEach(platform => {
      ctx.save(); ctx.shadowColor = 'rgba(62,44,28,.2)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
      const grad = ctx.createLinearGradient(0, platform.y, 0, platform.y + platform.h);
      grad.addColorStop(0, '#b97b45'); grad.addColorStop(.5, '#e4b476'); grad.addColorStop(1, '#865431');
      ctx.fillStyle = grad; ctx.strokeStyle = '#744b2e'; ctx.lineWidth = 4;
      roundedRect(ctx, platform.x, platform.y, platform.w, platform.h, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,235,189,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(platform.x + 12, platform.y + 5); ctx.lineTo(platform.x + platform.w - 12, platform.y + 5); ctx.stroke();
      ctx.restore();
    });
    config.hazards.forEach(hazard => {
      ctx.fillStyle = '#686a65'; ctx.strokeStyle = '#3c4740'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(hazard.x, hazard.y, hazard.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.23)'; ctx.beginPath(); ctx.arc(hazard.x - 10, hazard.y - 12, 8, 0, Math.PI * 2); ctx.fill();
    });
    if (config.gate) {
      const gate = config.gate;
      if (gate.open) {
        ctx.strokeStyle = 'rgba(54,169,164,.4)'; ctx.lineWidth = 5; ctx.setLineDash([12, 14]); ctx.strokeRect(gate.x, gate.y, gate.w, gate.h); ctx.setLineDash([]);
      } else {
        const metal = ctx.createLinearGradient(gate.x, 0, gate.x + gate.w, 0);
        metal.addColorStop(0, '#52645d'); metal.addColorStop(.5, '#d8d4bc'); metal.addColorStop(1, '#46544f');
        ctx.fillStyle = metal; ctx.strokeStyle = '#34423e'; ctx.lineWidth = 4; roundedRect(ctx, gate.x, gate.y, gate.w, gate.h, 6); ctx.fill(); ctx.stroke();
        for (let y = gate.y + 14; y < gate.y + gate.h; y += 32) { ctx.fillStyle = '#e1b45b'; ctx.fillRect(gate.x - 6, y, gate.w + 12, 9); }
      }
    }
    if (config.fan) drawFan(ctx, config.fan, game.elapsed);
    if (config.switch) drawSwitch(ctx, { ...config.switch, x: config.switch.x, y: config.switch.y }, game.elapsed);
    // Estrellas en el escenario.
    game.stars.forEach(star => {
      if (star.collected) return;
      const pulse = 1 + Math.sin(game.elapsed * 5 + star.phase) * .1;
      ctx.save(); ctx.translate(star.x, star.y); ctx.scale(pulse, pulse);
      ctx.shadowColor = '#fff17b'; ctx.shadowBlur = 24;
      drawStar(ctx, 0, 0, 24, game.elapsed * .5 - Math.PI / 2);
      ctx.fillStyle = '#ffe35c'; ctx.strokeStyle = '#fff7bf'; ctx.lineWidth = 4; ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    // Tornillo de anclaje y cuerda.
    if (drop.attached) {
      ctx.strokeStyle = '#453d33'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(config.anchor.x, config.anchor.y); ctx.lineTo(drop.x, drop.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,242,211,.65)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(config.anchor.x - 2, config.anchor.y); ctx.lineTo(drop.x - 2, drop.y); ctx.stroke();
    }
    ctx.save(); ctx.translate(config.anchor.x, config.anchor.y);
    const anchorGrad = ctx.createRadialGradient(-5, -5, 2, 0, 0, 17);
    anchorGrad.addColorStop(0, '#e7f1e9'); anchorGrad.addColorStop(.5, '#78a9b0'); anchorGrad.addColorStop(1, '#305d66');
    ctx.fillStyle = anchorGrad; ctx.strokeStyle = '#234c53'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d7e9e5'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    drawDropCharacter(ctx, drop.x, drop.y, drop.radius, game.elapsed);
    // Partículas de estrellas.
    game.particles = game.particles.filter(p => p.life > 0);
    game.particles.forEach(p => {
      p.life -= 1 / 60; p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 180 / 60;
      ctx.globalAlpha = clamp(p.life / p.max, 0, 1); ctx.fillStyle = '#ffe36c'; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    });
    // Texto de ayuda dentro del lienzo.
    ctx.fillStyle = 'rgba(100,65,36,.75)'; ctx.font = '900 15px "Nunito Sans",sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(drop.attached ? 'CORTA LA CUERDA CON UN DESLIZAMIENTO' : 'CONDUCE LA GOTA HASTA EL VASO', W / 2, 856);
    ctx.textAlign = 'left';
  }

  // ---------------------------------------------------------------------------
  // GAME 02 — PLOMERÍA RELÁMPAGO: tablero metálico, tuberías y flujo animado.
  // ---------------------------------------------------------------------------

  function startPipeGame() {
    current = { id: 'pipes', level: 0, score: 0, finished: false };
    createShell('pipes', 'Plomería relámpago', 'RED 1 / 6');
    setSidebar('Repara la red para que el agua viaje desde la toma hasta la ducha.', 'Toca una pieza para girarla 90 grados. Usa una pista si te atoras.', 'Conecta la entrada IN con la salida OUT. Después pulsa Probar flujo.');
    renderPipeLevel();
  }

  const DIRECTIONS = ['N', 'E', 'S', 'W'];
  const DELTAS = { N: [-1,0], E: [0,1], S: [1,0], W: [0,-1] };
  const rotateDir = (direction, turns) => DIRECTIONS[(DIRECTIONS.indexOf(direction) + turns + 4) % 4];
  const oppositeDir = direction => rotateDir(direction, 2);
  function directionBetween(a, b) {
    if (b[0] < a[0]) return 'N';
    if (b[0] > a[0]) return 'S';
    if (b[1] > a[1]) return 'E';
    return 'W';
  }
  function intendedPorts(path, index) {
    const cell = path[index], ports = [];
    ports.push(index === 0 ? 'W' : directionBetween(cell, path[index - 1]));
    ports.push(index === path.length - 1 ? 'E' : directionBetween(cell, path[index + 1]));
    return ports;
  }
  function currentPorts(cell) { return cell.ports.map(port => rotateDir(port, cell.rotation)); }
  function buildPipeGrid(path) {
    const size = 5, cells = Array(size * size).fill(null);
    const route = new Set(path.map(([r,c]) => `${r},${c}`));
    path.forEach((point, index) => {
      const ports = intendedPorts(path, index);
      const turns = Math.floor(Math.random() * 4);
      cells[point[0] * size + point[1]] = {
        ports, rotation: turns, kind: oppositeDir(ports[0]) === ports[1] ? 'straight' : 'elbow',
        route: true, initialRotation: turns,
      };
    });
    const shapes = [['N','S'],['E','W'],['N','E'],['E','S'],['S','W'],['W','N']];
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
      if (route.has(`${r},${c}`) || Math.random() < .24) continue;
      const ports = shapes[Math.floor(Math.random() * shapes.length)];
      cells[r * size + c] = { ports, rotation: Math.floor(Math.random() * 4), kind: oppositeDir(ports[0]) === ports[1] ? 'straight' : 'elbow', route: false };
    }
    return { size, cells, start: path[0], goal: path[path.length - 1] };
  }

  function countMinRotations(game) {
    const path = game.levelData?.path;
    if (!Array.isArray(path)) return 0;
    const size = game.grid?.size || 5;
    return path.reduce((count, [r,c]) => {
      const cell = game.grid.cells[r * size + c];
      if (!cell) return count;
      const start = cell.initialRotation ?? cell.rotation;
      const valid = [0,1,2,3].filter(turns => {
        const ports = cell.ports.map(port => rotateDir(port, start + turns)).sort().join('');
        return ports === cell.ports.slice().sort().join('');
      });
      return count + (valid.length ? Math.min(...valid) : 0);
    }, 0);
  }

  function tracePipeGrid(game) {
    const grid = game.grid, size = grid.size;
    const startIndex = grid.start[0] * size + grid.start[1];
    const goalIndex = grid.goal[0] * size + grid.goal[1];
    const queue = [startIndex], visited = new Set([startIndex]), parent = new Map();
    let solved = false;
    while (queue.length) {
      const index = queue.shift(), r = Math.floor(index / size), c = index % size;
      const cell = grid.cells[index];
      if (!cell) continue;
      const ports = currentPorts(cell);
      if (index === goalIndex && ports.includes('E')) { solved = true; break; }
      for (const dir of ports) {
        if (index === startIndex && dir === 'W') continue;
        const [dr,dc] = DELTAS[dir], nr = r + dr, nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= size || nc >= size) continue;
        const nextIndex = nr * size + nc, next = grid.cells[nextIndex];
        if (!next || visited.has(nextIndex) || !currentPorts(next).includes(oppositeDir(dir))) continue;
        visited.add(nextIndex); parent.set(nextIndex, index); queue.push(nextIndex);
      }
    }
    const path = [];
    if (solved) {
      let index = goalIndex;
      while (index !== undefined) { path.unshift(index); index = parent.get(index); }
    }
    return { solved, visited: [...visited], path };
  }

  function renderPipeSvg(cell, wet) {
    const ports = currentPorts(cell);
    const coords = { N: [50,5], E: [95,50], S: [50,95], W: [5,50] };
    const lines = ports.map(dir => `M50 50 L${coords[dir][0]} ${coords[dir][1]}`).join(' ');
    const couplers = ports.map(dir => {
      const [x,y] = coords[dir];
      if (dir === 'N' || dir === 'S') return `<rect x="${x-13}" y="${dir === 'N' ? y+8 : y-20}" width="26" height="12" rx="3" class="pipe-brass"/>`;
      return `<rect x="${dir === 'W' ? x+8 : x-20}" y="${y-13}" width="12" height="26" rx="3" class="pipe-brass"/>`;
    }).join('');
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="${lines}" fill="none" stroke="#465653" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${lines}" fill="none" stroke="#dfe5dc" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${lines}" fill="none" stroke="${wet ? '#35c9e3' : '#f7f4e6'}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      ${couplers}
      <circle cx="50" cy="50" r="14" fill="#b5c2b9" stroke="#5b6b64" stroke-width="4"/>
      <circle cx="50" cy="50" r="6" fill="${wet ? '#4de1ed' : '#d7e2d9'}"/>
    </svg>`;
  }

  function renderPipeLevel() {
    stopFrame();
    const game = current, level = PIPE_LEVELS[game?.level];
    if (!shell?.isConnected || !game || !level) {
      console.error('AquaViva: no se pudo renderizar el nivel de tuberías.', { game, level });
      return;
    }
    game.levelData = level;
    game.grid = buildPipeGrid(level.path);
    game.moves = 0;
    game.wet = [];
    game.hintCell = -1;
    game.checking = false;
    game.optimalMoves = countMinRotations(game);
    setLevel(`RED ${game.level + 1} / ${PIPE_LEVELS.length}`);
    const node = mount(`
      <section class="pipe-game-layout">
        <div class="pipe-hud">
          <div><span>RED HIDRÁULICA</span><strong>${level.name}</strong></div>
          <div class="pipe-hud-stat"><span>GIROS</span><strong id="pipe-moves">0</strong></div>
          <div class="pipe-hud-stat"><span>NIVEL</span><strong>${game.level + 1} / 6</strong></div>
        </div>
        <div class="pipe-instruction"><span class="pipe-flow-pulse"></span><p>Conecta la toma de agua con la salida. Las uniones deben encajar por completo.</p></div>
        <div class="pipe-machine">
          <div class="pipe-machine-rail"><span class="pipe-rail-label">AQUAVIVA · SISTEMA DE DISTRIBUCIÓN</span><span class="pipe-rail-light"></span></div>
          <div class="pipe-board-wrap">
            <div class="pipe-board" id="pipe-board" role="group" aria-label="Tablero de conexiones hidráulicas de cinco por cinco"></div>
          </div>
          <div class="pipe-machine-footer"><span>ENTRADA DE AGUA</span><span>SALIDA A DUCHA</span></div>
        </div>
        <div class="pipe-actions">
          <button class="arcade-secondary-button" id="pipe-hint">Ver pista</button>
          <button class="arcade-primary-button" id="pipe-check">Probar flujo ${svgIcon('arrow')}</button>
        </div>
        <p class="pipe-status" id="pipe-status" role="status">Toca las tuberías para girarlas. Después prueba el flujo.</p>
      </section>`);
    drawPipeBoard(game);
    $('#pipe-hint', node).addEventListener('click', showPipeHint);
    $('#pipe-check', node).addEventListener('click', checkPipeFlow);
  }

  function drawPipeBoard(game) {
    const board = shell?.isConnected ? $('#pipe-board', shell) : null;
    if (!board || !game?.grid || !Array.isArray(game.grid.cells) || game.grid.cells.length !== 25) {
      console.error('AquaViva: contenedor o datos del tablero de tuberías no disponibles.', {
        boardFound: Boolean(board),
        cells: game?.grid?.cells?.length ?? null,
      });
      return;
    }
    const start = game.grid.start[0] * 5 + game.grid.start[1];
    const goal = game.grid.goal[0] * 5 + game.grid.goal[1];
    board.innerHTML = game.grid.cells.map((cell, index) => {
      if (!cell) return '<div class="pipe-empty-cell" aria-hidden="true"></div>';
      const source = index === start, target = index === goal, wet = game.wet.includes(index);
      return `<button type="button" class="pipe-cell ${wet ? 'is-wet' : ''} ${game.hintCell === index ? 'is-hint' : ''} ${source ? 'is-source' : ''} ${target ? 'is-target' : ''}"
        data-pipe-cell="${index}" aria-label="Tubería ${Math.floor(index / 5) + 1}, columna ${index % 5 + 1}. Girar">
        ${renderPipeSvg(cell, wet)}
        ${source ? '<span class="pipe-end-label">IN</span>' : ''}
        ${target ? '<span class="pipe-end-label">OUT</span>' : ''}
        <span class="pipe-tile-screw screw-one"></span><span class="pipe-tile-screw screw-two"></span>
      </button>`;
    }).join('');
    board.onclick = event => {
      const button = event.target.closest('[data-pipe-cell]');
      if (!button || !board.contains(button) || game.checking || game.finished) return;
      const index = Number(button.dataset.pipeCell), cell = game.grid.cells[index];
      if (!Number.isInteger(index) || !cell) return;
      cell.rotation = (cell.rotation + 1) % 4;
      game.moves++;
      game.wet = [];
      game.hintCell = -1;
      const moves = $('#pipe-moves', shell);
      if (moves) moves.textContent = String(game.moves);
      drawPipeBoard(game);
      sounds.play(470, .045, 'triangle');
    };
  }

  function showPipeHint() {
    const game = current;
    const wrong = game.levelData.path.find(([r,c]) => {
      const cell = game.grid.cells[r * 5 + c];
      const targetPorts = cell.ports.slice().sort().join('');
      const livePorts = currentPorts(cell).slice().sort().join('');
      return livePorts !== targetPorts;
    });
    if (!wrong) {
      $('#pipe-status', shell).textContent = 'La ruta principal está orientada. Prueba el flujo para comprobar la conexión.';
      return;
    }
    game.hintCell = wrong[0] * 5 + wrong[1];
    drawPipeBoard(game);
    $('#pipe-status', shell).textContent = `Pista: revisa la pieza de la fila ${wrong[0] + 1}, columna ${wrong[1] + 1}.`;
    sounds.play(620, .06);
  }

  async function checkPipeFlow() {
    const game = current;
    if (game.checking || game.finished) return;
    game.checking = true;
    const button = $('#pipe-check', shell);
    button.disabled = true;
    button.innerHTML = '<span class="arcade-spinner"></span> Presurizando…';
    $('#pipe-status', shell).textContent = 'Comprobando continuidad, uniones y dirección del agua…';
    announce('Presurizando la red hidráulica.');
    await raf();
    await new Promise(resolve => setTimeout(resolve, 620));
    if (current !== game || !shell?.isConnected || game.finished) return;
    const trace = tracePipeGrid(game);
    game.wet = trace.visited;
    game.checking = false;
    drawPipeBoard(game);
    if (trace.solved) {
      const extra = Math.max(0, game.moves - game.optimalMoves);
      const score = Math.max(50, 100 - extra * 4);
      game.score += score;
      sounds.complete();
      const last = game.level === PIPE_LEVELS.length - 1;
      resultPanel({
        eyebrow: 'FLUJO RESTABLECIDO',
        title: last ? '¡Red reparada!' : '¡Agua en camino!',
        description: `La toma IN ya está conectada con OUT. Resolviste la red con ${game.moves} giros.`,
        score,
        stars: extra <= 2 ? 3 : extra <= 5 ? 2 : 1,
        button: last ? 'Completar desafío' : 'Siguiente red',
        action: async () => {
          if (last) await completeGame('pipes', game.score, PIPE_LEVELS.length * 100, 'Plomería relámpago', 3);
          else { game.level++; renderPipeLevel(); }
        },
        meta: `Piezas alcanzadas por el agua: ${trace.visited.length}`,
      });
    } else {
      button.disabled = false;
      button.innerHTML = `Probar flujo ${svgIcon('arrow')}`;
      $('#pipe-status', shell).textContent = `El agua llegó a ${trace.visited.length} piezas, pero encontró una unión abierta. Ajusta las tuberías iluminadas.`;
      announce('Hay una conexión abierta. Revisa las tuberías iluminadas.');
      sounds.wrong();
    }
  }

  // ---------------------------------------------------------------------------
  // GAME 03 — GUARDIANES DEL RÍO: canoa, corriente, objetos y efectos.
  // ---------------------------------------------------------------------------

  function startRiverGame() {
    current = { id: 'river', score: 0, lives: 3, time: 82, target: 15, elapsed: 0, objects: [], particles: [], finished: false, invulnerable: 0, shield: 0, spawn: 0, combo: 0, comboTime: 0, player: { x: W / 2, y: 730, targetX: W / 2, targetY: 730, vx: 0 }, lastTime: performance.now(), pointerDown: false, keys: new Set() };
    createShell('river', 'Guardianes del río', 'MISIÓN 1 / 1');
    setSidebar('Navega por el cauce, recoge los residuos y protege el humedal.', 'Desliza sobre el agua o usa las flechas y WASD. En teléfono también puedes usar los controles laterales.', 'Recoge quince residuos antes de que se agoten las vidas o el tiempo.');
    renderRiverGame();
  }

  function renderRiverGame() {
    const game = current;
    const node = mount(`
      <section class="river-game-layout">
        <div class="river-hud">
          <div><span>RESIDUOS</span><strong id="river-score">0 / 15</strong></div>
          <div><span>VIDAS</span><strong id="river-lives">3</strong></div>
          <div><span>TIEMPO</span><strong id="river-time">82 s</strong></div>
          <div><span>COMBO</span><strong id="river-combo">×1</strong></div>
        </div>
        <div class="river-progress"><span id="river-progress-fill"></span></div>
        <div class="river-playfield">
          <canvas id="river-scene" class="arcade-canvas river-scene" width="${W}" height="${H}" aria-label="Río visto desde arriba. Mueve la canoa para recoger residuos y esquivar obstáculos."></canvas>
          <div class="river-floating-message" id="river-floating-message" aria-live="polite">MANTÉN LIMPIO EL CAUCE</div>
        </div>
        <div class="river-controls">
          <button class="river-steer" data-steer="left" aria-label="Mover canoa a la izquierda"><svg viewBox="0 0 24 24"><path d="m15 4-8 8 8 8"/></svg></button>
          <span>DESLIZA PARA DIRIGIR</span>
          <button class="river-steer" data-steer="right" aria-label="Mover canoa a la derecha"><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg></button>
        </div>
      </section>`);
    const canvas = $('#river-scene', node), ctx = context(canvas);
    let pointer = null;
    canvas.addEventListener('pointerdown', event => {
      pointer = scalePoint(canvas, event);
      game.player.targetX = pointer.x;
      game.player.targetY = clamp(pointer.y, 390, 820);
      canvas.setPointerCapture?.(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (!pointer) return;
      const point = scalePoint(canvas, event);
      game.player.targetX = point.x;
      game.player.targetY = clamp(point.y, 390, 820);
      pointer = point;
    });
    canvas.addEventListener('pointerup', () => { pointer = null; });
    canvas.addEventListener('pointercancel', () => { pointer = null; });

    node.querySelectorAll('[data-steer]').forEach(button => {
      const direction = button.dataset.steer;
      button.addEventListener('pointerdown', event => { event.preventDefault(); game.keys.add(direction); button.setPointerCapture?.(event.pointerId); });
      const release = () => game.keys.delete(direction);
      button.addEventListener('pointerup', release);
      button.addEventListener('pointercancel', release);
      button.addEventListener('lostpointercapture', release);
    });
    keyboardHandler = event => {
      if (current !== game || game.finished || isPaused) return;
      const key = event.key.toLowerCase();
      if (['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s',' '].includes(key)) event.preventDefault();
      if (key === 'arrowleft' || key === 'a') game.keys.add('left');
      if (key === 'arrowright' || key === 'd') game.keys.add('right');
      if (key === 'arrowup' || key === 'w') game.keys.add('up');
      if (key === 'arrowdown' || key === 's') game.keys.add('down');
    };
    const releaseKeys = event => {
      const key = event.key.toLowerCase();
      if (key === 'arrowleft' || key === 'a') game.keys.delete('left');
      if (key === 'arrowright' || key === 'd') game.keys.delete('right');
      if (key === 'arrowup' || key === 'w') game.keys.delete('up');
      if (key === 'arrowdown' || key === 's') game.keys.delete('down');
    };
    keyupHandler = releaseKeys;
    document.addEventListener('keydown', keyboardHandler);
    document.addEventListener('keyup', keyupHandler);
    game.resume = () => startLoop((now, dt) => updateRiver(game, ctx, canvas, now, dt));
    startLoop((now, dt) => updateRiver(game, ctx, canvas, now, dt));
  }

  function spawnRiverObject(game) {
    const roll = Math.random();
    let type = roll < .69 ? ['bottle','can','bag'][Math.floor(Math.random() * 3)]
      : roll < .83 ? 'rock' : roll < .96 ? 'oil' : 'shield';
    const size = type === 'rock' ? random(28,42) : type === 'oil' ? random(30,46) : type === 'shield' ? 22 : random(18,25);
    game.objects.push({
      type, x: random(80, W - 80), y: -50, radius: size,
      speed: random(190,280) + game.score * 3,
      drift: random(-24,24), rotation: random(-.5,.5),
      phase: random(0,Math.PI*2),
    });
  }

  function updateRiver(game, ctx, canvas, now, dt) {
    game.elapsed += dt;
    game.time = Math.max(0, game.time - dt);
    game.spawn += dt;
    game.invulnerable = Math.max(0, game.invulnerable - dt);
    game.shield = Math.max(0, game.shield - dt);
    game.comboTime = Math.max(0, game.comboTime - dt);
    if (!game.comboTime) game.combo = 0;

    const player = game.player;
    if (game.keys.has('left')) player.targetX -= 460 * dt;
    if (game.keys.has('right')) player.targetX += 460 * dt;
    if (game.keys.has('up')) player.targetY -= 380 * dt;
    if (game.keys.has('down')) player.targetY += 380 * dt;
    player.targetX = clamp(player.targetX, 82, W - 82);
    player.targetY = clamp(player.targetY, 440, 825);
    player.vx = (player.targetX - player.x) * 7;
    player.x += player.vx * dt;
    player.y += (player.targetY - player.y) * Math.min(1, dt * 7);

    const spawnInterval = Math.max(.42, .88 - game.score * .016);
    if (game.spawn > spawnInterval) {
      game.spawn = 0;
      spawnRiverObject(game);
    }
    game.objects.forEach(object => {
      object.y += object.speed * dt;
      object.x += (object.drift + Math.sin(game.elapsed * 2 + object.phase) * 18) * dt;
      object.rotation += dt * .7;
    });
    for (let i = game.objects.length - 1; i >= 0; i--) {
      const object = game.objects[i];
      if (distance(player, object) < object.radius + 36) {
        if (['bottle','can','bag'].includes(object.type)) {
          game.score++;
          game.combo = game.comboTime > 0 ? game.combo + 1 : 1;
          game.comboTime = 2.7;
          const bonus = Math.min(5, game.combo - 1);
          for (let p = 0; p < 18; p++) game.particles.push({ x: object.x, y: object.y, vx: random(-140,140), vy: random(-190,70), life: random(.35,.8), max: .8, radius: random(3,6), color: '#d7f5a4' });
          floatRiverMessage(game.combo > 2 ? `COMBO ×${game.combo}` : '¡RESIDUO RECUPERADO!');
          sounds.correct();
        } else if (object.type === 'shield') {
          game.shield = 5;
          floatRiverMessage('ESCUDO ACTIVADO');
          sounds.play(790, .13, 'sine');
          for (let p = 0; p < 24; p++) game.particles.push({ x: object.x, y: object.y, vx: random(-170,170), vy: random(-170,170), life: random(.45,1), max: 1, radius: random(3,6), color: '#83e6e0' });
        } else if (game.shield <= 0 && game.invulnerable <= 0) {
          game.lives--;
          game.invulnerable = 1.5;
          game.combo = 0;
          floatRiverMessage(object.type === 'oil' ? '¡CUIDADO CON EL ACEITE!' : '¡ESQUIVA LOS OBSTÁCULOS!');
          sounds.wrong();
          for (let p = 0; p < 16; p++) game.particles.push({ x: player.x, y: player.y, vx: random(-180,180), vy: random(-180,180), life: random(.3,.7), max: .7, radius: random(3,6), color: '#f3a08b' });
        }
        game.objects.splice(i, 1);
      } else if (object.y > H + 60) game.objects.splice(i, 1);
    }

    // Actualización de partículas y HUD.
    game.particles = game.particles.filter(p => p.life > 0);
    game.particles.forEach(p => { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 210 * dt; });
    $('#river-score', shell).textContent = `${game.score} / ${game.target}`;
    $('#river-lives', shell).textContent = `${game.lives} / 3`;
    $('#river-time', shell).textContent = `${Math.ceil(game.time)} s`;
    $('#river-combo', shell).textContent = `×${Math.max(1, game.combo)}`;
    $('#river-progress-fill', shell).style.width = `${Math.min(100, game.score / game.target * 100)}%`;
    drawRiverScene(ctx, canvas, game);

    if (game.score >= game.target) {
      endRiver(true);
      return;
    }
    if (game.lives <= 0 || game.time <= 0) endRiver(false);
  }

  function floatRiverMessage(message) {
    const target = $('#river-floating-message', shell);
    if (!target) return;
    target.textContent = message;
    target.classList.remove('is-visible');
    void target.offsetWidth;
    target.classList.add('is-visible');
  }

  function drawRiverScene(ctx, canvas, game) {
    const dpr = canvas.width / W;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    // Bosque desenfocado y orillas.
    const forest = ctx.createLinearGradient(0,0,W,H);
    forest.addColorStop(0,'#284f3e'); forest.addColorStop(.55,'#426e49'); forest.addColorStop(1,'#203f34');
    ctx.fillStyle = forest; ctx.fillRect(0,0,W,H);
    for (let i=0;i<28;i++) {
      const x = i < 14 ? 5 + (i*43)%72 : W - 5 - (i*47)%72;
      const y = (i*97 + game.elapsed*52) % H;
      ctx.fillStyle = i%2 ? '#315b43' : '#537b4d';
      ctx.beginPath(); ctx.arc(x,y,18 + (i % 4) * 2.5,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = 'rgba(197,219,143,.18)'; ctx.beginPath(); ctx.arc(x-5,y-7,7,0,Math.PI*2); ctx.fill();
    }
    // Cauce ondulado.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(75,-10);
    ctx.bezierCurveTo(205,140,430,150,510,310);
    ctx.bezierCurveTo(570,490,430,620,495,920);
    ctx.lineTo(104,920);
    ctx.bezierCurveTo(32,700,178,540,100,360);
    ctx.bezierCurveTo(32,220,135,100,75,-10);
    ctx.closePath();
    const water = ctx.createLinearGradient(50,0,560,H);
    water.addColorStop(0,'#2b8e91'); water.addColorStop(.42,'#4eb9b4'); water.addColorStop(1,'#176e7e');
    ctx.fillStyle = water; ctx.fill();
    ctx.clip();
    // Ondas y reflejos dinámicos.
    for (let i=0;i<58;i++) {
      const x = 100 + (i*79 + Math.sin(game.elapsed*1.7+i)*22) % 405;
      const y = (i*97 + game.elapsed*130) % H;
      ctx.strokeStyle = `rgba(224,255,242,${.08 + (i%4)*.025})`;
      ctx.lineWidth = i%5===0 ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+24,y-8,x+48,y); ctx.stroke();
    }
    for (let i=0;i<9;i++) {
      const x = 112 + i*45 + Math.sin(game.elapsed+i)*12;
      const y = (i*113 + game.elapsed*78) % H;
      ctx.fillStyle = 'rgba(190,246,228,.12)'; ctx.beginPath(); ctx.ellipse(x,y,18,4,0,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
    // Vegetación de ribera con posiciones estables: solo se desplaza con la corriente,
    // evitando que las plantas parpadeen por aleatoriedad en cada frame.
    game.reeds ||= Array.from({ length: 18 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      const lane = (i * 37) % 59;
      return {
        side,
        x: side < 0 ? 18 + lane : W - 18 - lane,
        offset: (i * 61) % H,
        bend: 14 + (i % 4) * 3
      };
    });
    game.reeds.forEach(reed => {
      const { side, x, bend } = reed;
      const y = (reed.offset + game.elapsed * 33) % H;
      ctx.strokeStyle = '#9dbb70'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + side * (bend + 6), y - 28, x + side * bend, y - 52); ctx.stroke();
      ctx.fillStyle = '#9bc47e'; ctx.beginPath(); ctx.ellipse(x + side * bend, y - 49, 7, 16, side * .5, 0, Math.PI * 2); ctx.fill();
    });

    game.objects.forEach(object => drawRiverObject(ctx, object, game.elapsed));
    drawCanoe(ctx, game.player, game.elapsed, game.invulnerable > 0 || game.shield > 0);
    if (game.shield > 0) {
      ctx.strokeStyle = `rgba(133,245,231,${.5 + Math.sin(game.elapsed*8)*.25})`;
      ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(game.player.x,game.player.y,59,76,0,0,Math.PI*2); ctx.stroke();
    }
    game.particles.forEach(p => {
      ctx.globalAlpha = clamp(p.life/p.max,0,1); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.radius || 4,0,Math.PI*2); ctx.fill(); ctx.globalAlpha = 1;
    });
  }

  function drawRiverObject(ctx, object, time) {
    ctx.save(); ctx.translate(object.x,object.y); ctx.rotate(object.rotation);
    ctx.shadowColor = 'rgba(7,42,40,.26)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 7;
    if (object.type === 'bottle') {
      const grad=ctx.createLinearGradient(-16,-24,17,25); grad.addColorStop(0,'#e6fbec'); grad.addColorStop(.45,'#73d5c4'); grad.addColorStop(1,'#248a87');
      ctx.fillStyle=grad; ctx.strokeStyle='#246c69'; ctx.lineWidth=3;
      roundedRect(ctx,-13,-23,26,48,8); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#f5e9bd'; ctx.fillRect(-7,-29,14,8);
      ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(-8,-13,4,22);
    } else if (object.type === 'can') {
      const grad=ctx.createLinearGradient(-15,-22,15,20); grad.addColorStop(0,'#fff0b7'); grad.addColorStop(.5,'#e6ae53'); grad.addColorStop(1,'#99632d');
      ctx.fillStyle=grad; ctx.strokeStyle='#79502d'; ctx.lineWidth=3; roundedRect(ctx,-15,-21,30,42,6); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#f8e3a8'; ctx.fillRect(-11,-15,22,4); ctx.fillStyle='#fff4cc'; ctx.fillRect(-9,12,18,3);
    } else if (object.type === 'bag') {
      ctx.fillStyle='#ef927a'; ctx.strokeStyle='#9f5549'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-20,-15); ctx.quadraticCurveTo(-7,-8,-11,-27); ctx.lineTo(11,-27); ctx.quadraticCurveTo(7,-8,20,-15); ctx.lineTo(15,23); ctx.quadraticCurveTo(0,31,-15,23); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (object.type === 'oil') {
      ctx.shadowColor='rgba(247,202,94,.42)'; ctx.shadowBlur=14;
      const oil=ctx.createRadialGradient(-8,-5,2,0,0,object.radius); oil.addColorStop(0,'#253c42'); oil.addColorStop(.5,'#354d50'); oil.addColorStop(1,'rgba(19,47,49,.88)');
      ctx.fillStyle=oil; ctx.beginPath(); ctx.ellipse(0,0,object.radius,object.radius*.62,.1,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='#d4b35e'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(0,0,object.radius*.6,object.radius*.28,0,0,Math.PI*2); ctx.stroke();
    } else if (object.type === 'shield') {
      ctx.shadowColor='#82fff0'; ctx.shadowBlur=22;
      ctx.fillStyle='#c7fff0'; ctx.strokeStyle='#278f91'; ctx.lineWidth=4;
      ctx.beginPath(); ctx.moveTo(0,-24); ctx.lineTo(21,-14); ctx.lineTo(17,11); ctx.lineTo(0,25); ctx.lineTo(-17,11); ctx.lineTo(-21,-14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle='#087f79'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-9,0); ctx.lineTo(-2,8); ctx.lineTo(11,-9); ctx.stroke();
    } else {
      ctx.fillStyle='#78817c'; ctx.strokeStyle='#45554e'; ctx.lineWidth=4;
      ctx.beginPath(); ctx.moveTo(-object.radius*.8,object.radius*.55); ctx.lineTo(-object.radius*.6,-object.radius*.35); ctx.lineTo(-object.radius*.05,-object.radius); ctx.lineTo(object.radius*.65,-object.radius*.6); ctx.lineTo(object.radius,object.radius*.45); ctx.lineTo(0,object.radius*.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.2)'; ctx.beginPath(); ctx.arc(-8,-10,5,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }

  function drawCanoe(ctx, player, time, flashing) {
    ctx.save(); ctx.translate(player.x,player.y);
    if (flashing && Math.floor(time*13)%2) ctx.globalAlpha=.35;
    ctx.shadowColor='rgba(8,41,35,.3)'; ctx.shadowBlur=20; ctx.shadowOffsetY=11;
    const hull=ctx.createLinearGradient(-40,-10,40,18); hull.addColorStop(0,'#815035'); hull.addColorStop(.45,'#d29a5b'); hull.addColorStop(1,'#70442d');
    ctx.fillStyle=hull; ctx.strokeStyle='#593d2c'; ctx.lineWidth=5;
    ctx.beginPath(); ctx.moveTo(0,-67); ctx.quadraticCurveTo(47,-20,42,45); ctx.quadraticCurveTo(0,70,-42,45); ctx.quadraticCurveTo(-47,-20,0,-67); ctx.fill(); ctx.stroke();
    ctx.shadowColor='transparent';
    ctx.strokeStyle='#f2d2a1'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-27,-8); ctx.quadraticCurveTo(0,7,27,-8); ctx.stroke();
    // Navegante ilustrado en silueta vectorial.
    ctx.fillStyle='#244c4d'; ctx.beginPath(); ctx.ellipse(0,-10,21,29,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#d49b71'; ctx.beginPath(); ctx.arc(0,-38,16,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#273a3c'; ctx.beginPath(); ctx.arc(0,-43,17,Math.PI,Math.PI*2); ctx.fill();
    ctx.fillStyle='#e9c16d'; roundedRect(ctx,-17,-7,34,28,9); ctx.fill();
    ctx.restore();
    // Remo animado.
    ctx.save(); ctx.translate(player.x,player.y);
    ctx.rotate(Math.sin(time*5)*.12);
    ctx.strokeStyle='#4a3b2a'; ctx.lineWidth=8; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-55,-4); ctx.lineTo(55,34); ctx.stroke();
    ctx.fillStyle='#bd8950'; ctx.strokeStyle='#79502f'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.ellipse(64,39,12,23,.55,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function endRiver(success) {
    const game = current;
    if (game.finished) return;
    game.finished = true;
    stopFrame();
    const stars = success ? (game.lives === 3 ? 3 : game.lives === 2 ? 2 : 1) : 0;
    const title = success ? 'El humedal está a salvo' : 'El río necesita otro intento';
    const description = success
      ? `Recuperaste ${game.score} residuos y esquivaste los obstáculos. El cauce vuelve a respirar.`
      : `Lograste recuperar ${game.score} de ${game.target} residuos. Reorganiza tu ruta y vuelve a navegar.`;
    resultPanel({
      eyebrow: success ? 'MISIÓN CUMPLIDA' : 'MISIÓN INCOMPLETA',
      title,
      description,
      score: game.score * 35,
      stars,
      button: success ? 'Completar desafío' : 'Volver a intentarlo',
      action: async () => {
        if (success) await completeGame('river', game.score, game.target, 'Guardianes del río', stars);
        else {
          current = { id: 'river', score: 0, lives: 3, time: 82, target: 15, elapsed: 0, objects: [], particles: [], finished: false, invulnerable: 0, shield: 0, spawn: 0, combo: 0, comboTime: 0, player: { x: W/2, y: 730, targetX: W/2, targetY: 730, vx: 0 }, lastTime: performance.now(), pointerDown: false, keys: new Set() };
          renderRiverGame();
        }
      },
      meta: `Vidas restantes: ${game.lives} · Tiempo: ${Math.ceil(game.time)} s`,
    });
  }

  // ---------------------------------------------------------------------------
  // Evaluación final: conserva el <dialog> nativo existente; no forma parte
  // de los tres juegos inmersivos.
  // ---------------------------------------------------------------------------

  function startExam() {
    if (!document.querySelector('#game-modal')) return;
    const modal = $('#game-modal'), content = $('#modal-content'), eyebrow = $('#modal-eyebrow');
    const questions = [...EXAM_QUESTIONS].sort(() => Math.random() - .5);
    const exam = { index: 0, score: 0, finished: false };
    const close = () => { if (modal.open) modal.close(); };
    const draw = () => {
      const q = questions[exam.index];
      eyebrow.textContent = 'EVALUACIÓN FINAL';
      content.innerHTML = `
        <div class="exam-question-count"><span>PREGUNTA ${exam.index + 1} DE ${questions.length}</span><span>${exam.score} aciertos</span></div>
        <div class="game-progress"><span style="width:${(exam.index + 1) / questions.length * 100}%"></span></div>
        <div class="game-question"><span class="badge badge-green">CONOCIMIENTO DEL AGUA</span><h3>${q.prompt}</h3>
        <div class="game-options">${q.options.map((option, i) => `<button class="game-option" data-exam-answer="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span>${option}</button>`).join('')}</div></div>
        <p class="game-feedback" id="exam-feedback" role="status">Elige una sola respuesta.</p>
        <div class="game-footer"><small>UNA RESPUESTA POR PREGUNTA</small><button class="button button-primary" id="exam-next" disabled>${exam.index === questions.length - 1 ? 'Finalizar examen' : 'Continuar'}</button></div>`;
      content.querySelectorAll('[data-exam-answer]').forEach(button => button.addEventListener('click', () => {
        if (button.disabled || exam.finished) return;
        content.querySelectorAll('[data-exam-answer]').forEach(item => { item.disabled = true; });
        const correct = Number(button.dataset.examAnswer) === q.answer;
        if (correct) { exam.score++; button.classList.add('is-good'); sounds.correct(); }
        else { button.classList.add('is-bad'); content.querySelector(`[data-exam-answer="${q.answer}"]`)?.classList.add('is-good'); sounds.wrong(); }
        $('#exam-feedback', content).textContent = correct ? `¡Correcto! ${q.explanation}` : `Respuesta correcta: ${q.options[q.answer]}. ${q.explanation}`;
        $('#exam-next', content).disabled = false;
      }));
      $('#exam-next', content).addEventListener('click', async () => {
        if (exam.index < questions.length - 1) { exam.index++; draw(); return; }
        exam.finished = true;
        const percentage = Math.round(exam.score / questions.length * 100), passed = percentage >= 70;
        content.innerHTML = `
          <div class="game-question"><div class="game-question-art">${svgIcon(passed ? 'star' : 'drop')}</div><span class="badge ${passed ? 'badge-green' : ''}">${passed ? '¡EVALUACIÓN APROBADA!' : 'SIGUE PRACTICANDO'}</span>
          <h2>${passed ? '¡Excelente trabajo!' : 'Cada intento te enseña algo.'}</h2>
          <div class="exam-result-score">${percentage}<small>/100</small></div>
          <p>Obtuviste ${exam.score} de ${questions.length} respuestas correctas.</p>
          <p class="game-save-status" id="exam-save" role="status">Guardando resultado…</p>
          <div class="modal-actions"><button class="button button-primary" id="exam-close">Volver al progreso</button></div></div>`;
        $('#exam-close', content).addEventListener('click', close);
        try {
          await onGameComplete('exam', { score: exam.score, total: questions.length, percentage, passed });
          $('#exam-save', content).textContent = 'Resultado guardado en este dispositivo.';
        } catch (error) {
          $('#exam-save', content).textContent = 'No se pudo guardar el resultado.';
        }
      });
    };
    draw();
    if (!modal.open) modal.showModal();
  }

  function openGame(gameId) {
    try {
      if (gameId === 'drop') startDropGame();
      else if (gameId === 'pipes') startPipeGame();
      else if (gameId === 'river') startRiverGame();
      else throw new Error(`Identificador de juego no reconocido: ${gameId}`);
    } catch (error) {
      console.error('AquaViva Arcade: error al iniciar el juego.', { gameId, error });
      if (shell?.isConnected) {
        const target = $('#arcade-mount', shell);
        if (target) target.innerHTML = `
          <section class="arcade-error-state" role="alert">
            <div class="arcade-error-mark">!</div>
            <span class="arcade-sidebar-kicker">NO SE PUDO INICIAR EL DESAFÍO</span>
            <h2>Estamos preparando la red.</h2>
            <p>Ocurrió un problema al construir el tablero. Cierra este aviso e inténtalo de nuevo. El detalle técnico quedó registrado para diagnóstico.</p>
            <button class="arcade-primary-button" type="button" id="arcade-error-retry">Reintentar juego</button>
            <button class="arcade-secondary-button" type="button" id="arcade-error-exit">Volver a los juegos</button>
          </section>`;
        $('#arcade-error-retry', target)?.addEventListener('click', () => openGame(gameId));
        $('#arcade-error-exit', target)?.addEventListener('click', closeGame);
      } else {
        closeGame();
      }
    }
  }

  return { openGame, startExam, close: closeGame };
}
