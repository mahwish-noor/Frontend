// Events are classified into 3 types - 
// Event: Mouse move, click , double click 
// Event Listener: Listening the event(click)
// Event Action: Strike is Coming

// function handleClick(){
//     const element = document.getElementById("first");
// text changes upon eventlistener being clicked
//     element.textContent = "Strike is Coming";
// }



const element = document.getElementById("first");
// element.onclick = function handleClick(){
//     element.textContent = "Strike is Coming";
//     element.style.backgroundColor = "brown";
// }

// both works same ⬆️⬇️
// element.addEventListener('dblclick',()=>{  //events - click,dblclick
//     element.textContent = "Strike is Coming";
// })
element.addEventListener('mouseenter',()=>{  //events - click, dblclick, mousedown, mouseup, mousemove, mouseleave, mouseenter, keydown, keyup, 
    element.textContent = "Strike is Coming";
})

// element.addEventListener('click',()=>{
//    element.style.backgroundColor = "brown";
// })

// Example of callback function-when we pass the reference of one function inside another
// const ele = document.getElementById("child1");
// ele.addEventListener('click',()=>{
//     ele.textContent = "I am clicked";
// })
let a = {
    greet:function(value){
        console.log("Hello",value);
    }
}
a.greet(10);
a.greet(20);

const parent = document.getElementById("parent");
// parent.addEventListener('click',(e)=>{
//     console.log(e.target); //which element is clicked is known by the parent
//     e.target.textContent = "I am clicked";
// })
// console.log(parent.children);

// for(let child of parent.children){
//     child.addEventListener('click',()=>{
//         child.textContent = "I am clicked";
//     })
// }

// now to stop the events from triggering-
function handleClick(e){
    e.target.textContent = "I am clicked";
    parent.removeEventListener('click',handleClick);
}
parent.addEventListener('click',handleClick)
// parent.removeEventListener('click',handleClick);