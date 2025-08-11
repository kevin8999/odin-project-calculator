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

    const sqrt = '\u221A';
    const plusMinus = '\u00B1';
    const divide = '\u00F7';
    const multiply = '\u00D7';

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

            wrapper.appendChild(btn);
            i++;
        }
    }
}

renderButtons();

function renderDisplay() {

}

function getNumberOnDisplay() {
    // Grabs the number displayed on the calculator
    let container = document.querySelector(".numbers");
    let text = container.textContent;

    // Convert to integer
    text = text.replaceAll(" ", "");
    let num = Number(text);

    console.log(num);

    return num;
}

getNumberOnDisplay();