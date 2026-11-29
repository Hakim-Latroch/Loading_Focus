const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startBtn");

let focusTime = 1500;
let timerOn = false;

//set focus time

function setFocusTime(time) {
  timerOn = false;
  focusTime = time;
  timerDisplay.innerHTML = timeFormated(time);
  startBtn.innerHTML = "START TIMER";
}

//Format time hh:mm:ss;
function timeFormated(time) {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time - hours * 3600) / 60);
  let seconds = time - hours * 3600 - minutes * 60;
  if (hours < 10) {
    hours = "0" + hours;
  }
  if (minutes < 10) {
    minutes = "0" + minutes;
  }
  if (seconds < 10) {
    seconds = "0" + seconds;
  }
  return hours + ":" + minutes + ":" + seconds;
}

// Timer function : the actual counter
setInterval(timer, 1000);
function timer() {
  if (timerOn) {
    if (focusTime > 1) {
      focusTime = focusTime - 1;
    } else {
      focusTime = 0;
    }
  }
  timerDisplay.innerHTML = timeFormated(focusTime);
}

// start/pause timer
function timerStart() {
  timerOn = !timerOn;
  if (timerOn) {
    startBtn.innerHTML = "PAUSE TIMER";
  } else {
    startBtn.innerHTML = "START TIMER";
  }
  timer();
}

// display time on dom
timerDisplay.innerHTML = timeFormated(focusTime);
