let start = document.getElementById('start')
let stop = document.getElementById('stop')
let resume = document.getElementById('resume')
let restart = document.getElementById('restart')
let timerDisplay = document.querySelector('#timer h2')
let lap = document.getElementById('lap')
let lapContainer = document.getElementById('laps')

let seconds = 0;
let minutes = 0;
let hours = 0;
let time = null;
let lapCount = 0;

function updateTimer() {
    seconds++;

    if (seconds == 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes == 60) {
        minutes = 0;
        hours++;
    }

    let h, m, s;

    if (hours < 10) {
        h = "0" + hours;
    } else {
        h = hours;
    }

    if (minutes < 10) {
        m = "0" + minutes;
    } else {
        m = minutes;
    }

    if (seconds < 10) {
        s = "0" + seconds;
    } else {
        s = seconds;
    }

    timerDisplay.textContent = `${h} : ${m} : ${s}`
}

start.addEventListener('click', () => {
    if (time !== null) {
        return;
    } else {
        time = setInterval(updateTimer, 1000);
    }
})

stop.addEventListener('click', () => {
    clearInterval(time);
    time = null;
})

resume.addEventListener('click', () => {
    if (time !== null) {
        return
    } else {
        time = setInterval(updateTimer, 1000);
    }
})

restart.addEventListener('click', () => {
    clearInterval(time);
    time = null;
    seconds = 0;
    minutes = 0;
    hours = 0;
    timerDisplay.textContent = "00 : 00 : 00";
    lapContainer.querySelectorAll('.lap-item').forEach(item => item.remove());
    lapCount = 0;
})

lap.addEventListener("click", () => {
    if (time === null) {
        return;
    } else {
        lapCount++;
    }

    let lapTime = document.createElement("div");
    lapTime.classList.add("lap-item");
    lapTime.textContent = `Lap ${lapCount} → ${timerDisplay.textContent}`;

    lapContainer.appendChild(lapTime);
});

const toggleBtn = document.getElementById("themeToggle");
const container = document.getElementById("container");
const body = document.querySelector('body');

let isDark = false;

toggleBtn.addEventListener("click", () => {
    if (isDark === false) {
        container.classList.add("dark-mode");
        body.classList.add("dark-mode");
        toggleBtn.src = "Assets/moon.svg";
        isDark = true;
    } else {
        container.classList.remove("dark-mode");
        body.classList.remove("dark-mode");
        toggleBtn.src = "Assets/sun.svg";
        isDark = false;
    }
});
