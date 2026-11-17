// https://school.programmers.co.kr/learn/courses/30/lessons/17677

function solution(str1, str2) {
  // 공백,숫자,특수 문자가 들어 있으면 그 글자 쌍을 버린다.

  // 자카도 유사도를 출력한다

  // 유사도 값은 0에서 1 사이의 실수이므로, 이를 다루기 쉽도록 65536을 곱한 후에 소수점 아래

  const lowerStr1 = str1.toLowerCase();
  const lowerStr2 = str2.toLowerCase();

  const map1 = new Map();
  const map2 = new Map();

  const setMap = (str, map) => {
    for (let i = 0; i <= str.length - 2; ++i) {
      const word = str
        .slice(i, i + 2)
        .split("")
        .filter((cha) => {
          return "abcdefghijklmnopqrstuvwxyz".includes(cha);
        })
        .join("");

      if (word.length === 2) {
        map.set(word, (map.get(word) ?? 0) + 1);
      }
    }
  };

  setMap(lowerStr1, map1);
  setMap(lowerStr2, map2);

  if (map1.size === 0 && map2.size === 0) {
    return 1 * 65536;
  }

  let shareCnt = 0;
  let sum = 0;

  map1.entries().forEach(([word, cnt]) => {
    if (map2.has(word)) {
      shareCnt += Math.min(cnt, map2.get(word));
      sum += Math.max(cnt, map2.get(word));
    } else {
      sum += cnt;
    }
  });

  map2.entries().forEach(([word, cnt]) => {
    if (!map1.has(word)) {
      sum += cnt;
    }
  });

  return Math.floor((shareCnt / sum) * 65536);
}

function solution(str1, str2) {
  const isValidCha = (cha) => {
    if (
      "a".charCodeAt(0) <= cha.charCodeAt(0) &&
      "z".charCodeAt(0) >= cha.charCodeAt(0)
    ) {
      return true;
    }
    return false;
  };
  const isValid = (str) => {
    return isValidCha(str[0]) && isValidCha(str[1]);
  };

  const make = (str) => {
    const map = {};
    for (let i = 1; i < str.length; ++i) {
      let curStr = str[i - 1] + str[i];
      if (!isValid(curStr)) {
        continue;
      }
      map[curStr] === undefined ? (map[curStr] = 1) : ++map[curStr];
    }
    return map;
  };
  const str1Map = make(str1.toLowerCase()),
    str2Map = make(str2.toLowerCase());
  const allKeyword = new Set([
    ...Object.keys(str1Map),
    ...Object.keys(str2Map),
  ]);

  let all = 0;
  let common = 0;

  allKeyword.forEach((str) => {
    if (str1Map[str] && str2Map[str]) {
      common += Math.min(str1Map[str], str2Map[str]);
      all += Math.max(str1Map[str], str2Map[str]);
    } else if (str1Map[str] || str2Map[str]) {
      all += str1Map[str] ? str1Map[str] : str2Map[str];
    }
  });

  return all === 0 ? 1 * 65536 : Math.floor((common / all) * 65536);
}
