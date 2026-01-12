/* Reverse an Array

Input: [1, 2, 3, 4]
Output: [4, 3, 2, 1]

Rules:

Do not use built-in reverse() first

Use a loop
*/

let array = [1, 2, 3, 4]
for(let  i=0; i<Math.floor(array.length/2); i++){
    [array[i], array[array.length - 1 - i]] = [array[array.length - 1 - i], array[i]]
}

console.log(array);

// Time Complexity: O(n)
// Space Complexity: O(1)
