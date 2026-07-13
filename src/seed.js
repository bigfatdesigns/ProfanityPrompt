const { db, seedIfEmpty, listWords } = require("./db");

seedIfEmpty();

const wordsA = listWords("words_a");
const wordsB = listWords("words_b");

console.log(`Seed complete. words_a: ${wordsA.length}, words_b: ${wordsB.length}`);

db.close();
