/* Three original mini-games and the final knowledge check. */
const sortQuestions = [
  { prompt: 'Mientras te cepillas los dientes, ¿qué haces con la llave?', art: '🪥', options: ['La dejo abierta todo el tiempo', 'La cierro mientras me cepillo', 'Abro más el agua para enjuagar'], answer: 1, explanation: 'Cerrar la llave evita que el agua corra sin necesidad.' },
  { prompt: 'Detectas una fuga pequeña en casa. ¿Qué haces?', art: '🔧', options: ['La ignoro porque son pocas gotas', 'Pongo un recipiente y aviso para repararla', 'Abro otra llave para compensar'], answer: 1, explanation: 'Una fuga puede desperdiciar agua continuamente. Repararla pronto es lo mejor.' },
  { prompt: '¿Cuál es una forma responsable de lavar el auto?', art: '🚗', options: ['Usar una cubeta en lugar de manguera', 'Dejar la manguera abierta', 'Lavar el auto todos los días'], answer: 0, explanation: 'Una cubeta ayuda a controlar y reducir el consumo.' },
  { prompt: '¿Qué haces con el aceite de cocina usado?', art: '🍳', options: ['Lo vierto en el fregadero', 'Lo tiro al río', 'Lo guardo en un recipiente y lo llevo a un punto de recolección'], answer: 2, explanation: 'El aceite contamina el agua y dificulta su tratamiento.' },
  { prompt: '¿Cómo conviene usar la lavadora?', art: '🧺', options: ['Con cargas completas', 'Con una prenda por ciclo', 'Con el grifo abierto mientras funciona'], answer: 0, explanation: 'Agrupar la ropa reduce la cantidad de ciclos y el consumo de agua.' },
  { prompt: '¿Qué opción ayuda a las plantas en época seca?', art: '🪴', options: ['Regar al mediodía', 'Regar temprano o al anochecer', 'Dejar la manguera en el jardín'], answer: 1, explanation: 'En horas frescas se reduce la evaporación.' }
];

const cycleStages = [
  { id: 'evap', name: 'Evaporación', detail: 'El sol calienta el agua y parte se convierte en vapor.', icon: '☀️' },
  { id: 'cond', name: 'Condensación', detail: 'El vapor se enfría y forma pequeñas gotas que crean nubes.', icon: '☁️' },
  { id: 'prec', name: 'Precipitación', detail: 'El agua cae desde las nubes en forma de lluvia, nieve o granizo.', icon: '🌧️' },
  { id: 'infil', name: 'Infiltración y escorrentía', detail: 'El agua se desplaza por la superficie o se filtra en el suelo.', icon: '🌱' }
];

const detectiveCases = [
  { title: 'El jardín sediento', context: 'Un jardín se riega al mediodía y gran parte del agua se evapora antes de llegar a las raíces.', question: '¿Qué cambio sería más útil?', options: ['Regar temprano o al anochecer', 'Regar durante más tiempo al mediodía', 'Dejar el aspersor encendido toda la tarde'], answer: 0, explanation: 'En las horas frescas se pierde menos agua por evaporación.' },
  { title: 'El río con espuma', context: 'Cerca de un arroyo aparece espuma y un olor extraño después de que alguien limpia herramientas con químicos.', question: '¿Qué acción ayuda a prevenir este daño?', options: ['Enjuagar todo directamente en el río', 'Evitar verter químicos al drenaje o al suelo y llevarlos a manejo adecuado', 'Cubrir la espuma con tierra'], answer: 1, explanation: 'Los productos químicos pueden llegar a cuerpos de agua y afectar la vida acuática.' },
  { title: 'La llave que no descansa', context: 'En el patio hay una llave que gotea día y noche.', question: '¿Cuál es la mejor decisión?', options: ['Esperar a que deje de gotear', 'Aumentar la presión', 'Cerrar la alimentación si hace falta y reparar la fuga'], answer: 2, explanation: 'Reparar las fugas evita pérdidas constantes de agua.' },
  { title: 'La lluvia inesperada', context: 'La familia lava el patio con agua potable, aunque acaba de llover y hay agua almacenada de forma segura.', question: '¿Qué alternativa responsable se puede considerar?', options: ['Aprovechar agua de lluvia almacenada adecuadamente para usos no potables', 'Usar agua potable y dejarla correr', 'Mezclar agua limpia con detergente y verterla al jardín'], answer: 0, explanation: 'El agua pluvial puede aprovecharse para ciertos usos no potables si se recolecta y almacena correctamente.' },
  { title: 'La playa después del paseo', context: 'Después de un día de playa quedan botellas y envolturas cerca de la orilla.', question: '¿Qué acción protege mejor el ecosistema?', options: ['Enterrar la basura en la arena', 'Recoger los residuos y separarlos para su disposición correcta', 'Empujarlos hacia el agua para despejar la playa'], answer: 1, explanation: 'Retirar y separar los residuos reduce el riesgo para animales y ecosistemas.' }
];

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

const shuffle = (items) => [...items].sort(() => Math.random() - .5);
const el = (selector, root = document) => root.querySelector(selector);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export function createGamesController({ onGameComplete, toast, sounds }) {
  const modal = el('#game-modal');
  const content = el('#modal-content');
  const eyebrow = el('#modal-eyebrow');
  let activeGame = null;

  function openDialog(title, markup) {
    eyebrow.textContent = title;
    content.innerHTML = markup;
    if (!modal.open) modal.showModal();
  }

  function finishGame(gameId, score, total, message) {
    if (activeGame?.finished) return;
    if (activeGame) activeGame.finished = true;
    const percentage = Math.round((score / total) * 100);
    sounds.complete();
    content.innerHTML = `
      <div class="game-question"><div class="game-question-art">${percentage >= 60 ? '🌿' : '💧'}</div>
        <span class="badge badge-green">DESAFÍO COMPLETADO</span><h2>${escapeHtml(message)}</h2>
        <div class="exam-result-score">${percentage}<small>/100</small></div>
        <p>Respuestas correctas: ${score} de ${total}. Cada intento te ayuda a aprender.</p>
        <div class="modal-actions"><button class="button button-primary" id="finish-game">Volver a los juegos</button></div>
      </div>`;
    onGameComplete(gameId, { score, total, percentage });
    el('#finish-game', content)?.addEventListener('click', () => modal.close());
  }

  function startSort() {
    activeGame = { id: 'sort', index: 0, score: 0, finished: false, questions: shuffle(sortQuestions) };
    renderSortQuestion();
  }

  function renderSortQuestion() {
    const game = activeGame;
    const q = game.questions[game.index];
    openDialog('JUEGO 01 · CLASIFICACIÓN', `
      <div class="exam-question-count"><span>DECISIÓN ${game.index + 1} DE ${game.questions.length}</span><span>${game.score} aciertos</span></div>
      <div class="game-progress"><span style="width:${game.index / game.questions.length * 100}%"></span></div>
      <div class="game-question"><div class="game-question-art">${q.art}</div><h3>${escapeHtml(q.prompt)}</h3>
      <div class="game-options">${q.options.map((option, i) => `<button class="game-option" data-answer="${i}"><span class="option-letter">${String.fromCharCode(65 + i)}</span>${escapeHtml(option)}</button>`).join('')}</div></div>
      <p class="game-feedback" id="game-feedback" aria-live="polite">Elige la opción que mejor cuida el agua.</p>
      <div class="game-footer"><small>GOTA ${game.index + 1}/${game.questions.length}</small><button class="button button-outline" id="sort-next" disabled>Siguiente</button></div>`);
    content.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click', () => {
      if (button.disabled || activeGame !== game) return;
      content.querySelectorAll('[data-answer]').forEach(item => { item.disabled = true; });
      const isCorrect = Number(button.dataset.answer) === q.answer;
      if (isCorrect) { game.score++; button.classList.add('is-good'); sounds.correct(); }
      else { button.classList.add('is-bad'); content.querySelector(`[data-answer="${q.answer}"]`)?.classList.add('is-good'); sounds.wrong(); }
      el('#game-feedback', content).textContent = `${isCorrect ? '¡Exacto! ' : 'Buen intento. '}${q.explanation}`;
      el('#sort-next', content).disabled = false;
      el('#sort-next', content).textContent = game.index === game.questions.length - 1 ? 'Ver resultado' : 'Siguiente';
    }));
    el('#sort-next', content).addEventListener('click', () => {
      if (game.index === game.questions.length - 1) finishGame('sort', game.score, game.questions.length, '¡Clasificaste tus hábitos!');
      else { game.index++; renderSortQuestion(); }
    });
  }

  function startCycle() {
    activeGame = { id: 'cycle', order: shuffle(cycleStages), finished: false };
    renderCycle();
  }

  function renderCycle() {
    const game = activeGame;
    openDialog('JUEGO 02 · SECUENCIA', `
      <p>Ordena las etapas del ciclo del agua. Usa las flechas para mover cada ficha hasta su posición correcta.</p>
      <div class="order-list">${game.order.map((stage, index) => `<div class="order-item" data-index="${index}"><span>${stage.icon}</span><b>${escapeHtml(stage.name)}</b><div class="order-controls"><button data-move="up" aria-label="Mover ${escapeHtml(stage.name)} arriba" ${index === 0 ? 'disabled' : ''}>↑</button><button data-move="down" aria-label="Mover ${escapeHtml(stage.name)} abajo" ${index === game.order.length - 1 ? 'disabled' : ''}>↓</button></div></div>`).join('')}</div>
      <p class="game-feedback" id="cycle-feedback" aria-live="polite">Piensa qué ocurre primero cuando el sol calienta el agua.</p>
      <div class="modal-actions"><button class="button button-outline" id="cycle-check">Comprobar orden</button></div>`);
    content.querySelectorAll('[data-move]').forEach(button => button.addEventListener('click', () => {
      const row = button.closest('[data-index]');
      const index = Number(row.dataset.index);
      const target = button.dataset.move === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= game.order.length) return;
      [game.order[index], game.order[target]] = [game.order[target], game.order[index]];
      renderCycle();
    }));
    el('#cycle-check', content).addEventListener('click', () => {
      const correct = game.order.every((stage, index) => stage.id === cycleStages[index].id);
      const feedback = el('#cycle-feedback', content);
      if (correct) {
        feedback.textContent = '¡Muy bien! El agua viaja en un ciclo continuo.';
        sounds.correct();
        finishGame('cycle', 4, 4, '¡Reconstruiste el ciclo del agua!');
      } else {
        feedback.textContent = 'Aún no está en orden. Recuerda: el sol calienta el agua, el vapor forma nubes y después llega la precipitación.';
        sounds.wrong();
        toast('Revisa el orden e inténtalo otra vez.');
      }
    });
  }

  function startDetective() {
    activeGame = { id: 'detective', index: 0, score: 0, finished: false };
    renderDetective();
  }

  function renderDetective() {
    const game = activeGame;
    const q = detectiveCases[game.index];
    openDialog('JUEGO 03 · CASOS', `
      <div class="exam-question-count"><span>CASO ${game.index + 1} DE ${detectiveCases.length}</span><span>${game.score} resueltos</span></div>
      <div class="game-progress"><span style="width:${game.index / detectiveCases.length * 100}%"></span></div>
      <article class="case-card"><span class="case-number">EXPEDIENTE ${String(game.index + 1).padStart(2, '0')}</span><h3>${escapeHtml(q.title)}</h3><p>${escapeHtml(q.context)}</p></article>
      <h3>${escapeHtml(q.question)}</h3><div class="game-options">${q.options.map((option, i) => `<button class="game-option" data-case-answer="${i}"><span class="option-letter">${String.fromCharCode(65 + i)}</span>${escapeHtml(option)}</button>`).join('')}</div>
      <p class="game-feedback" id="case-feedback" aria-live="polite">Analiza la situación y elige una solución.</p>
      <div class="game-footer"><small>INVESTIGACIÓN ${game.index + 1}/${detectiveCases.length}</small><button class="button button-outline" id="case-next" disabled>Siguiente caso</button></div>`);
    content.querySelectorAll('[data-case-answer]').forEach(button => button.addEventListener('click', () => {
      if (button.disabled || activeGame !== game) return;
      content.querySelectorAll('[data-case-answer]').forEach(item => { item.disabled = true; });
      const correct = Number(button.dataset.caseAnswer) === q.answer;
      if (correct) { game.score++; button.classList.add('is-good'); sounds.correct(); }
      else { button.classList.add('is-bad'); content.querySelector(`[data-case-answer="${q.answer}"]`)?.classList.add('is-good'); sounds.wrong(); }
      el('#case-feedback', content).textContent = `${correct ? '¡Caso resuelto! ' : 'Pista: '}${q.explanation}`;
      el('#case-next', content).disabled = false;
      el('#case-next', content).textContent = game.index === detectiveCases.length - 1 ? 'Terminar investigación' : 'Siguiente caso';
    }));
    el('#case-next', content).addEventListener('click', () => {
      if (game.index === detectiveCases.length - 1) finishGame('detective', game.score, detectiveCases.length, '¡Investigación terminada!');
      else { game.index++; renderDetective(); }
    });
  }

  function openGame(gameId) {
    if (gameId === 'sort') startSort();
    if (gameId === 'cycle') startCycle();
    if (gameId === 'detective') startDetective();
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
      <p class="game-feedback" id="exam-feedback" aria-live="polite">Elige una sola respuesta.</p>
      <div class="game-footer"><small>SELECCIONA TU RESPUESTA</small><button class="button button-primary" id="exam-next" disabled>${game.index === game.questions.length - 1 ? 'Finalizar examen' : 'Continuar'}</button></div>`);
    content.querySelectorAll('[data-exam-answer]').forEach(button => button.addEventListener('click', () => {
      if (button.disabled || activeGame !== game) return;
      content.querySelectorAll('[data-exam-answer]').forEach(item => { item.disabled = true; });
      const answer = Number(button.dataset.examAnswer);
      const isCorrect = answer === q.answer;
      game.answers[game.index] = isCorrect;
      if (isCorrect) { game.score++; button.classList.add('is-good'); sounds.correct(); }
      else { button.classList.add('is-bad'); content.querySelector(`[data-exam-answer="${q.answer}"]`)?.classList.add('is-good'); sounds.wrong(); }
      el('#exam-feedback', content).textContent = isCorrect ? '¡Respuesta correcta!' : `Respuesta correcta: ${q.options[q.answer]}`;
      el('#exam-next', content).disabled = false;
    }));
    el('#exam-next', content).addEventListener('click', () => {
      if (game.index === game.questions.length - 1) {
        const percentage = Math.round(game.score / game.questions.length * 100);
        const passed = percentage >= 70;
        const result = { score: game.score, total: game.questions.length, percentage, passed };
        activeGame.finished = true;
        onGameComplete('exam', result);
        openDialog('RESULTADO FINAL', `
          <div class="game-question"><div class="game-question-art">${passed ? '🏆' : '💧'}</div><span class="badge ${passed ? 'badge-green' : ''}">${passed ? '¡EVALUACIÓN APROBADA!' : 'SIGUE PRACTICANDO'}</span><h2>${passed ? '¡Excelente trabajo!' : 'Cada intento te enseña algo.'}</h2><div class="exam-result-score">${percentage}<small>/100</small></div><p>Obtuviste ${game.score} de ${game.questions.length} respuestas correctas. ${passed ? 'Has demostrado lo que sabes sobre el cuidado del agua.' : 'Vuelve a repasar y prueba de nuevo cuando quieras.'}</p><div class="modal-actions"><button class="button button-primary" id="exam-finish">Volver al progreso</button></div></div>`);
        el('#exam-finish', content).addEventListener('click', () => modal.close());
      } else { game.index++; renderExam(); }
    });
  }

  return { openGame, startExam, close: () => modal.close() };
}
