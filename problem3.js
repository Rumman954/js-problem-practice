// Problem 3: First Unique Character
// Difficulty: Easy

// Given a string s, find the first non-repeating character in it and return its index. If it doesn't exist, return -1.

// Examples:

// Input: s = "leetcode"
// Output: 0 (l is the first unique character)

// Input: s = "loveleetcode"
// Output: 2 (v is the first unique character)

// Input: s = "aabb"
// Output: -1 (all characters repeat)
function  num(a){
    const abdullah={};

    for(let char of a){
        abdullah[char]=(abdullah[char]||0)+1;
    }
    for (let i=0;i<a.length;i++){
        if (abdullah[a[i]]===1){
            return i;
        }
    }
    return -1;
}

console.log(num("leetcode"));
console.log(num("Talha"));