let input = document.getElementById("secondsInput");

let display = document.getElementById("display");

let startBtn = document.getElementById("start");

let resetBtn = document.getElementById("reset");

let timer = null;

let timeLeft = 0;

startBtn.addEventListener("click", function(){

    if(timer !== null){
        clearInterval(timer);
    }

    timeLeft = Number(input.value);

    display.textContent = timeLeft;

    timer = setInterval(function(){

        timeLeft--;

        display.textContent = timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            display.textContent = "Time's Up!";

        }

    },1000);

});

resetBtn.addEventListener("click", function(){

    clearInterval(timer);

    input.value = "";

    display.textContent = "00";

});