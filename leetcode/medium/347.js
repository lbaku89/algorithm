/**
 * @problem https://leetcode.com/problems/top-k-frequent-elements/?utm_source=chatgpt.com
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {
  const map = new Map();

  for (let i = 0; i < nums.length; ++i) {
    const n = nums[i];
    map.set(n, (map.get(n) || 0) + 1);
  }

  const converted = [...map.entries()];
  converted.sort((a, b) => {
    return b[1] - a[1];
  });
  const answer = [];
  for (let i = 1; i <= k; ++i) {
    answer.push(converted[i - 1][0]);
  }
  return answer;
};
