// https://leetcode.com/problems/univalued-binary-tree/description/?utm_source=chatgpt.com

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
var isUnivalTree = function (root) {
  const v = root.val;
  let isUni = true;

  const dfs = (r) => {
    if (r.val !== v) {
      isUni = false;
      return;
    }

    if (r.left === null && r.right === null) {
      return;
    }

    if (r.right) {
      dfs(r.right);
    }

    if (r.left) {
      dfs(r.left);
    }
  };

  dfs(root);
  return isUni;
};
