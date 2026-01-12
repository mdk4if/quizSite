const webDevMCQs = [
  {
    question: "1 What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "2 Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "3 Which property is used to change text color in CSS?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color"
  },
  {
    question: "4 Which HTML tag is used to insert an image?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: "<img>"
  },
  {
    question: "5 Which CSS layout model is used for one-dimensional layouts?",
    options: ["Grid", "Flexbox", "Table", "Float"],
    answer: "Flexbox"
  },
  {
    question: "6 Which symbol is used for comments in JavaScript?",
    options: ["<!-- -->", "#", "//", "**"],
    answer: "//"
  },
  {
    question: "7 Which HTML element is used for the largest heading?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"],
    answer: "<h1>"
  },
  {
    question: "8 Which CSS property controls the space inside an element?",
    options: ["margin", "border", "padding", "spacing"],
    answer: "padding"
  },
  {
    question: "9 Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "define"],
    answer: "var"
  },
  {
    question: "10 Which file extension is used for JavaScript files?",
    options: [".java", ".js", ".script", ".json"],
    answer: ".js"
  }
];
const quiz = webDevMCQs;

const questionText = document.querySelector(".question-text");
const options = document.querySelectorAll(".option");
const nextButton = document.querySelector(".next-btn");
const prevButton = document.querySelector(".prev-btn");
const restartButton = document.querySelector(".restart-btn");
const questionArea = document.querySelector(".question-area");
const resultArea = document.querySelector(".result-area");
const scoreArea = document.querySelector(".score");

let currentIndex = 0;
let userAnswers = new Array(quiz.length).fill(null);

function renderQuestion() {
  const current = quiz[currentIndex];

  questionText.innerText = current.question;

  options.forEach((btn, i) => {
    btn.innerText = current.options[i];
    btn.classList.toggle("selected", userAnswers[currentIndex] === btn.innerText);
  });
}

options.forEach(btn => {
  btn.addEventListener("click", () => {
    userAnswers[currentIndex] = btn.innerText;
    renderQuestion(); // refresh UI
  });
});

nextButton.addEventListener("click", () => {
  if (currentIndex < quiz.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

prevButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

function showResult() {
  let score = 0;

  quiz.forEach((q, i) => {
    if (userAnswers[i] === q.answer) score++;
  });

  questionArea.style.display = "none";
  nextButton.style.display = "none";
  prevButton.style.display = "none";
  options.forEach(btn => (btn.style.display = "none"));

  resultArea.style.display = "block";
  restartButton.style.display = "block";
  scoreArea.innerText = `Score: ${score}/${quiz.length}`;
}

// Restart
restartButton.addEventListener("click", () => {
  currentIndex = 0;
  userAnswers.fill(null);

  questionArea.style.display = "block";
  nextButton.style.display = "block";
  prevButton.style.display = "block";
  options.forEach(btn => (btn.style.display = "block"));

  resultArea.style.display = "none";
  restartButton.style.display = "none";

  renderQuestion();
});

renderQuestion();



