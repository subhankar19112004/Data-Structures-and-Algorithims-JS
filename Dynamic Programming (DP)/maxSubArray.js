// LeetCode 53: Maximum Subarray and (Kadane's Algorithm)
// Given an integer array nums, find the contiguous subarray (containing at least one number)
// which has the largest sum and return its sum.
// A subarray is a contiguous part of an array.

// Kadane's Algorithm is a popular algorithm to solve this problem in 
// O(n) time complexity and O(1) space complexity. 
// It says that "The idea is to iterate through the array while keeping track of the current sum and 
// the maximum sum found so far. If the current sum becomes negative, we reset it to zero, 
// as a negative sum would not contribute to a maximum subarray."

// Example 1:
// Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
// Output: 6
// Explanation: [4,-1,2,1] has the largest sum = 6.

// Example 2:
// Input: nums = [1]
// Output: 1

// Example 3:
// Input: nums = [5,4,-1,7,8]
// Output: 23
// Explanation: [5,4,-1,7,8] has the largest sum = 23.

// Constraints:
// 1 <= nums.length <= 10^5
// -10^4 <= nums[i] <= 10^4

let nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
let nums1 = [1];
let nums2 = [5, 4, -1, 7, 8];
let nums3 = [-1, -2, -3, -4, -5];


// Approach 1 : Using an array to store the maximum sum at each index
const maxSubArray1 = (nums) => {
    let dp = [];
    let maxSum = nums[0];
    dp[0] = nums[0];

    for (let i = 1; i < nums.length; i++) {
        dp[i] = Math.max(dp[i - 1] + nums[i], nums[i]);
        maxSum = Math.max(maxSum, dp[i]);
    }
    return maxSum;
}

// Time Complexity: O(n)
// Space Complexity: O(n)

// test cases
console.log(maxSubArray1(nums));
console.log(maxSubArray1(nums1));
console.log(maxSubArray1(nums2));
console.log(maxSubArray1(nums3));

// Approach 2 : Using variables to store the current sum and maximum sum
const maxSubArray = (nums) => {
    let currSum = nums[0];
    let maxSum = nums[0];

    for (let i = 1; i < nums.length; i++) {
        currSum = Math.max(currSum + nums[i], nums[i]);
        maxSum = Math.max(maxSum, currSum);
    }
    return maxSum;
}

// Time Complexity: O(n)
// Space Complexity: O(1)

// Test cases
console.log(maxSubArray(nums));
console.log(maxSubArray(nums1));
console.log(maxSubArray(nums2));
console.log(maxSubArray(nums3));