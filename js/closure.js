//scope and closure, HOF-higher order function
//global scope - accessible to everyone           //let has global scope , var has both functional & global scope but not block scope
//functional scope - accessible to that function
//block scope- accessible only to that block(let and const)
// let a = 10;
// const b = 20;
// if(true){
//     console.log(b);
    
// }
// // console.log(e);
// let global = 100;   // global scope
// function greet(){
//     let c = 30;     // functional scope
//     var e = 50;
//     let global = 200;   // functional scope
//     console.log(c);
//     console.log(a);
//     console.log(global)
// }
// console.log("Outside clg:",global)
// greet();
// // console.log(e)

// //another example -
// function outer(){
//     let value=20;
//     function inner(){
//         console.log("Outer & Inner function:",value);
//     }
//     inner();
// }
// outer();


// function createCounter(){
//     function increment(){
//         console.log("I am incrementing function");
//     }
//     return increment;  // returning reference of increment function - [Function: increment]
//     // return increment();   // this returns undefined if function is called here instead of returning reference of thefunction
//     // increment();
// }

// const catchval = createCounter();
// console.log(catchval)
// catchval();  // calling the increment function through the reference stored in catchval - MINDBLOWING

// CLOSURE - a function along with its lexical environment (the variables that were in scope at the time of function creation) is called closure. It allows the inner function to access and manipulate the variables of the outer function even after the outer function has finished executing.
function createCounter(){
    let count = 0;
    function increment(){
        count++;
        return count;
    }
    return increment; //returning the reference - calling through counter() which is the variable storing the caller function value
    // 18:36 -> 21:30 -> 27:10 (JS is single threaded but it can handle asynchronous code through event loop and callback queue)
}
console.log("Second One:");
const counter = createCounter();
console.log(counter());
console.log(counter());
console.log(counter());


// Use Case of Closure Property
// let balance = 500;
// balance+="Rohit";
// console.log(balance)


// console.log(user.getBalance());
// console.log(user.deposit(100));          // this keyword refers to this line of function call
// console.log(user.getBalance());
// console.log(user.withdraw(200))
// console.log(user.getBalance());

function createBankAccount(initialBalance){
    // let balance = initialBalance;  //can't be accessed outside of this function
    const user = {
    balance: initialBalance,
    // return{   --> we can also return an object with these functions instead of creating a user object and returning it alike line 78
     deposit: function(amount){
        // console.log(this);
        if(typeof amount === "number" && amount>0 && this.balance>=amount){
        this.balance+=amount;
        return this.balance;
        }
    },
     withdraw: function(amount){
        // console.log(this);
        if(typeof amount === "number" && amount>0 && this.balance>=amount){
        this.balance-=amount;
        return this.balance;
        }
    },
    getBalance: function(){
        return this.balance;
    }
    };
return user;
}
// }

const customer = createBankAccount(500);
// console.log(customer)       // calls all the functions and properties of user object
console.log(customer.deposit(200));
console.log(customer.getBalance());
console.log(customer.withdraw(100));

// Higher Order Function
function double(){
   return function execute(){
        console.log("Hello");
    }
    // return execute;
}
// console.log(double());
const n = double();
n();

//another example of HOF
function func(value){
    return function func2(num){     // returns reference
        return num*value;
    }
}

const m = func(20);
console.log(m(5));

// OR (both are same)
const k = func(10)(5);
console.log(k);