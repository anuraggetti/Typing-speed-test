let sentence = "";
let timer;
let timeLeft = 60;
let isRunning = false;

const sentenceDisplay = document.getElementById("sentence");
const input = document.getElementById("input");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const durationSelect = document.getElementById("duration");

async function fetchNewSentence() {
  try {
    sentenceDisplay.textContent = "Loading...";
    const response = await fetch("http://localhost:5501/sentence");
    const data = await response.json();
    sentence = data.sentence;
    sentenceDisplay.textContent = sentence;
  } catch (err) {
    sentenceDisplay.textContent = "⚠️ Error fetching sentence.";
  }
}

function startTest() {
  if (isRunning) return;
  isRunning = true;
  timeLeft = parseInt(durationSelect.value);
  timerDisplay.textContent = `Time: ${timeLeft}s`;
  input.value = "";
  input.disabled = false;
  input.focus();
  fetchNewSentence();

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) endTest();
  }, 1000);
}

function endTest() {
  clearInterval(timer);
  input.disabled = true;
  isRunning = false;

  const wordsTyped = input.value.trim().split(" ").length;
  const timeTaken = parseInt(durationSelect.value) - timeLeft;
  const wpm = Math.round((wordsTyped / timeTaken) * 60 || 0);
  const accuracy = calculateAccuracy(input.value, sentence);

  wpmDisplay.textContent = `WPM: ${wpm}`;
  accuracyDisplay.textContent = `Accuracy: ${accuracy}%`;
}

function calculateAccuracy(typed, actual) {
  const typedWords = typed.trim().split(" ");
  const actualWords = actual.trim().split(" ");
  let correct = 0;

  for (let i = 0; i < Math.min(typedWords.length, actualWords.length); i++) {
    if (typedWords[i] === actualWords[i]) correct++;
  }

  return Math.round((correct / actualWords.length) * 100);
}

function resetTest() {
  clearInterval(timer);
  input.value = "";
  input.disabled = true;
  isRunning = false;
  timeLeft = parseInt(durationSelect.value);
  timerDisplay.textContent = `Time: ${timeLeft}s`;
  wpmDisplay.textContent = `WPM: 0`;
  accuracyDisplay.textContent = `Accuracy: 0%`;
  fetchNewSentence();
}

startBtn.addEventListener("click", () => {
  resetTest();
  startTest();
});

resetBtn.addEventListener("click", resetTest);

window.onload = fetchNewSentence;
