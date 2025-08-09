import { questions as originalQuestions } from "../data/question.js";

let questions = [];
let index = 0;
let score = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function init() {
    questions = [...originalQuestions]; 
    shuffle(questions);                 
    index = 0;
    score = 0;
}

init(); 

export function current() {
    return questions[index];
}

export function submit(choiceIndex) {
    if (choiceIndex === +current().answer) {
        score++;
    }
    index++;
    return index < questions.length;
}

export function getScore() {
    return { score, total: questions.length };
}

export function reset() {
    init(); 
}
