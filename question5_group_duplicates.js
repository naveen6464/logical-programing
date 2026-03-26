/**
 * Question 5: Group Duplicates
 *
 * Given an array of numbers, return an array of subarrays where each subarray
 * contains all occurrences of a particular number.
 * Subarrays must appear in the order of the number's FIRST occurrence.
 *
 * Example:
 *   Input : [3, 2, 6, 2, 1, 3]
 *   Output: [[3, 3], [2, 2], [6], [1]]
 *
 */


function groupDuplicates(arr) {
  const map = new Map();

  arr.forEach((num) => {
    if (!map.has(num)) {
      map.set(num, []);
    }
    map.get(num).push(num);
  });

  return Array.from(map.values());
}

// ── Tests ─────────────────────────────────────────────────────────────────────
console.log(groupDuplicates([3, 2, 6, 2, 1, 3]));
// Output: [[3, 3], [2, 2], [6], [1]]

console.log(groupDuplicates([1, 1, 2, 3, 3, 3]));
// Output: [[1, 1], [2], [3, 3, 3]]

console.log(groupDuplicates([5, 4, 5, 4, 5]));
// Output: [[5, 5, 5], [4, 4]]
