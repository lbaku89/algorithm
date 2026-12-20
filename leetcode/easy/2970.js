// https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var incremovableSubarrayCount = function (nums) {
  let count = 0;

  const pre = new Array(nums.length).fill(false);
  const suf = new Array(nums.length).fill(false);

  for (let i = 0; i < nums.length; ++i) {
    if (i === 0) {
      pre[i] = true;
      continue;
    }

    if (nums[i] > nums[i - 1]) {
      pre[i] = true;
    } else {
      break;
    }
  }

  for (let i = nums.length - 1; i >= 0; --i) {
    if (i === nums.length - 1) {
      suf[i] = true;
      continue;
    }

    if (nums[i] < nums[i + 1]) {
      suf[i] = true;
    } else {
      break;
    }
  }

  for (let i = 0; i < nums.length; ++i) {
    if (i > 0 && !pre[i - 1]) {
      break;
    }

    for (let j = i; j < nums.length; ++j) {
      if (i === 0 && j === nums.length - 1) {
        ++count;
        continue;
      }

      if (i === j) {
        if (i === 0) {
          if (suf[1]) {
            ++count;
          }
        } else if (i === nums.length - 1) {
          if (pre[nums.length - 2]) {
            ++count;
          }
        } else if (pre[i - 1] && suf[i + 1] && nums[i - 1] < nums[i + 1]) {
          ++count;
        }
        continue;
      }

      if (i === 0) {
        if (suf[j + 1]) ++count;
        continue;
      }
      if (j === nums.length - 1) {
        if (pre[i - 1]) ++count;
        continue;
      }

      if (pre[i - 1] && suf[j + 1] && nums[i - 1] < nums[j + 1]) {
        ++count;
      }
    }
  }
  return count;
};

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
