// // zomato application

// const order_detail = {
//     orderId: 12312,
//     food:["Pizza","Biryani","Coke"],
//     cost: 620,
//     customer_name: "Mahwish",
//     customer_location: "Kolkata",
//     restaurant_location: "ByPass"

// }

// function placed_order(order_detail, callback){
//     // console.log(`${order_detail.cost} Payment is in progress`);

//     setTimeout(()=>{
//         console.log("Payment is received and order got placed");
//         order_detail.status = true;
//         callback(order_detail);
//     },3000);
// }

// function preparing_order(order_detail, callback){
//     console.log("Your food preparation has started");
//     setTimeout(()=>{
//         console.log("Your order is now being prepared");
//         callback();
//     },3000);
// }

// function pickup_order(callback){
//     console.log(`Delivery boy is on the way to pickup the order ${order_detail.restaurant_location}`);
//     setTimeout(()=>{
//         console.log("I have picked up the order");
//         order_detail.received = true;
//         callback(order_detail);
//     },3000);
// }

// function deliver_order(order_detail){
//     console.log(`I am on my way to deliver order ${order_detail.customer_location}`);
//     setTimeout(()=>{
//         console.log("Order delivered successfully");
//         order_detail.delivery = true;
//     },3000);
// }
// placed_order(preparing_order(pickup_order));   //creates error can't work
// preparing_order();
// placed_order(order_detail, (obj) =>{
//     preparing_order(obj, (obj1) =>{
//         pickup_order(obj1, (obj2) =>{
//             deliver_order(obj2);
//         });
//     });
// });

// basic explanation of callback hell(pyramid of doom)
function printName (name) {
    console.log(name);
}


const funA = (name,cb) => {
    cb(name)      // callback is nothing but a function call
}

funA("ejaj",printName);
    
// user login
// get details
// make payment 
// order purchased

const login = (username, password, cb) => {
    setTimeout(() => {
        console.log("User logged In !");
        cb();
    },2000)
}

const getDetails = (cb) => {
    setTimeout(() => {
        console.log("user details fetched success");
        cb();
    },500)
}

const makePayment = (cb) => {
   setTimeout(() => {
        console.log("payment completed!")
        cb();
   },2000)
}

const order = () => {
    setTimeout(() => {
        console.log("Order completed!");
    },1000)
}

//nested callbacks - callback hell or Pyramid of doom
login("ejaj","123",() => {
    getDetails(() => {
        makePayment(()=>{
            order();
        })
    })
})

// Solution 

// promises
// async/await
