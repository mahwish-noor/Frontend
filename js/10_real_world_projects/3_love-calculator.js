const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const boy = document.getElementById('Boy');
    const girl = document.getElementById('Girl');

    const l1 = Boy.value.length;
    const l2 = Girl.value.length;

    const result = Math.pow(l1+l2,3)%101;  //%101 is for chars ranging from 0-100 is 101 in total

    document.querySelector('h2').textContent = `Result: ${result}%`;
    form.reset();

})