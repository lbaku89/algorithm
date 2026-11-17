/**
 * @problem https://school.programmers.co.kr/learn/courses/30/lessons/1844
 */

function solution(maps) {
  const [n, m] = [maps.length, maps[0].length];
  const passed = new Array(n).fill(0).map((_) => new Array(m).fill(false));

  passed[0][0] = true;
  const q = [[0, 0, 1]];

  while (q.length) {
    const [r, c, cnt] = q.shift();

    if (r === n - 1 && c === m - 1) {
      return cnt;
    }

    const dr = [0, 0, -1, 1];
    const dc = [1, -1, 0, 0];

    for (let i = 0; i <= 3; ++i) {
      const nr = r + dr[i];
      const nc = c + dc[i];

      if (nr < 0 || nr >= n || nc < 0 || nc >= m) {
        continue;
      }

      if (!maps[nr][nc]) {
        continue;
      }

      if (passed[nr][nc]) {
        continue;
      }

      q.push([nr, nc, cnt + 1]);
      passed[nr][nc] = true;
    }
  }

  return -1;
}
