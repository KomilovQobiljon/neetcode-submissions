class Solution {
    public boolean isAnagram(String s, String t) {
        int[] letterFreq = new int[26];

        for (int i = 0; i < s.length(); i++) {
            int idx = (int) s.charAt(i) - 97;
            letterFreq[idx]++;
        }

        for (int i = 0; i < t.length(); i++) {
            int idx = (int) t.charAt(i) - 97;
            letterFreq[idx]--;
        }

        for (int i = 0; i < letterFreq.length; i++) {
            if(letterFreq[i] != 0) return false;
        }

        return true;
    }
}
