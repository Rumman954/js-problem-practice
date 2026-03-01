function dublicate(nums){
    const abdullah= new Set(nums);
    return abdullah.size!==nums.length;
}

console.log(dublicate([1,2,3,1]));

// let dublicate = function (nums) {

//     const mySet = new Set(nums);

//     return mySet.size !== nums.length;
// };


// console.log(dublicate([1, 2, 3, 1]));
// console.log(dublicate([1, 2, 3, 4]));