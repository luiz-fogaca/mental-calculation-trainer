const elementoProblema = document.getElementById("problem");
const elementoButtonSim = document.getElementById("btSim");
const elementoButtonNao = document.getElementById("btNao");
const elementoButtons = document.getElementById("buttons");
const elementoTextForm = document.getElementById("textform");

let operacoes = [];
let buttonPressed = false;

elementoProblema.textContent = "Incluir adição?";

function showTextField(){
    elementoButtons.hidden = true;
    elementoTextForm.hidden = false;
}

elementoButtonSim.addEventListener("click", () => {
    buttonPressed = true;
    elementoProblema.textContent = "";
    operacoes.push('+');
    showTextField();
});
elementoButtonNao.addEventListener("click", () => {
    buttonPressed = true;
    elementoProblema.textContent = "";
    operacoes.push('-');
    showTextField();
});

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