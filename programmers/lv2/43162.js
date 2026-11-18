// https://school.programmers.co.kr/learn/courses/30/lessons/43162

function solution(n, computers) {
  let answer = 0;
  const visited = new Array(n).fill(false);

  const dfs = (arr, index) => {
    visited[index] = true;
    for (let i = 0; i < arr.length; ++i) {
      if (!visited[i] && arr[i] === 1) {
        dfs(computers[i], i);
      }
    }
  };

  computers.forEach((computer, idx) => {
    if (!visited[idx]) {
      ++answer;
      dfs(computer, idx);
    }
  });

  return answer;
}
