const playButton = document.querySelector('.play');
const lapButton = document.querySelector('.lap');
const resetButton = document.querySelector('.reset');
const second = document.querySelector('.sec');
const centiSecond = document.querySelector('.msec')
const minute = document.querySelector('.min')
const laps = document.querySelector('.laps');
const clearButton = document.querySelector('.lap-clear-button');

let isPlay = false
let sec;
let min
let secCounter = 0;
let centiSec;
let centiCounter = 0;
let minCounter = 0;
let isReset = false;
let lapItem = 0;


const toggleButton = () => {
    lapButton.classList.remove('hidden');
    resetButton.classList.remove('hidden');
}

const play = () => {
    if (!isPlay && !isReset) {
        playButton.innerHTML = 'Pause';
        min = setInterval(() => {
            minute.innerHTML = `${++minCounter} :;`
        }, 60*1000)
        sec = setInterval(() => {
            if (secCounter === 60) {
                secCounter = 0;
            }
            second.innerHTML = `&nbsp; ${++secCounter} :`;
        }, 1000);
        centiSec = setInterval(() => {
            if (centiCounter === 100){
                centiCounter = 0
            }
            centiSecond.innerHTML = `&nbsp; ${++centiCounter} `;
        }, 10);
        
        isPlay = true;
        isReset = true;
    } else {
        playButton.innerHTML = "Play";
        clearInterval(min)
        clearInterval(sec);
        clearInterval(centiSec);        
        isPlay = false;
        isReset = false;
    }
    toggleButton()
}



const reset = () => {
    isReset = true;
    play();
    lapButton.classList.add('hidden');
    resetButton.classList.add('hidden')
    minute.innerHTML = "0 :"
    second.innerHTML = '0 :'
    centiSecond.innerHTML = '0';
}


const lap = () => {
    const li = document.createElement('li');
    const number = document.createElement('span');
    const timeStamp = document.createElement('span');

    li.setAttribute('class', 'lap-item')
    number.setAttribute('class', 'number');
    timeStamp.setAttribute('class', 'timestamp');

    number.innerText = `${++lapItem}`;
    timeStamp.innerHTML = `${minCounter} : ${secCounter} : ${centiCounter}`;

    li.append(number, timeStamp);
    laps.append(li)

    clearButton.classList.remove('hidden');
}

const clearAll = () => {
    laps.innerHTML = '';
    laps.append(clearButton);
    clearButton.classList.add('hidden');
}


playButton.addEventListener('click',play);
resetButton.addEventListener('click',reset);
lapButton.addEventListener('click', lap);
clearButton.addEventListener('click', clearAll);