// Problem 2: Two Sum
// Difficulty: Easy

// Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.

// Constraints:

// Each input has exactly one solution

// You may not use the same element twice

// Examples:

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1] (because 2 + 7 = 9)

// Input: nums = [3,2,4], target = 6
// Output: [1,2] (because 2 + 4 = 6)

// Input: nums = [3,3], target = 6
// Output: [0,1]

function sum(nums,target){
    const map=new Map();
    for (let i=0; i<nums.length;i++){
        const value=target-nums[i]
        if (map.has(value)){
            return [map.get(value),i];
        }
    map.set(nums[i],i);
}
return [];
}

console.log(sum([2, 7, 11, 15],9));