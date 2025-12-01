/* part 2 */
// declearing variables using let.
let name = "Alex Musa Paulino Longworong";
let age = 20;
let country = 'uganda';
let ocuppation = 'student';

let message = "My name is " + name + ", I am " + age +" years old from " + country  +" and I am a student.";

// printing the variables to the console.
console.log("\n");
console.log("\nName: ", name ,"\nAge: ", age, "\nCountry: ", country, "\nOcuppation: ", ocuppation);

//logging the message to the console.
console.log(message);
 
/* part 3
declaring variables using const.*/
const pi = 3.14159;
const gravity = 9.81;

let radius = 10;
let area = pi * radius **2;

// new line for better readability
console.log("\n");
console.log("Area of a circle with radius " + radius + " is : " + area);

/* 
    part 4
    checking for data types
 */
let isStudent = true;
let score = 90.5;
let fName = "ALex";
let grade = 'A';
// new line for better readability
console.log("\n");
console.log("======== Data Types ========");
console.log("Data type of isStudent: ", typeof(isStudent));
console.log("Data type of score: ", typeof(score));
console.log("Data type of fName: ", typeof(fName));
console.log("Data type of grade: ", typeof(grade));

/* part 5
    string concatination and manipulation
*/

let school = "Refactory Academy";

// using the variables decleared earlier
let greetings = "Hello, my name is " + name + ". I am a " + ocuppation + " from " + school + " " + country + ".";
// new line for better readability
console.log("\n");
console.log("======== String Concatenation ========");
console.log(greetings);


/* part 6
    basic arithmetic operations
*/
let a = 15;
let b = 4;  
// performing arithmetic operations
let sum = a + b;
let difference = a - b;
let product = a * b;
let quotient = a / b;
let remainder = a % b;

// new line for better readability
console.log("======== Arithmetic Operations ========");
console.log("Sum: ", sum);
console.log("Difference: ", difference);
console.log("Product: ", product);
console.log("Quotient: ", quotient);
console.log("Remainder: ", remainder);

/* part 7
boolean logic and comparisons
*/
let x = 10;
let y = 20;
// performing comparisons
let isEqual = x === y;
let isNotEqual = x !== y;
let isGreater = x > y;
let isLess = x < y;
let isGreaterOrEqual = x >= y;
let isLessOrEqual = x <= y;


// new line for better readability
console.log("\n");
console.log("======== Boolean Logic and Comparisons ========");
console.log(" x = y: ", isEqual);
console.log("x != y: ", isNotEqual);
console.log("x > y: ", isGreater);
console.log("x < y: ", isLess);
console.log("x => y: ", isGreaterOrEqual);
console.log("x < y: ", isLessOrEqual); 

/* part 8
undefined vs null
*/
let undefinedVar;
let nullVar = null;

// new line for better readability
console.log("\n");
console.log("======== Undefined vs Null ========");
console.log("Value of undefinedVar: ", undefinedVar);
console.log("Type of undefinedVar: ", typeof(undefinedVar));
console.log("Value of nullVar: ", nullVar);
console.log("Type of nullVar: ", typeof(nullVar));

/* part 9 
using tyepof operator
*/
let num = 42;
let str = "Hello, World!";
let bool = false;

// new line for better readability
console.log("\n");
console.log("======== Using typeof Operator ========"); 
console.log("Type of num: ", typeof(num));
console.log("Type of str: ", typeof(str));
console.log("Type of bool: ", typeof(bool));
console.log("\n");
