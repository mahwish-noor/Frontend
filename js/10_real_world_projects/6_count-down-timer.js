setInterval(()=>{
const result = document.getElementById("result");
const current_time = Date.now();  // always returns time in ms from 1st jan 1970
// console.log(current_time);   // returns time in milliseconds

const olympic_time = new Date(2028,6,14).getTime(); //14th July 2028 olympic
// console.log("Chk",olympic_time);
let timer = olympic_time - current_time;

//msec->sec->min->hr->day
const day = Math.floor((timer)/(1000*60*60*24));
timer%=1000*60*60*24;
const hour = Math.floor((timer)/(1000*60*60));
timer%=1000*60*60;
const minute = Math.floor((timer)/(1000*60));
timer%=1000*60;
const second = Math.floor((timer)/(1000));
timer%=1000;

result.textContent = `${day} Days  ${hour} Hours  ${minute} Minutes ${second} Seconds`; 
},1000);
