/* ============================================================
   PREP+ — app.js  v2
   Navigation par onglets + To Do + Calcul Mental + Flashcards
   ============================================================ */

'use strict';

/* ===================================================================
   UTILITAIRES
   =================================================================== */

/** Génère la clé localStorage pour aujourd'hui : "todo_YYYY-MM-DD" */
function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `todo_${y}-${m}-${day}`;
}

/** Formate une date en français : "lundi 20 avril 2026" */
function formatDateFR(date) {
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

/** Nom du jour JS → nom français du SCHEDULE */
const JS_DAY_TO_FR = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];

/** Entier aléatoire entre min et max (inclus) */
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


/* ===================================================================
   NAVIGATION PAR ONGLETS
   =================================================================== */

const tabScreens = {
  todo:       document.getElementById('screen-todo'),
  calcul:     document.getElementById('screen-calcul'),
  flashcards: document.getElementById('screen-flashcards'),
};

const tabBtns = document.querySelectorAll('.tab-btn');

let activeTabId = 'todo';
let isTabSwitching = false;

/** Bascule entre les onglets avec un simple fondu */
function switchTab(targetId) {
  if (isTabSwitching || targetId === activeTabId) return;
  if (!tabScreens[targetId]) return;

  isTabSwitching = true;

  const current = tabScreens[activeTabId];
  const next    = tabScreens[targetId];

  // Met à jour les boutons
  tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === targetId));

  // Animation : sort l'actuel, entre le suivant
  current.classList.add('tab-exit');
  next.classList.add('active', 'tab-enter');

  setTimeout(() => {
    current.classList.remove('active', 'tab-exit');
    next.classList.remove('tab-enter');
    isTabSwitching = false;
  }, 220);

  activeTabId = targetId;

  // Actions au changement d'onglet
  if (targetId === 'calcul') resetCalculToIdle();
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});


/* ===================================================================
   ÉCRAN SUPERPOSÉ — Score Calcul
   =================================================================== */

const scoreScreen = document.getElementById('screen-calcul-score');
const tabBar      = document.getElementById('tab-bar');

function pushScoreScreen() {
  scoreScreen.classList.add('active', 'push-enter');
  tabBar.style.display = 'none';
  setTimeout(() => scoreScreen.classList.remove('push-enter'), 360);
}

function popScoreScreen() {
  scoreScreen.classList.add('push-exit');
  setTimeout(() => {
    scoreScreen.classList.remove('active', 'push-exit');
    tabBar.style.display = '';
    resetCalculToIdle();
  }, 280);
}

document.getElementById('score-back-btn').addEventListener('click', popScoreScreen);


/* ===================================================================
   MODULE — TO DO
   =================================================================== */

const todoListEl       = document.getElementById('todo-list');
const todoDayNameEl    = document.getElementById('todo-day-name');
const todoDateLabelEl  = document.getElementById('todo-date-label');
const todoProgressEl   = document.getElementById('todo-progress-badge');

/** Initialise la To-Do list pour aujourd'hui */
function initTodo() {
  const today    = new Date();
  const dayIndex = today.getDay();
  const dayFR    = JS_DAY_TO_FR[dayIndex]; // ex : "Lundi"
  const tasks    = SCHEDULE[dayFR] || [];
  const key      = todayKey();

  // Capitalise la 1re lettre du nom du jour
  todoDayNameEl.textContent  = dayFR;
  todoDateLabelEl.textContent = formatDateFR(today);

  // Charge l'état sauvegardé (tableau de booléens)
  let savedState = [];
  try {
    savedState = JSON.parse(localStorage.getItem(key)) || [];
  } catch { savedState = []; }

  // Construit le DOM
  todoListEl.innerHTML = '';

  tasks.forEach((item, i) => {
    const isDone = !!savedState[i];

    const label = document.createElement('label');
    label.className = 'todo-item' + (isDone ? ' done' : '');
    label.setAttribute('for', `todo-item-${i}`);

    label.innerHTML = `
      <input type="checkbox" id="todo-item-${i}" class="todo-check" ${isDone ? 'checked' : ''}>
      <div class="todo-check-wrapper">
        <div class="todo-check-visual">
          <svg viewBox="0 0 12 10" fill="none">
            <polyline points="1,5 4.5,8.5 11,1"/>
          </svg>
        </div>
      </div>
      <div class="todo-content">
        <span class="todo-time">${item.time}</span>
        <span class="todo-task">${item.task}</span>
      </div>
    `;

    // Toggle au clic
    label.addEventListener('click', () => {
      const checkbox = label.querySelector('.todo-check');
      // Le clic natif sur le label décoche/coche le checkbox caché automatiquement
      // On lit l'état après un tick
      requestAnimationFrame(() => {
        const nowDone = checkbox.checked;
        label.classList.toggle('done', nowDone);
        persistTodo(key, tasks.length);
        updateTodoProgress(key, tasks.length);
      });
    });

    todoListEl.appendChild(label);
  });

  updateTodoProgress(key, tasks.length);
}

/** Sauvegarde l'état des checkboxes dans localStorage */
function persistTodo(key, total) {
  const state = [];
  for (let i = 0; i < total; i++) {
    const cb = document.getElementById(`todo-item-${i}`);
    state.push(cb ? cb.checked : false);
  }
  localStorage.setItem(key, JSON.stringify(state));
}

/** Met à jour le badge de progression */
function updateTodoProgress(key, total) {
  let done = 0;
  try {
    const state = JSON.parse(localStorage.getItem(key)) || [];
    done = state.filter(Boolean).length;
  } catch { done = 0; }
  todoProgressEl.textContent = `${done} / ${total}`;
}

// Lance le To Do au démarrage
initTodo();


/* ===================================================================
   MODULE — CALCUL MENTAL
   =================================================================== */

const calcIdleEl    = document.getElementById('calcul-idle');
const calcActiveEl  = document.getElementById('calcul-active');
const timerEl       = document.getElementById('calcul-timer');
const questionEl    = document.getElementById('calcul-question');
const inputEl       = document.getElementById('calcul-input');
const scoreCorrectEl = document.getElementById('score-correct');
const scoreWrongEl  = document.getElementById('score-wrong');
const skipBtn       = document.getElementById('skip-btn');
const startBtn      = document.getElementById('start-calcul-btn');
const abortBtn      = document.getElementById('calcul-abort-btn');

let calculTimer   = null;
let timeLeft      = 60;
let correctCount  = 0;
let wrongCount    = 0;
let currentAnswer = null;
let acceptInput   = false;

/** Remet l'écran Calculs en état idle */
function resetCalculToIdle() {
  stopCalcul();
  calcIdleEl.classList.remove('hidden');
  calcActiveEl.classList.add('hidden');
}

/** Lance une session de 60 secondes */
function startCalcul() {
  timeLeft     = 60;
  correctCount = 0;
  wrongCount   = 0;

  timerEl.textContent = '60';
  timerEl.className   = 'timer-badge';

  scoreCorrectEl.textContent = '0';
  scoreWrongEl.textContent   = '0';

  inputEl.value = '';
  inputEl.classList.remove('flash-correct');

  calcIdleEl.classList.add('hidden');
  calcActiveEl.classList.remove('hidden');

  nextQuestion();
  calculTimer = setInterval(tickTimer, 1000);

  setTimeout(() => {
    if (activeTabId === 'calcul') inputEl.focus();
  }, 400);
}

/** Arrête le timer */
function stopCalcul() {
  clearInterval(calculTimer);
  calculTimer = null;
  acceptInput = false;
}

/** Tick du timer */
function tickTimer() {
  timeLeft--;
  timerEl.textContent = timeLeft;

  if      (timeLeft <= 5)  timerEl.className = 'timer-badge urgent';
  else if (timeLeft <= 10) timerEl.className = 'timer-badge warning';

  if (timeLeft <= 0) {
    stopCalcul();
    showScore();
  }
}

/** Affiche l'écran de score */
function showScore() {
  const total = correctCount + wrongCount;
  const pct   = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  document.getElementById('final-correct').textContent = correctCount;
  document.getElementById('final-wrong').textContent   = wrongCount;

  const headline = pct >= 80 ? 'Excellent travail' : pct >= 50 ? 'Bonne session' : 'Continue l\'effort';
  const sub      = `${pct} % de réussite · ${total} question${total > 1 ? 's' : ''}`;

  document.getElementById('score-headline').textContent = headline;
  document.getElementById('score-sub').textContent      = sub;

  pushScoreScreen();
}

/* — Génération de questions — */

function generateQuestion() {
  const ops  = ['+', '-', '×', '÷', '%'];
  const op   = ops[Math.floor(Math.random() * ops.length)];
  const r    = Math.random();
  const diff = r < 0.40 ? 'easy' : r < 0.80 ? 'medium' : 'hard';

  let a, b, question, answer;

  switch (op) {
    case '+': {
      if (diff === 'easy')   { a = rand(10, 99);   b = rand(10, 99); }
      else if (diff === 'medium') { a = rand(100, 999); b = rand(100, 999); }
      else                   { a = rand(1000, 9999); b = rand(100, 999); }
      answer = a + b; question = `${a} + ${b}`; break;
    }
    case '-': {
      if (diff === 'easy')   { a = rand(20, 99);  b = rand(5, a); }
      else if (diff === 'medium') { a = rand(200, 999); b = rand(50, a); }
      else                   { a = rand(1000, 9999); b = rand(100, 999); if (b > a) b = a - rand(1, 100); }
      answer = a - b; question = `${a} − ${b}`; break;
    }
    case '×': {
      if (diff === 'easy')   { a = rand(2, 12); b = rand(2, 12); }
      else if (diff === 'medium') { a = rand(11, 25); b = rand(2, 9); }
      else                   { a = rand(11, 99); b = rand(11, 25); }
      answer = a * b; question = `${a} × ${b}`; break;
    }
    case '÷': {
      if (diff === 'easy')   { b = rand(2, 12);  answer = rand(2, 12); }
      else if (diff === 'medium') { b = rand(2, 25);  answer = rand(2, 20); }
      else                   { b = rand(2, 50);  answer = rand(10, 50); }
      a = b * answer; question = `${a} ÷ ${b}`; break;
    }
    case '%': {
      const pcts = {
        easy:   [10, 20, 25, 50],
        medium: [5, 15, 30, 40, 75],
        hard:   [12, 17, 35, 60, 125]
      };
      b = pcts[diff][Math.floor(Math.random() * pcts[diff].length)];
      if (diff === 'easy')   a = rand(2, 20)  * 10;
      else if (diff === 'medium') a = rand(10, 100) * 10;
      else                   a = rand(20, 200) * 5;
      answer = Math.round(a * b / 100);
      question = `${b} % de ${a}`;
      break;
    }
  }
  return { question, answer };
}

function nextQuestion() {
  acceptInput = false;
  const { question, answer } = generateQuestion();
  currentAnswer = answer;
  inputEl.value = '';
  inputEl.classList.remove('flash-correct');

  questionEl.classList.remove('question-animate');
  void questionEl.offsetWidth;
  questionEl.textContent = question;
  questionEl.classList.add('question-animate');

  setTimeout(() => { acceptInput = true; }, 80);
}

/* — Écoute saisie — */
inputEl.addEventListener('input', () => {
  if (!acceptInput) return;
  const val = parseInt(inputEl.value.replace(/\s/g, ''), 10);
  if (!isNaN(val) && val === currentAnswer) {
    correctCount++;
    scoreCorrectEl.textContent = correctCount;
    inputEl.classList.add('flash-correct');
    acceptInput = false;
    setTimeout(() => nextQuestion(), 130);
  }
});

inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); skipBtn.click(); }
});

startBtn.addEventListener('click', startCalcul);

skipBtn.addEventListener('click', () => {
  if (!acceptInput && inputEl.value === '') return;
  wrongCount++;
  scoreWrongEl.textContent = wrongCount;
  nextQuestion();
});

abortBtn.addEventListener('click', () => {
  stopCalcul();
  resetCalculToIdle();
});


/* ===================================================================
   MODULE — FLASH CARDS
   =================================================================== */

const cardEl            = document.getElementById('card');
const cardRectoEl       = document.getElementById('card-recto');
const cardVersoEl       = document.getElementById('card-verso');
const nextCardBtn       = document.getElementById('next-card-btn');
const cardScene         = document.getElementById('card-scene');
const cardCounterEl     = document.getElementById('card-counter-text');
const segmentBtns       = document.querySelectorAll('.segment-btn');

let currentDeck   = FLASHCARDS_CABINETS;
let isFlipped     = false;
let cardsSeen     = 0;
let lastCardIndex = -1;

/** Charge une carte aléatoire (évite la répétition immédiate) */
function loadRandomCard() {
  if (currentDeck.length === 0) return;

  let idx;
  if (currentDeck.length === 1) {
    idx = 0;
  } else {
    do { idx = Math.floor(Math.random() * currentDeck.length); }
    while (idx === lastCardIndex);
  }
  lastCardIndex = idx;
  cardsSeen++;

  const card = currentDeck[idx];

  isFlipped = false;
  cardEl.classList.remove('flipped');
  cardEl.style.opacity    = '0';
  cardEl.style.transform  = 'scale(0.96)';
  cardEl.style.transition = 'opacity 0.12s ease, transform 0.12s ease';

  setTimeout(() => {
    cardRectoEl.textContent   = card.recto;
    cardVersoEl.textContent   = card.verso;
    cardCounterEl.textContent = `Carte ${cardsSeen}`;

    cardEl.style.opacity    = '1';
    cardEl.style.transform  = '';
    cardEl.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
  }, 120);

  setTimeout(() => { cardEl.style.transition = ''; }, 320);
}

function flipCard() {
  isFlipped = !isFlipped;
  cardEl.classList.toggle('flipped', isFlipped);
}

/* — Sélecteur de deck (segmented control) — */
segmentBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('active')) return;
    segmentBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    currentDeck   = btn.dataset.deck === 'cabinets' ? FLASHCARDS_CABINETS : FLASHCARDS_CHIFFRES;
    cardsSeen     = 0;
    lastCardIndex = -1;
    loadRandomCard();
  });
});

cardScene.addEventListener('click', flipCard);
cardScene.addEventListener('keydown', e => {
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
});

nextCardBtn.addEventListener('click', loadRandomCard);

// Charge la première carte au démarrage
loadRandomCard();