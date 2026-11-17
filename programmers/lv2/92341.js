/**
 * @problem https://school.programmers.co.kr/learn/courses/30/lessons/92341
 */

function solution(fees, records) {
  const [basicTime, basicFee, unitTime, unitFee] = fees;

  // {차량번호:출입시간}
  const map = new Map();
  // 차량번호들
  const set = new Set();
  // 요금
  const timeMap = new Map();

  records.forEach((str) => {
    const [time, n, type] = str.split(" ").map((val, idx) => {
      // "05:34"
      if (idx === 0) {
        const [hh, mm] = val.split(":").map((v) => Number(v));
        return hh * 60 + mm;
      }
      if (idx === 1) {
        return Number(val);
      }
      return val;
    });

    set.add(n);

    if (type === "IN") {
      map.set(n, time);
    } else if (type === "OUT") {
      const diff = time - map.get(n);
      timeMap.set(n, (timeMap.get(n) ?? 0) + diff);
      map.delete(n);
    }
  });

  const arr = [...set];
  arr.sort((a, b) => a - b);
  const answer = [];

  arr.forEach((n) => {
    let usedTime = timeMap.get(n) || 0;

    if (map.has(n)) {
      const diff = 23 * 60 + 59 - map.get(n);
      usedTime += diff;
    }
    let finalFee =
      usedTime > basicTime
        ? Math.ceil((usedTime - basicTime) / unitTime) * unitFee + basicFee
        : basicFee;

    answer.push(finalFee);
  });

  return answer;
}
