// https://leetcode.com/problems/perfect-number/

/**
 * @param {number} num
 * @return {boolean}
 */
var checkPerfectNumber = function (num) {
  const a = Math.floor(Math.sqrt(num));

  const set = new Set();
  for (let i = 1; i <= a; ++i) {
    if (num % i === 0) {
      const share = num / i;
      if (share < num) {
        set.add(share);
      }
      if (i < num) {
        set.add(i);
      }
    }
  }
  let sum = [...set].reduce((acc, cur) => {
    return (acc += cur);
  }, 0);

  return sum === num ? true : false;
};
