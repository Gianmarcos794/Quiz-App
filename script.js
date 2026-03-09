const API_URL = "https://opentdb.com/api.php?amount=50&type=multiple";

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionCounter = document.getElementById("question-counter");
const scoreText = document.getElementById("score");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const finalScore = document.getElementById("final-score");

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

async function startQuiz() {
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  questionText.textContent = "Loading questions...";
  answersContainer.innerHTML = "";
  nextBtn.disabled = true;

  currentQuestionIndex = 0;
  score = 0;
  answered = false;
  updateScore();

  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    questions = data.results;
    showQuestion();
  } catch (error) {
    questionText.textContent = "Failed to load questions. Please try again.";
    console.error(error);
  }
}

function showQuestion() {
  answered = false;
  nextBtn.disabled = true;
  answersContainer.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.innerHTML = decodeHTML(currentQuestion.question);

  const options = [...currentQuestion.incorrect_answers, currentQuestion.correct_answer];
  shuffleArray(options);

  options.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.innerHTML = decodeHTML(answer);
    button.addEventListener("click", () => selectAnswer(button, answer, currentQuestion.correct_answer));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(button, selectedAnswer, correctAnswer) {
  if (answered) return;
  answered = true;

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.innerHTML === decodeHTML(correctAnswer)) {
      btn.classList.add("correct");
    }
  });

  if (selectedAnswer === correctAnswer) {
    score++;
    button.classList.add("correct");
  } else {
    button.classList.add("wrong");
  }

  updateScore();
  nextBtn.disabled = false;
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScore.textContent = `You scored ${score} out of ${questions.length}`;
}

function updateScore() {
  scoreText.textContent = `Score: ${score}`;
}

function decodeHTML(text) {
  const txt = document.createElement("textarea");
  txt.innerHTML = text;
  return txt.value;
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
