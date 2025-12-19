const questionContainer = document.querySelector(".quiz__questions");
const optionsContainer = document.querySelector(".quiz__options");
const nextButton = document.getElementById("next-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
const letters = ["a", "b", "c", "d"];

fetch("./assets/data/questions.json")
  .then(response => response.json())
  .then(data => {
    questions = data.questions;
    embaralharArray(questions);
    updateProgress();
    showQuestion();
  })
  .catch(error => console.error("Erro ao carregar questões:", error));

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionContainer.innerHTML = "";
  optionsContainer.innerHTML = "";
  nextButton.style.display = "none";

  const questionTitle = document.createElement("h3");
  questionTitle.textContent = currentQuestion.question;
  questionContainer.appendChild(questionTitle);

  embaralharArray(currentQuestion.options);

  currentQuestion.options.forEach((option, index) => {
  const button = document.createElement("button");
  button.textContent = `${letters[index]}) ${option.name}`;
  button.classList.add("option-btn");

  button.addEventListener("click", () => {
    selectAnswer(option, button);
  });

  optionsContainer.appendChild(button);
  });
}

function selectAnswer(option, selectedButton) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(btn => btn.disabled = true);

  if (option.isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");

    // destaca a resposta correta
    const correctOption = questions[currentQuestionIndex].options.find(
      opt => opt.isCorrect
    );

    buttons.forEach(btn => {
      if (btn.textContent.includes(correctOption.name)) {
        btn.classList.add("correct");
      }
    });
  }

  nextButton.style.display = "block";
}

function embaralharArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    updateProgress();
    showQuestion();
  } else {
    showResult();
  }
});

function updateProgress() {
  const current = currentQuestionIndex + 1;
  const total = questions.length;

  progressText.textContent = `Pergunta ${current} de ${total}`;
  progressFill.style.width = `${(current / total) * 100}%`;
}

function showResult() {
  questionContainer.innerHTML = `
    <div class="result-box">
      <h2>Quiz finalizado!</h2>
      <p>Você acertou ${score} de ${questions.length} questões.</p>
    </div>
  `;
  optionsContainer.innerHTML = "";
  nextButton.style.display = "none";
  progressFill.style.width = "100%";

  document.getElementById("retry-btn").style.display = "block";
}

function resetQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("retry-btn").style.display = "none";
  updateProgress();
  showQuestion();
}

particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#ffffff" },
    opacity: { value: 0.2 },
    size: { value: 3 },
    move: { speed: 1 }
  }
});
