/**
 * @problem https://school.programmers.co.kr/learn/courses/30/lessons/64065
 */

function solution(s) {
  const set = new Set();

  const arr = JSON.parse(s.replaceAll("{", "[").replaceAll("}", "]"));
  arr.sort((a, b) => a.length - b.length);

  for (let i = 0; i < arr.length; ++i) {
    arr[i].forEach((n) => {
      set.add(n);
    });
  }

  return [...set];
}
