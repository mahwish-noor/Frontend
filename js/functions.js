//functions in JS
function greeting(){
    console.log("Hello Coder Army.Strike is coming on 18th October");
}

//WAY 1 - This approach can have print statement before function declaration
console.log(addNumber(3,4));
function addNumber(num1,num2){
    return num1+num2;
}
function add(num1,num2,num3=0,num4=0){   // adding zeros to the parametric function if value not given during function call
    const sum = num1+num2+num3+num4;
    console.log(sum);
}

greeting();
add(10,20);
add(10,20+30+40);

console.log(greeting()); // prints the console log O/P, then undefined is for not having any return statement

//WAY 2 - This approach can't have print statement before function declaration - 
// console.log(addNumber(2,3))          //ERROR - Cannot access 'addNumber' before initialization
const addNum = function(num1,num2){
    return num1+num2;
}
console.log(addNum(3,4)); //here the function is called by the variable name where the function is defined

//WAY 3 - Arrow function
const adding = ()=>{
    console.log("Hello JS");
}
adding();

//WAY 4
const add_nos = (num1,num2)=>num1+num2;
console.log(add_nos("This:",2,5))

let arr = [10,11,19,7,50];
arr.sort((a,b)=>a-b);  //callback function used
console.log(arr);

const squareNumber = num => num*num;      //    single values 

const details = ()=> {
    let user = {
        name:"John",
        age:30,
    }
    return user;
    // OR
    return{
        name:"John",
        age:30,
    }
}
console.log(details());

// another way to write the above function
const details1 = () => ({name:"Smith",age:20}); //() is used to return the object directly without using return statement
console.log(details1());

//one more method : IIFE - Imediately Invoke Function Expression(Used for creating private variables)
(function(){
    console.log("This is an IIFE function");
})();

//another way to write IIFE 
(() => {
    console.log("This is an IIFE function using arrow function");
})(); //the 1st() is wrapping the function and the 2nd one is for invoking the function immediately

//Callback function - A function passed as an argument to another function and is executed after some operation is completed
function greet(){
    console.log("Hello World");
}
function meet(){
    console.log("Nice to meet you");
}
greet(meet()); // Here meet() executes first, then greet() executes. This is not a callback.

// For a true callback, pass the function reference without invoking it.
function greet1(callback){
    console.log("Hello I'm greet1 function");
    callback(); // callback is executed inside greet1
}

console.log("This is callback function:-");
greet1(meet); // passing the function reference as callback

// The following are not callback patterns for meet():
meet(greet);   // meet ignores the argument because it does not invoke it
meet(greet1);  // same: meet only prints its own message

function zomatoOrderPlaced(){
    console.log("We have started preparing your food");
}
function payment(amount){
    console.log(`Payment of amount $ ${amount} has been initiated`);
    console.log("Payment is received");
    zomatoOrderPlaced();
}
payment(500);