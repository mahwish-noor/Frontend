/* JS is a dynamically typed programming language - variables values are judged at runtime
 console.log("Hello World");
 name="Tony Stark";
 console.log(name)
 age=23;
 console.log(age);
 price=99.56;
 console.log(price);
 x=null;
 console.log(x);
 y=undefined;
 console.log(y);
 isFollow=true;
 console.log(isFollow); 
 The above shown way is a bad way of declaring variables in JS. Correct ways are listed below - */

// We have 3 types of variables in JS - let,var and const

/* var: Variables can be re-declared & updated. A global scope variable  [too traditional] not used nymr
   let: Variable cannot be re-declared but can be updated. A block scope variable
   const: Variable cannot be re-declared or updated. A block scope variable.*/
let name="Tony Stark";
let age=24;
let totalPrice=1000;
console.log(name);
console.log(age,totalPrice);
age=30;
age=32;
console.log("Message:",age);
const Age=23;
// Age=89  first.js:30 Uncaught TypeError: Assignment to constant variable. cannot declare/reinitialize constants
console.log(Age);
const PI=3.14;
console.log(PI);
let a;
a=10;
console.log(a);
// const b; Uncaught SyntaxError: Missing initializer in const declaration
// console.log(b)

{
    let a = 10;
    console.log("A is:",a)
     a = 4; // let variables can't be redeclared but reinitialized
    console.log("A is:",a)
}
{
    let a = 2;
    console.log("Another block:",a);
}
let chk = 12;
let price = "100.52";
let vari=false
console.log(vari);
// typeof(vari); prints values only in browser
 let n=null;  //null types are non-primitve(objects)
 console.log(n);
 let m = BigInt("123"); 
 console.log(m);  //123n
 let ab = Symbol("Hello!");
 const student = {
    fullName: "Rahul Kumar",
    age:20,
    cgpa:8.5,
    isPass:true,
 };
 //Now the key value pairs can be accessed in two ways - either by student["fullName"] or student.fullName
student["age"] = student["age"] + 1;
console.log("Age of the student is :",student["age"]);
