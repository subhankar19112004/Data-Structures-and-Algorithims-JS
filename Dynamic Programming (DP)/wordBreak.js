// Leetcode 139. Word Break
// Given a string s and a dictionary of strings wordDict,
// return true if s can be segmented into a space-separated sequence of one or more dictionary words.
// Note that the same word in the dictionary may be reused multiple times in the segmentation.

// Example 1:
// Input: s = "leetcode", wordDict = ["leet","code"]
// Output: true
// Explanation: Return true because "leetcode" can be segmented as "leet code".

// Example 2:
// Input: s = "applepenapple", wordDict = ["apple","pen"]
// Output: true
// Explanation: Return true because "applepenapple" can be segmented as "apple pen apple".
// Note that you are allowed to reuse a dictionary word.

// Example 3:
// Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
// Output: false

// Constraints:
// 1 <= s.length <= 300
// 1 <= wordDict.length <= 1000
// 1 <= wordDict[i].length <= 20
// s and wordDict[i] consist of only lowercase English letters.
// All the strings of wordDict are unique.

let s = "leetcode";
let wordDict = ["leet", "code"];

let s1 = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
let wordDict1 = ["a", "aa", "aaa", "aaaa", "aaaaa", "aaaaaa", "aaaaaaa", "aaaaaaaa", "aaaaaaaaa", "aaaaaaaaaa"];

let s2 = "catsandog";
let wordDict2 = ["cats", "dog", "sand", "and", "cat"];

function wordBreak(s, wordDict) {
    let dp = {};

    function fun(remS) {
        if (remS === "") return true;
        if (remS in dp) return dp[remS];
        let res = false;

        for (let i = 0; i < s.length; i++) {
            let subStr = remS.substring(0, i + 1);
            if (wordDict.includes(subStr) && fun(remS.substring(i + 1))) {
                res = true;
                break;
            }
        }
        dp[remS] = res;
        return res;
    }

    return fun(s);
}

// Time Complexity: O(n^3) where n is the length of the string s. The substring operation takes O(n) time, and we are doing this for each character in the string, leading to O(n^2) calls to the recursive function. Each call can take O(n) time for substring operations, resulting in O(n^3) overall.
// Space Complexity: O(n) for the recursion stack and the memoization dictionary dp, where n is the length of the string s.

// Test cases
console.log(wordBreak(s, wordDict));
console.log(wordBreak(s1, wordDict1));
console.log(wordBreak(s2, wordDict2));