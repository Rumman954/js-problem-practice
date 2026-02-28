// Problem 1: Valid Parentheses
// Difficulty: Medium

// Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

// Rules:

// Open brackets must be closed by the same type of brackets

// Open brackets must be closed in the correct order

// Examples:

// Input: "()"        → Output: true
// Input: "()[]{}"    → Output: true
// Input: "(]"        → Output: false
// Input: "([)]"      → Output: false
// Input: "{[]}"      → Output: true

function isValid(valid){
    const stack = [];
    const pairs={
        '(': ')', '{': '}', '[' : ']'
    };

for (const char of valid){
    if(pairs[char]){
        stack.push(char);
    }
    else{
        const validity=stack.pop();
        if (pairs[validity]!==char){
            return false;
        }
    }

}
return stack.length===0;
}
console.log(isValid ("()"));
console.log(isValid ("(]"));
console.log(isValid ("as"));