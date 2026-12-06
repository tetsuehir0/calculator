let inputDisplay = document.querySelector("#input");
let answerDisplay = document.querySelector("#answer");

let currentNum = '';
let previousNum = '';
let answer = false;

let currentOperation = '';
let equalButton = document.querySelector("#equalButton");
let clearButton = document.querySelector("#clearButton");
let deleteButton = document.querySelector("#deleteButton");

function addition(a, b) { return a + b };
function subtract(a, b) { return a - b };
function multiply(a, b) { return a*b };
function divide(a,b) {return a/b};

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return addition(a,b);
        case "-":
            return subtract(a, b);
        case "×":
            return multiply(a, b);
        case "÷":
            return divide(a, b);
    };
};

document.querySelectorAll(".button").forEach((button) => {
    button.addEventListener("click", () => {
        inputDisplay.append(button.textContent.trim());
        currentNum = Number(button.textContent);
    });
});

document.querySelectorAll("#operatorButton").forEach((button) => {
    button.addEventListener("click", () => {
        currentOperation = button.textContent;
        inputDisplay.append(button.textContent);
        if (answer) {
            inputDisplay.textContent = `${currentNum}${button.textContent}`;
            previousNum = answer;
        } else {
            previousNum = currentNum;
        }
    });
});

equalButton.addEventListener("click", () => {
    answer = operate(currentOperation, previousNum, currentNum);
    answerDisplay.textContent = answer;
    currentNum = answer;
    previousNum = '';
});

deleteButton.addEventListener("click", () => {
    inputDisplay.textContent = inputDisplay.textContent.slice(0, -1);
})

clearButton.addEventListener("click", () => {
    inputDisplay.textContent = '';
    answerDisplay.textContent = '';
    currentNum = '';
    previousNum = '';
})