// Notes : https://www.notion.so/Lecture-04-27b3a78e0e228099a515cf3dd04dd9ac

   // In this expression: 5 + 10
// -> `+` is the operator.
// -> `5` and `10` are the operands.
// -> The entire expression `5 + 10` evaluates to the value `15`.
let result = 5 + 10;

//Assignment operator
let score = 100;

//Shorthand Assignment
let level = 10;
level += 5; // level is now 15
level *= 2; // level is now 30
 console.log(10 % 3); // 1 (10 divided by 3 is 3, with a remainder of 1)
console.log(10 % 2);

// //Comparison operator
// let a = "121ac";
let b = Number(a); //121ac can't be converted into Number
console.log(typeof b);

let v = 10;
let n = String(v);
console.log(typeof n)
let a = false;
console.log(Number(a))

console.log(Number(null))  //0
console.log(Number(undefined)) //NaN
console.log(typeof String(true)) //type is string ->null,undefined are both strings
console.log(Boolean(10))         //anything other than 0 will give true else false
console.log(Boolean(undefined)) 

//Computer Science Challenge
let a = 0.1;
let b = 0.2;
let c = a+b;
console.log(c==0.3)
console.log(null>=0)
console.log(null<=0)
console.log(null>0)
console.log(null<0)
console.log("Rohit">"Mohit")
console.log(10<true)
console.log(null>="")
console.log(NaN==NaN)