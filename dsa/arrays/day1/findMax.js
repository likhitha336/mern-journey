/*
Find Maximum Element

Input: [3, 7, 2, 9, 4]
Output: 9

Rules:

Single loop

Track max manually
*/

let arr = [3, 7, 2, 9, 4]
let max = arr[0]
for (let num of arr) {
    if (num > max) max = num
}

console.log(max);

// Time Complexity: O(n)
// Space Complexity: O(1)
