console.log("Hello World Starts");
const p1 = fetch("https://api.github.com/users");  // returns promise state

/*
For any asynchronous task, js doesn't wait for till the time an operation requires for execution. So 
what it does is, it gives the command to web APIs(promise) to complete the tasks and return the results after it's done

           request
 Client    ------> Server
 (pending) <------ (fulfill/reject)   Promise behaves also in this way
           response

 Promise is an object that has 3 states: pending,fulfilled and rejected
 */


const p2 = p1.then((response)=>{
    // console.log(response.json());
    return response.json();
})
console.log(p1)
console.log("Hello World Ends");
console.log(p2,"after statement below")
p2.then((res)=>{
    console.log(res)
})

//promises

/*asynchronous task ko handle krta h promises, promises are objects 
server responds with a response - be it no response or a response, it's always referred to as a fulfilled state.
Reason being server doesn't have any concept of promise, so it's my responsibility as a client how to handle that request, showing whether actually fetched the data or not
rejected only happens when communication with the server was not made due to any reason.(internet/server connection down) or say DNS couldn't convert url to IP address->couldn't resolve
*/

const promise = new Promise((resolve, reject) => {  // creating promise
    if(true){
        resolve("Task completed successfully!")
    }else {
        reject("Failed to execute the task!")
    }
})

const userLogin = (username, password) => {    //no callback as promise will solve that
    return new Promise((resolve, reject) => {
        if(username == "ejaj" && password == "12345"){
            resolve("User logged in successfully!")      // if promise fulfilled,'then' block executes
        }else {
            reject("Invalid credentials")
        }
    })
}

userLogin("ejaj","12345")
.then((message) => {         // returns a callback(promise) always
    console.log(message)
})
.catch((err) => {         // executes when credentials dont match
    console.log(err)
})

//promise chaining

fetch("https://api.github.com/users")
.then((response) => {

    return response.json(); // returns promise
})
.then((data)=> {     // this is used for the above then statement returning a promise,so we used 'then'
    console.log(data)
})
.catch((err) => {
    console.log(err)
})


fetch("https://api.github.com/users")
// fetch("https://abcxyz123456789.com")
.then((response)=>{
    console.log(response)
if(!response.ok){
        throw new Error("Data is not present in the server");
    }
    return response.json();           //json: Javascript object notation
})
.then((data)=>{
    // console.log(data);
    const parent = document.getElementById("first");  // works only in browser 
    for(let i=0; i<data.length; i++){
    const image = document.createElement('img');
    image.src = data[i].avatar_url;
    image.style.height = "40px";
    image.style.width = "40px";
    parent.append(image);
    }
})
.catch((err)=>{
    const parent = document.getElementById("first"); 
    parent.textContent = err.message;
})

const j1 = {
    name: "Rohit",
    age:30,
    address: "Dwarka",
}

//convert to json
const jsonFormat = JSON.stringify(j1);
console.log("Converted json object:",jsonFormat);

//actual json format - no comma in last line (must)
//string format below -
const jsonFormat2 = `{
    "name": "Rohit",
    "age": 30,
    "address":"Dwarka"  
}`;

// js object me convert
const jsObject = JSON.parse(jsonFormat2);
console.log("Converted js object:",jsObject);