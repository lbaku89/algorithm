// https://school.programmers.co.kr/learn/courses/30/lessons/42883

function solution(number, k) {
  const stack = [];
  const arr = number.split("").map((v) => Number(v));
  let cnt = k;

  for (let i = 0; i <= arr.length - 1; ++i) {
    let last = arr[i];
    let idx = stack.length - 1;

    while (idx >= 0 && cnt > 0) {
      if (stack[idx] < last) {
        --cnt;
        stack.pop();
      }

      --idx;
    }
    stack.push(last);
  }

  const answer = stack.reduce((acc, cur) => {
    return (acc += String(cur));
  }, "");

  return cnt > 0 ? answer.slice(0, answer.length - cnt) : answer;
}
