/* ============================================================
   PREP+ — app.js
   Logique principale de l'application
   ============================================================ */

'use strict';

/* ===================================================================
   NAVIGATION — Système d'écrans iOS-style
   =================================================================== */

const screens = {};
document.querySelectorAll('.screen').forEach(el => {
  const id = el.id.replace('screen-', '');
  screens[id] = el;
});

let activeScreenId = 'home';
let isNavigating = false;

/**
 * Naviguer vers un écran avec animation.
 * @param {string} targetId - ID de l'écran destination (sans "screen-")
 * @param {'forward'|'back'} direction
 */
function navigateTo(targetId, direction = 'forward') {
  if (isNavigating || !screens[targetId]) return;
  if (targetId === activeScreenId) return;

  isNavigating = true;

  const current = screens[activeScreenId];
  const next    = screens[targetId];

  const enterClass = direction === 'forward' ? 'nav-forward-enter' : 'nav-back-enter';
  const exitClass  = direction === 'forward' ? 'nav-forward-exit'  : 'nav-back-exit';
  const duration   = direction === 'forward' ? 400 : 380;

  // Affiche l'écran suivant et lance les animations
  next.classList.add('active');
  requestAnimationFrame(() => {
    next.classList.add(enterClass);
    current.classList.add(exitClass);
  });

  setTimeout(() => {
    current.classList.remove('active', exitClass);
    next.classList.remove(enterClass);
    isNavigating = false;
  }, duration);

  activeScreenId = targetId;
}

/* — Boutons de navigation "retour" — */
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.back || 'home';
    if (activeScreenId === 'calcul') stopCalcul();
    navigateTo(target, 'back');
  });
});

/* — Boutons "data-nav" (ex : retour après score) — */
document.querySelectorAll('[data-nav]').forEach(btn => {
  btn.addEventListener('click', () => {
    navigateTo(btn.dataset.nav, 'back');
  });
});

/* — Boutons modules de l'accueil — */
document.querySelectorAll('.module-card').forEach(btn => {
  btn.addEventListener('click', () => {
    const module = btn.dataset.module;
    if (module === 'calcul') {
      startCalcul();
      navigateTo('calcul', 'forward');
    } else if (module === 'cabinets' || module === 'chiffres') {
      startFlashcards(module);
      navigateTo('flashcards', 'forward');
    }
  });
});


/* ===================================================================
   MODULE CALCUL MENTAL
   =================================================================== */

/* — Éléments DOM — */
const timerEl       = document.getElementById('calcul-timer');
const questionEl    = document.getElementById('calcul-question');
const inputEl       = document.getElementById('calcul-input');
const scoreCorrectEl = document.getElementById('score-correct');
const scoreWrongEl  = document.getElementById('score-wrong');
const skipBtn       = document.getElementById('skip-btn');

/* — État — */
let calculTimer   = null;
let timeLeft      = 60;
let correctCount  = 0;
let wrongCount    = 0;
let currentAnswer = null;
let acceptInput   = false; // évite les réponses pendant la transition

/** Lance une nouvelle session de 60 secondes */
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

  nextQuestion();
  calculTimer = setInterval(tickTimer, 1000);

  // Focus après l'animation d'entrée
  setTimeout(() => {
    if (activeScreenId === 'calcul') inputEl.focus();
  }, 500);
}

/** Arrête le timer (appelé lors du retour arrière ou en fin de partie) */
function stopCalcul() {
  clearInterval(calculTimer);
  calculTimer = null;
  acceptInput = false;
}

/** Décremente le timer et gère la fin de partie */
function tickTimer() {
  timeLeft--;
  timerEl.textContent = timeLeft;

  if (timeLeft <= 10 && timeLeft > 5) {
    timerEl.className = 'timer-badge warning';
  } else if (timeLeft <= 5) {
    timerEl.className = 'timer-badge urgent';
  }

  if (timeLeft <= 0) {
    stopCalcul();
    showScore();
  }
}

/** Affiche l'écran de score avec les résultats */
function showScore() {
  const total = correctCount + wrongCount;
  const pct   = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  document.getElementById('final-correct').textContent = correctCount;
  document.getElementById('final-wrong').textContent   = wrongCount;

  // Emoji et message dynamiques selon la performance
  const emoji = pct >= 80 ? '🏆' : pct >= 50 ? '🎯' : '💪';
  const sub   = pct >= 80
    ? `Excellent ! ${pct}% de réussite`
    : pct >= 50
    ? `Bien ! ${pct}% de réussite`
    : `Entraîne-toi encore — ${pct}% de réussite`;

  document.getElementById('score-emoji').textContent = emoji;
  document.getElementById('score-sub').textContent   = sub;

  navigateTo('calcul-score', 'forward');
}

/* ===== Génération de questions ===== */

/** Entier aléatoire entre min et max (inclus) */
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Génère une question de calcul mental.
 * Les opérations sont choisies aléatoirement parmi 5 types,
 * avec 3 niveaux de difficulté pondérés selon le temps écoulé.
 * @returns {{ question: string, answer: number }}
 */
function generateQuestion() {
  const ops = ['+', '-', '×', '÷', '%'];
  const op  = ops[Math.floor(Math.random() * ops.length)];

  // Difficulté : easy (40%), medium (40%), hard (20%)
  const r = Math.random();
  const diff = r < 0.40 ? 'easy' : r < 0.80 ? 'medium' : 'hard';

  let a, b, question, answer;

  switch (op) {
    case '+': {
      if (diff === 'easy')   { a = rand(10, 99);   b = rand(10, 99); }
      else if (diff === 'medium') { a = rand(100, 999); b = rand(100, 999); }
      else                   { a = rand(1000, 9999); b = rand(100, 999); }
      answer   = a + b;
      question = `${a} + ${b}`;
      break;
    }
    case '-': {
      if (diff === 'easy')   { a = rand(20, 99);  b = rand(5, a); }
      else if (diff === 'medium') { a = rand(200, 999); b = rand(50, a); }
      else                   { a = rand(1000, 9999); b = rand(100, 999); if (b > a) b = a - rand(1, 100); }
      answer   = a - b;
      question = `${a} − ${b}`;
      break;
    }
    case '×': {
      if (diff === 'easy')   { a = rand(2, 12);  b = rand(2, 12); }
      else if (diff === 'medium') { a = rand(11, 25); b = rand(2, 9); }
      else                   { a = rand(11, 99); b = rand(11, 25); }
      answer   = a * b;
      question = `${a} × ${b}`;
      break;
    }
    case '÷': {
      // On construit la question à partir du résultat pour garantir un entier
      if (diff === 'easy')   { b = rand(2, 12);  answer = rand(2, 12); }
      else if (diff === 'medium') { b = rand(2, 25);  answer = rand(2, 20); }
      else                   { b = rand(2, 50);  answer = rand(10, 50); }
      a        = b * answer;
      question = `${a} ÷ ${b}`;
      break;
    }
    case '%': {
      // Pourcentages : choisir un % "rond" et une base "ronde"
      const pcts = {
        easy:   [10, 20, 25, 50],
        medium: [5, 15, 30, 40, 75],
        hard:   [12, 17, 35, 60, 125]
      };
      b = pcts[diff][Math.floor(Math.random() * pcts[diff].length)];

      if (diff === 'easy')   { a = rand(2, 20)   * 10; }
      else if (diff === 'medium') { a = rand(10, 100) * 10; }
      else                   { a = rand(20, 200)  * 5; }

      answer   = Math.round(a * b / 100);
      question = `${b} % de ${a}`;
      break;
    }
  }

  return { question, answer };
}

/** Affiche la prochaine question avec animation */
function nextQuestion() {
  acceptInput = false;

  const { question, answer } = generateQuestion();
  currentAnswer = answer;

  inputEl.value = '';
  inputEl.classList.remove('flash-correct');

  // Ré-déclenche l'animation CSS en retirant/rajoutant la classe
  questionEl.classList.remove('question-animate');
  // Force le reflow
  void questionEl.offsetWidth;
  questionEl.textContent = question;
  questionEl.classList.add('question-animate');

  // Léger délai pour éviter un faux positif pendant la transition visuelle
  setTimeout(() => { acceptInput = true; }, 80);
}

/* — Écoute de la saisie : passage auto dès la bonne réponse — */
inputEl.addEventListener('input', () => {
  if (!acceptInput) return;

  const raw = inputEl.value.replace(/\s/g, '');
  // Autorise les nombres négatifs (soustraction → résultat négatif possible)
  const val = parseInt(raw, 10);

  if (!isNaN(val) && val === currentAnswer) {
    correctCount++;
    scoreCorrectEl.textContent = correctCount;

    inputEl.classList.add('flash-correct');
    acceptInput = false;
    setTimeout(() => nextQuestion(), 130);
  }
});

/* — Empêche la soumission via "Entrée" clavier (déclenche "Passer") — */
inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    skipBtn.click();
  }
});

/* — Bouton Passer — */
skipBtn.addEventListener('click', () => {
  if (!acceptInput && inputEl.value === '') return; // pas encore démarré
  wrongCount++;
  scoreWrongEl.textContent = wrongCount;
  nextQuestion();
});


/* ===================================================================
   MODULE FLASHCARDS (Cabinets & Chiffres)
   =================================================================== */

/* — Éléments DOM — */
const cardEl          = document.getElementById('card');
const cardRectoEl     = document.getElementById('card-recto');
const cardVersoEl     = document.getElementById('card-verso');
const flashcardsTitleEl = document.getElementById('flashcards-title');
const nextCardBtn     = document.getElementById('next-card-btn');
const cardScene       = document.getElementById('card-scene');
const cardCounterEl   = document.getElementById('card-counter-text');

/* — État — */
let currentDeck      = [];
let isFlipped        = false;
let cardsSeen        = 0;
let lastCardIndex    = -1;

/**
 * Initialise le module flashcards.
 * @param {'cabinets'|'chiffres'} type
 */
function startFlashcards(type) {
  currentDeck = type === 'cabinets'
    ? FLASHCARDS_CABINETS
    : FLASHCARDS_CHIFFRES;

  flashcardsTitleEl.textContent = type === 'cabinets'
    ? 'Cabinets MBB'
    : 'Chiffres Clés';

  cardsSeen     = 0;
  lastCardIndex = -1;
  isFlipped     = false;
  cardEl.classList.remove('flipped');

  loadRandomCard();
}

/** Charge une carte aléatoire (différente de la précédente si possible) */
function loadRandomCard() {
  if (currentDeck.length === 0) return;

  let idx;
  if (currentDeck.length === 1) {
    idx = 0;
  } else {
    do {
      idx = Math.floor(Math.random() * currentDeck.length);
    } while (idx === lastCardIndex);
  }

  lastCardIndex = idx;
  cardsSeen++;

  const card = currentDeck[idx];

  // Réinitialise le flip avant de charger le contenu
  isFlipped = false;
  cardEl.classList.remove('flipped');

  // Légère animation de fondu lors du changement de carte
  cardEl.style.opacity = '0';
  cardEl.style.transform = 'scale(0.96)';
  cardEl.style.transition = 'opacity 0.12s ease, transform 0.12s ease';

  setTimeout(() => {
    cardRectoEl.textContent = card.recto;
    cardVersoEl.textContent = card.verso;
    cardCounterEl.textContent = `Carte ${cardsSeen}`;

    cardEl.style.opacity   = '1';
    cardEl.style.transform = '';
    cardEl.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
  }, 120);

  setTimeout(() => {
    cardEl.style.transition = '';
  }, 320);
}

/* — Tap sur la carte : retournement 3D — */
cardScene.addEventListener('click', flipCard);
cardScene.addEventListener('keydown', e => {
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    flipCard();
  }
});

function flipCard() {
  isFlipped = !isFlipped;
  cardEl.classList.toggle('flipped', isFlipped);
}

/* — Bouton Suivant — */
nextCardBtn.addEventListener('click', () => {
  loadRandomCard();
});