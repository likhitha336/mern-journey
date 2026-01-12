/*
Count Even Numbers

Input: [1, 2, 3, 4, 6, 9]
Output: 3

Rules:

Loop once

Use condition
*/

let arr = [1, 2, 3, 4, 6, 9]
let count = 0

for(let num of arr){
    if (num % 2 === 0) count++
}

console.log(count);

// Time Complexity: O(n)
// Space Complexity: O(1)
