// leetcode 416. Partition Equal Subset Sum
// Given an integer array nums,
// return true if you can partition the array into two subsets such that the sum of the elements in
// both subsets is equal or false otherwise.

// Example 1:
// Input: nums = [1,5,11,5]
// Output: true
// Explanation: The array can be partitioned as [1, 5, 5] and [11].

// Example 2:
// Input: nums = [1,2,3,5]
// Output: false
// Explanation: The array cannot be partitioned into equal sum subsets.

// Constraints:
// 1 <= nums.length <= 200
// 1 <= nums[i] <= 100

// Visualization of 2D DP array for the input [1, 5, 11, 5] and sum = 11
// The DP array will have dimensions (sum/2 + 1) x (nums.length + 1)
// [
//   [true, false, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, false, false, false],
//   [true, true, true, false, false]
// ]

var canPartition = function (nums) {
    let sum = nums.reduce((acc, curr) => acc + curr, 0);
    if (sum % 2 !== 0) return false;
    sum = sum / 2;
    let dp = Array.from({ length: sum + 1 }, () => Array(nums.length).fill(undefined));
    function fun(remS, start) {
        if (remS == 0) return true;
        if (remS < 0) return false;

        if (dp[remS][start] !== undefined) return dp[remS][start];

        for (let i = start; i < nums.length; i++) {
            if (fun(remS - nums[i], i + 1)) {
                dp[remS][start] = true;
                return true;
            }
        }
        dp[remS][start] = false
        return false;
    }
    console.log(dp);
    return fun(sum, 0);
};

// Test cases                         
console.log(canPartition([1, 5, 11, 5])); // true
console.log(canPartition([1, 2, 3, 5])); // false