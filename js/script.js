//We have loops - for,while and do while. But other than these we also have for-in and for-of loop used in special cases
//for-of : it helps us to iterate over strings and arrays
// for(let val of strVal){
//     //doing something
// } 

// let str="Apna College";
//     // for(let i of str){
//     //     console.log("i=",i);
//     // }
// let size=0;
// for(let i of str){ //we use for-of loops for strings and arrays
//     console.log("i=",i);
//     size++;
// }
// console.log("string size =",size);

//for-in loops are used to iterate objects , we get hold of object keys in the iterator
// for(let key in objVar){
//     //do somework
// }

// let student = {
//     name: "Rahul Kumar",
//     age: 20,
//     cgpa: 7.5,
//     isPass:true,
// };

// for(let i in student){
//     console.log("Key =",i, "Value =",student[i]);
// }

/* Q) Create a game where you start with any random game number. 
Ask the user to keep guessing the game number until the user enters the correct value.*/
// let gameNumber=24;
// let userNum=prompt("Enter a game number:");
// while(gameNumber!=userNum)
// {
//     userNum=prompt("You entered a wrong number.Guess again");

// }
// console.log("Congratulations,you have guessed the correct number");


//Strings in JS
let str2="JavaScript";
console.log(str2.length);
console.log(str2[0]);

/* Template Literals in JS - A way to have embedded expressions in strings - `this is a template literal`
String interpolation : to create strings by doing substitution of placeholders 
`string text ${expression} string text`
*/
let obj={
    item:"pen",
    price:10,
};
console.log("The cost of",obj.item," id ",obj.price)

