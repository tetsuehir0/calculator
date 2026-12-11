let inputDisplay = document.querySelector("#input");
let answerDisplay = document.querySelector("#answer");

let count = 0;
let currentNum = '';
let previousNum = '';
let answer = '';
let condition = true;
let currentOperation = '';
let decimalCount = 0;

const equalButton = document.querySelector("#equalButton");
const clearButton = document.querySelector("#clearButton");
const deleteButton = document.querySelector("#deleteButton");
const decimalButton = document.querySelector("#decimal");

function addition(a, b) {return a + b};
function subtract(a, b) {return a - b};
function multiply(a, b) {return (Math.round((a*b)*1000000000))/1000000000};
function divide(a,b) {return (Math.round((a/b)*1000000000))/1000000000};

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

document.addEventListener('keydown', (e) => {
    let key = e.key;

    if (key === 'Enter') key = '=';
    if (key.toLowerCase() === 'c') key = 'Escape';
    if (key === 'x' || key === '*') key = '×';
    if (key === '/') key = '÷';

    const button = document.querySelector(`[data-key="${key}"]`);

    if (!button) return;

    e.preventDefault();

    button.click();
});

document.querySelectorAll(".button").forEach((button) => {
    button.addEventListener("click", () => {
        if (condition == "MATH ERROR") {
            inputDisplay.textContent = '';
            answerDisplay.textContent = 'PLEASE CLEAR';
            return;      
        };

        if (answer !== '') {
            answer = '';
            currentNum = '';
            inputDisplay.textContent = '';
        };

        inputDisplay.append(button.textContent.trim());

        if (previousNum == '') {
            currentNum = parseFloat(inputDisplay.textContent);
            console.log(currentNum);
        } else {
            ++count;
        };
    });
});

decimalButton.addEventListener("click", () => {
    if (decimalCount == 0) {
        ++decimalCount;
    } else {
        --count;
        inputDisplay.textContent = inputDisplay.textContent.slice(0, -1);        
    }
});

document.querySelectorAll("#operatorButton").forEach((button) => {
    button.addEventListener("click", () => {
        decimalCount = 0;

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
            if (answer !== '') {
                inputDisplay.textContent = `${answer}${button.textContent}`;
                previousNum = answer;
                answer = '';
            }
        } else if (currentOperation != '') {
            currentOperation = button.textContent;
            inputDisplay.textContent = inputDisplay.textContent.slice(0, -1);
            inputDisplay.append(currentOperation);
        };
    });
});

equalButton.addEventListener("click", () => {
    if (count == 0) {
        currentNum = '';
    } else {
        currentNum = parseFloat(inputDisplay.textContent.slice(-count));
        console.log(currentNum);
    };

    if (currentNum === '' ||
        previousNum === '' ||
        currentOperation === '' ||
        Number.isNaN(currentNum) ||
        Number.isNaN(previousNum)){

        answer = "ENTER TWO NUMBERS AND AN OPERATION"
        condition = "MATH ERROR";

    } else {
        answer = operate(currentOperation, previousNum, currentNum);
    };

    currentNum = answer;
    answerDisplay.textContent = answer;
    previousNum = '';
    currentOperation = '';
    count = 0;

    if (condition == "MATH ERROR") {
        currentNum = '';
    };
});

deleteButton.addEventListener("click", () => {
    if (answer !== '') {
        return;
    } else { inputDisplay.textContent = inputDisplay.textContent.slice(0, -1);
    };
});

clearButton.addEventListener("click", () => {
    condition = true;
    inputDisplay.textContent = '';
    answerDisplay.textContent = '';
    answer = '';
    currentNum = '';
    previousNum = '';
    currentOperation = '';
    decimalCount = 0;
    count = 0;
})