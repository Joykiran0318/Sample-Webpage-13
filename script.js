const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: [
      { text: "Java", correct: false },
      { text: "C", correct: false },
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Central Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Cascading Simple Sheets", correct: false },
      { text: "Cars SUVs Sailboats", correct: false }
    ]
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hypertext Markup Language", correct: true },
      { text: "Hypertext Markdown Language", correct: false },
      { text: "Hyperloop Machine Language", correct: false },
      { text: "Helicopters Terminals Motorboats Lamborghinis", correct: false }
    ]
  },
  {
    question: "What year was JavaScript launched?",
    answers: [
      { text: "1996", correct: false },
      { text: "1995", correct: true },
      { text: "1994", correct: false },
      { text: "None of the above", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const questionCounter = document.getElementById("question-counter");
const resultContainer = document.getElementById("result-container");
const scoreText = document.getElementById("score-text");
const summary = document.getElementById("summary");
const restartButton = document.getElementById("restart-btn");
const timerElement = document.getElementById("time");
const progressFill = document.getElementById("progress-fill");
const reviewButton = document.getElementById("review-btn");
const reviewContainer = document.getElementById("review-container");
const reviewList = document.getElementById("review-list");
const backButton = document.getElementById("back-btn");

let currentQuestionIndex = 0;
let score = 0;
let answersSummary = [];
let shuffledQuestions = [];
let timer;
let timeLeft = 10;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answersSummary = [];
  shuffledQuestions = shuffleArray([...questions]); // randomize question order
  shuffledQuestions.forEach(q => q.answers = shuffleArray(q.answers)); // randomize answers
  nextButton.innerHTML = "Next";
  resultContainer.classList.add("hide");
  reviewContainer.classList.add("hide");
  document.querySelector(".quiz-container").classList.remove("hide");
  showQuestion();
}

function showQuestion() {
  resetState();
  startTimer();
  let currentQuestion = shuffledQuestions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = currentQuestion.question;
  questionCounter.innerHTML = `Question ${questionNo} of ${shuffledQuestions.length}`;

  updateProgress();

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  clearInterval(timer);
  timeLeft = 10;
  timerElement.textContent = timeLeft;
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  clearInterval(timer);
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  answersSummary.push({
    question: shuffledQuestions[currentQuestionIndex].question,
    correct: isCorrect,
    correctAnswer: shuffledQuestions[currentQuestionIndex].answers.find(a => a.correct).text,
    chosenAnswer: selectedBtn.textContent
  });

  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  document.querySelector(".quiz-container").classList.add("hide");
  resultContainer.classList.remove("hide");
  scoreText.innerHTML = `You scored ${score} out of ${shuffledQuestions.length}!`;

  summary.innerHTML = "";
  answersSummary.forEach((ans, index) => {
    const p = document.createElement("p");
    p.textContent = `${index + 1}. ${ans.question}`;
    p.classList.add(ans.correct ? "correct-answer" : "wrong-answer");
    summary.appendChild(p);
  });
}

function updateProgress() {
  const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
  progressFill.style.width = `${progress}%`;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      autoSelect();
    }
  }, 1000);
}

function autoSelect() {
  const correctBtn = Array.from(answerButtons.children).find(btn => btn.dataset.correct === "true");
  correctBtn.classList.add("correct");
  Array.from(answerButtons.children).forEach(btn => btn.disabled = true);

  answersSummary.push({
    question: shuffledQuestions[currentQuestionIndex].question,
    correct: false,
    correctAnswer: shuffledQuestions[currentQuestionIndex].answers.find(a => a.correct).text,
    chosenAnswer: "No Answer"
  });

  nextButton.style.display = "block";
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Review Mode
reviewButton.addEventListener("click", () => {
  resultContainer.classList.add("hide");
  reviewContainer.classList.remove("hide");
  reviewList.innerHTML = "";
  answersSummary.forEach((ans, index) => {
    const div = document.createElement("div");
    div.classList.add("review-question");
    div.innerHTML = `<strong>${index + 1}. ${ans.question}</strong><br>
    Your Answer: <span class="${ans.correct ? 'review-correct' : 'review-wrong'}">${ans.chosenAnswer}</span><br>
    Correct Answer: <span class="review-correct">${ans.correctAnswer}</span>`;
    reviewList.appendChild(div);
  });
});

backButton.addEventListener("click", () => {
  reviewContainer.classList.add("hide");
  resultContainer.classList.remove("hide");
});

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < shuffledQuestions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

restartButton.addEventListener("click", startQuiz);

startQuiz();
