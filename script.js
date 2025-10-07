// document.addEventListener('DOMContentLoaded', (event) => {
//     let number = 0;
//     const numberDisplay = document.getElementById('number');
//     const plusButton = document.getElementById('plus');
//     const minusButton = document.getElementById('minus');

//     plusButton.addEventListener('click', () => {
//         number++;
//         numberDisplay.textContent = number;
//     });

//     minusButton.addEventListener('click', () => {
//         number--;
//         numberDisplay.textContent = number;
//     });
// });
// script.js

let time = 90 * 60; // 90 minutes in seconds
let timerInterval;
let isPaused = false;

const display = document.getElementById('display');
const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const resetButton = document.getElementById('reset');

function updateDisplay() {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    display.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function startTimer() {
    if (!isPaused) {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if (time > 0) {
                time--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                alert('Time is up!');
            }
        }, 1000);
    } else {
        isPaused = false;
    }
}

function pauseTimer() {
    clearInterval(timerInterval);
    isPaused = true;
}

function resetTimer() {
    clearInterval(timerInterval);
    time = 90 * 60;
    isPaused = false;
    updateDisplay();
}

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);

updateDisplay();
