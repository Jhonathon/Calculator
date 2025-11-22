let display = document.getElementById('display');
let expression = '';

function appendNumber(number) {
    if (number === '.' && expression.includes('.')) {
        return;
    }
    expression += number;
    updateDisplay();
}

function appendOperator(operator) {
    if (expression === '') return;
    if (['+', '-', '*', '/', '%'].includes(expression[expression.length - 1])) {
        return;
    }
    expression += operator;
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLastChar() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        let result = eval(expression);
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

function updateDisplay() {
    display.value = expression || '0';
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '.') {
        appendNumber('.');
    } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        appendOperator(event.key);
    } else if (event.key === '%') {
        appendOperator('%');
    } else if (event.key === 'Enter' || event.key === '=') {
        calculate();
    } else if (event.key === 'Backspace') {
        deleteLastChar();
    } else if (event.key === 'Escape') {
        clearDisplay();
    }
});
