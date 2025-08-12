// Symbols
const sqrt = '\u221A';
const plusMinus = '\u00B1';
const divide = '\u00F7';
const multiply = '\u00D7';
const equals = "=";

// Numbers for calculator
let values = [0, 0, null]; // Stores as first value, second value, and operation
let result = 0;
let displayText = "0";

function calculate(num1, num2, operation) {
    num1 = Number(num1);
    num2 = Number(num2);

    if (operation == "+") {
        console.log(num1 + operation + num2 + " = " + (num1 + num2));
        return num1 + num2;
    }
    else if (operation == "-") {
        console.log(num1 + operation + num2 + " = " + (num1 - num2));
        return num1 - num2;
    }
    else if (operation == multiply) {
        console.log(num1 + operation + num2 + " = " + (num1 * num2));
        return num1 * num2;
    }
    else if (operation == divide) {
        console.log(num1 + operation + num2 + " = " + (num1 / num2));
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
    const MAX_PLACES = 9;

    let container = document.querySelector(".numbers");

    // Convert number to string
    displayText = number.toString();
    displayText = displayText.replaceAll("1", " 1");  // Add an extra space in front of the 1 to make it consistent with the 7-segment display font

    // If the first character is 0
    if (displayText[0] == "0" && displayText.length > 1 && displayText.includes(".") == false) {
        // Slice out the first character
        displayText = displayText.slice(1);
    }

    let reducedText = displayText.slice(0, MAX_PLACES);

    container.textContent = reducedText;
    console.log("Display: " + reducedText);
}

function getNumberOnDisplay() {
    // Grabs the number displayed on the calculator
    let container = document.querySelector(".numbers");
    let text = container.textContent;

    // Convert to integer
    text = text.replaceAll(" ", "");

    return text;
}

function updateDisplay(label) {
    // Updates display based on the button clicked
    if (typeof label !== 'string') {
        throw new TypeError('Parameter must be a string');
    }

    // If label is a number
    if (isFinite(label)) {
        if (values[2] == null) {
            displayText += label;
            console.log(label + " added to display")
        }
        else if (values[2] == equals) {
            displayText = label;
        }
        else if (values[2] != null) {
            displayText += label;
        }
        console.log("Number: " + displayText);
        renderDisplay(displayText);
        return;
    }
    // Clear entry
    else if (label == "CE") {
        renderDisplay("0");
        values[0] = 0;
        values[1] = 0;
        values[2] = null;
        console.log("Display cleared.");
        return;
    }
    // Add decimal point
    else if (label == ".") {
        console.log("Decimal point pressed");

        // If number does not have decimal point
        if (displayText == "")
            displayText += "0";
        if (displayText.includes(".") == false) {
            displayText += ".";
        }
        renderDisplay(displayText);
        return;
    }

    // BASIC OPERATIONS (add, subtract, multiply, divide)

    // Calculator : no operation
    if (label == "+" || label == "-" || label == multiply || label == divide) {
        if (values[2] == null) {
            values[0] = getNumberOnDisplay();
            values[2] = label;
            console.log(label + " operation pressed. Operation saved");

            renderDisplay(values[0]);
        }
        else {
            console.log("Intermediate operation: " + label);
            values[1] = getNumberOnDisplay();
            result = calculate(values[0], values[1], values[2]);

            result = String(result);
            renderDisplay(result);

            values[0] = result;
            values[1] = NaN;
            values[2] = label;
        }
        displayText = "";
        return;
    }

    // Equals sign
    if (label == equals) {
        if (values[2] != null) {
            values[1] = getNumberOnDisplay();
            result = calculate(values[0], values[1], values[2]);
            renderDisplay(result);
            values[2] = null;
            displayText = "";
        }
        else {
            values[0] = 0;
            values[1] = 0;
            values[2] = null;
            displayText = "";
        }
        console.log("Equals button pressed.");
        return;
    }

    // +/- button (toggles positive and negative)
    if (label == plusMinus) {
        let temp = getNumberOnDisplay();
        temp = Number(temp);
        temp *= -1;
        renderDisplay(temp);
        console.log("Modified positive/negative sign");
    }
}

function main() {
    // Runs calculator
    renderButtons();
    renderDisplay("0");
    getNumberOnDisplay();
}

main();
