/* AquaViva Arcade — tres minijuegos originales con Canvas 2D y DOM nativo.
   Todos los paneles reutilizan #game-modal (<dialog>); ningún juego crea modales nuevos. */

export const examQuestions = [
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

const dropLevels = [
  { name: 'Primer chapuzón', hint: 'Observa el vaivén de la gota. Corta la cuerda cuando esté girando hacia el vaso.', anchor: { x: 108, y: 54 }, length: 126, angle: -.62, speed: .12, cup: { x: 284, y: 414, w: 82, h: 76 }, platforms: [], gates: [], hazards: [], fans: [], switches: [] },
  { name: 'El rebote perfecto', hint: 'La plataforma devuelve la gota hacia arriba. Busca el momento para soltarla.', anchor: { x: 92, y: 55 }, length: 128, angle: -.72, speed: .08, cup: { x: 300, y: 414, w: 78, h: 76 }, platforms: [{ x: 152, y: 302, w: 154, h: 15, bounce: .72 }], gates: [], hazards: [], fans: [], switches: [] },
  { name: 'Abre el paso', hint: 'Activa el interruptor verde para levantar la compuerta antes de cortar la cuerda.', anchor: { x: 118, y: 46 }, length: 132, angle: -.6, speed: .08, cup: { x: 296, y: 414, w: 78, h: 76 }, platforms: [], gates: [{ x: 254, y: 270, w: 18, h: 145, open: false }], hazards: [], fans: [], switches: [{ x: 78, y: 350, label: 'ABRIR', kind: 'gate', target: 0, active: false }] },
  { name: 'Una corriente a favor', hint: 'Enciende el ventilador para crear una corriente que empuje la gota hacia la derecha.', anchor: { x: 105, y: 50 }, length: 126, angle: -.55, speed: .05, cup: { x: 310, y: 414, w: 78, h: 76 }, platforms: [{ x: 190, y: 338, w: 112, h: 13, bounce: .45 }], gates: [], hazards: [], fans: [{ x: 205, y: 230, w: 148, h: 150, direction: 1, active: false }], switches: [{ x: 86, y: 356, label: 'VIENTO', kind: 'fan', target: 0, active: false }] },
  { name: 'La ruta segura', hint: 'Primero enciende la corriente. Evita la roca y aprovecha la plataforma para alcanzar el vaso.', anchor: { x: 100, y: 48 }, length: 130, angle: -.7, speed: .1, cup: { x: 304, y: 414, w: 80, h: 76 }, platforms: [{ x: 170, y: 330, w: 122, h: 14, bounce: .62 }], gates: [], hazards: [{ x: 255, y: 245, r: 25 }], fans: [{ x: 130, y: 210, w: 70, h: 55, direction: 1, active: false }], switches: [{ x: 78, y: 355, label: 'VIENTO', kind: 'fan', target: 0, active: false }] },
  { name: 'Maestría del agua', hint: 'Combina interruptor y corriente. La compuerta debe estar abierta y el ventilador encendido.', anchor: { x: 103, y: 46 }, length: 130, angle: -.66, speed: .08, cup: { x: 306, y: 414, w: 82, h: 76 }, platforms: [{ x: 160, y: 342, w: 120, h: 14, bounce: .62 }], gates: [{ x: 270, y: 266, w: 18, h: 148, open: false }], hazards: [{ x: 225, y: 225, r: 22 }], fans: [{ x: 100, y: 190, w: 55, h: 45, direction: 1, active: false }], switches: [{ x: 62, y: 344, label: 'ABRIR', kind: 'gate', target: 0, active: false }, { x: 112, y: 344, label: 'VIENTO', kind: 'fan', target: 0, active: false }] }
];

const pipeLevels = [
  { name: 'La tubería del patio', hint: 'El agua entra por la izquierda. Sigue el recorrido que baja, gira y llega a la salida derecha.', path: [[2,0],[2,1],[1,1],[1,2],[1,3],[2,3],[2,4]], source: 'W', sink: 'E' },
  { name: 'Ducha en la azotea', hint: 'Busca el camino que sube por la primera columna y después rodea el centro.', path: [[4,0],[3,0],[2,0],[2,1],[2,2],[3,2],[4,2],[4,3],[4,4]], source: 'W', sink: 'E' },
  { name: 'Cruza el jardín', hint: 'El agua debe pasar por la zona superior y volver hacia la salida de la derecha.', path: [[0,0],[0,1],[1,1],[2,1],[2,2],[2,3],[1,3],[1,4]], source: 'W', sink: 'E' },
  { name: 'El circuito del invernadero', hint: 'Hay varios giros. Recorre la ruta por el lado izquierdo y después baja por la derecha.', path: [[3,0],[3,1],[2,1],[1,1],[1,2],[1,3],[2,3],[3,3],[3,4]], source: 'W', sink: 'E' },
  { name: 'La red de la comunidad', hint: 'El trazado es largo: sube, cruza la parte alta y baja hasta la última tubería.', path: [[4,0],[4,1],[3,1],[2,1],[2,2],[2,3],[1,3],[0,3],[0,4],[1,4],[2,4],[3,4],[4,4]], source: 'W', sink: 'E' },
  { name: 'La gran reparación', hint: 'Último reto: construye la conexión completa sin dejar ninguna unión abierta.', path: [[2,0],[1,0],[0,0],[0,1],[0,2],[1,2],[2,2],[2,3],[3,3],[4,3],[4,4]], source: 'W', sink: 'E' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const shuffle = items => [...items].sort(() => Math.random() - .5);
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const nextPaint = () => new Promise(resolve => requestAnimationFrame(() => resolve()));
function roundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  if (typeof ctx.roundRect === 'function') { ctx.roundRect(x, y, width, height, r); return; }
  ctx.moveTo(x + r, y); ctx.lineTo(x + width - r, y); ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r); ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height); ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
}

export function createGamesController({ onGameComplete, toast, sounds }) {
  const modal = $('#game-modal');
  const content = $('#modal-content');
  const eyebrow = $('#modal-eyebrow');
  let activeGame = null;
  let animationFrame = 0;
  let riverKeyHandler = null;

  function stopAnimation() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    if (riverKeyHandler) {
      document.removeEventListener('keydown', riverKeyHandler);
      riverKeyHandler = null;
    }
  }

  function openDialog(title, markup) {
    stopAnimation();
    eyebrow.textContent = title;
    content.innerHTML = markup;
    modal.setAttribute('aria-busy', 'false');
    if (!modal.open) modal.showModal();
  }

  modal.addEventListener('close', stopAnimation);
  modal.addEventListener('cancel', () => stopAnimation());

  function setInlineStatus(selector, message, kind = '') {
    const status = $(selector, content);
    if (!status) return;
    status.textContent = message;
    status.className = `game-feedback ${kind}`.trim();
    status.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  }

  async function persistCompletion(gameId, result, title) {
    const status = $('#game-save-status', content);
    if (status) status.textContent = 'Guardando tu avance…';
    try {
      await onGameComplete(gameId, result);
      if (status) status.textContent = '✓ Progreso guardado en este dispositivo';
    } catch (error) {
      console.error('AquaViva: no se pudo guardar el resultado del juego.', error);
      if (status) {
        status.textContent = 'No se pudo guardar el avance. Comprueba el almacenamiento y vuelve a intentarlo.';
        status.classList.add('is-error');
      }
    }
  }

  async function finishGame(gameId, score, total, message, icon = '🏆') {
    if (!activeGame || activeGame.finished) return;
    activeGame.finished = true;
    stopAnimation();
    const percentage = Math.round((score / Math.max(1, total)) * 100);
    sounds.complete();
    openDialog('DESAFÍO COMPLETADO', `
      <div class="game-result-screen">
        <div class="game-result-icon">${icon}</div>
        <span class="badge badge-green">¡MISIÓN CUMPLIDA!</span>
        <h2>${escapeHtml(message)}</h2>
        <div class="exam-result-score">${percentage}<small>/100</small></div>
        <p>Resultado: ${score} de ${total}. Cada reto suma una acción para cuidar el agua.</p>
        <p class="game-save-status" id="game-save-status" role="status">Guardando tu avance…</p>
        <div class="modal-actions"><button class="button button-primary" id="finish-game">Volver a los juegos</button></div>
      </div>`);
    $('#finish-game', content)?.addEventListener('click', () => modal.close());
    await persistCompletion(gameId, { score, total, percentage }, message);
  }

  function makeDrop(level) {
    return {
      attached: true,
      angle: level.angle,
      angularVelocity: level.speed,
      x: level.anchor.x + Math.sin(level.angle) * level.length,
      y: level.anchor.y + Math.cos(level.angle) * level.length,
      vx: 0,
      vy: 0,
      radius: 13
    };
  }

  function drawDropGame(ctx, game) {
    const W = 420, H = 520, level = game.level, drop = game.drop;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#e9f8f7'); bg.addColorStop(1, '#c7eae5');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.arc(35 + i * 61, 38 + (i % 2) * 16, 2 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#b9dfd5';
    ctx.beginPath(); ctx.moveTo(0, 455); ctx.quadraticCurveTo(90, 415, 180, 455); ctx.quadraticCurveTo(300, 500, 420, 448); ctx.lineTo(420, 520); ctx.lineTo(0, 520); ctx.fill();

    level.fans.forEach((fan, index) => {
      ctx.save();
      ctx.fillStyle = fan.active ? 'rgba(50,184,165,.18)' : 'rgba(87,133,126,.08)';
      ctx.fillRect(fan.x, fan.y, fan.w, fan.h);
      ctx.strokeStyle = fan.active ? '#087f79' : '#86aaa4'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(fan.x + fan.w / 2, fan.y + fan.h / 2, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.translate(fan.x + fan.w / 2, fan.y + fan.h / 2);
      for (let blade = 0; blade < 3; blade++) {
        ctx.rotate(Math.PI * 2 / 3);
        ctx.beginPath(); ctx.ellipse(0, -12, 8, 18, 0, 0, Math.PI * 2); ctx.fillStyle = fan.active ? '#32b8a5' : '#a7c5c0'; ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#42625e'; ctx.font = '800 11px sans-serif'; ctx.fillText(fan.active ? 'CORRIENTE ACTIVA' : 'CORRIENTE APAGADA', fan.x + 4, fan.y + fan.h + 16);
    });

    level.platforms.forEach(platform => {
      ctx.fillStyle = '#8a9c62'; ctx.strokeStyle = '#647c43'; ctx.lineWidth = 3;
      ctx.beginPath(); roundedRectPath(ctx, platform.x, platform.y, platform.w, platform.h, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(platform.x + 8, platform.y + 3, platform.w - 16, 3);
    });
    level.gates.forEach(gate => {
      if (gate.open) {
        ctx.fillStyle = 'rgba(50,184,165,.12)'; ctx.fillRect(gate.x, gate.y, gate.w, gate.h);
        ctx.strokeStyle = '#32b8a5'; ctx.setLineDash([5, 6]); ctx.strokeRect(gate.x, gate.y, gate.w, gate.h); ctx.setLineDash([]);
      } else {
        ctx.fillStyle = '#d97962'; ctx.strokeStyle = '#a95148'; ctx.lineWidth = 3;
        ctx.beginPath(); roundedRectPath(ctx, gate.x, gate.y, gate.w, gate.h, 6); ctx.fill(); ctx.stroke();
        for (let y = gate.y + 11; y < gate.y + gate.h; y += 22) { ctx.beginPath(); ctx.moveTo(gate.x + 3, y); ctx.lineTo(gate.x + gate.w - 3, y - 7); ctx.strokeStyle = '#f7c1a9'; ctx.stroke(); }
      }
    });
    level.hazards.forEach(hazard => {
      ctx.fillStyle = '#65717a'; ctx.strokeStyle = '#46525d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(hazard.x, hazard.y, hazard.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(hazard.x - hazard.r * .28, hazard.y - hazard.r * .32, hazard.r * .25, 0, Math.PI * 2); ctx.fill();
    });

    // Vaso abierto: el agua entra por arriba y queda contenida dentro.
    const cup = level.cup;
    ctx.save();
    ctx.lineWidth = 7; ctx.strokeStyle = '#087f79'; ctx.fillStyle = 'rgba(255,255,255,.28)';
    ctx.beginPath(); ctx.moveTo(cup.x, cup.y); ctx.lineTo(cup.x + 8, cup.y + cup.h); ctx.quadraticCurveTo(cup.x + cup.w / 2, cup.y + cup.h + 7, cup.x + cup.w - 8, cup.y + cup.h); ctx.lineTo(cup.x + cup.w, cup.y); ctx.stroke();
    ctx.fillStyle = 'rgba(50,184,165,.3)'; ctx.fillRect(cup.x + 8, cup.y + 28, cup.w - 16, cup.h - 29);
    ctx.restore();

    // Interruptores táctiles.
    level.switches.forEach(sw => {
      ctx.beginPath(); ctx.arc(sw.x, sw.y, 23, 0, Math.PI * 2); ctx.fillStyle = sw.active ? '#a6d95f' : '#ffffff'; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = sw.active ? '#5a8c2d' : '#6c9c94'; ctx.stroke();
      ctx.beginPath(); ctx.arc(sw.x, sw.y, 8, 0, Math.PI * 2); ctx.fillStyle = sw.active ? '#416d28' : '#087f79'; ctx.fill();
      ctx.fillStyle = '#315b55'; ctx.font = '900 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sw.label, sw.x, sw.y + 39); ctx.textAlign = 'left';
    });

    // Cuerda y soporte de la gota.
    if (drop.attached) {
      ctx.strokeStyle = '#557c75'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(level.anchor.x, level.anchor.y); ctx.lineTo(drop.x, drop.y); ctx.stroke();
      ctx.fillStyle = '#075d5b'; ctx.beginPath(); ctx.arc(level.anchor.x, level.anchor.y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.setLineDash([3, 5]); ctx.strokeStyle = 'rgba(8,127,121,.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(level.anchor.x - 34, level.anchor.y); ctx.lineTo(level.anchor.x + 34, level.anchor.y); ctx.stroke(); ctx.setLineDash([]);
    }

    // Gota animada.
    ctx.save(); ctx.translate(drop.x, drop.y);
    ctx.shadowColor = 'rgba(7,93,91,.25)'; ctx.shadowBlur = 13; ctx.shadowOffsetY = 5;
    const water = ctx.createLinearGradient(-12, -18, 13, 18); water.addColorStop(0, '#9be7e1'); water.addColorStop(.48, '#32b8a5'); water.addColorStop(1, '#087f79');
    ctx.fillStyle = water; ctx.beginPath(); ctx.moveTo(0, -19); ctx.bezierCurveTo(8, -8, 17, 1, 15, 10); ctx.arc(0, 7, 15, 0, Math.PI, false); ctx.bezierCurveTo(-17, 0, -7, -10, 0, -19); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-5, 1, 3, 6, -.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#42625e'; ctx.font = '800 12px sans-serif';
    ctx.fillText(drop.attached ? 'DESLIZA SOBRE LA CUERDA PARA CORTAR' : 'GUIA LA GOTA HASTA EL VASO', 18, 500);
  }

  function startDropGame() {
    activeGame = { id: 'drop', levelIndex: 0, points: 0, retries: 0, finished: false };
    renderDropLevel();
  }

  function renderDropLevel() {
    const game = activeGame;
    game.level = structuredClone(dropLevels[game.levelIndex]);
    game.drop = makeDrop(game.level);
    game.startedAt = performance.now();
    game.levelRetries = 0;
    const levelNumber = game.levelIndex + 1;
    openDialog('JUEGO 01 · GOTA AL VASO', `
      <div class="arcade-heading"><div><span class="eyebrow">NIVEL ${levelNumber} DE ${dropLevels.length}</span><h2>${escapeHtml(game.level.name)}</h2></div><span class="arcade-score" id="drop-points">${game.points} pts</span></div>
      <div class="game-progress"><span style="width:${levelNumber / dropLevels.length * 100}%"></span></div>
      <p class="arcade-instructions">Corta la cuerda con un deslizamiento. Activa los interruptores y usa la física para llevar la gota al vaso.</p>
      <canvas class="arcade-canvas drop-canvas" id="drop-canvas" width="420" height="520" aria-label="Juego de física Gota al vaso. Desliza sobre la cuerda para soltar la gota y alcanzar el vaso."></canvas>
      <div class="arcade-controls"><span>↗ Desliza para cortar</span><button class="button button-outline button-small" id="drop-retry">Reiniciar nivel</button></div>
      <p class="game-feedback" id="drop-feedback" role="status">${escapeHtml(game.level.hint)}</p>`);
    const canvas = $('#drop-canvas', content);
    const ctx = canvas.getContext('2d');
    let pointerStart = null;
    const pointFromEvent = event => {
      const rect = canvas.getBoundingClientRect();
      return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height };
    };
    canvas.addEventListener('pointerdown', event => {
      event.preventDefault();
      const point = pointFromEvent(event);
      const sw = game.level.switches.find(item => distance(point, item) < 31);
      if (sw) {
        sw.active = !sw.active;
        if (sw.kind === 'gate') game.level.gates[sw.target].open = sw.active;
        if (sw.kind === 'fan') game.level.fans[sw.target].active = sw.active;
        setInlineStatus('#drop-feedback', `${sw.label}: ${sw.active ? 'activado' : 'desactivado'}. ${game.level.hint}`, 'is-info');
        sounds.correct();
        return;
      }
      pointerStart = point;
      canvas.setPointerCapture?.(event.pointerId);
    });
    canvas.addEventListener('pointerup', event => {
      if (!pointerStart || !game.drop.attached) { pointerStart = null; return; }
      const point = pointFromEvent(event);
      const strokeDistance = segmentToSegmentDistance(pointerStart, point, game.level.anchor, game.drop);
      const swipeDistance = distance(pointerStart, point);
      if (strokeDistance < 24 && (swipeDistance > 12 || distance(point, game.drop) < 27)) {
        cutDrop(game);
      }
      pointerStart = null;
    });
    canvas.addEventListener('pointercancel', () => { pointerStart = null; });
    $('#drop-retry', content).addEventListener('click', renderDropLevel);
    startDropLoop(ctx, canvas, game);
  }

  function pointToSegmentDistance(point, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const lengthSquared = dx * dx + dy * dy || 1;
    const t = clamp(((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared, 0, 1);
    return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
  }
  function segmentToSegmentDistance(a, b, c, d) {
    const cross = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    const onSegment = (p, q, r) => q.x >= Math.min(p.x, r.x) - .001 && q.x <= Math.max(p.x, r.x) + .001 && q.y >= Math.min(p.y, r.y) - .001 && q.y <= Math.max(p.y, r.y) + .001;
    const o1 = cross(a, b, c), o2 = cross(a, b, d), o3 = cross(c, d, a), o4 = cross(c, d, b);
    const intersects = ((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))
      || (Math.abs(o1) < .001 && onSegment(a, c, b))
      || (Math.abs(o2) < .001 && onSegment(a, d, b))
      || (Math.abs(o3) < .001 && onSegment(c, a, d))
      || (Math.abs(o4) < .001 && onSegment(c, b, d));
    if (intersects) return 0;
    return Math.min(pointToSegmentDistance(a, c, d), pointToSegmentDistance(b, c, d), pointToSegmentDistance(c, a, b), pointToSegmentDistance(d, a, b));
  }

  function cutDrop(game) {
    if (!game.drop.attached) return;
    const drop = game.drop;
    drop.attached = false;
    drop.vx = Math.cos(drop.angle) * drop.angularVelocity * game.level.length * 1.18;
    drop.vy = -Math.sin(drop.angle) * drop.angularVelocity * game.level.length * 1.18;
    setInlineStatus('#drop-feedback', '¡Cuerda cortada! Ahora la gravedad y los interruptores hacen su trabajo.', 'is-info');
    sounds.play(520, .07, 'triangle');
  }

  function startDropLoop(ctx, canvas, game) {
    let lastTime = performance.now();
    const tick = now => {
      if (!modal.open || activeGame !== game || game.finished) return;
      const dt = clamp((now - lastTime) / 1000, 0, .034); lastTime = now;
      updateDropPhysics(game, dt);
      // winDropLevel() replaces the dialog contents from inside this frame.
      // Do not schedule another animation behind the level-result screen.
      if (game.levelWon || game.finished || activeGame !== game || !modal.open) return;
      drawDropGame(ctx, game);
      animationFrame = requestAnimationFrame(tick);
    };
    animationFrame = requestAnimationFrame(tick);
  }

  function updateDropPhysics(game, dt) {
    const level = game.level, drop = game.drop;
    const gravity = 560;
    if (drop.attached) {
      drop.angularVelocity += -Math.sin(drop.angle) * (gravity / level.length) * dt;
      drop.angle += drop.angularVelocity * dt;
      drop.x = level.anchor.x + Math.sin(drop.angle) * level.length;
      drop.y = level.anchor.y + Math.cos(drop.angle) * level.length;
      return;
    }
    const previousY = drop.y;
    drop.vy += gravity * dt;
    level.fans.forEach(fan => {
      if (fan.active && drop.x > fan.x && drop.x < fan.x + fan.w && drop.y > fan.y && drop.y < fan.y + fan.h) drop.vx += fan.direction * 250 * dt;
    });
    drop.x += drop.vx * dt; drop.y += drop.vy * dt;
    level.platforms.forEach(platform => {
      if (drop.x + drop.radius > platform.x && drop.x - drop.radius < platform.x + platform.w && previousY + drop.radius <= platform.y + 7 && drop.y + drop.radius >= platform.y && drop.vy > 0) {
        drop.y = platform.y - drop.radius; drop.vy = -Math.abs(drop.vy) * platform.bounce; drop.vx *= .93;
      }
    });
    level.gates.forEach(gate => {
      if (gate.open) return;
      if (drop.x + drop.radius > gate.x && drop.x - drop.radius < gate.x + gate.w && drop.y + drop.radius > gate.y && drop.y - drop.radius < gate.y + gate.h) {
        const wasLeft = drop.x < gate.x + gate.w / 2;
        drop.x = wasLeft ? gate.x - drop.radius : gate.x + gate.w + drop.radius;
        drop.vx = wasLeft ? -Math.abs(drop.vx) * .4 : Math.abs(drop.vx) * .4;
      }
    });
    if (level.hazards.some(hazard => Math.hypot(drop.x - hazard.x, drop.y - hazard.y) < drop.radius + hazard.r)) {
      resetDropAfterSplash(game, '¡Salpicón! La gota chocó con un obstáculo. Intenta otra ruta.'); return;
    }
    if (drop.x < -20 || drop.x > 440 || drop.y > 540) { resetDropAfterSplash(game, 'La gota se escapó. Cambia el momento del corte e inténtalo otra vez.'); return; }
    const cup = level.cup;
    if (drop.y > cup.y + 4 && drop.y < cup.y + cup.h + 8 && drop.x > cup.x + 12 && drop.x < cup.x + cup.w - 12) winDropLevel(game);
  }

  function resetDropAfterSplash(game, message) {
    game.levelRetries++;
    game.retries++;
    game.drop = makeDrop(game.level);
    setInlineStatus('#drop-feedback', `${message} Intento ${game.levelRetries}.`, 'is-error');
    sounds.wrong();
  }

  function winDropLevel(game) {
    if (game.levelWon || game.finished) return;
    game.levelWon = true;
    const elapsed = (performance.now() - game.startedAt) / 1000;
    const points = Math.max(45, Math.round(100 - game.levelRetries * 9 - elapsed * .55));
    game.points += points;
    stopAnimation();
    sounds.complete();
    const isLast = game.levelIndex === dropLevels.length - 1;
    openDialog('JUEGO 01 · GOTA AL VASO', `
      <div class="game-result-screen level-result">
        <div class="game-result-icon">💧</div><span class="badge badge-green">VASO LLENO</span>
        <h2>${isLast ? '¡Eres maestro de la gravedad!' : '¡Una gota a salvo!'}</h2>
        <div class="exam-result-score">+${points}<small> pts</small></div>
        <p>${escapeHtml(game.level.name)} completado. ${game.levelRetries ? `Lo lograste en ${game.levelRetries + 1} intentos.` : 'Lo conseguiste sin reiniciar.'}</p>
        <div class="level-dots">${dropLevels.map((_, i) => `<i class="${i <= game.levelIndex ? 'is-done' : ''}"></i>`).join('')}</div>
        <div class="modal-actions"><button class="button button-primary" id="drop-next">${isLast ? 'Terminar juego' : 'Siguiente nivel'}</button></div>
      </div>`);
    $('#drop-next', content).addEventListener('click', async () => {
      if (isLast) await finishGame('drop', game.points, dropLevels.length * 100, '¡Rescataste cada gota!', '🏆');
      else { game.levelIndex++; game.levelWon = false; renderDropLevel(); }
    });
  }

  function rotateDirection(direction, turns) {
    const order = ['N', 'E', 'S', 'W'];
    return order[(order.indexOf(direction) + turns + 4) % 4];
  }
  const opposite = direction => rotateDirection(direction, 2);
  function directionBetween(a, b) {
    if (b[0] < a[0]) return 'N'; if (b[0] > a[0]) return 'S';
    if (b[1] > a[1]) return 'E'; return 'W';
  }
  function pipeSvg(ports) {
    const coords = { N: [30, 5], E: [55, 30], S: [30, 55], W: [5, 30] };
    const branches = ports.map(dir => `M30 30 L${coords[dir][0]} ${coords[dir][1]}`).join(' ');
    return `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="${branches}" fill="none" stroke="#138e89" stroke-width="13" stroke-linecap="round"/><circle cx="30" cy="30" r="8" fill="#8ee0d2" stroke="#087f79" stroke-width="3"/></svg>`;
  }
  function pathPorts(path, index, source, sink) {
    const cell = path[index];
    const ports = [];
    if (index === 0) ports.push(source); else ports.push(directionBetween(cell, path[index - 1]));
    if (index === path.length - 1) ports.push(sink); else ports.push(directionBetween(cell, path[index + 1]));
    return ports;
  }

  function buildPipeGrid(level) {
    const size = 5;
    const cells = Array.from({ length: size * size }, () => null);
    const routeKeys = new Set(level.path.map(([row, col]) => `${row},${col}`));
    level.path.forEach((point, index) => {
      const ports = pathPorts(level.path, index, level.source, level.sink);
      const isStraight = opposite(ports[0]) === ports[1];
      let rotation = isStraight ? (Math.random() < .5 ? 1 : 3) : 1 + Math.floor(Math.random() * 3);
      cells[point[0] * size + point[1]] = { ports, rotation, route: true, kind: isStraight ? 'recta' : 'codo' };
    });
    for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
      const key = `${row},${col}`, index = row * size + col;
      if (routeKeys.has(key) || Math.random() > .7) continue;
      const shapes = [['N', 'S'], ['E', 'W'], ['N', 'E'], ['E', 'S'], ['S', 'W'], ['W', 'N']];
      const ports = shapes[Math.floor(Math.random() * shapes.length)];
      cells[index] = { ports, rotation: Math.floor(Math.random() * 4), route: false, kind: 'desvío' };
    }
    return { size, cells, start: level.path[0], goal: level.path[level.path.length - 1], pathLength: level.path.length };
  }

  function currentPorts(cell) { return cell.ports.map(port => rotateDirection(port, cell.rotation)); }
  function tracePipeFlow(game) {
    const { size, cells, start, goal } = game.grid;
    const startIndex = start[0] * size + start[1];
    const visited = new Set([startIndex]);
    const queue = [startIndex];
    const parent = new Map();
    let solved = false;
    while (queue.length) {
      const index = queue.shift();
      const row = Math.floor(index / size), col = index % size;
      const ports = currentPorts(cells[index]);
      if (row === goal[0] && col === goal[1] && ports.includes(game.level.sink)) { solved = true; break; }
      for (const direction of ports) {
        if (index === startIndex && direction === game.level.source) continue;
        const offset = { N: [-1, 0], E: [0, 1], S: [1, 0], W: [0, -1] }[direction];
        const nr = row + offset[0], nc = col + offset[1];
        if (nr < 0 || nc < 0 || nr >= size || nc >= size) continue;
        const nextIndex = nr * size + nc;
        const neighbour = cells[nextIndex];
        if (!neighbour || visited.has(nextIndex) || !currentPorts(neighbour).includes(opposite(direction))) continue;
        visited.add(nextIndex); parent.set(nextIndex, index); queue.push(nextIndex);
      }
    }
    let path = [];
    if (solved) {
      let cursor = goal[0] * size + goal[1];
      while (cursor !== undefined) { path.unshift(cursor); cursor = parent.get(cursor); }
    }
    return { solved, visited: [...visited], path };
  }

  function minimumPipeMoves(game) {
    return game.level.path.reduce((total, [row, col]) => {
      const cell = game.grid.cells[row * game.grid.size + col];
      const rotation = ((cell.rotation % 4) + 4) % 4;
      // A straight pipe looks identical after 180°; an elbow has four distinct orientations.
      return total + (cell.kind === 'recta' ? rotation % 2 : Math.min(rotation, 4 - rotation));
    }, 0);
  }

  function startPipeGame() {
    activeGame = { id: 'pipes', levelIndex: 0, points: 0, finished: false, checking: false };
    renderPipeLevel();
  }

  function renderPipeLevel() {
    const game = activeGame;
    game.level = pipeLevels[game.levelIndex];
    game.grid = buildPipeGrid(game.level);
    game.optimalMoves = minimumPipeMoves(game);
    game.moves = 0; game.flowVisited = []; game.hintIndex = null;
    renderPipeBoard();
  }

  function renderPipeBoard(statusMessage = 'Gira las piezas para conectar la toma con la ducha.', statusKind = '') {
    const game = activeGame, grid = game.grid;
    const startIndex = grid.start[0] * grid.size + grid.start[1];
    const goalIndex = grid.goal[0] * grid.size + grid.goal[1];
    const htmlCells = grid.cells.map((cell, index) => {
      if (!cell) return '<div class="pipe-cell pipe-empty" aria-hidden="true"></div>';
      const ports = currentPorts(cell);
      const isStart = index === startIndex, isGoal = index === goalIndex;
      const isWet = game.flowVisited.includes(index);
      const hint = game.hintIndex === index;
      return `<button class="pipe-cell ${isWet ? 'is-wet' : ''} ${hint ? 'is-hint' : ''} ${isStart ? 'is-source' : ''} ${isGoal ? 'is-target' : ''}" data-pipe="${index}" aria-label="Tubería ${Math.floor(index / grid.size) + 1}, ${index % grid.size + 1}. Girar 90 grados" title="Girar tubería">
        ${pipeSvg(ports)}${isStart ? '<span class="pipe-terminal">IN</span>' : ''}${isGoal ? '<span class="pipe-terminal">OUT</span>' : ''}
      </button>`;
    }).join('');
    openDialog('JUEGO 02 · PLOMERÍA RELÁMPAGO', `
      <div class="arcade-heading"><div><span class="eyebrow">NIVEL ${game.levelIndex + 1} DE ${pipeLevels.length}</span><h2>${escapeHtml(game.level.name)}</h2></div><span class="arcade-score" id="pipe-moves">${game.moves} giros</span></div>
      <div class="game-progress"><span style="width:${(game.levelIndex + 1) / pipeLevels.length * 100}%"></span></div>
      <p class="arcade-instructions">Toca las tuberías para girarlas. Conecta la toma de agua <b>IN</b> con la ducha <b>OUT</b>. Después prueba el flujo.</p>
      <div class="pipe-legend"><span><i class="pipe-dot source-dot"></i> Toma de agua</span><span><i class="pipe-dot target-dot"></i> Ducha</span><span><i class="pipe-dot wet-dot"></i> Agua conectada</span></div>
      <div class="pipe-board-wrap"><div class="pipe-grid" style="--grid-size:${grid.size}" aria-label="Tablero de tuberías de cinco por cinco">${htmlCells}</div></div>
      <div class="pipe-actions"><button class="button button-outline button-small" id="pipe-hint">Dame una pista</button><button class="button button-primary" id="pipe-check">Probar flujo <span aria-hidden="true">→</span></button></div>
      <p class="game-feedback ${statusKind}" id="pipe-feedback" role="status" aria-live="polite">${escapeHtml(statusMessage)}</p>`);
    content.querySelectorAll('[data-pipe]').forEach(button => button.addEventListener('click', () => {
      if (game.finished || game.checking) return;
      const index = Number(button.dataset.pipe), cell = grid.cells[index];
      cell.rotation = (cell.rotation + 1) % 4;
      game.moves++;
      game.flowVisited = []; game.hintIndex = null;
      renderPipeBoard('Conexión modificada. Cuando creas que el circuito está listo, prueba el flujo.');
    }));
    $('#pipe-hint', content).addEventListener('click', () => {
      if (game.checking) return;
      const index = game.level.path.findIndex((point, routeIndex) => {
        const cell = grid.cells[point[0] * grid.size + point[1]];
        const isCorrect = currentPorts(cell).every(port => cell.ports.includes(port)) && cell.ports.every(port => currentPorts(cell).includes(port));
        return !isCorrect;
      });
      if (index < 0) { setInlineStatus('#pipe-feedback', 'Las tuberías del recorrido ya están orientadas. ¡Prueba el flujo!', 'is-success'); return; }
      const [row, col] = game.level.path[index];
      game.hintIndex = row * grid.size + col;
      renderPipeBoard(`Pista: revisa la tubería de la fila ${row + 1}, columna ${col + 1}.`, 'is-info');
    });
    $('#pipe-check', content).addEventListener('click', async event => {
      if (game.checking || game.finished) return;
      game.checking = true;
      const button = event.currentTarget;
      button.disabled = true;
      button.innerHTML = '<span class="inline-spinner" aria-hidden="true"></span> Comprobando…';
      content.setAttribute('aria-busy', 'true');
      setInlineStatus('#pipe-feedback', 'Comprobando conexiones y continuidad del agua…', 'is-checking');
      await nextPaint();
      await new Promise(resolve => setTimeout(resolve, 180));
      if (activeGame !== game || !modal.open || game.finished) {
        game.checking = false;
        content.setAttribute('aria-busy', 'false');
        return;
      }
      const trace = tracePipeFlow(game);
      game.flowVisited = trace.visited; game.hintIndex = null;
      content.setAttribute('aria-busy', 'false');
      game.checking = false;
      if (trace.solved) {
        const points = Math.max(45, Math.round(100 - Math.max(0, game.moves - game.optimalMoves) * 3.5));
        game.points += points; sounds.complete();
        const isLast = game.levelIndex === pipeLevels.length - 1;
        openDialog('JUEGO 02 · PLOMERÍA RELÁMPAGO', `
          <div class="game-result-screen level-result"><div class="game-result-icon">🚿</div><span class="badge badge-green">¡AGUA EN CAMINO!</span>
          <h2>${isLast ? '¡Red de agua restaurada!' : '¡Conexión perfecta!'}</h2><div class="exam-result-score">+${points}<small> pts</small></div>
          <p>El agua llegó desde la toma hasta la ducha con ${game.moves} giros.</p>
          <div class="level-dots">${pipeLevels.map((_, i) => `<i class="${i <= game.levelIndex ? 'is-done' : ''}"></i>`).join('')}</div>
          <div class="modal-actions"><button class="button button-primary" id="pipe-next">${isLast ? 'Terminar juego' : 'Siguiente nivel'}</button></div></div>`);
        $('#pipe-next', content).addEventListener('click', async () => {
          if (isLast) await finishGame('pipes', game.points, pipeLevels.length * 100, '¡Restauraste toda la red de agua!', '🚿');
          else { game.levelIndex++; renderPipeLevel(); }
        });
      } else {
        renderPipeBoard(`El agua avanzó por ${trace.visited.length} tuberías, pero todavía hay una conexión abierta. Revisa las piezas iluminadas.`, 'is-error');
        sounds.wrong();
      }
    });
  }

  function startRiverGame() {
    activeGame = { id: 'river', finished: false };
    openDialog('JUEGO 03 · GUARDIANES DEL RÍO', `
      <div class="river-intro-art"><span>🛶</span><i>✦</i><b>↗</b></div>
      <span class="eyebrow">MISIÓN DE LIMPIEZA</span><h2>¡El río necesita tu ayuda!</h2>
      <p>Guía tu canoa, recoge botellas y latas, y esquiva las manchas de aceite y las rocas. ¡No dejes que los residuos lleguen al humedal!</p>
      <div class="river-objectives"><span>♻ Recoge <b>12 residuos</b></span><span>💚 Tienes <b>3 vidas</b></span><span>⏱ Tiempo: <b>55 segundos</b></span></div>
      <p class="arcade-instructions">En móvil, desliza el dedo para mover la canoa. En computadora usa las flechas o WASD.</p>
      <div class="modal-actions"><button class="button button-primary" id="river-start">¡Zarpar!</button></div>`);
    $('#river-start', content).addEventListener('click', startRiverSession);
  }

  function startRiverSession() {
    const game = activeGame;
    Object.assign(game, { score: 0, lives: 3, time: 55, objects: [], spawnClock: 0, invulnerable: 0, elapsed: 0, finished: false, player: { x: 210, y: 435, radius: 23 }, pointerDown: false, lastFrame: performance.now() });
    openDialog('JUEGO 03 · GUARDIANES DEL RÍO', `
      <div class="river-hud"><div><small>RESIDUOS</small><b id="river-score">0/12</b></div><div><small>VIDAS</small><b id="river-lives">♥ ♥ ♥</b></div><div><small>TIEMPO</small><b id="river-time">55s</b></div></div>
      <div class="river-progress"><span id="river-progress-fill"></span></div>
      <canvas id="river-canvas" class="arcade-canvas river-canvas" width="420" height="560" aria-label="Juego Guardianes del río. Mueve la canoa con el dedo o las flechas, recoge residuos y evita obstáculos."></canvas>
      <div class="arcade-controls"><span>↔ Mueve la canoa · Recoge 12 residuos</span><span id="river-feedback">¡Vamos!</span></div>`);
    const canvas = $('#river-canvas', content), ctx = canvas.getContext('2d');
    const positionFromEvent = event => {
      const rect = canvas.getBoundingClientRect();
      return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height };
    };
    canvas.addEventListener('pointerdown', event => { game.pointerDown = true; game.player = { ...game.player, ...positionFromEvent(event) }; canvas.setPointerCapture?.(event.pointerId); });
    canvas.addEventListener('pointermove', event => { if (game.pointerDown) game.player = { ...game.player, ...positionFromEvent(event) }; });
    canvas.addEventListener('pointerup', () => { game.pointerDown = false; });
    canvas.addEventListener('pointercancel', () => { game.pointerDown = false; });
    riverKeyHandler = event => {
      if (activeGame !== game || game.finished) return;
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 'd', 'w', 's'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const step = 22;
      if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') game.player.x -= step;
      if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') game.player.x += step;
      if (event.key === 'ArrowUp' || event.key.toLowerCase() === 'w') game.player.y -= step;
      if (event.key === 'ArrowDown' || event.key.toLowerCase() === 's') game.player.y += step;
    };
    document.addEventListener('keydown', riverKeyHandler);
    startRiverLoop(ctx, canvas, game);
  }

  function drawRiverScene(ctx, game) {
    const W = 420, H = 560;
    const gradient = ctx.createLinearGradient(0, 0, W, H);
    gradient.addColorStop(0, '#8bd9d4'); gradient.addColorStop(.5, '#4eb7b1'); gradient.addColorStop(1, '#268e91');
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, W, H);
    const offset = (game.elapsed * 38) % 70;
    ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 2;
    for (let y = -70 + offset; y < H + 70; y += 70) {
      for (let x = 26; x < W - 20; x += 92) {
        ctx.beginPath(); ctx.moveTo(x + Math.sin(game.elapsed + x) * 14, y); ctx.quadraticCurveTo(x + 24, y + 10, x + 48, y); ctx.stroke();
      }
    }
    ctx.fillStyle = '#7cae75'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(55, 150, 16, 300); ctx.quadraticCurveTo(0, 410, 45, H); ctx.lineTo(0, H); ctx.fill();
    ctx.fillStyle = '#79aa70'; ctx.beginPath(); ctx.moveTo(W, 0); ctx.quadraticCurveTo(W - 62, 170, W - 24, 310); ctx.quadraticCurveTo(W, 420, W - 48, H); ctx.lineTo(W, H); ctx.fill();
    ctx.fillStyle = '#a7d18a';
    for (let i = 0; i < 14; i++) {
      const x = i % 2 ? 14 + (i * 13) % 24 : W - 16 - (i * 17) % 27;
      const y = (i * 79 + offset * .7) % H;
      ctx.beginPath(); ctx.ellipse(x, y, 4, 12, (i % 3) * .5, 0, Math.PI * 2); ctx.fill();
    }
    game.objects.forEach(object => {
      ctx.save(); ctx.translate(object.x, object.y); ctx.rotate(object.rotation || 0);
      if (object.type === 'bottle') {
        ctx.fillStyle = '#e0f5f2'; ctx.strokeStyle = '#247f83'; ctx.lineWidth = 2;
        ctx.beginPath(); roundedRectPath(ctx, -8, -17, 16, 34, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#32b8a5'; ctx.fillRect(-7, -4, 14, 10); ctx.fillStyle = '#087f79'; ctx.fillRect(-4, -22, 8, 6);
      } else if (object.type === 'can') {
        ctx.fillStyle = '#f5bd57'; ctx.strokeStyle = '#98692e'; ctx.lineWidth = 2; ctx.beginPath(); roundedRectPath(ctx, -11, -13, 22, 26, 5); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.moveTo(-8, -5); ctx.lineTo(8, -5); ctx.stroke();
      } else if (object.type === 'bag') {
        ctx.fillStyle = '#f28d78'; ctx.strokeStyle = '#a95e52'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-13, -10); ctx.quadraticCurveTo(-4, -4, -8, -18); ctx.lineTo(8, -18); ctx.quadraticCurveTo(4, -4, 13, -10); ctx.lineTo(10, 17); ctx.quadraticCurveTo(0, 24, -10, 17); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (object.type === 'oil') {
        ctx.fillStyle = '#394d50'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#f2bd57'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 13, 6, -.2, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.fillStyle = '#697d81'; ctx.strokeStyle = '#3c5b60'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(19, 14); ctx.lineTo(-17, 15); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });
    const player = game.player;
    ctx.save(); ctx.translate(player.x, player.y);
    if (game.invulnerable > 0 && Math.floor(game.elapsed * 12) % 2) ctx.globalAlpha = .45;
    ctx.fillStyle = 'rgba(17,80,76,.25)'; ctx.beginPath(); ctx.ellipse(0, 9, 32, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9a6341'; ctx.strokeStyle = '#5e3d2c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(24, -8, 26, 21); ctx.quadraticCurveTo(0, 34, -26, 21); ctx.quadraticCurveTo(-24, -8, 0, -30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f2bd57'; ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(15, 16); ctx.lineTo(-15, 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#e8f6f3'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-28, -2); ctx.lineTo(28, 18); ctx.stroke();
    ctx.restore();
  }

  function startRiverLoop(ctx, canvas, game) {
    const tick = now => {
      if (!modal.open || activeGame !== game || game.finished) return;
      const dt = clamp((now - game.lastFrame) / 1000, 0, .035); game.lastFrame = now;
      game.elapsed += dt; game.time = Math.max(0, game.time - dt); game.spawnClock += dt;
      game.player.x = clamp(game.player.x, 36, 384); game.player.y = clamp(game.player.y, 250, 510);
      game.invulnerable = Math.max(0, game.invulnerable - dt);
      if (game.spawnClock > Math.max(.43, .95 - game.score * .025)) {
        game.spawnClock = 0;
        const good = Math.random() > .27;
        const types = ['bottle', 'can', 'bag'];
        game.objects.push({ type: good ? types[Math.floor(Math.random() * types.length)] : (Math.random() > .5 ? 'oil' : 'rock'), x: 38 + Math.random() * 344, y: -32, radius: good ? 22 : 25, speed: 118 + game.score * 2 + Math.random() * 42, rotation: (Math.random() - .5) * .3 });
      }
      game.objects.forEach(object => { object.y += object.speed * dt; object.x += Math.sin((game.elapsed + object.y) * .013) * 11 * dt; });
      for (let index = game.objects.length - 1; index >= 0; index--) {
        const object = game.objects[index];
        if (distance(game.player, object) < game.player.radius + object.radius * .67) {
          if (['bottle', 'can', 'bag'].includes(object.type)) {
            game.score++; sounds.correct();
            const feedback = $('#river-feedback', content); if (feedback) feedback.textContent = ['¡Una botella menos!', '¡El río respira!', '¡Buen rescate!'][game.score % 3];
          } else if (game.invulnerable <= 0) {
            game.lives--; game.invulnerable = 1.25; sounds.wrong();
            const feedback = $('#river-feedback', content); if (feedback) feedback.textContent = '¡Cuidado! Esquiva el aceite y las rocas.';
          }
          game.objects.splice(index, 1);
        } else if (object.y > 600) game.objects.splice(index, 1);
      }
      $('#river-score', content).textContent = `${game.score}/12`;
      $('#river-lives', content).textContent = `${'♥ '.repeat(game.lives)}${'♡ '.repeat(3 - game.lives)}`.trim();
      $('#river-time', content).textContent = `${Math.ceil(game.time)}s`;
      $('#river-progress-fill', content).style.width = `${Math.min(100, game.score / 12 * 100)}%`;
      drawRiverScene(ctx, game);
      if (game.score >= 12) { finishGame('river', game.score, 12, '¡El humedal está más limpio gracias a ti!', '🛶'); return; }
      if (game.lives <= 0 || game.time <= 0) { showRiverRetry(game, game.lives <= 0 ? 'Se agotaron tus vidas.' : 'El tiempo terminó.'); return; }
      animationFrame = requestAnimationFrame(tick);
    };
    animationFrame = requestAnimationFrame(tick);
  }

  function showRiverRetry(game, reason) {
    stopAnimation();
    openDialog('JUEGO 03 · GUARDIANES DEL RÍO', `
      <div class="game-result-screen"><div class="game-result-icon">🌊</div><span class="badge">MISIÓN INCOMPLETA</span><h2>¡Todavía podemos ayudar al río!</h2>
      <div class="exam-result-score">${game.score}<small>/12</small></div><p>${escapeHtml(reason)} Recogiste ${game.score} residuos. ¡Inténtalo de nuevo!</p>
      <div class="modal-actions"><button class="button button-primary" id="river-retry">Volver a navegar</button></div></div>`);
    $('#river-retry', content).addEventListener('click', startRiverSession);
  }

  function startExam() {
    activeGame = { id: 'exam', index: 0, score: 0, answers: [], finished: false, questions: shuffle(examQuestions).slice(0, 10) };
    renderExam();
  }

  function renderExam() {
    const game = activeGame;
    const q = game.questions[game.index];
    openDialog('EVALUACIÓN FINAL', `
      <div class="exam-question-count"><span>PREGUNTA ${game.index + 1} DE ${game.questions.length}</span><span>${game.answers.filter(Boolean).length} contestadas</span></div>
      <div class="game-progress"><span style="width:${(game.index + 1) / game.questions.length * 100}%"></span></div>
      <div class="game-question"><span class="badge badge-green">CONOCIMIENTO DEL AGUA</span><h3>${escapeHtml(q.prompt)}</h3><div class="game-options">${q.options.map((option, i) => `<button class="game-option" data-exam-answer="${i}"><span class="option-letter">${String.fromCharCode(65 + i)}</span>${escapeHtml(option)}</button>`).join('')}</div></div>
      <p class="game-feedback" id="exam-feedback" role="status">Elige una sola respuesta.</p>
      <div class="game-footer"><small>SELECCIONA TU RESPUESTA</small><button class="button button-primary" id="exam-next" disabled>${game.index === game.questions.length - 1 ? 'Finalizar examen' : 'Continuar'}</button></div>`);
    content.querySelectorAll('[data-exam-answer]').forEach(button => button.addEventListener('click', () => {
      if (button.disabled || activeGame !== game) return;
      content.querySelectorAll('[data-exam-answer]').forEach(item => { item.disabled = true; });
      const answer = Number(button.dataset.examAnswer), correct = answer === q.answer;
      game.answers[game.index] = correct;
      if (correct) { game.score++; button.classList.add('is-good'); sounds.correct(); }
      else { button.classList.add('is-bad'); content.querySelector(`[data-exam-answer="${q.answer}"]`)?.classList.add('is-good'); sounds.wrong(); }
      $('#exam-feedback', content).textContent = correct ? '¡Respuesta correcta! ' + q.explanation : `Respuesta correcta: ${q.options[q.answer]}. ${q.explanation}`;
      $('#exam-next', content).disabled = false;
    }));
    $('#exam-next', content).addEventListener('click', async () => {
      if (game.index === game.questions.length - 1) {
        const percentage = Math.round(game.score / game.questions.length * 100), passed = percentage >= 70;
        game.finished = true;
        openDialog('RESULTADO FINAL', `
          <div class="game-result-screen"><div class="game-result-icon">${passed ? '🏆' : '💧'}</div><span class="badge ${passed ? 'badge-green' : ''}">${passed ? '¡EVALUACIÓN APROBADA!' : 'SIGUE PRACTICANDO'}</span><h2>${passed ? '¡Excelente trabajo!' : 'Cada intento te enseña algo.'}</h2><div class="exam-result-score">${percentage}<small>/100</small></div><p>Obtuviste ${game.score} de ${game.questions.length} respuestas correctas. ${passed ? 'Has demostrado lo que sabes sobre el cuidado del agua.' : 'Vuelve a repasar y prueba de nuevo cuando quieras.'}</p><p class="game-save-status" id="game-save-status" role="status">Guardando tu resultado…</p><div class="modal-actions"><button class="button button-primary" id="exam-finish">Volver al progreso</button></div></div>`);
        $('#exam-finish', content).addEventListener('click', () => modal.close());
        await persistCompletion('exam', { score: game.score, total: game.questions.length, percentage, passed }, 'Evaluación final');
      } else { game.index++; renderExam(); }
    });
  }

  function openGame(gameId) {
    if (gameId === 'drop') startDropGame();
    else if (gameId === 'pipes') startPipeGame();
    else if (gameId === 'river') startRiverGame();
    else toast?.('No se encontró ese desafío.', 'error');
  }

  return { openGame, startExam, close: () => modal.close() };
}
