// https://leetcode.com/problems/smallest-pair-with-different-frequencies/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minDistinctFreqPair = function (nums) {
  const arr = new Array(101).fill(0);

  for (const n of nums) {
    ++arr[n];
  }

  let smallest = 0;
  for (let i = 0; i < arr.length; ++i) {
    if (arr[i] !== 0) {
      smallest = i;
      break;
    }
  }

  for (let i = smallest + 1; i < arr.length; ++i) {
    if (arr[smallest] !== arr[i] && arr[i] !== 0) {
      return [smallest, i];
    }
  }

  return [-1, -1];
};
