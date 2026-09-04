import {
    executeCommand,
    getCurrentPath
} from "./terminal/Commands.js";

const input = document.getElementById("command-input");
const output = document.getElementById("output");

function printOutput(text) {
    const result = document.createElement("pre");

    result.className = "command-output";
    result.textContent = text;

    output.appendChild(result);
}

// Welcome message
printOutput("Write 'help' to see the available commands.");

input.focus();

document.addEventListener("click", () => {
    input.focus();
});

function printCommand(command) {
    const line = document.createElement("div");

    line.className = "command-line";
    line.innerHTML = `
        <span class="prompt">0xsel1u@blog</span>
        <span class="path">:${getCurrentPath()}$</span>
        <span> ${command}</span>
    `;

    output.appendChild(line);
}

input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    const command = input.value.trim();

    if (!command) return;

    printCommand(command);

    const result = executeCommand(command);

    if (result === "__CLEAR__") {
        output.innerHTML = "";
    } else {
        printOutput(result);
    }

    input.value = "";
});