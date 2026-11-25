// https://leetcode.com/problems/diameter-of-binary-tree/description/?utm_source=chatgpt.com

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
var diameterOfBinaryTree = function (root) {
  // left
  let max = 0;

  const search = (r) => {
    if (!r || (r.left === null && r.right === null)) {
      return 0;
    }

    let left = r.left ? search(r.left) + 1 : 0;
    let right = r.right ? search(r.right) + 1 : 0;

    max = Math.max(left + right, max);

    return Math.max(left, right);
  };

  search(root);

  return max;
};
