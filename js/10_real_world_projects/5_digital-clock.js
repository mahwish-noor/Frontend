const div = document.querySelector('div');
setInterval(()=>{  // setInterval is a callback function which will keep executing the function in every 1 sec = 1000ms
    let time = new Date();
    // console.log(time.toLocaleString());
    // console.log(time.toLocaleTimeString());
    div.textContent = time.toLocaleTimeString();
},1000)
