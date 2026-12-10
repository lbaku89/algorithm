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
var minDiffInBST = function (root) {
  const nums = [];
  const dfs = (root) => {
    nums.push(root.val);
    if (root.left !== null) {
      dfs(root.left);
    }

    if (root.right !== null) {
      dfs(root.right);
    }
  };

  dfs(root);

  nums.sort((a, b) => b - a);
  let min = Infinity;
  for (let i = 1; i < nums.length; ++i) {
    min = Math.min(min, nums[i - 1] - nums[i]);
  }
  return min;
};
