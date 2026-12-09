class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const l = nums.length;
        const ans = [];
        for(let i = 0; i < l; i++){
            ans[i] = nums[i];
            ans[i + l] = nums[i];
        }
        return ans;
    }
}
