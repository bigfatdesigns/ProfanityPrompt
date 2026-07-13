const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const {
  dbPath,
  seedIfEmpty,
  getPhrase,
  addWordA,
  addWordB,
  listWords
} = require("./db");

seedIfEmpty();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({ status: "ok", dbPath });
});

app.get("/phrase", (req, res) => {
  try {
    const result = getPhrase();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/words/a", (req, res) => {
  res.json({ words: listWords("words_a") });
});

app.get("/words/b", (req, res) => {
  res.json({ words: listWords("words_b") });
});

app.post("/words/a", (req, res) => {
  const { word } = req.body || {};
  if (!word || typeof word !== "string") {
    return res.status(400).json({ error: "A valid 'word' string is required." });
  }

  try {
    addWordA(word);
    return res.status(201).json({ message: "Word added to table A." });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.post("/words/b", (req, res) => {
  const { word } = req.body || {};
  if (!word || typeof word !== "string") {
    return res.status(400).json({ error: "A valid 'word' string is required." });
  }

  try {
    addWordB(word);
    return res.status(201).json({ message: "Word added to table B." });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Profanity Prompt API listening on port ${port}`);
});
