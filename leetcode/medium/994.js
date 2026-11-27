// https://leetcode.com/problems/rotting-oranges/

/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function (grid) {
  const q = [];
  const row = grid.length,
    col = grid[0].length;

  for (let r = 0; r < row; ++r) {
    for (let c = 0; c < col; ++c) {
      if (grid[r][c] === 2) {
        q.push([r, c]);
      }
    }
  }

  let count = 0;

  while (q.length) {
    const toVisit = [];

    while (q.length) {
      toVisit.push(q.pop());
    }

    toVisit.forEach(([r, c]) => {
      const dr = [0, 0, 1, -1];
      const dc = [1, -1, 0, 0];

      for (let i = 0; i <= 3; ++i) {
        const nr = r + dr[i];
        const nc = c + dc[i];

        if (nr >= 0 && nr < row && nc >= 0 && nc < col && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          q.push([nr, nc]);
          hasFresh = true;
        }
      }
    });

    if (q.length) {
      ++count;
    }
  }

  for (let r = 0; r < row; ++r) {
    for (let c = 0; c < col; ++c) {
      if (grid[r][c] === 1) {
        return -1;
      }
    }
  }

  return count;
};
