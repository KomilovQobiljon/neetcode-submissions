class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const ans = [];
        const map = new Map();
        for (const str of strs) {
            const ltrs = new Array(26).fill(0);
            for (const ltr of str) {
                const idx = ltr.charCodeAt(0) - 97;
                ltrs[idx]++;
            }
            const key = ltrs.join(',');
            if (map.has(key)) {
                const arr = map.get(key);
                arr.push(str);
            } else {
                map.set(key, [str]);
            }
        }

        for (const [key, value] of map) {
            ans.push(value);
        }

        return ans;
    }
}
