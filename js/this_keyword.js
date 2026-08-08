// // this,apply,call,bind
// //strict vs non strict mode
// 'use strict'
// var a = 10;
// b = 20;    // doesn't let a variable be used without declaration (var b = 20) due to ES6 JS
// var b = 20;      
// console.log(a,b);

// // function greet(name,name){       // old js parsed it into output without errors but gave wrong output
// //     console.log(name,name)
// // }

// function greet(name1,name2){
//     console.log(name1,name2)
// }
// greet("Rohit","Mohit");
// // console.log(window)             //window object is not a part of js,browser creates it for us - these are webapis

// console.log(global);              // global object in node.js, in js it's called window
// console.log("Print",globalThis);  // global object to both the environments - node.js and js on browser
// console.log(this);                // this keyword in global scope returns empty object in node.js env and points to global object in browser

// 'use strict'
//function
function greet(){
    console.log(`Hi ${this.name}`);
}
const user={
    name:"Rohit",
    age:30,
    greet:function(){
        console.log(`Hi ${this.name}`);
    }
}

const user2={
    name:"Mohit",
    age:10,
}
greet.call(user);
// user.greet.call(user);
// user2.greet = user.greet;
// user2.greet(); // checks and returns the value invoked by whoever called it, this == user


//NOTES -
/* taking a scenario where we have say 100 users, so in order to greet each of them we require 100 function calling
along with memory usage of 100*memory_capacity,and this code - user2.greet = user.greet; also needs to be written 100 times
Normal functions in non strict mode:this keyword points to the global object(HUGE BUG)
whereas in strict mode, it points to undefined */


//Solution -
// 'use strict'
// function greet2(){
//     console.log(this);
// }
// greet2();

function incrementAge(value,name){
    this.age+=value;
    this.name=name;
    console.log(this.age,this.name);
}
// incrementAge.call(user2,10,"Mohan");  // 1st parameter points to 'this' keyword, the next two points the function parameters

//apply keyword
// function incrementAge(value,name){
//     this.age+=value;
//     this.name=name;
//     console.log(this.age,this.name);
// }
// incrementAge.apply(user2,[10,"Mohan"]);  //wraps up into an array

//bind keyword: store the reference with incr to be used later
const incr = incrementAge.bind(user2,10,"ABC");
incr();
// console.log(incr);

//Classes
class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}
// new keyword always creates an empty object and this keyword always points to that empty object - {}
const p1 = new Person("Feriha",20);
console.log(p1);

// arrow function: this keyword doesn't exist in arrow functions. It takes it from lexical env scope - it keeps moving upward or outer scopes to find out the value of this
// 'use strict'
const func = ()=>{
    console.log("O/P",this);
}
func(); // this keyword in arrow functions point to empty objects {}

const chk = {
    name:"Mahwish",
    greet: function(){
        console.log(this);
        const that = this;  // OLD METHOD : as the below this keyword couldn't point to chk.name="Mahwish" instead it pointed to the global object
                            // we made use of storing the current object's reference in that variable and then pass it below to refer to the current object chk.name
        function meet(){
            // console.log(this);
            console.log(that);
        }
        meet();
    }
}
chk.greet(); //this in strict: undefined , in non strict: global object

const stopWatch = {
    second: 0,
    start: function(){
        // const that = this;    //old approach
        // setInterval(function(){
        //     // console.log(this);
        //     // this.second++;
        //     that.second++;
        //     // console.log(this.second);
        //     console.log(that.second);
        // },1000);
        setInterval(()=>{
            this.second++;
            console.log(this.second);
        },1000);
    }
};
// stopWatch.start();

const usr = {
    name:"Noor",
    greet:()=> { // callback function bahar scope me jakr dekhega aur global scope se jakr empty object pointing this keyword ko layega
        console.log(this);
    }
}
usr.greet();
// 'use strict'
console.log("test",this);

const btn = document.getElementById("first");
btn.addEventListener('click',()=>{  //arrow function outer scope me dekhta h and windows object ko return krta h browsers me
    console.log(this);
})
btn.addEventListener('click',function(){  //normal function khud wale scope ke attribute ko point krta h browsers me, in this case button attribute in html file  
    console.log(this);
})

// RECAP
/*
This keyword : Global Scope in Node Js points to the empty object{}
Windows(Browser console): windows object
function: this keyword, if someone invoke the method, it will point to that function
normal function: when no one is invoking it- (non strict mode)
Node Js: global object, browser: window object
in 'use strict' mode: undefined for both node and browser console
Arrow function: it takes 'this' keyword from it's lexical env scope(dusre logo se mangta hai)
*/