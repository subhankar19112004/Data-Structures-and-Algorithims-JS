// Leetcode 300. Longest Increasing Subsequence
// Given an integer array nums, return the length of the longest strictly increasing subsequence.
// A subsequence is a sequence that can be derived from an array by deleting some or no elements without changing the order of the remaining elements. For example, [3,6,2,7] is a subsequence of the array [0,3,1,6,2,2,7].

// Example 1:
// Input: nums = [10,9,2,5,3,7,101,18]
// Output: 4
// Explanation: The longest increasing subsequence is [2,3,7,101], therefore the length is 4.

// Example 2:
// Input: nums = [0,1,0,3,2,3]
// Output: 4

// Example 3:
// Input: nums = [7,7,7,7,7,7,7]
// Output: 1
// Explanation: The longest increasing subsequence is [7], therefore the length is 1.

// Constraints:
// 1 <= nums.length <= 2500
// -10^4 <= nums[i] <= 10^4


var lengthOfLIS = function (arr) {
    let n = arr.length;
    let dp = Array(n).fill(1);
    dp[0] = 1;
    let max = 1;

    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (arr[i] > arr[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
                max = Math.max(dp[i], max);
            }
        }
    }
    return max;
};

// Time Complexity: O(n^2) where n is the length of the input array. We have two nested loops, each iterating over the array.
// Space Complexity: O(n) for the dp array that stores the length of the longest increasing subsequence ending at each index.

// Test cases
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]));
console.log(lengthOfLIS([0, 1, 0, 3, 2, 3]));
console.log(lengthOfLIS([7, 7, 7, 7, 7, 7, 7]));