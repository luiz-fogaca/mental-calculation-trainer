const elementoProblema = document.getElementById("problem");

let problems = [];

function generateNumber(digits) {
    min = Math.pow(10, digits - 1);
    max = Math.pow(10, digits) - 1;

    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProblem(operation, digits1, digits2) {
    while (true) {
        const a = generateNumber(digits1);
        const b = generateNumber(digits2);

        if (!(operation === '-' && a > b) || !(operation === '/' && b != 0)) { } else { break };
    }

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

    return digits1 + " " + operation + " " + digits2 + " = " + answer;
}

elementoProblema.textContent(generateProblem('-', 2, 1));