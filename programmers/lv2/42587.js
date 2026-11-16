/**
 * @problem https://school.programmers.co.kr/learn/courses/30/lessons/42587
 */

function solution(priorities, location) {
  let refArr = [...priorities].sort((a, b) => a - b);
  let answer = 0;
  let idx = 0;
  while (refArr.at(-1) >= priorities[location]) {
    if (priorities[idx] >= refArr.at(-1)) {
      ++answer;
      refArr.pop();
      priorities[idx] = 0;
      if (idx === location) {
        break;
      }
    }

    idx = (idx + 1) % priorities.length;
  }

  return answer;
}

function solution(priorities, location) {
  let answer = 0;
  let refIdx = 0;
  const refArr = [...priorities];
  refArr.sort((a, b) => b - a);

  let idx = 0;
  while (1) {
    if (priorities[idx] === refArr[refIdx]) {
      ++refIdx;
      ++answer;
      if (idx === location) {
        break;
      }
    }

    idx = (idx + 1) % priorities.length;
  }

  return answer;
}
