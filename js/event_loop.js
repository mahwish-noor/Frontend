// JS is a single threaded synchronous binary language - only one task can execute at once and then only the next task can follow along
// single threaded: only one task can execute at once , synchronous: in the correct order
//whereas the asynchronous (multithreaded) behavior of js is achieved by web APIs

console.log("First");
let sum = 0;
for(let i=0;i<3000000000;i++)
    sum+=i;
console.log(sum);
console.log("Last");


console.log("Hello Ji");
setTimeout(() =>{
    console.log("Time Out Executed");
},5000);
console.log("I'm the end");


console.log("Hello Ji");
setTimeout(() =>{
    console.log("Time Out Executed 1");
},5000);
setTimeout(() =>{
    console.log("Time Out Executed 2");
},9000);            //executes due to Web API
console.log("I'm the end");


/*API - is nothing but function call
Web API: setTimeout/setInterval , DOM API , fetch , local storage , console.log , location 
Event loop: checks the callback queue & call stack whether it has any function to be executed or not like the above eg
So, function call goes from callback queue to call stack - immediately executes from call stack 
Also to note we have Mircotask Queues(higher priority queues) also along with Callback queues, where the functions such as fetch apis , callback functions are stored temporarily here 
whereas setTimeout(), setInterval(), EventListener() they all go to callback queue
*/

console.log("Start the operation");
fetch("https://api.github.com/users").then(()=>{
    console.log("Git Hub user info");
})
console.log("End of operation");


let arr = [100,20,90,70];
arr.push(10);
arr.map(x=> x*10);
function hello(){
    console.log("Hi ji");
}
