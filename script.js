const elementoProblema = document.getElementById("problem");

let problems = [];

function generateNumber(digits) {
    min = Math.pow(10, digits - 1);
    max = Math.pow(10, digits) - 1;
    
    return Math.floor(Math.random() * (max - min + 1)) + min;
}