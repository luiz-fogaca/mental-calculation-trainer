const elementoProblema = document.getElementById("problem");
const elementoButtonSim = document.getElementById("btSim");
const elementoButtonNao = document.getElementById("btNao");

let operacoes = [];

elementoProblema.textContent = "Incluir adição?";

elementoButtonSim.addEventListener("click", () => {
    elementoProblema.textContent = "";
    operacoes.push('+');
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

problems.push(generateProblem('+', 1, 1));