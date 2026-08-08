const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{

e.preventDefault();
const inc = document.querySelector("#income");
const amount = parseInt(inc.value);

const result = document.querySelector('h2');

let totalTax = 0;
if(amount<=1200000)
    totalTax = 0;
else if(amount<=1600000)
    totalTax = (amount - 1200000) * 0.15;
else if(amount<=2000000)
    totalTax = 60000 + (amount - 1600000) * 0.20;   // 4*15 = 60k : tax paid upto 4 lacs
else if(amount<=2400000)
    totalTax = 60000 + (amount - 2000000) * 0.25 + 80000;  // 4*20k = 80k 
else
    totalTax = 60000 + (amount - 2400000) * 0.3 + 80000 + 100000; // say inc is 2200000, to pay = 2 lac ka 25% (as per tax slab) 16-20 lac me 4 lac pr tax dena hoga 20% = 80k and 12-16 lac me 15% is 60k, 4 lac ka 25% = 1lac
result.textContent = `Total Tax Payable:${totalTax}`;
form.reset();
})