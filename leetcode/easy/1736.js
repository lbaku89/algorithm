// https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/description/

/**
 * @param {string} time
 * @return {string}
 */
var maximumTime = function (time) {
  let answer = time.split("");

  if (answer[0] === "?") {
    if (answer[1] === "?") {
      answer[0] = "2";
      answer[1] = "3";
    } else if (answer[1] <= 3) {
      answer[0] = "2";
    } else {
      answer[0] = "1";
    }
  }

  if (answer[1] === "?") {
    if (answer[0] === "2") {
      answer[1] = "3";
    } else if (answer[0] === "1") {
      answer[1] = "9";
    } else if (answer[0] === "0") {
      answer[1] = "9";
    }
  }

  if (answer[3] === "?") {
    answer[3] = "5";
  }

  if (answer[4] === "?") {
    answer[4] = "9";
  }

  return answer.join("");
};
