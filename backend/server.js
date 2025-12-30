const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5501;

app.use(cors());

const sentences = [
  "The quick brown fox jumps over the lazy dog.",
    "Practice makes perfect when you keep typing.",
    "Typing is a fundamental skill for developers.",
    "Speed and accuracy come with time and effort.",
    "Always aim to beat your previous typing score.",
    "Stay focused and type with precision.",
    "Mistakes help you learn and grow faster.",
    "Discipline leads to mastery in all skills.",
    "Use your time wisely to become a better typist.",
    "Push your limits every time you practice."
];

app.get('/sentence', (req, res) => {
  const randomIndex = Math.floor(Math.random() * sentences.length);
  res.json({ sentence: sentences[randomIndex] });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
