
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
//Logical operator
console.log(true && true)
console.log(true && false)
console.log(false && false)
console.log(false && true)

console.log(true || true)
console.log(true || false)
console.log(false || false)
console.log(false || true)

let a = "Rohit";  // if any one is empty "" , that is only the output be it in variable 'a' or 'b'
let b = "Mohit";
let c = a && b;   /* this works as-> it first checks the first value,
                     if present it goes on checking the next value and that second value is the result in output*/
console.log(c);

let d = 20;   /* if first value is false, it returns that value itself . If 1st value is true ,
                  and 2nd is false, it will return 2nd value*/
let e = 0;
console.log(d && e);

// (OR) ||
//If first value is true, it will return the first value itself, if 1st value is false->it returns the second value
let vari = 20;
let vari2 = 10;
console.log(vari||vari2);


//Bitwize Operators -
/* Rule:
BITWIZE AND
1 & 1 = 1
1 & 0 = 0
0 & 1 = 0
0 & 0 = 0 */

console.log(5 & 3) // binary of 5: 0101 , binary of 3: 0011 = 0001 = 1

/* 
BITWIZE OR
Rule:
1 & 1 = 1
1 & 0 = 1
0 & 1 = 1
0 & 0 = 0
*/
console.log(5|3)  // binary of 5: 0101 , binary of 3: 0011 = 0111 = 7
console.log(8|2)  //binary of 8: 1000 , binary of 2: 0010 = 1010  = 10

