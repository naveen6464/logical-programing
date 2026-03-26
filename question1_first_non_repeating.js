/**
 * Question 1: First Non-Repeating Element
 *
 * Given an array of integers, find the first non-repeating element.
 * Input: [4, 5, 1, 2, 0, 4]
 */

function firstNonRepeating(arr) {
  const count = {};

  // Step 1: Count frequency of each element
  for (let num of arr) {
    count[num] = (count[num] || 0) + 1;
  }

  // Step 2: Find and return the first non-repeating element
  for (let num of arr) {
    if (count[num] === 1) {
      return num;
    }
  }

  return null; // No non-repeating element found
}

// ── Test ──────────────────────────────────────────────────────────────────────
const input = [4, 5, 1, 2, 0, 4];
console.log("Input :", input);
console.log("First Non-Repeating Element:", firstNonRepeating(input)); // 5
