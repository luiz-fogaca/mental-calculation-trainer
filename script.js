const elementoProblema = document.getElementById("problem");
const elementoButtonAdd = document.getElementById("btAdicao");
const elementoButtonSubtract = document.getElementById("btSubtracao");
const elementoButtonMultiply = document.getElementById("btMultiplicacao");
const elementoButtonDivide = document.getElementById("btDivisao");
const elementoButtons = document.getElementById("buttons");
const elementoTextForm = document.getElementById("textform");

let operacao;
let step = 1;

function showTextField() {
    elementoButtons.hidden = true;
    elementoTextForm.hidden = false;
}

function handleChoice(chosen) {
    operacao = chosen;
    if (step === 1) {
        if (chosen === '+') {
            elementoProblema.textContent = "Incluir 'vai um'?";
            step = 2;
        }
        if (chosen === '/') {
            elementoProblema.textContent = "Incluir não exatas?";
            step = 3;
        }
    } else if (step === 2) {
        operacao.vaiUm = true;
    } else if (step === 3) {
        operacao.naoExata = true;
    }
    showTextField();
}

elementoButtonAdd.addEventListener("click", () => handleChoice('+'));
elementoButtonSubtract.addEventListener("click", () => handleChoice('-'));
elementoButtonMultiply.addEventListener("click", () => handleChoice('*'));
elementoButtonDivide.addEventListener("click", () => handleChoice('/'));

let problems = [];

function generateNumber(digits) {
    min = Math.pow(10, digits - 1);
    max = Math.pow(10, digits) - 1;

    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProblem(operation, digits1, digits2) {
    const a = generateNumber(digits1);
    const b = generateNumber(digits2);

    let answer;

    switch (operation) {
        case '+':
            answer = a + b;
            break;
        case '-':
            answer = a - b;
            break;
        case '*':
            answer = a * b;
            break;
        case '/':
            answer = a / b;
            break;
    }

    return {
        first: a,
        second: b,
        operation: operation,
        answer: answer,
        userAnswer: null,
        isCorrect: null
    };
}