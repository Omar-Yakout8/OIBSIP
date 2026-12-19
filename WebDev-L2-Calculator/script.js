const display = document.getElementById('displayInput');

const buttons = document.querySelectorAll('.buttons button');

let currentInput = '0';
let expression = "";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.value = expression || currentInput;
}

function inputNumber(value) {
    if (shouldResetDisplay) {
        currentInput = value;

        if(operator === null) {
            expression = value;
        } else {
            expression += value;
        }
        shouldResetDisplay = false;
    } 
    else if (currentInput === '0') {
        currentInput = value;
        
        if (expression === "" ){
            expression = value;
        }else {
            expression = expression.slice(0, -1) + value;
        }
    }
    else {
        currentInput += value;
        expression += value;
    }
    updateDisplay();
}

function inputDecimal() {
    if (shouldResetDisplay && operator !== null) {
       
       if (currentInput.includes(".")) {
            return;
        }
        expression = currentInput + ".";
        currentInput += ".";
        shouldResetDisplay = false;
    } 
    else if (shouldResetDisplay && operator === null) {
        currentInput = "0.";
        expression = "0.";
        shouldResetDisplay = false;
    }
    else if (!currentInput.includes(".")) {
        currentInput += ".";

        if (expression === "") {
            expression = "0.";
        } else {
            expression += ".";
        }
    }
    updateDisplay();
}


function calculate(firstNumber, secondNumber, selectedOperator) {
    const first = Number(firstNumber);
    const second = Number(secondNumber);

    switch (selectedOperator) {
        case '+':
            return parseFloat((first + second).toFixed(10));
        case '-':
            return parseFloat((first - second).toFixed(10));
        case '×':
            return parseFloat((first * second).toFixed(10));
        case '÷':
            if (second === 0) {
                //alert("Error: Division by zero");
                return "Error";
            }
            return parseFloat((first / second).toFixed(10));
        default:
            return "Error";
    }
}

function chooseOperator(selectedOperator) {

    if(shouldResetDisplay && operator !== null) {
        operator = selectedOperator;
        expression = expression.slice(0, -1) + `${selectedOperator}`;
        updateDisplay();
        return;
    }


    if (operator !== null && !shouldResetDisplay) {
        const result = calculate(
            previousInput,
            currentInput,
            operator
        );

        if (result === "Error") {
            currentInput = "Error";
            expression = "Error";
            previousInput = "";
            operator = null;
            shouldResetDisplay = true;
            updateDisplay();
            return;
        }

        currentInput = String(result);
        expression = currentInput;
    }
    
    if (expression === "") expression = currentInput;
    
    previousInput = currentInput;
    operator = selectedOperator;
    expression += `${selectedOperator}`;
    shouldResetDisplay = true;
    updateDisplay();
}


function performCalculation() {
    if (operator === null || shouldResetDisplay) {
        return;
    }

    const result = calculate(
        previousInput, 
        currentInput, 
        operator
    );

    if (result === "Error") {
        currentInput = "Error";
        expression = "Error";
    }else {
        currentInput = String(result);
        expression = currentInput;
    }

    
    previousInput = "";
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function clearCalculator() {
    currentInput = '0';
    expression = "";
    previousInput = "";
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function backspace() {
    if(currentInput ==="Error") {
        clearCalculator();
        return;
    }

    if (shouldResetDisplay && currentInput !== null) {
        expression = expression.slice(0, -1);
        previousInput = "";
        operator = null;
        shouldResetDisplay = false;
        currentInput = expression.trim();
        updateDisplay();
        return;
    }

    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
        expression = expression.slice(0, -1);
    } else {
        currentInput = "";
        expression = operator === null ? "":expression.slice(0, -1)+"";
    }
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            if (/^\d$/.test(value)) {
                inputNumber(value);
            }
            else if (value === '.') {
                inputDecimal();
            }
            else{
                chooseOperator(value);
            }
        }

        if (action === 'clear') {
            clearCalculator();
        }
        else if (action === 'backspace') {
            backspace();
        }
        else if (action === 'equal') {
            performCalculation();
        }
    });

});

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (/^\d$/.test(key)) {
        inputNumber(key);
    }
    else if (key === '.') {
        inputDecimal();
    }
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        const operatorMap = {
            '+': '+',
            '-': '-',
            '*': '×',
            '/': '÷'
        };
        chooseOperator(operatorMap[key]);
    }
    else if (key === 'Enter' || key === '=') {
        performCalculation();
    }
    else if (key === 'Backspace') {
        backspace();
    }
    else if (key === 'Escape') {
        clearCalculator();
    }
    else{
        return;
    }
    event.preventDefault();
});