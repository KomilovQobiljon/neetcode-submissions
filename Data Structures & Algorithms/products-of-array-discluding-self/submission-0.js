class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let prod = 1;
        const ans = [];
        for(let i = 0; i < nums.length; i++) {
            ans[i] = prod;
            prod = prod * nums[i];
        }

        prod = nums[nums.length - 1];

        for (let i = nums.length - 2; i >= 0; i--) {
            ans[i] = prod * ans[i];
            prod = prod * nums[i];
        }

        return ans;
    }
}
