// https://leetcode.com/problems/remove-letter-to-equalize-frequency/description/

/**
 * @param {string} word
 * @return {boolean}
 */
var equalFrequency = function (word) {
  const countArr = new Array(26).fill(0);
  const aCode = "a".charCodeAt(0);

  for (const cha of word) {
    ++countArr[cha.charCodeAt(0) - aCode];
  }

  for (let i = 0; i < countArr.length; ++i) {
    if (countArr[i] === 0) continue;

    --countArr[i];

    const filtered = countArr.filter((cnt) => cnt !== 0);
    const standard = filtered[0];

    const isEqual = filtered.every((cnt) => cnt === standard);

    if (isEqual) return true;
    ++countArr[i];
  }

  return false;
};
