class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let min = prices[0];
        let ans = 0;
        for (let i = 1; i < prices.length; i++) {
            min = Math.min(min, prices[i]);
            const diff = prices[i] - min;
            ans = Math.max(diff, ans);
        }

        return ans;
    }
}
