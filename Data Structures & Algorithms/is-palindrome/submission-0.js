/**
 * @param {string} char
 * @return {boolean}
 */
const isAlphaNumeric = (char) => {
    const cc = char.charCodeAt(0);
    return (cc >= 97 && cc <= 119) || (cc >= 65 && cc <= 87) || (cc >= 48 && cc <= 57);
}
class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = s.toLowerCase();
        let i = 0;
        let j = s.length - 1;

        while (i < j) {
            if (!isAlphaNumeric(s[i])) {
                i++;
                continue;
            }
            if (!isAlphaNumeric(s[j])) {
                j--;
                continue;
            }
            console.log(s[i], s[j]);
            if (s[i] !== s[j]) return false;
            i++;
            j--;
        }
        return true;
    }
}
