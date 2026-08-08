const body = document.querySelector('body');
body.addEventListener('click',(e)=>{
    console.log(e.clientX, e.clientY);

const circleElement = document.createElement('div');
circleElement.classList.add('circle');
circleElement.textContent = "Hi"
const color = ['red','blue','orange','green','pink','purple'];
circleElement.style.backgroundColor = color[Math.floor(Math.random()*6)];
circleElement.style.top = `${e.clientY-25}px`;   /* to start the bubble exactly where the mouse pointer is clicked*/
circleElement.style.left = `${e.clientX-25}px`; 
body.append(circleElement);
console.log(body);  
setTimeout(()=>{    //runs once to remove bubbles from body(here) setInterval() runs multiple times
    circleElement.remove();
},5000);

})