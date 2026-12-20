// https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var incremovableSubarrayCount = function (nums) {
  let count = 0;

  for (let i = 0; i < nums.length; ++i) {
    for (let j = i; j < nums.length; ++j) {
      let pre = undefined;
      if (i === 0 && j === nums.length - 1) {
        ++count;
        continue;
      }

      let increasing = true;
      for (let k = 0; k < nums.length; ++k) {
        if (k >= i && k <= j) {
          continue;
        }
        if (pre !== undefined && pre >= nums[k]) {
          increasing = false;
          break;
        }
        pre = nums[k];
      }

      if (increasing) ++count;
    }
  }

  return count;
};
