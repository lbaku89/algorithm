/**
 *
 * @source https://school.programmers.co.kr/learn/courses/30/lessons/42747?language=javascript
 */

function solution(citations) {
  citations.sort((a, b) => a - b); // 오름차순

  let h = 0;

  // [0,1,3,5,6]
  citations.forEach((val, idx) => {
    while (h + 1 <= val && h + 1 <= citations.length - idx) {
      if (idx === 0) {
        ++h;
      } else if (idx > 0) {
        if (citations[idx - 1] <= h + 1) {
          ++h;
        } else {
          break;
        }
      }
    }
  });

  return h;
}
