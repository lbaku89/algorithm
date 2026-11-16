/**
 * @source https://school.programmers.co.kr/learn/courses/30/lessons/43165
 */

function solution(numbers, target) {
  let answer = 0;

  function dfs(sum, idx) {
    if (idx >= numbers.length) {
      if (sum === target) {
        ++answer;
      }
      return;
    }

    const n = numbers[idx];
    dfs(sum + n, idx + 1);
    dfs(sum - n, idx + 1);
  }

  dfs(0, 0);
  return answer;
}
