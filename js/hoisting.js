//hoisting- is the behavior of knowing about a variable of function's existence before executing the code.How it treats that knowledge depends on the keyword(function,var,let or const)
// where , function: hoisted completely (name and body)
// var: hoisted and initialized with undefined
// let/const: hoisted,but not initialized (temporal dead zone) - can't access before initialization
/*
 how js code runs 
To understand execution context and hositing -
a = undefined
b = undefined
addNumber = function definition
sumResult1 = undefined
sumResult2 = undefined
Execution phase
*/

console.log(a);
var a = 10;
var b = 20;
function addNumber(num1,num2){  
}

var sumResult1 = addNumber(a,b);
var sumResult2 = addNumber(4,5);
console.log(sumResult1,sumResult2);

//let const
//Memory Allocation
// a = <unitialized>  (Temporal Dead Zone) - cannot access variables before initialization using let and const
// console.log(c);
let c = 30;
const d = 40;


console.log(value_obt);
let val1 = 10;
const val2 = 20;
const value_obt = function addNumber(num1,num2){  // function expression also lies under temporal dead zone and can't be accessed before initialization
    return num1+num2;
}