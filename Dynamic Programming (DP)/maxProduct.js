// Leetcode 152. Maximum Product Subarray

// Given an integer array nums,
// find a contiguous non-empty subarray within the array that has the largest product,
// and return the product.
// The test cases are generated so that the answer will fit in a 32-bit integer.
// Note: A subarray is a contiguous subsequence of the array.

// Example 1:
// Input: nums = [2,3,-2,4]
// Output: 6
// Explanation: [2,3] has the largest product 6.

// Example 2:
// Input: nums = [-2,0,-1]
// Output: 0
// Explanation: The result cannot be 2, because [-2,-1] is not a subarray.

// Constraints:
// 1 <= nums.length <= 2 * 10^4
// -10 <= nums[i] <= 10
// The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

let nums = [2, 3, -2, 4];
let nums1 = [-2, 0, -1];
let nums2 = [-2, 3, -4];
let nums3 = [2, -5, 3, 1, -4, 0, -10, 2, 8];

// Approach - 1
var maxProduct = function (nums) {
    let n = nums.length;
    let maxProdSofar = nums[0];
    let minProdSoFar = nums[0];
    let totalMax = nums[0];

    for (let i = 1; i < n; i++) {
        // Calculate the maximum and minimum products ending at the current element
        let currMax = maxProdSofar * nums[i];
        let currMin = minProdSoFar * nums[i];
        maxProdSofar = Math.max(nums[i], currMax, currMin);
        minProdSoFar = Math.min(nums[i], currMin, currMax);
        totalMax = Math.max(totalMax, maxProdSofar);
    }
    return totalMax;
};

// Time Complexity: O(n) - We traverse the array once, so the time complexity is linear.
// Space Complexity: O(1) - We are using a constant amount of space for variables, so the space complexity is constant.

// Test cases
console.log(maxProduct(nums));
console.log(maxProduct(nums1));
console.log(maxProduct(nums2));
console.log(maxProduct(nums3));


// Approach - 2

var maxProduct1 = function (nums) {
    let n = nums.length;
    let ltrProd = rtlProd = 1;
    let totalMax = -Infinity;

    for (let i = 0; i < n; i++) {
        ltrProd *= nums[i];
        // We can also write the two loops in this siongle loop, but for better understanding, we are writing it in two loops.
        /**
         * rtlProd *= nums[n - 1 - i];
         * totalMax = Math.max(rtlProd, totalMax, ltrProd);
         * if (rtlProd == 0) rtlProd = 1;
         */
        totalMax = Math.max(ltrProd, totalMax);
        if (ltrProd == 0) ltrProd = 1;
    }

    for (let i = n - 1; i >= 0; i--) {
        rtlProd *= nums[i];
        totalMax = Math.max(totalMax, rtlProd);
        if (rtlProd == 0) rtlProd = 1;
    }
    return totalMax;
};

// Time Complexity: O(n) - We traverse the array twice, so the time complexity is linear.
// Space Complexity: O(1) - We are using a constant amount of space for variables, so the space complexity is constant.

// Test cases
console.log(maxProduct1(nums));
console.log(maxProduct1(nums1));
console.log(maxProduct1(nums2));
console.log(maxProduct1(nums3));