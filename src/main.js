import "./style.css";
import { executeCommand, getCurrentPath } from "./terminal/Commands.js";
import filesystem from "./data/filesystem.js";

const input = document.getElementById("command-input");
const output = document.getElementById("output");
const promptPath = document.getElementById("prompt-path");
const nav = document.getElementById("gui-nav");

const sections = [["about", "About", "⌁"], ["skills", "Skills", "◈"], ["progress", "Progress", "↗"], ["programming", "Programming", "⌘"], ["contacts", "Contacts", "✉"], ["terminal-panel", "Terminal", ">_"]];

function renderGui() {
    nav.innerHTML = sections.map(([id, label, icon], index) => `
        <a href="#${id}" class="nav-item ${index === 0 ? "active" : ""}" data-target="${id}">
            <span class="nav-icon">${icon}</span><span>${label}</span><span class="nav-arrow">↗</span>
        </a>`).join("");

    ["about", "skills", "progress", "programming", "contacts"].forEach((name) => {
        document.getElementById(`${name}-content`).textContent = filesystem.children[name].content;
    });

    document.querySelectorAll(".nav-item").forEach((link) => link.addEventListener("click", () => {
        document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
        document.getElementById("current-section").textContent = link.dataset.target.replace("-panel", "");
    }));
}

function printOutput(text) {
    const result = document.createElement("pre");
    result.className = "command-output";
    result.textContent = text;
    output.appendChild(result);
    output.scrollTop = output.scrollHeight;
}

function printCommand(command) {
    const line = document.createElement("div");
    line.className = "command-line";
    line.innerHTML = `<span class="prompt">0xsel1u@portfolio</span><span class="path">:${getCurrentPath()}$</span><span> ${command}</span>`;
    output.appendChild(line);
}

function syncPrompt() { promptPath.textContent = getCurrentPath(); }

renderGui();
printOutput("Welcome to 0xsel1u's interactive portfolio.\nWrite 'help' to see the available commands.");
syncPrompt();
input.focus();
document.addEventListener("click", () => input.focus());

input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const command = input.value.trim();
    if (!command) return;
    printCommand(command);
    const result = executeCommand(command);
    if (result === "__CLEAR__") output.innerHTML = "";
    else if (result) printOutput(result);
    input.value = "";
    syncPrompt();
});
