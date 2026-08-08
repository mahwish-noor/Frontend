// async await
async function greet(){    // async returns a promise always
    // return "Rohit";     //holds values wraps it around promises and returns it

    //above return and below code are same
    return new Promise((resolve,reject)=>{
        resolve("Rohit");
        // reject("Rohit");
    })
}
const response = greet();
console.log(response);
response.then((data)=>{
    console.log("Then:",data);
})
.catch((error)=>{
    console.log("Error:",error);
})

// promise chaining concept
fetch("https://api.github.com/users")
.then((response)=>response.json())
.then((data)=>console.log(data));

//js asynchronous task webapi ko dedeta h and waha se execute krke woh kaam krwata h
// const res = await fetch("https://api.github.com/users");  // freezes until one line completes execution and then goes to another
// const data = await res.json();
// console.log(data);

//older format of js until 2022 after that await keywords can be used outside also but the program was freezing as saw above
async function github() {

    try{
    const res = await fetch("https://api.github.com/users");     //webapi ko command milta h har baar
    if(!res.ok){
        throw new Error("Data is not present");
    }
    const data = await res.json();

    const parent = document.getElementById("first");

    for(let user of data){
       const element =  document.createElement("div");
       element.classList.add("user");
       const image = document.createElement('img');
       image.src = user.avatar_url;
       image.classList.add("img");

       const userName = document.createElement('h2');
       userName.textContent = user.login;

       const anchor = document.createElement('a');
       anchor.href = user.html_url;
       anchor.textContent = "Visit Profile";

       element.append(image,userName,anchor); 
        parent .append(element);
    }
}
catch(error){
    console.log("Error");
}
}
github();

// resolving zomato application promises with async await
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

async function ordering(){
    try{
    const response1 = await placed_order(order_detail);
    const response2 = await preparing_order(response1);
    const response3 = await pickup_order(response2);
    const response4 = await deliver_order(response3);

    console.log(response4);
    }
    catch(error){
        console.log("Error:",error);
    }

}
ordering();

//hypothetical situation
async function userDetail(params){
    //each statement below is independent(follows sequential execution) of each other yet depedent for one to complete and then it gives control to the next function
    // const comment = await fetch("userComment"); 
    // const photos = await fetch("userPhoto");
    // const chat = await fetch("userChat"); 

    //request asynchronous task in parallel
    const[comment,photos,chat]  = await Promise.all([fetch("userComment"), fetch("userPhoto"), fetch("userChat")]);

}
console.log(window);
console.log("Print",globalThis); 
'use strict'
function greet2(){
    console.log("Test this",this);
}
greet2();
// console.log("This keyword:",this);
const func = ()=>{
    console.log(this);
}
console.log("Arrow function output")
func();