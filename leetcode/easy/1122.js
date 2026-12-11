// https://leetcode.com/problems/relative-sort-array/

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function (arr1, arr2) {
  const map = new Map();

  arr1.forEach((n) => {
    map.set(n, (map.get(n) || 0) + 1);
  });

  const answer = [];
  arr2.forEach((n) => {
    if (map.get(n)) {
      for (let i = 1; i <= map.get(n); ++i) {
        answer.push(n);
      }
    }
    map.delete(n);
  });

  const rest = [];
  map.entries().forEach(([n, cnt]) => {
    for (let i = 1; i <= cnt; ++i) {
      rest.push(n);
    }
  });
  rest.sort((a, b) => a - b);
  const final = answer.concat(rest);

  return final;
};
