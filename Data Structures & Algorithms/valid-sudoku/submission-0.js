class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const seen = new Set();
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                const v = board[i][j];
                if (v === '.') continue;
                const box = Math.floor(i / 3) * 3 + Math.floor(j / 3);
                const keys = [`r${i}${v}`, `c${j}${v}`, `b${box}${v}`];
                if (keys.some(k => seen.has(k))) return false;
                keys.forEach(k => seen.add(k));
            }
        }
        return true;
    }
}
