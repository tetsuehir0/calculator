let inputDisplay = document.querySelector("#input");
let answerDisplay = document.querySelector("#answer");

let count = 0;
let currentNum = '';
let previousNum = '';
let answer = false;
let condition = true;

let currentOperation = '';
let equalButton = document.querySelector("#equalButton");
let clearButton = document.querySelector("#clearButton");
let deleteButton = document.querySelector("#deleteButton");

function addition(a, b) {return a + b};
function subtract(a, b) {return a - b};
function multiply(a, b) {return Math.round(a*b)};
function divide(a,b) {return Math.round(a/b)};

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return addition(a,b);
        case "-":
            return subtract(a, b);
        case "×":
            return multiply(a, b);
        case "÷":
            if (b == 0) {
                condition = "MATH ERROR";
                return condition;
            };
            return divide(a, b);
    };
};

document.querySelectorAll(".button").forEach((button) => {
    button.addEventListener("click", () => {
        if (condition == "MATH ERROR") {
            inputDisplay.textContent = '';
            answerDisplay.textContent = 'PLEASE CLEAR';
            return;      
        };

        if (answer) {
            answer = false;
            currentNum = '';
            inputDisplay.textContent = '';
        };

        inputDisplay.append(button.textContent.trim());

        if (previousNum == '') {
            currentNum = parseFloat(inputDisplay.textContent);
        } else {
            ++count;
        };
    });
});

document.querySelectorAll("#operatorButton").forEach((button) => {
    button.addEventListener("click", () => {
        if (condition == "MATH ERROR") {
            inputDisplay.textContent = '';
            answerDisplay.textContent = 'PLEASE CLEAR';
            return;
        }

        if (currentOperation == '') {
            currentOperation = button.textContent;
            previousNum = currentNum;
            currentNum = '';
            inputDisplay.append(currentOperation);
            if (answer) {
                inputDisplay.textContent = `${answer}${button.textContent}`;
                previousNum = answer;
            }
        } else if (currentOperation != '') {
            currentOperation = button.textContent;
            inputDisplay.textContent = inputDisplay.textContent.slice(0, -1);
            inputDisplay.append(currentOperation);
        };
    });
});

equalButton.addEventListener("click", () => {
    currentNum = parseFloat(inputDisplay.textContent.slice(-count));
    if (currentNum == '' || previousNum == '' || currentOperation == '') {
        answer = "ENTER TWO NUMBERS AND AN OPERATION"
        condition = "MATH ERROR";
    } else {
        answer = operate(currentOperation, previousNum, currentNum);
    };

    currentNum = answer;
    answerDisplay.textContent = answer;
    previousNum = '';
    currentOperation = '';

    if (condition == "MATH ERROR") {
        currentNum = '';
    };
});

deleteButton.addEventListener("click", () => {
    inputDisplay.textContent = inputDisplay.textContent.slice(0, -1);
})

clearButton.addEventListener("click", () => {
    condition = true;
    inputDisplay.textContent = '';
    answerDisplay.textContent = '';
    answer = '';
    currentNum = '';
    previousNum = '';
    currentOperation = '';
})