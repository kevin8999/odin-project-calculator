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
        ['\u221A', '^', 'CE', 'ON'],
        ['MRC', 'M-', 'M+', '+/-'],
        ['7', '8', '9', '\u00F7'],
        ['4', '5', '6', '\u00D7'],
        ['1', '2', '3', '-'],
        ['0', '.', '=', '+']
    ];

    const wrapper = document.querySelector(".buttons");
    wrapper.innerHTML = "";

    let i = 0;

    for (let row of buttonText) {
        for (let label of row) {
            const btn = document.createElement("button");
            btn.textContent = label;
            console.log(i + " : " + label + "\n");
            btn.className = "button";
            wrapper.appendChild(btn);
            i++;
        }
    }
}

renderButtons();