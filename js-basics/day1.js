// Create two variables: One that holds a fictional user input (a number of your choice) and one that holds no value initially (e.g. "result").

let age = 36
let result


// Set the result variable to 18 plus the value stored in user input.

result = 18 + age

// Add three additional lines of code where you change the result variable again (by subtracting a value of your choice, multiplying it and dividing it).

result -= age
result *= age
result /= age

// log the result and the user input variables.

console.log(age, result)


// if statements

/*
For this exercise, your task is to set the value of the already-defined userCategory variable conditionally. The value for userCategory should depend on the value stored in ages:

If ages is smaller than 18, userCategory should be set to 'child'

For ages between 18 and 65 (18 included, 65 excluded), userCategory should be 'adult'

For all other ages, userCategory should be 'senior'
*/

let userCategory
let ages = 15

if (ages < 18) userCategory = "child"
else if(ages >= 18 && ages < 65) userCategory = "adult"
else userCategory = "senior"

console.log(userCategory);


// for loop

/*
For this exercise, you should create a for loop that runs 100 times. In every run, the pre-defined callMe() function should be executed. Therefore, by the end of the loop, callMe() should have been called 100 times.
*/

function callMe(i) {
    console.log("Called", i);
}

// for(let i=0; i<100; i++) {
//     callMe(i)
// }


// a variable that holds a random number between 0 and 1. Write code that shows an alert (with any message) when that number is greater than 0.7.

const randomNumber = Math.random();

if(randomNumber > 0.7) console.log("generated random number is greater than 0.7");

// Create an array of numbers (any numbers of your choice) and loop through the array in two different ways - outputting the numbers inside of the loop.

const array = [45, 78, 23, 90, 76, 74, 92, 49]
let sum = 0

for (let i = 0; i < array.length; i++){
    for(let j=i+1; j<array.length; j++){
        sum += i + j
    }
}

console.log(sum);


// Adjust one of the loops from the last task such that it actually starts at the end (last element) of the array and loops to the first element.

sum = 0
for (let i = 0; i < array.length; i++){
    for(let j=array.length-1; j>i; j--){
        sum += i + j
    }
}

console.log(sum);

// Create another random number (in a separate constant) and show an alert in two different scenarios: Both are greater 0.7 OR at least one of the two is NOT greater than 0.2.

const anotherRandomNumber = Math.random()

if ((randomNumber > 0.7 && anotherRandomNumber) > 0.7 || randomNumber < 0.2 || anotherRandomNumber < 0.2) console.log("checked both random numbers");


const arr = [1, 2, 3];
arr[10] = 5;
console.log(arr);
