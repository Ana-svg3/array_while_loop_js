//Exercise 1
//Create an empty array and populate it with numbers from 1 to 20 using a while loop.

let numbers = []; // Declare an empty array

let i = 1; //counter

while (i <= 20) { //Use a while loop to generate numbers from 1 to 20
    numbers.push(i); //Use array.push() to insert each number into the array.
    i++;//Increase the counter
}

console.log("Numbers:", numbers); //Print the array