const gifAnimation = document.getElementById("gifAnimation");
const loadingBar = document.getElementById("loadingBar");
const timerDisplay = document.getElementById("timerDisplay");
const percentageDisplay = document.getElementById("percentageDisplay");
const startBtn = document.getElementById("startBtn");
const hoursInput = document.getElementById("hoursInput");
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const allInputs = document.querySelectorAll(".numberInput");
let timerInterval;
let focusTime = 0;
let timeGoal = 0;
let timerOn = false;
const idleGif = "./assets/paused.png";
const sendingGif = "./assets/sending.gif";
const pauseIcon = `<svg xmlns="http://www.w3.org/2000/svg"style="width: 80px; height:80px;"viewBox="0 0 24 24"><title>pause</title><path d="M14,19H18V5H14M6,19H10V5H6V19Z" /></svg>`;
const playIcon = ` <svg style="width: 80px; height:80px; xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>file-send</title><path d="M14,2H6C4.89,2 4,2.89 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M12.54,19.37V17.37H8.54V15.38H12.54V13.38L15.54,16.38L12.54,19.37M13,9V3.5L18.5,9H13Z" /></svg>`;
//formating function for the inputs : double digit < 10;
allInputs.forEach((input) => {
  input.addEventListener("input", (eve) => {
    let currentValue = parseInt(eve.target.value);
    if (currentValue < 10) {
      eve.target.value = "0" + currentValue;
    } else {
      eve.target.value = currentValue;
    }
    if (currentValue == NaN) {
      eve.target.value = "0";
    }
  });
});

// limit seconds and minutes to under 60
// seconds event listener
secondsInput.addEventListener("input", (e) => {
  let seconds = e.target.value;
  let minutes = parseInt(minutesInput.value);
  if (seconds >= 60) {
    secondsInput.value = "00";
    minutes += 1;
    if (minutes < 10) {
      minutesInput.setAttribute("value", "0" + minutes);
    } else {
      minutesInput.setAttribute("value", minutes);
    }
  }
});
//minutes event listener
minutesInput.addEventListener("input", (ev) => {
  let minutes = ev.target.value;
  let hours = parseInt(hoursInput.value);
  if (minutes >= 60) {
    minutesInput.value = "00";
    hours += 1;
    if (hours < 10) {
      hoursInput.setAttribute("value", "0" + hours);
    } else {
      hoursInput.setAttribute("value", hours);
    }
  }
});

//set focus time
function setFocusTime(time) {
  timerOn = false;
  focusTime = time;
  timeGoal = time;
  timerDisplay.innerHTML = timeFormated(time);
  startBtn.innerHTML = playIcon;
  gifAnimation.src = idleGif;
}

//Format time seconds -> hh:mm:ss;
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

// Format time hh:mm:ss -> seconds ;
function reverseTimeFormated(hours, minutes, seconds) {
  let hrToSec = hours * 3600;
  let minToSec = minutes * 60;
  let totalSeconds = hrToSec + minToSec + seconds;
  return totalSeconds;
}

// Timer function : the actual counter

function timerfn() {
  timerInterval = setInterval(timer, 1000);
}

//helper func : get percentage

function perDiff(a, b) {
  diff = a - b;
  return Math.abs((diff / a) * 100);
}

function timer() {
  let currentPercentage = perDiff(timeGoal, focusTime);

  loadingBar.style.width = currentPercentage + "%";
  percentageDisplay.innerHTML = Math.round(currentPercentage) + "%";
  if (timerOn) {
    if (focusTime >= 1) {
      focusTime = focusTime - 1;
    } else {
      focusTime = 0;
      timerOn = false;
      startBtn.innerHTML = playIcon;
      gifAnimation.src = idleGif;
      clearInterval(timerInterval);
    }
  }
  timerDisplay.innerHTML = timeFormated(focusTime);
}

// start/pause timer
function timerStart() {
  timerOn = !timerOn;
  if (timerOn && focusTime > 0) {
    startBtn.innerHTML = pauseIcon;
    gifAnimation.src = sendingGif;
    timerfn();
  } else {
    gifAnimation.src = idleGif;
    startBtn.innerHTML = playIcon;
    clearInterval(timerInterval);
  }
}

function submitCustomTime() {
  let hours = parseInt(hoursInput.value);
  let minutes = parseInt(minutesInput.value);
  let seconds = parseInt(secondsInput.value);
  let customFocusTime = reverseTimeFormated(hours, minutes, seconds);
  setFocusTime(customFocusTime);
}

// display time on dom
timerDisplay.innerHTML = timeFormated(focusTime);
