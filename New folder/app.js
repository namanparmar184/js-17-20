// CHAPTER: ARRAYS AND LOOPS

// ==============================
// Question 1
// Declare and initialize an empty multidimensional array
// ==============================

var arr = [[], [], []];

console.log(arr);


// ==============================
// Question 2
// Declare and initialize a multidimensional array
// ==============================

var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

console.log(matrix);


// ==============================
// Question 3
// Print numeric counting from 1 to 10
// ==============================

for (var i = 1; i <= 10; i++) {
    console.log(i);
}


// ==============================
// Question 4
// Multiplication table using for loop
// ==============================

var tableNumber = +prompt("Enter table number:");
var tableLength = +prompt("Enter table length:");

for (var i = 1; i <= tableLength; i++) {
    console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}


// ==============================
// Question 5
// Print items of array using for loop
// ==============================

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


// ==============================
// Question 6
// Generate series
// ==============================

// a. Counting
document.write("<h3>Counting:</h3>");
for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}

// b. Reverse Counting
document.write("<h3>Reverse Counting:</h3>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}

// c. Even
document.write("<h3>Even:</h3>");
for (var i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}

// d. Odd
document.write("<h3>Odd:</h3>");
for (var i = 1; i < 20; i += 2) {
    document.write(i + ", ");
}

// e. Series
document.write("<h3>Series:</h3>");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k, ");
}


// ==============================
// Question 7
// Search by user input in array
// ==============================

var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to bakery. What do you want?");
userInput = userInput.toLowerCase();

var found = false;

for (var i = 0; i < bakeryItems.length; i++) {

    if (bakeryItems[i] === userInput) {
        found = true;
        console.log(userInput + " is available at index " + i);
        break;
    }
}

if (!found) {
    console.log(userInput + " is not available in bakery");
}


// ==============================
// Question 8
// Identify largest number in array
// ==============================

var A = [24, 53, 78, 91, 12];

var largest = A[0];

for (var i = 1; i < A.length; i++) {

    if (A[i] > largest) {
        largest = A[i];
    }
}

console.log("Largest number is: " + largest);


// ==============================
// Question 9
// Identify smallest number in array
// ==============================

var A = [24, 53, 78, 91, 12];

var smallest = A[0];

for (var i = 1; i < A.length; i++) {

    if (A[i] < smallest) {
        smallest = A[i];
    }
}

console.log("Smallest number is: " + smallest);


// ==============================
// Question 10
// Print multiples of 5 from 1 to 100
// ==============================

for (var i = 5; i <= 100; i += 5) {
    console.log(i);
}