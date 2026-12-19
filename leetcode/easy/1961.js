// https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/?envType=daily-question&envId=2026-12-19

/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function (s, words) {
  let sentence = "";

  for (const word of words) {
    sentence += word;
    if (sentence === s) return true;
    if (sentence.length >= s.length) return false;
  }
  return false;
};
