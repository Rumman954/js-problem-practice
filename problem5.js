// Problem 5: Maximum Subarray
// Difficulty: Medium

// Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.

// Examples:

// Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
// Output: 6
// Explanation: [4,-1,2,1] has the largest sum = 6

// Input: nums = [1]
// Output: 1

// Input: nums = [5,4,-1,7,8]
// Output: 23
// Explanation: [5,4,-1,7,8] has the largest sum = 23

function subarray(num){
    let maxCurrent=num[0];
    let maxGlobal=num[0];

    for (let i=1;i<num.length;i++){
        maxCurrent = Math.max(num[i], maxCurrent + num[i]);
        maxGlobal = Math.max(maxGlobal, maxCurrent);
    }
    return maxGlobal;
}

console.log(subarray([-2,1,-3,4,-1,2,1,-5,4]));