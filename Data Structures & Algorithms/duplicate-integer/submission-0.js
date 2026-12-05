class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniq = new Set();
        for (const num of nums) {
            if (uniq.has(num)) return true;
            uniq.add(num);
        }

        return false;
    }

}