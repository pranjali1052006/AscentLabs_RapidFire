"use strict";

// Keep the original question bank unchanged; each game uses a shuffled copy.
const questionBank = [
  {
    question: "Which language is used to structure the content of web pages?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    correctAnswer: "HTML",
  },
  {
    question: "Which CSS property changes the text color of an element?",
    options: ["font-style", "text-color", "color", "background-color"],
    correctAnswer: "color",
  },
  {
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["const", "let", "static", "define"],
    correctAnswer: "let",
  },
  {
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Program Utility", "Core Power User", "Central Program Upload"],
    correctAnswer: "Central Processing Unit",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Mercury"],
    correctAnswer: "Mars",
  },
  {
    question: "Which HTML element creates a clickable link to another page?",
    options: ["<link>", "<a>", "<href>", "<nav>"],
    correctAnswer: "<a>",
  },
  {
    question: "What does CSS stand for?",
    options: ["Creative Style System", "Cascading Style Sheets", "Computer Styling Source", "Colorful Sheet Syntax"],
    correctAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which JavaScript method adds an item to the end of an array?",
    options: ["push()", "pop()", "shift()", "slice()"],
    correctAnswer: "push()",
  },
  {
    question: "How many bits are in one byte?",
    options: ["4", "8", "16", "32"],
    correctAnswer: "8",
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: "Pacific Ocean",
  },
  {
    question: "Which HTML attribute provides alternative text for an image?",
    options: ["title", "src", "alt", "caption"],
    correctAnswer: "alt",
  },
  {
    question: "Which CSS layout system is designed for arranging items in one dimension?",
    options: ["Flexbox", "CSS Grid", "Float", "Position"],
    correctAnswer: "Flexbox",
  },
  {
    question: "What does the === operator check in JavaScript?",
    options: ["Value only", "Type only", "Value and type", "Whether values are different"],
    correctAnswer: "Value and type",
  },
  {
    question: "Which device forwards data between different computer networks?",
    options: ["Monitor", "Router", "Keyboard", "Webcam"],
    correctAnswer: "Router",
  },
  {
    question: "What is the name of the process plants use to turn sunlight into food?",
    options: ["Respiration", "Evaporation", "Photosynthesis", "Condensation"],
    correctAnswer: "Photosynthesis",
  },
  {
    question: "Which HTML element is commonly used for the largest page heading?",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    correctAnswer: "<h1>",
  },
  {
    question: "Which CSS unit is relative to the root element's font size?",
    options: ["px", "em", "rem", "vh"],
    correctAnswer: "rem",
  },
  {
    question: "What does URL stand for?",
    options: ["Universal Reading Link", "Uniform Resource Locator", "Unified Route List", "User Reference Location"],
    correctAnswer: "Uniform Resource Locator",
  },
];

const QUESTION_TIME = 15;
const ADVANCE_DELAY = 1200;
const HIGH_SCORE_KEY = "rapidFireHighScore";

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultsScreen = document.querySelector("#results-screen");
const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");
const homeButton = document.querySelector("#home-button");
const questionTotal = document.querySelector("#question-total");
const welcomeBestScore = document.querySelector("#welcome-best-score");
const questionCounter = document.querySelector("#question-counter");
const questionText = document.querySelector("#question-text");
const optionsList = document.querySelector("#options-list");
const timerElement = document.querySelector("#timer");
const timerValue = document.querySelector("#timer-value");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const currentScoreElement = document.querySelector("#current-score");
const feedbackMessage = document.querySelector("#feedback-message");
const finalScoreElement = document.querySelector("#final-score");
const correctCountElement = document.querySelector("#correct-count");
const wrongCountElement = document.querySelector("#wrong-count");
const unansweredCountElement = document.querySelector("#unanswered-count");
const accuracyValueElement = document.querySelector("#accuracy-value");
const resultsMessage = document.querySelector("#results-message");
const resultsBestScore = document.querySelector("#results-best-score");

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let unansweredQuestions = 0;
let timer = QUESTION_TIME;
let timerInterval = null;
let advanceTimeout = null;
let quizState = "welcome";
let highScore = loadHighScore();

questionTotal.textContent = `${questionBank.length} questions`;
document.querySelector(".best-score-line span").textContent = ` / ${questionBank.length}`;
progressTrack.setAttribute("aria-valuemax", String(questionBank.length));
updateHighScoreDisplays();

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);
homeButton.addEventListener("click", returnToWelcome);

function shuffleQuestions(questions) {
  const shuffled = [...questions];

  // Fisher-Yates shuffles a copy so questionBank keeps its original order.
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function startQuiz() {
  clearPendingActions();
  shuffledQuestions = shuffleQuestions(questionBank);
  currentQuestionIndex = 0;
  score = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  unansweredQuestions = 0;
  quizState = "playing";
  currentScoreElement.textContent = String(score);
  showScreen(quizScreen);
  displayQuestion();
}

function displayQuestion() {
  if (currentQuestionIndex >= shuffledQuestions.length) {
    displayResults();
    return;
  }

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  questionText.textContent = currentQuestion.question;
  feedbackMessage.textContent = "";
  feedbackMessage.className = "feedback-message";
  progressFill.style.width = `${(currentQuestionIndex / shuffledQuestions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestionIndex));

  optionsList.replaceChildren();
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    const answerText = document.createElement("span");

    button.type = "button";
    button.className = "answer-option";
    button.dataset.answer = option;
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);
    answerText.textContent = option;
    button.append(letter, answerText);
    button.addEventListener("click", () => checkAnswer(button));
    optionsList.append(button);
  });

  questionText.focus({ preventScroll: true });
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  timer = QUESTION_TIME;
  updateTimerDisplay();
  timerInterval = window.setInterval(() => {
    timer -= 1;
    updateTimerDisplay();

    if (timer <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      handleTimeout();
    }
  }, 1000);
}

function updateTimerDisplay() {
  timerValue.textContent = String(timer);
  timerElement.setAttribute("aria-label", `${timer} seconds remaining`);
  timerElement.classList.toggle("is-low", timer <= 5);
}

function checkAnswer(selectedButton) {
  if (quizState !== "playing" || timer <= 0 || selectedButton.disabled) {
    return;
  }

  clearInterval(timerInterval);
  timerInterval = null;
  quizState = "answered";
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const selectedAnswer = selectedButton.dataset.answer;
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  optionsList.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.dataset.answer === currentQuestion.correctAnswer) {
      button.classList.add("is-correct");
    }
  });

  if (isCorrect) {
    score += 1;
    correctAnswers += 1;
    selectedButton.classList.add("is-correct");
    feedbackMessage.textContent = "Correct Answer! Nicely done.";
    feedbackMessage.classList.add("is-correct");
  } else {
    wrongAnswers += 1;
    selectedButton.classList.add("is-wrong");
    feedbackMessage.textContent = "Oops! Wrong answer. The correct answer is highlighted.";
    feedbackMessage.classList.add("is-wrong");
  }

  currentScoreElement.textContent = String(score);
  scheduleNextQuestion();
}

function handleTimeout() {
  if (quizState !== "playing") {
    return;
  }

  quizState = "answered";
  unansweredQuestions += 1;
  const correctAnswer = shuffledQuestions[currentQuestionIndex].correctAnswer;
  optionsList.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.dataset.answer === correctAnswer) {
      button.classList.add("is-correct");
    }
  });
  feedbackMessage.textContent = "Time's up! The correct answer is highlighted.";
  feedbackMessage.classList.add("is-timeout");
  scheduleNextQuestion();
}

function scheduleNextQuestion() {
  clearTimeout(advanceTimeout);
  advanceTimeout = window.setTimeout(moveToNextQuestion, ADVANCE_DELAY);
}

function moveToNextQuestion() {
  clearTimeout(advanceTimeout);
  advanceTimeout = null;
  currentQuestionIndex += 1;

  if (currentQuestionIndex >= shuffledQuestions.length) {
    progressFill.style.width = "100%";
    progressTrack.setAttribute("aria-valuenow", String(shuffledQuestions.length));
    displayResults();
    return;
  }

  quizState = "playing";
  displayQuestion();
}

function displayResults() {
  clearPendingActions();
  quizState = "finished";
  const accuracy = Math.round((correctAnswers / shuffledQuestions.length) * 100);
  finalScoreElement.textContent = String(score);
  correctCountElement.textContent = String(correctAnswers);
  wrongCountElement.textContent = String(wrongAnswers);
  unansweredCountElement.textContent = String(unansweredQuestions);
  accuracyValueElement.textContent = `${accuracy}%`;
  resultsMessage.textContent = getMotivationalMessage(accuracy);

  if (score > highScore) {
    highScore = score;
    saveHighScore(highScore);
  }
  updateHighScoreDisplays();
  showScreen(resultsScreen);
  document.querySelector("#results-title").focus({ preventScroll: true });
}

function getMotivationalMessage(accuracy) {
  if (accuracy >= 90) return "Outstanding! Quiz Champion!";
  if (accuracy >= 70) return "Great job! You really know your stuff.";
  if (accuracy >= 50) return "Good effort! You're getting there.";
  return "Keep practicing — your next great score is just around the corner.";
}

function returnToWelcome() {
  clearPendingActions();
  quizState = "welcome";
  showScreen(welcomeScreen);
}

function showScreen(activeScreen) {
  [welcomeScreen, quizScreen, resultsScreen].forEach((screen) => {
    screen.hidden = screen !== activeScreen;
  });
}

function clearPendingActions() {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);
  timerInterval = null;
  advanceTimeout = null;
}

function loadHighScore() {
  const savedScore = Number(localStorage.getItem(HIGH_SCORE_KEY));
  return Number.isInteger(savedScore) && savedScore >= 0 ? savedScore : 0;
}

function saveHighScore(newHighScore) {
  localStorage.setItem(HIGH_SCORE_KEY, String(newHighScore));
}

function updateHighScoreDisplays() {
  welcomeBestScore.textContent = String(highScore);
  resultsBestScore.textContent = `${highScore} / ${questionBank.length}`;
}
