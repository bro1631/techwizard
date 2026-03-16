// ============================================
// 🧠 Quiz Engine (quiz.js)
// 30 MCQs | 20-min Timer | Anti-Cheat
// ============================================

// ── Questions Database ──────────────────────
const questions = [
  {
    q: "Which AI company developed the large language model \"Gemini\"?",
    options: ["OpenAI", "Microsoft", "Google", "Meta"],
    answer: 2
  },
  {
    q: "Who is known as the \"Father of the Indian Space Program\"?",
    options: ["Homi J. Bhabha", "Vikram Sarabhai", "A.P.J. Abdul Kalam", "Satish Dhawan"],
    answer: 1
  },
  {
    q: "What is the derivative of sin(x) with respect to x?",
    options: ["-sin(x)", "cos(x)", "-cos(x)", "tan(x)"],
    answer: 1
  },
  {
    q: "Newton's Third Law states that for every action, there is:",
    options: [
      "A greater reaction in the same direction",
      "No reaction",
      "An equal and opposite reaction",
      "A smaller reaction in the opposite direction"
    ],
    answer: 2
  },
  {
    q: "What is the most abundant gas in the Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
    answer: 3
  },
  {
    q: "What does \"URL\" stand for in web browsing?",
    options: [
      "Universal Resource Locator",
      "Uniform Resource Locator",
      "United Resource Link",
      "Uniform Radio Link"
    ],
    answer: 1
  },
  {
    q: "Who wrote the famous play \"Romeo and Juliet\"?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Leo Tolstoy"],
    answer: 1
  },
  {
    q: "What is the value of log₁₀(1000)?",
    options: ["2", "3", "4", "10"],
    answer: 1
  },
  {
    q: "What type of lens is used to correct Myopia (near-sightedness)?",
    options: ["Convex Lens", "Cylindrical Lens", "Bifocal Lens", "Concave Lens"],
    answer: 3
  },
  {
    q: "Which metal is the best conductor of electricity?",
    options: ["Copper", "Gold", "Silver", "Aluminum"],
    answer: 2
  },
  {
    q: "Which country recently became the first to land on the lunar south pole?",
    options: ["USA", "Russia", "China", "India"],
    answer: 3
  },
  {
    q: "In which city is the headquarters of ISRO located?",
    options: ["Chennai", "Mumbai", "Bengaluru", "New Delhi"],
    answer: 2
  },
  {
    q: "What is the primary fuel used in most nuclear power plants?",
    options: ["Coal", "Uranium-235", "Thorium-232", "Plutonium-239"],
    answer: 1
  },
  {
    q: "What is the sum of all interior angles in a quadrilateral?",
    options: ["180°", "270°", "360°", "540°"],
    answer: 2
  },
  {
    q: "Which device is used to measure electric current in a circuit?",
    options: ["Voltmeter", "Galvanometer", "Ammeter", "Ohmmeter"],
    answer: 2
  },
  {
    q: "What is the pH value of pure water at room temperature?",
    options: ["1", "5", "7", "14"],
    answer: 2
  },
  {
    q: "Who is known as the \"Iron Man of India\"?",
    options: ["Bhagat Singh", "Sardar Vallabhbhai Patel", "Subhas Chandra Bose", "Mahatma Gandhi"],
    answer: 1
  },
  {
    q: "Who is the current CEO of Microsoft?",
    options: ["Sundar Pichai", "Satya Nadella", "Tim Cook", "Mark Zuckerberg"],
    answer: 1
  },
  {
    q: "Which is the tallest building in the world?",
    options: ["Burj Khalifa", "Shanghai Tower", "Empire State Building", "Lotte World Tower"],
    answer: 0
  },
  {
    q: "1 Terabyte (TB) is equal to how many Gigabytes (GB)?",
    options: ["100 GB", "512 GB", "1000 GB", "1024 GB"],
    answer: 3
  },
  {
    q: "If a circle has radius r, what is its circumference?",
    options: ["πr²", "2πr", "πd²", "2πr²"],
    answer: 1
  },
  {
    q: "What is the S.I. unit of power?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: 2
  },
  {
    q: "What is the common name for Sodium Bicarbonate (NaHCO₃)?",
    options: ["Bleaching Powder", "Baking Soda", "Washing Soda", "Common Salt"],
    answer: 1
  },
  {
    q: "In which year did the First World War begin?",
    options: ["1912", "1914", "1939", "1947"],
    answer: 1
  },
  {
    q: "What is considered the \"Brain\" of the computer?",
    options: ["RAM", "Hard Disk", "CPU", "Motherboard"],
    answer: 2
  },
  {
    q: "Which social media platform was rebranded as \"X\"?",
    options: ["Instagram", "Facebook", "Twitter", "LinkedIn"],
    answer: 2
  },
  {
    q: "What is the square root of 625?",
    options: ["15", "25", "35", "45"],
    answer: 1
  },
  {
    q: "Which color of light deviates the most when passing through a prism?",
    options: ["Red", "Yellow", "Green", "Violet"],
    answer: 3
  },
  {
    q: "Which river is known as the \"Lifeline of India\"?",
    options: ["Yamuna", "Brahmaputra", "Ganges", "Narmada"],
    answer: 2
  },
  {
    q: "The \"Renaissance\" period historically began in which continent?",
    options: ["Asia", "Europe", "North America", "Africa"],
    answer: 1
  }
];

// ── State ───────────────────────────────────
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(-1);
let timeLeft = 20 * 60; // 20 minutes in seconds
let timerInterval = null;
let tabSwitchCount = 0;
let quizStartTime = Date.now();
let quizSubmitted = false;

const TOTAL_TIME = 20 * 60;
const MAX_TAB_SWITCHES = 3;

// ── DOM Elements ────────────────────────────
const teamNameDisplay = document.getElementById('display-team-name');
const currentQNum = document.getElementById('current-q-num');
const totalQNum = document.getElementById('total-q-num');
const timerDisplay = document.getElementById('timer-display');
const timerProgress = document.getElementById('timer-progress');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const questionCard = document.getElementById('question-card');
const optionsGrid = document.getElementById('options-grid');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const navDots = document.getElementById('nav-dots');
const anticheatOverlay = document.getElementById('anticheat-overlay');
const switchCountDisplay = document.getElementById('switch-count');
const dismissWarning = document.getElementById('dismiss-warning');
const completionScreen = document.getElementById('completion-screen');
const loading = document.getElementById('loading');

// ── Initialize ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is registered
  const teamId = sessionStorage.getItem('teamId');
  const teamName = sessionStorage.getItem('teamName');

  if (!teamId || !teamName) {
    window.location.href = 'index.html';
    return;
  }

  // Update Firestore status
  db.collection('teams').doc(teamId).update({
    status: 'in_progress',
    startedAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  teamNameDisplay.textContent = teamName;
  totalQNum.textContent = questions.length;

  initNavDots();
  loadQuestion(0);
  startTimer();
  initAntiCheat();
  setupEventListeners();
});

// ── Toast ───────────────────────────────────
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', error: '❌', warning: '⚠️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ── Navigation Dots ─────────────────────────
function initNavDots() {
  navDots.innerHTML = '';
  for (let i = 0; i < questions.length; i++) {
    const dot = document.createElement('button');
    dot.className = 'nav-dot' + (i === 0 ? ' current' : '');
    dot.title = `Question ${i + 1}`;
    dot.addEventListener('click', () => goToQuestion(i));
    navDots.appendChild(dot);
  }
}

function updateNavDots() {
  const dots = navDots.querySelectorAll('.nav-dot');
  dots.forEach((dot, i) => {
    dot.className = 'nav-dot';
    if (userAnswers[i] !== -1) dot.classList.add('answered');
    if (i === currentQuestion) dot.classList.add('current');
  });
}

// ── Load Question ───────────────────────────
function loadQuestion(index) {
  currentQuestion = index;
  const q = questions[index];

  // Animate out
  questionCard.classList.remove('question-enter');
  optionsGrid.style.opacity = '0';
  optionsGrid.style.transform = 'translateY(20px)';

  requestAnimationFrame(() => {
    // Update content
    questionNumber.textContent = `Question ${index + 1}`;
    questionText.textContent = q.q;
    currentQNum.textContent = index + 1;

    // Update options
    const optionBtns = optionsGrid.querySelectorAll('.option-btn');
    const labels = ['A', 'B', 'C', 'D'];
    optionBtns.forEach((btn, i) => {
      btn.querySelector('.option-text').textContent = q.options[i];
      btn.querySelector('.option-shape span').textContent = labels[i];
      btn.classList.toggle('selected', userAnswers[index] === i);
      btn.dataset.index = i;
    });

    // Update navigation
    prevBtn.disabled = index === 0;
    nextBtn.textContent = index === questions.length - 1 ? '🚀 Submit Quiz' : 'Next →';
    nextBtn.innerHTML = index === questions.length - 1
      ? '<span>🚀</span> Submit Quiz'
      : 'Next <span>→</span>';

    // Update progress
    const answered = userAnswers.filter(a => a !== -1).length;
    const percent = Math.round((answered / questions.length) * 100);
    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;

    updateNavDots();

    // Animate in
    questionCard.classList.add('question-enter');
    requestAnimationFrame(() => {
      optionsGrid.style.transition = 'all 0.4s ease-out';
      optionsGrid.style.opacity = '1';
      optionsGrid.style.transform = 'translateY(0)';
    });
  });
}

function goToQuestion(index) {
  if (index >= 0 && index < questions.length) {
    loadQuestion(index);
  }
}

// ── Event Listeners ─────────────────────────
function setupEventListeners() {
  // Option selection
  const optionBtns = optionsGrid.querySelectorAll('.option-btn');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      userAnswers[currentQuestion] = idx;

      // Update selection visuals
      optionBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      // Update progress
      const answered = userAnswers.filter(a => a !== -1).length;
      const percent = Math.round((answered / questions.length) * 100);
      progressFill.style.width = `${percent}%`;
      progressPercent.textContent = `${percent}%`;

      updateNavDots();

      // Auto advance after short delay
      if (currentQuestion < questions.length - 1) {
        setTimeout(() => loadQuestion(currentQuestion + 1), 600);
      }
    });
  });

  // Previous button
  prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) loadQuestion(currentQuestion - 1);
  });

  // Next / Submit button
  nextBtn.addEventListener('click', () => {
    if (currentQuestion < questions.length - 1) {
      loadQuestion(currentQuestion + 1);
    } else {
      submitQuiz();
    }
  });

  // Dismiss anti-cheat warning
  dismissWarning.addEventListener('click', () => {
    anticheatOverlay.classList.remove('active');
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (anticheatOverlay.classList.contains('active')) return;
    if (completionScreen.classList.contains('active')) return;

    switch(e.key) {
      case 'ArrowLeft':
        if (currentQuestion > 0) loadQuestion(currentQuestion - 1);
        break;
      case 'ArrowRight':
        if (currentQuestion < questions.length - 1) loadQuestion(currentQuestion + 1);
        break;
      case '1': case 'a': case 'A':
        selectOption(0);
        break;
      case '2': case 'b': case 'B':
        selectOption(1);
        break;
      case '3': case 'c': case 'C':
        selectOption(2);
        break;
      case '4': case 'd': case 'D':
        selectOption(3);
        break;
    }
  });
}

function selectOption(idx) {
  const optionBtns = optionsGrid.querySelectorAll('.option-btn');
  if (optionBtns[idx]) optionBtns[idx].click();
}

// ── Timer ───────────────────────────────────
function startTimer() {
  const circumference = 2 * Math.PI * 25; // r=25
  timerProgress.style.strokeDasharray = circumference;

  timerInterval = setInterval(() => {
    timeLeft--;

    // Update display
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // Update circular progress
    const fraction = timeLeft / TOTAL_TIME;
    const offset = circumference * (1 - fraction);
    timerProgress.style.strokeDashoffset = offset;

    // Color changes
    timerProgress.classList.remove('warning', 'danger');
    if (timeLeft <= 120) { // 2 minutes
      timerProgress.classList.add('danger');
    } else if (timeLeft <= 300) { // 5 minutes
      timerProgress.classList.add('warning');
    }

    // Time's up
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showToast("Time's up! Auto-submitting...", 'warning');
      setTimeout(() => submitQuiz(true), 1000);
    }
  }, 1000);
}

// ── Anti-Cheat System ───────────────────────
function initAntiCheat() {
  // Visibility change detection
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !quizSubmitted) {
      tabSwitchCount++;
      switchCountDisplay.textContent = tabSwitchCount;

      if (tabSwitchCount >= MAX_TAB_SWITCHES) {
        showToast('Maximum violations reached! Auto-submitting...', 'error');
        setTimeout(() => submitQuiz(true), 1500);
      } else {
        anticheatOverlay.classList.add('active');
        showToast(`Tab switch detected! Warning ${tabSwitchCount}/${MAX_TAB_SWITCHES}`, 'warning');
      }
    }
  });

  // Window blur
  window.addEventListener('blur', () => {
    if (!quizSubmitted && !document.hidden) {
      // Only count if not already counted by visibility change
    }
  });

  // Prevent right-click
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    showToast('Right-click is disabled during the quiz', 'warning');
  });

  // Prevent copy/paste shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'u', 'a', 'p'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      showToast('This keyboard shortcut is disabled', 'warning');
    }
    // Prevent F12
    if (e.key === 'F12') {
      e.preventDefault();
    }
  });

  // Prevent text selection
  document.addEventListener('selectstart', (e) => {
    e.preventDefault();
  });
}

// ── Submit Quiz ─────────────────────────────
async function submitQuiz(autoSubmit = false) {
  if (quizSubmitted) return;

  // Confirm if not auto-submit
  if (!autoSubmit) {
    const unanswered = userAnswers.filter(a => a === -1).length;
    if (unanswered > 0) {
      const confirmed = confirm(`You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}. Are you sure you want to submit?`);
      if (!confirmed) return;
    } else {
      const confirmed = confirm('Are you sure you want to submit your quiz?');
      if (!confirmed) return;
    }
  }

  quizSubmitted = true;
  clearInterval(timerInterval);
  loading.classList.add('active');

  // Calculate score
  let score = 0;
  userAnswers.forEach((answer, i) => {
    if (answer === questions[i].answer) score++;
  });

  const timeSpent = Math.round((Date.now() - quizStartTime) / 1000);
  const answered = userAnswers.filter(a => a !== -1).length;

  try {
    const teamId = sessionStorage.getItem('teamId');

    await db.collection('teams').doc(teamId).update({
      score: score,
      tabSwitches: tabSwitchCount,
      timeSpent: timeSpent,
      status: 'completed',
      submittedAt: firebase.firestore.FieldValue.serverTimestamp(),
      answers: userAnswers,
      autoSubmitted: autoSubmit
    });

    loading.classList.remove('active');

    // Show completion screen
    document.getElementById('stat-answered').textContent = answered;
    document.getElementById('stat-skipped').textContent = questions.length - answered;
    const mins = Math.floor(timeSpent / 60);
    const secs = timeSpent % 60;
    document.getElementById('stat-time').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

    completionScreen.classList.add('active');
    launchConfetti();

    // Clear session
    sessionStorage.removeItem('teamId');
    sessionStorage.removeItem('teamName');

  } catch (error) {
    console.error('Submit error:', error);
    loading.classList.remove('active');
    quizSubmitted = false;
    showToast('Submission failed! Please try again.', 'error');
  }
}

// ── Confetti Effect ─────────────────────────
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#7c3aed', '#06b6d4', '#f43f5e', '#10b981', '#f59e0b', '#3b82f6', '#ec4899'];

  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = Math.random() * 10 + 5 + 'px';
      confetti.style.height = Math.random() * 10 + 5 + 'px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.animationDuration = Math.random() * 2 + 2 + 's';
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      container.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }, i * 30);
  }
}

// Prevent leaving page
window.addEventListener('beforeunload', (e) => {
  if (!quizSubmitted) {
    e.preventDefault();
    e.returnValue = 'Your quiz progress will be lost. Are you sure you want to leave?';
  }
});
