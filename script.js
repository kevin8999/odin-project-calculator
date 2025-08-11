// Symbols
const sqrt = '\u221A';
const plusMinus = '\u00B1';
const divide = '\u00F7';
const multiply = '\u00D7';
const equals = "=";

// Numbers for calculator
let prevNum = 0;
let currNum = 0;
let lastOperation = null;
let displayText = "0";

function calculate(num1, num2, operation) {
    if (operation == "+") {
        return num1 + num2;
    }
    else if (operation == "-") {
        return num1 - num2;
    }
    else if (operation == multiply) {
        return num1 * num2;
    }
    else if (operation == divide) {
        return num1 / num2;
    }
}

function renderButtons() {
    /*  Renders buttons on the calculator
    
        Buttons are rendered in this format:

          sqrt  ^   CE  ON
           MRC  M-  M+  +/-
            7   8   9   /
            4   5   6   *
            1   2   3   -
            0   .   =   +
     */

    const buttonText = [
        [sqrt, '^', 'CE', 'ON'],
        ['MRC', 'M-', 'M+', plusMinus],
        ['7', '8', '9', divide],
        ['4', '5', '6', multiply],
        ['1', '2', '3', '-'],
        ['0', '.', '=', '+']
    ];

    const wrapper = document.querySelector(".buttons");
    wrapper.innerHTML = "";

    let i = 0;

    // Assign an extra class name for all buttons that have 
    // special characters
    const specialClasses = {
        "MRC": "mrc-button",
        "^": "exponent",
        ".": "decimal-point",
        [divide]: "divide",
        [multiply]: "multiply",
        [plusMinus]: "plus-minus",
        [sqrt]: "square-root",
        "-": "minus",
        "+": "plus",
        "=": "equals"
    };

    for (let row of buttonText) {
        for (let label of row) {
            const btn = document.createElement("button");
            btn.textContent = label;

            btn.className = "button";

            // Add extra class signifying button's text
            if (label in specialClasses) {
                btn.className += " " + specialClasses[label];
            }
            else {
                btn.className += " " + label;
            }

            btn.addEventListener("click", () => updateDisplay(label));

            wrapper.appendChild(btn);
            i++;
        }
    }
}

function renderDisplay(number) {
    // Renders number to display where number is a float or integer
    let container = document.querySelector(".numbers");

    // Convert number to string
    displayText = number.toString();
    displayText = displayText.replaceAll("1", " 1");  // Add an extra space in front of the 1 to make it consistent with the 7-segment display font

    // If the first character is 0
    if (displayText[0] == "0" && displayText.length > 1 && displayText.includes(".") == false) {
        // Slice out the first character
        displayText = displayText.slice(1);
    }

    container.textContent = displayText;
    console.log("Display: " + displayText);
}

function getNumberOnDisplay() {
    // Grabs the number displayed on the calculator
    let container = document.querySelector(".numbers");
    let text = container.textContent;

    // Convert to integer
    text = text.replaceAll(" ", "");
    let num = Number(text);

    return num;
}

function updateDisplay(label) {
    // Updates display based on the button clicked
    if (typeof label !== 'string') {
        throw new TypeError('Parameter must be a string');
    }

    let number = getNumberOnDisplay();

    // If label is an integer
    if (isFinite(label)) {
        let newNum = String(number) + label;
        renderDisplay(newNum);
        console.log(label + " added to display")
    }
}

function main() {
    // Runs calculator
    renderButtons();
    renderDisplay(0);
    getNumberOnDisplay();
}

main();
