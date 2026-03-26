/**
 * Question 3: Word Length Appender
 *
 * Given a sentence, append the length of each word to the word itself
 * and return the result as an array.
 *
 * Examples:
 *   "apple ban"    → ["apple 5", "ban 3"]
 *   "you will win" → ["you 3", "will 4", "win 3"]
 */

function getWordWithLength(word) {
  return word + " " + word.length;
}

function addWordLengths(str) {
  const words = str.split(" ");
  return words.map(getWordWithLength);
}

// ── Tests ─────────────────────────────────────────────────────────────────────
console.log(addWordLengths("apple ban"));    // ["apple 5", "ban 3"]
console.log(addWordLengths("you will win")); // ["you 3", "will 4", "win 3"]
