// ===== DATA =====
let cards = [
  { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
  { question: "What is CSS used for?", answer: "Styling and layout of web pages" },
  { question: "What does JavaScript do?", answer: "Adds interactivity to websites" }
];

let currentIndex = 0;
let showingQuestion = true;
let editingIndex = null;

// ===== DOM ELEMENTS =====
const flashcard = document.getElementById("flashcard");
const questionText = document.getElementById("question-text");
const answerText = document.getElementById("answer-text");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const showAnswerBtn = document.getElementById("show-answer-btn");

const questionInput = document.getElementById("question-input");
const answerInput = document.getElementById("answer-input");

const addBtn = document.getElementById("add-btn");
const saveEditBtn = document.getElementById("save-edit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn");

// ===== FUNCTIONS =====

function renderCard() {
  if (cards.length === 0) {
    questionText.textContent = "No cards yet. Add one below!";
    answerText.textContent = "";
    flashcard.classList.remove("flip");
    return;
  }

  if (currentIndex < 0) currentIndex = cards.length - 1;
  if (currentIndex >= cards.length) currentIndex = 0;

  const current = cards[currentIndex];

  questionText.textContent = current.question;
  answerText.textContent = current.answer;

  flashcard.classList.remove("flip");
  showingQuestion = true;
}

// ===== Button Events =====

// Show answer or question by flipping
showAnswerBtn.addEventListener("click", () => {
  if (cards.length === 0) return;

  flashcard.classList.toggle("flip");
  showingQuestion = !showingQuestion;

  showAnswerBtn.textContent = showingQuestion ? "Show Answer" : "Show Question";
});

// Previous card
prevBtn.addEventListener("click", () => {
  currentIndex--;
  renderCard();
});

// Next card
nextBtn.addEventListener("click", () => {
  currentIndex++;
  renderCard();
});

// Add card
addBtn.addEventListener("click", () => {
  const q = questionInput.value.trim();
  const a = answerInput.value.trim();

  if (!q || !a) return alert("Both fields are required.");

  cards.push({ question: q, answer: a });
  currentIndex = cards.length - 1;
  questionInput.value = "";
  answerInput.value = "";
  renderCard();
});

// Edit card
editBtn.addEventListener("click", () => {
  if (cards.length === 0) return;

  editingIndex = currentIndex;

  questionInput.value = cards[currentIndex].question;
  answerInput.value = cards[currentIndex].answer;

  addBtn.classList.add("hidden");
  saveEditBtn.classList.remove("hidden");
  cancelEditBtn.classList.remove("hidden");
});

// Save edited card
saveEditBtn.addEventListener("click", () => {
  const q = questionInput.value.trim();
  const a = answerInput.value.trim();

  if (!q || !a) return alert("Both fields are required.");

  cards[editingIndex] = { question: q, answer: a };

  questionInput.value = "";
  answerInput.value = "";

  addBtn.classList.remove("hidden");
  saveEditBtn.classList.add("hidden");
  cancelEditBtn.classList.add("hidden");

  renderCard();
});

// Cancel edit
cancelEditBtn.addEventListener("click", () => {
  questionInput.value = "";
  answerInput.value = "";

  addBtn.classList.remove("hidden");
  saveEditBtn.classList.add("hidden");
  cancelEditBtn.classList.add("hidden");
});

// Delete card
deleteBtn.addEventListener("click", () => {
  if (cards.length === 0) return;

  if (!confirm("Delete this card?")) return;

  cards.splice(currentIndex, 1);
  currentIndex = 0;
  renderCard();
});

// Initial load
renderCard();
