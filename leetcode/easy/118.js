// https://leetcode.com/problems/pascals-triangle/

/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {
  const answer = [];
  for (let i = 1; i <= numRows; ++i) {
    const arr = new Array(i).fill(null);

    arr[0] = 1;
    arr[arr.length - 1] = 1;

    for (let j = 1; j < arr.length - 1; ++j) {
      if (answer[i - 2]) {
        arr[j] = answer[i - 2][j - 1] + answer[i - 2][j];
      }
    }
    answer.push(arr);
  }
  return answer;
};
