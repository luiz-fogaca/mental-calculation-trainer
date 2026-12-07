const elementoProblema = document.getElementById("problem");
const elementoButtonAdd = document.getElementById("btAdicao");
const elementoButtonSubtract = document.getElementById("btSubtracao");
const elementoButtonMultiply = document.getElementById("btMultiplicacao");
const elementoButtonDivide = document.getElementById("btDivisao");
const elementoButtons = document.getElementById("buttons");
const elementoTextForm = document.getElementById("textform");
const elementoBinario = document.getElementById("escolhabinaria");
const elementoButtonSim = document.getElementById("btSim");
const elementoButtonNao = document.getElementById("btNao");
const elementoText = document.getElementById("text");

let operacao = {
    operation: null,
    vaiUm: false,
    naoExata: false
};
let step = 1;
let digits1;
let digits2;

function showTextField() {
    elementoButtons.hidden = true;
    elementoBinario.hidden = true;
    elementoTextForm.hidden = false;
}
function showBinario() {
    elementoButtons.hidden = true;
    elementoTextForm.hidden = true;
    elementoBinario.hidden = false;
}

function handleChoice(chosen) {
    if (step === 1) {
        if (chosen === "+") {
            elementoProblema.textContent = "Incluir 'vai um'?";
            showBinario();
            step = 2;
        } else if (chosen === "/") {
            elementoProblema.textContent = "Incluir não exatas?";
            showBinario();
            step = 3;
        } else {
            elementoProblema.textContent = "Dígitos do primeiro número:";
            showTextField();
            step = 10;
        }
        operacao.operation = chosen;
    } else if (step === 2) {
        operacao.vaiUm = chosen;
        elementoProblema.textContent = "Dígitos do primeiro número:";
        showTextField();
        step = 10;
        operacao = chosen;
    } else if (step === 3) {
        operacao.naoExata = chosen;
        elementoProblema.textContent = "Dígitos do primeiro número:";
        showTextField();
        step = 10;
        operacao = chosen;
    } else if (step === 10) {
        digits1 = chosen;
        elementoProblema.textContent = "Dígitos do segundo número:";
        elementoText.value = null;
        step = 20;
    } else if (step === 20) {
        digits2 = chosen;
        elementoProblema.textContent = "";
        elementoText.value = null;
    }
}

elementoButtonAdd.addEventListener("click", () => handleChoice("+"));
elementoButtonSubtract.addEventListener("click", () => handleChoice("-"));
elementoButtonMultiply.addEventListener("click", () => handleChoice("*"));
elementoButtonDivide.addEventListener("click", () => handleChoice("/"));

elementoButtonSim.addEventListener("click", () => handleChoice(true));
elementoButtonNao.addEventListener("click", () => handleChoice(false));


elementoTextForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = elementoText.value;
    if (value !== "") {
        handleChoice(value);
    }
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