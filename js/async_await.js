// // async await
// async function greet(){    // async returns a promise always
//     // return "Rohit";     //holds values wraps it around promises and returns it
//     //above return and below code are same
//     return new Promise((resolve,reject)=>{
//         // resolve("Rohit");
//         reject("Rohit");
//     })
// }
// const response = greet();
// console.log(response);
// response.then((data)=>{
//     console.log("Then:",data);
// })
// .catch((error)=>{
//     console.log("Error:",error);
// })

// // promise chaining concept
// fetch("https://api.github.com/users")
// .then((response)=>response.json())
// .then((data)=>console.log(data));

//js asynchronous task webapi ko dedeta h and waha se execute krke woh kaam krwata h
const res = await fetch("https://api.github.com/users");  // freezes until one line completes execution and then goes to another
const data = await res.json();
console.log(data);

//older format of js until 2022 after that await keywords can be used outside also but the program was freezing as saw above
async function github() {
    const res = await fetch("https://api.github.com/users"); //webapi ko command milta h har baar
    console.log(data);
}
github();