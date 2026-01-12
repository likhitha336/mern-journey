/*
Linear Search

Input: [5, 3, 7, 1], target = 7
Output: true (or index)

Rules:

Loop

Stop early if found
*/

let arr = [5, 3, 7, 1]
let target = 7

for(let num of arr){
    if(num === target) {
        console.log(true);
        break
    }
}

// Time Complexity: O(1) for best case, o(n) for worst case
// Space Complexity: O(1)
