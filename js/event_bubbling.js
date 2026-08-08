const grandparent = document.getElementById("grandparent");
grandparent.addEventListener('click',(e)=>{  //here e is the event listener object
    // console.log(e);
    console.log(e.target);
    // console.log("Grandparent is clicked");
},true)  // true is for reverse bubbling - checks whether capture phase is on or off

// 3 phases - capture phase, target phase and bubbling phase
const parent = document.getElementById("parent");
parent.addEventListener('click',(e)=>{
    // console.log(e);
    console.log(e.target);
    // console.log("Parent is clicked");
})  
const child = document.getElementById("child");
child.addEventListener('click',(e)=>{
    // console.log(e);
    console.log(e.target);
    // console.log("Child is clicked");
    e.stopPropagation();  //this stops event bubbling
})  


