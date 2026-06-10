let seconds = 0;
let timer = null;

function updateDisplay() {

    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    document.getElementById("display").innerText =
        String(hrs).padStart(2,'0') + ":" +
        String(mins).padStart(2,'0') + ":" +
        String(secs).padStart(2,'0');
}

function start() {

    if(timer !== null) return;

    timer = setInterval(() => {
        seconds++;
        updateDisplay();
    },1000);
}

function pause() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    pause();
    seconds = 0;
    updateDisplay();

    document.getElementById("laps").innerHTML = "";
}
function lap() {

    if(seconds === 0) return;

    let lapTime =
    document.getElementById("display").innerText;

    let li = document.createElement("li");

    li.innerText = lapTime;

    document.getElementById("laps").appendChild(li);
}