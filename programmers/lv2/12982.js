/**
 * @problem https://school.programmers.co.kr/learn/courses/30/lessons/12981
 */

function solution(n, words) {
  let round = 1;
  let person = undefined;
  const used = new Set();

  for (let i = 0; i < words.length; ++i) {
    const word = words[i];

    const duplicated = used.has(word);
    const notLinked = i > 0 && words[i - 1].at(-1) !== word[0];

    if (duplicated || notLinked) {
      person = (i % n) + 1;
      return [person, round];
    }

    used.add(word);

    if ((i + 1) % n === 0) {
      ++round;
    }
  }

  return [0, 0];
}
