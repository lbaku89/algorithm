/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function (image, sr, sc, color) {
  const standard = image[sr][sc];
  if (standard === color) return image;

  const rows = image.length;
  const cols = image[0].length;

  const stack = [[sr, sc]];
  image[sr][sc] = color;

  const dr = [0, 0, 1, -1];
  const dc = [1, -1, 0, 0];

  while (stack.length) {
    const [r, c] = stack.pop();

    for (let i = 0; i <= 3; ++i) {
      const nr = r + dr[i];
      const nc = c + dc[i];

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (image[nr][nc] !== standard) continue;

      image[nr][nc] = color;
      stack.push([nr, nc]);
    }
  }
  return image;
};
