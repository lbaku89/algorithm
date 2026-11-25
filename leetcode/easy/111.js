/**
 * @problem https://leetcode.com/problems/minimum-depth-of-binary-tree/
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
 * @return {number}
 */
var minDepth = function (root) {
  let level = 0;
  const q = [root];
  let temp = [];

  if (!root) {
    return 0;
  }

  while (q.length) {
    const toVisit = [];

    while (q.length) {
      toVisit.push(q.pop());
    }

    ++level;

    while (toVisit.length) {
      const node = toVisit.shift();
      if (node.left === null && node.right === null) {
        return level;
      }

      if (node.left) {
        q.push(node.left);
      }
      if (node.right) {
        q.push(node.right);
      }
    }
  }
};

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
var minDepth = function (root) {
  let min = Infinity;

  const findMinLeaf = (r, l) => {
    if (r.left === null && r.right === null) {
      min = Math.min(min, l);
      return;
    }

    if (r.left) {
      findMinLeaf(r.left, l + 1);
    }
    if (r.right) {
      findMinLeaf(r.right, l + 1);
    }
  };

  if (!root) {
    return 0;
  }

  findMinLeaf(root, 1);

  return min;
};
