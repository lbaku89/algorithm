// https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/

/**
 * @param {number[]} arr
 * @return {number[]}
 */
var replaceElements = function (arr) {
  let max = arr.at(-1);
  const answer = new Array(arr.length).fill(0);

  for (let i = arr.length - 1; i >= 0; --i) {
    if (i === arr.length - 1) {
      answer[i] = -1;
      continue;
    }

    max = Math.max(max, arr[i + 1]);
    answer[i] = max;
  }

  return answer;
};
