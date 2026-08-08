let a = 10;
let b = 345.6821;
let c = b.toFixed(1);                       // numbers are primitive data which is immutable
console.log(c)                             // this rounds off the number 345.6821 to 345.7
console.log(typeof c)
// console.log(typeof b.toFixed(1))       // toFixed converts numbers into string

console.log(b.toPrecision(4))            // this function returns counting numbers before and after decimal as passed
                                        // as 345.6821 console.log(b.toPrecision(4)) gives 345.7(upto 4 decimal)
let ab = new Number(20);  
let cd=ab                              //primitive data copies exact data, non- primitive(objects say), references are copied
// let cd = new Number(20);           // type object O/P - false if checking ab==cd
console.log("Checking:",ab==cd)      // O/P - true (as primitive data are checked)
console.log(typeof ab)

let obj1 = {
    name:"Rohit"
}
let obj2 = {
    name:"Rohit"
}

// let obj2 = obj1;  this shows both objects as equal
console.log(obj1==obj2) //this way checking even with same data makes them unequal

console.log("Check for boolean 1",Boolean(0));

//The reason why the below two statements prints true is that it just checks the reference of the object location whether exisitng or not in the heap
console.log("Check for boolean 2",Boolean(new Number(10))); // O/P = true   console.log(Boolean({}));   
console.log("Check for boolean 3",Boolean({name:"Rohit"})); // O/P = false console.log(Boolean([])) this shows objects type for boolean, all are true


//Non primitive: reference bases pe compare
//Primitive: copy by value
let z = 10;
let y = z;
console.log(z==y)
console.log(Math.abs(-4));
console.log(Math.PI);
console.log(Math.LN10); //log10
console.log(Math.SQRT2);
console.log(Math.ceil(6.3));
console.log(Math.floor(2.3));
console.log(Math.log10(20));
console.log(Math.max(20,11,3421,12));
console.log(Math.random());   //[0,1): It will generate value b/w 0 and 1,where 0 inclusive and 1 exclusive

// Try a betting game to obtain random numbers between (0-9)
console.log(Math.floor(Math.random()*10));
// To generate values from 1-10 :
console.log(Math.floor(Math.random()*10)+1);
// Similarly ro generate values from 1-6 :
console.log("Values in the range 1-6:",Math.floor(Math.random()*6)+1);

// Hence to obtain this betting values, the simple formula is:-
// Math.floor(Math.random()*totalNumberOfOutcome)+shift
// Math.floor(Math.random()*(max-min+1))+min   [both are equivalent]

// Generate random numbers b/w 15-25 :- 
console.log(Math.floor(Math.random()*11)+15) // *11 as 15-25 are 11 numbers + 15 meaning start from 15 otherwise it starts from 0. SO it's 0+15=15

//OTP generation
console.log("OTP:", Math.floor(Math.random()*(9999-1000+1))+1000);