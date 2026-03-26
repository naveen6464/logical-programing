/**
 * Question 4: Rearrange String
 *
 * Rearrange a given string by:
 *   1. Printing characters from ODD indices (1-based) first.
 *   2. Then appending characters from EVEN indices (1-based) in REVERSE order.
 *
 * Example:
 *   Input : "android"
 *   Output: "aidrond"
 */

function rearrangeString(str) {
  let odd = "";
  let even = "";
  for (let i = 0; i < str.length; i += 2) {
    odd += str[i];
  }

  for (let i = str.length - 1; i >= 0; i--) {
    if (i % 2 === 1) {
      even += str[i];
    }
  }

  return odd + even;
}

// ── Test ──────────────────────────────────────────────────────────────────────
console.log(rearrangeString("android")); // Expected: "aidrond"
