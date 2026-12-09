class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numSet = new Set(nums);
        let max = 0;
        for (let num of nums) {
            if(!numSet.has(num-1)) {
                let curr = 1;
                let currNum = num + 1;
                while(numSet.has(currNum)) {
                    curr += 1;
                    currNum += 1;
                }
                max = Math.max(max, curr);
            }
        }
        return max;
    }
}
