// https://leetcode.com/problems/nearest-available-drone/

/**
 * @param {number[][]} drones
 * @param {number[]} target
 * @return {number}
 */
var nearestDrone = function (drones, target) {
  let min = Infinity;
  let answer = -1;

  drones.forEach((drone, idx) => {
    const [x, y, range] = drone;

    const distance = Math.abs(target[0] - x) + Math.abs(target[1] - y);

    if (distance <= range) {
      if (distance < min) {
        answer = idx;
        min = distance;
      }
    }
  });

  return answer;
};
