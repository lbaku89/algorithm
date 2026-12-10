// https://leetcode.com/problems/find-special-substring-of-length-k/

/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var hasSpecialSubstring = function (s, k) {
  let cnt = 0;

  for (let i = 0; i < s.length; ++i) {
    if (i === 0) {
      cnt = 1;
    } else {
      if (s[i] === s[i - 1]) {
        ++cnt;
      } else {
        cnt = 1;
      }
    }

    if (cnt === k) {
      if (s[i + 1] == undefined || s[i + 1] !== s[i]) {
        return true;
      } else {
        continue;
      }
    }
  }
  return false;
};
