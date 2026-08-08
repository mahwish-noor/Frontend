// const userLogin = (username, password) => {    //no callback as promise will solve that
//     return new Promise((resolve, reject) => {
//         if(username == "ejaj" && password == "12345"){
//             resolve("User logged in successfully!")      // if promise fulfilled,'then' block executes
//         }else {
//             reject("Invalid credentials")
//         }
//     })
// }

// userLogin("ejaj","12345")
// .then((message) => {         // returns a callback(promise) always
//     // console.log(message)
//     return message; 
// })
// .then((message) => {         // returns a callback(promise) always
//     console.log(message)
// })
// .then((message) => {         // returns a callback(promise) always -returns undefined as the above then function doesn't return anything
//     console.log(message)
// })
// .catch((err) => {         // executes when credentials dont match
//     console.log(err)
// })


const p1 = new Promise((resolve,reject)=>{
    resolve("Hello");
    reject("Hello");             // in order to execute reject, catch block is mandatory
})
p1.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);
})