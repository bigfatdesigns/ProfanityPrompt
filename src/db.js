const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

const dataDir = path.join(process.cwd(), "data");
const dbPath = process.env.DB_PATH || path.join(dataDir, "creative_curse.db");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS words_a (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    word TEXT NOT NULL UNIQUE,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS words_b (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    word TEXT NOT NULL UNIQUE,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const seedWordsA = [
  "thunder",
  "musty",
  "dusty",
  "wobble",
  "snarky",
  "grumpy",
  "crooked",
  "rusty",
  "soggy",
  "wonky",
  "cranky",
  "bumpy"
];

const seedWordsB = [
  "muffin",
  "turnip",
  "goblin",
  "noodle",
  "badger",
  "pumpkin",
  "walnut",
  "meerkat",
  "pickle",
  "weasel",
  "kettle",
  "banjo"
];

function seedIfEmpty() {
  const countA = db.prepare("SELECT COUNT(*) AS count FROM words_a").get().count;
  const countB = db.prepare("SELECT COUNT(*) AS count FROM words_b").get().count;

  const insertA = db.prepare("INSERT OR IGNORE INTO words_a (word) VALUES (?)");
  const insertB = db.prepare("INSERT OR IGNORE INTO words_b (word) VALUES (?)");

  const insertDefaults = db.transaction(() => {
    if (countA === 0) {
      for (const word of seedWordsA) {
        insertA.run(word);
      }
    }

    if (countB === 0) {
      for (const word of seedWordsB) {
        insertB.run(word);
      }
    }
  });

  insertDefaults();
}

function getRandomWord(tableName) {
  const stmt = db.prepare(
    `SELECT word FROM ${tableName} WHERE active = 1 ORDER BY RANDOM() LIMIT 1`
  );
  const row = stmt.get();
  return row ? row.word : null;
}

function getPhrase() {
  const wordA = getRandomWord("words_a");
  const wordB = getRandomWord("words_b");

  if (!wordA || !wordB) {
    throw new Error("Word lists are empty. Seed the database first.");
  }

  return {
    wordA,
    wordB,
    phrase: `${wordA} ${wordB}`
  };
}

function addWordA(word) {
  return db.prepare("INSERT INTO words_a (word) VALUES (?)").run(word.trim().toLowerCase());
}

function addWordB(word) {
  return db.prepare("INSERT INTO words_b (word) VALUES (?)").run(word.trim().toLowerCase());
}

function listWords(tableName) {
  return db
    .prepare(`SELECT id, word, active, created_at FROM ${tableName} ORDER BY word ASC`)
    .all();
}

module.exports = {
  db,
  dbPath,
  seedIfEmpty,
  getPhrase,
  addWordA,
  addWordB,
  listWords
};
