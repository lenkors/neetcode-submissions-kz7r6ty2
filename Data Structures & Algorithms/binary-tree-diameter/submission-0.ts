/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */


class Solution {
    private maxDiameter = 0;

    getHeight(node: TreeNode | null): number {
        if (!node) return 0;

        const left = this.getHeight(node.left);
        const right = this.getHeight(node.right);

        this.maxDiameter = Math.max((left + right), this.maxDiameter);

        return Math.max(left, right) + 1
    }

    /**
     * @param {TreeNode} root
     * @return {number}
     */
    diameterOfBinaryTree(root: TreeNode | null): number {
        if (!root) return 0;

        this.getHeight(root);

        return this.maxDiameter;
    }
}
