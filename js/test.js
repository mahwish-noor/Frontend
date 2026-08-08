// // // practicing - callback hell
// function printName (name) {
//     console.log(name);
// }

// const funA = (name,cb) => {
//     cb(name)      // callback is nothing but a function call
// }

// funA("mahwish",printName);

// // user login
// // get details
// // make payment 
// // order purchased

// const login = (username,password,callback)=>{
//     setTimeout(()=>{
//         console.log("User logged in.");
//         callback();
//     },4000);
// }
// const getDetails = (callback)=>{
//     setTimeout(()=>{
//         console.log("User details fetched successfully.");
//         callback();
//     },500);
// }
// const makePayment = (callback)=>{
//     setTimeout(()=>{
//         console.log("Payment made successful.");
//         callback();
//     },2000);
// }
// const purchaseOrder = (callback)=>{
//     setTimeout(()=>{
//         console.log("Order purchased successfully.");
//     },1000);
// }

// /*This disrupts code readability and becomes a difficult job when we need to call say 100-500 functions */
// login("mahwish","123",()=>{
//     getDetails(()=>{
//         makePayment(()=>{
//             purchaseOrder();
//         })
//     })

// })

// //Solutions to overcome callback hell is promises and asnyc/await

// // Promise

// const promises = new Promise((resolve,reject)=>{
//     if(true){
//         resolve("Task completed successfully.");
//     }
//     else{
//         reject("Task execution failed");
//     }
// })

// const userLogin = (username,password) =>{
//     return new Promise((resolve,reject)=>{
//         if(username=="mahwish" && password=="12345"){
//             resolve("User login successful");
//         }
//         else{
//             reject("Invalid Credentials");
//         }
//     })
// }

// userLogin("mahwish","12345")
// .then((message)=>{
//     console.log(message);
// })
// .catch((error)=>{
//     console.log(error);
// })


// promise chaining

function printName(name) {
    console.log(name);
}

const funA = (name, cb) => {
    cb(name);
}

funA("ejaj", printName);


// -------------------------------
// Promise Version
// -------------------------------

// User Login
const login = (username, password) => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            console.log("User logged In !");
            resolve();
        }, 1000);

    });
};


// Get User Details
const getDetails = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            console.log("User details fetched successfully!");
            resolve();
        }, 500);

    });
};


// Make Payment
const makePayment = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            console.log("Payment completed!");
            resolve();
        }, 1500);

    });
};


// Order Purchased
const order = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            console.log("Order completed!");
            resolve();
        }, 200);

    });
};


// Promise Chaining
login("ejaj", "123")
    .then(() => {
        return getDetails();
    })
    .then(() => {
        return makePayment();
    })
    .then(() => {
        return order();
    })
    .then(() => {
        console.log("All Tasks Completed Successfully!");
    })
    .catch((error) => {
        console.log("Error:", error);
    });