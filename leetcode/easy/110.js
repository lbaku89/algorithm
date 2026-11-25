/**
 * @problem https://leetcode.com/problems/balanced-binary-tree/
 */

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
 * @return {boolean}
 */
var isBalanced = function (root) {
  let balanced = true;

  const dfs = (r) => {
    if (!r) {
      return 0;
    }

    const left = dfs(r.left);
    const right = dfs(r.right);

    const diff = Math.abs(left - right);
    if (diff > 1) {
      balanced = false;
    }

    return Math.max(left, right) + 1;
  };

  dfs(root);

  return balanced;
};
