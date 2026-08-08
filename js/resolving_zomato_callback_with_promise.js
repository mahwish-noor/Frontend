const order_detail = {
    orderId: 12312,
    food:["Pizza","Biryani","Coke"],
    cost: 620,
    customer_name: "Mahwish",
    customer_location: "Kolkata",
    restaurant_location: "ByPass"

}

function placed_order(order_detail){
    console.log(`${order_detail.cost} Payment is in progress`);
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if(Math.random()>0.1){     //simulation(assumption) 0.9 for error show testing
        console.log("Payment is received and order got placed");
        order_detail.status = true;
        resolve(order_detail);
        }
        else{
            reject("Payment is failed");
        }
    },3000);    
    })

  
}

function preparing_order(order_detail){
    console.log("Your food preparation has started");
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if(Math.random()>0.05){
        console.log("Your order is now being prepared");
        resolve(order_detail);
        }
        else{
            reject("Food item not present");
        }
    },3000);  
    })
    
}

function pickup_order(){
    console.log(`Delivery boy is on the way to pickup the order ${order_detail.restaurant_location}`);
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if(Math.random()>0.05){
        console.log("I have picked up the order");
        order_detail.received = true;
        resolve(order_detail);
        }
        else{
            reject("Unable to reach the restaurant");
        }
    },3000);
    })
    
}

function deliver_order(order_detail){
    console.log(`I am on my way to deliver order ${order_detail.customer_location}`);
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if(Math.random()>0.05){
        console.log("Order delivered successfully");
        order_detail.delivery = true;
        resolve(order_detail);
        }
        else{
            reject("Order couldn't be delivered");
        }
    },3000);
    })
    
}

// placed_order(order_detail)
// .then((order_detail)=>{
//     preparing_order(order_detail)
// })
// .then((order_detail)=>{
//     pickup_order(order_detail)
// })
// .then((order_detail)=>{
//     deliver_order(order_detail)
// })
// .then((order_detail)=>{
//     console.log(order_detail);
// })
// .catch((error)=>{
//     console.log("Error:",error.message);
// })

//Promise solves the problem of inversion of control- program control is given on another API

placed_order(order_detail)
.then((order_detail)=>preparing_order(order_detail))
.then((order_detail)=>pickup_order(order_detail))
.then((order_detail)=>deliver_order(order_detail))
.catch((error)=>{
    console.log("Error:",error);
})
.finally(()=>{
    console.log("I'm doing cleanup");
})



/*
can i say and think it in this way that ,callback hell having setTimeout values say 5 sec for login,
 2 sec for payment , 4 sec for payment in progress and 1 sec for logout so it created an anamoly that 
 user payment was made even without login and it would log out without payment in progress. so to solve
  this problem we made use of promise that through promise chaining, we make use of user login which 
  will execute ,return another promise for payment, then payment in progress and then logout. without 
  one then returning a promise state, it wont execute further and helps solve the asynchronous behaviour
   of js and creates a proper business logic flow for real time projects. is it exactly correct? for 
   understanding promise chaining and it's comparison with callback hell


Q1.Ask the analogy written above
Q2.Why code executed below and threw error in above code?
Q3.promise when passes functions in callbacks , how does it execute?
Q4.promise2.js file output pattern explanation
Q5.resolving_callback_with_promise (explain lines 76 to 79) and 59-74 */