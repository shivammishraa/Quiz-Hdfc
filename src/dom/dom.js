import { current, getScore, reset, submit } from "../state/quiz.js";

let quizCard = document.createElement('div');
quizCard.id = 'quiz-card';
document.body.append(quizCard);

// High score box
let highScoreBox = document.createElement('div');
highScoreBox.id = 'high-score';
document.body.append(highScoreBox);

// Timer reference
let timerInterval;

function updateHighScoreDisplay() {
    let highScore = localStorage.getItem('highScore');
    if (!highScore) {
        highScore = 0;
        localStorage.setItem('highScore', '0');
    }
    highScoreBox.textContent = ` High Score: ${highScore}`;
}

export function showQuestion() {
    clearInterval(timerInterval);
    updateHighScoreDisplay();

    let q = current();
    quizCard.innerHTML = `
        <h2>${q.text}</h2>
        <div id="choices"></div>
        <p id="progress"></p>
        <div id="timer">Time left: <span id="time">15</span>s</div>
    `;

    let timeLeft = 15;
    const timeDisplay = quizCard.querySelector('#time');

    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            let more = submit(-1);
            getProgress();
            more ? showQuestion() : showResult();
        }
    }, 1000);

    let choiceBox = quizCard.querySelector('#choices');
    q.choices.forEach((el, i) => {
        let button = document.createElement('button');
        button.innerText = el;
        button.onclick = () => {
            clearInterval(timerInterval);
            let more = submit(i);
            getProgress();
            more ? showQuestion() : showResult();
        };
        choiceBox.append(button);
    });

    getProgress();
}

export function getProgress() {
    const { score, total } = getScore();
    quizCard.querySelector('#progress').textContent = `Score: ${score}/${total}`;
}

export function showResult() {
    clearInterval(timerInterval);

    const { score, total } = getScore();
    let highScore = parseInt(localStorage.getItem('highScore') || '0');

    // Update high score if beaten
    if (score > highScore) {
        localStorage.setItem('highScore', score.toString());
        highScoreBox.textContent = ` High Score: ${score}`;
    }

    quizCard.innerHTML = `
        <h2>Quiz is Finished</h2>
        <p>Your Score: ${score}/${total}</p>
        <button id="retry">Try Again</button>
    `;

    quizCard.querySelector('#retry').onclick = () => {
        reset();
        showQuestion();
    };
}
