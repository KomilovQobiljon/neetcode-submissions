class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        const l1 = word1.length;
        const l2 = word2.length;

        let i = 0, j = 0;
        let res = '';
        while (i < l1 || j < l2) {
            if (i < l1) {
                res += word1[i];
            }
            if (j < l2) {
                res += word2[j];
            }
            i++;
            j++;
        }

        return res;
    }
}
