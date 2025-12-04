
/**
 * Shuffle.js
 * Exports a function `shuffleIndexes` which given an array returns
 * a new array containing the shuffled indexes (a permutation of 0..n-1).
 *
 * This keeps the function independent of array content and matches
 * the project requirement to shuffle indexes.
 */

export function shuffleIndexes(arr) {
  const n = arr.length;
  const indexes = Array.from({ length: n }, (_, i) => i);
  // Fisher-Yates shuffle on indexes
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = indexes[i];
    indexes[i] = indexes[j];
    indexes[j] = tmp;
  }
  return indexes;
}
