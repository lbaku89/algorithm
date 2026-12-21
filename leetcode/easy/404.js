// https://leetcode.com/problems/sum-of-left-leaves/

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var sumOfLeftLeaves = function (root) {
  let sum = 0;

  const dfs = (r) => {
    if (r.right) {
      dfs(r.right);
    }
    if (r.left) {
      if (!r.left.left && !r.left.right) {
        sum += r.left.val;
      } else {
        dfs(r.left);
      }
    }
  };
  dfs(root);

  return sum;
};
