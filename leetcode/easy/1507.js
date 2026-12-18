// https://leetcode.com/problems/reformat-date/

/**
 * @param {string} date
 * @return {string}
 */
var reformatDate = function (date) {
  let [dd, mm, yyyy] = date.split(" ");
  dd = dd.slice(0, -2).padStart(2, "0");
  const Month = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  mm = String(Month.indexOf(mm) + 1).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
};
