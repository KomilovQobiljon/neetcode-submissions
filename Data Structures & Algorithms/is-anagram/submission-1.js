class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const charArr = new Array(26).fill(0);
        for (let i = 0; i < s.length; i++) {
            const index = s.charCodeAt(i) - 'a'.charCodeAt(0);
            charArr[index] += 1;
        }
        for (let i = 0; i < t.length; i++) {
            const index = t.charCodeAt(i) - 'a'.charCodeAt(0);
            charArr[index] -= 1;
        }
        for (let i = 0; i < charArr.length; i++) {
            if (charArr[i] !== 0) return false;
        }
        return true;
    }
}
