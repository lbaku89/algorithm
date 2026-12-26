// https://leetcode.com/problems/k-step-array-simulation/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function (nums, k) {
  const updated = [...nums];

  while (k > 0) {
    --k;
    for (let i = 0; i < updated.length; ++i) {
      const pre = i >= 1 ? nums[i - 1] : null;
      const next = i < updated.length - 1 ? nums[i + 1] : null;

      if (pre !== null && pre < nums[i]) {
        updated[i] += 1;
      }

      if (next !== null && nums[i] <= next) {
        updated[i] -= 1;
      }
    }

    nums = [...updated];
  }

  return updated;
};
