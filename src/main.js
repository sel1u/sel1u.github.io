
import "./style.css";
import { executeCommand, getCurrentPath } from "./terminal/Commands.js";
import filesystem from "./data/filesystem.js";

const input = document.getElementById("command-input");
const output = document.getElementById("output");
const promptPath = document.getElementById("prompt-path");
const nav = document.getElementById("gui-nav");
const guiButton = document.getElementById("gui-mode");
const terminalButton = document.getElementById("terminal-mode");

const sections = [
    ["about", "About", "⌁"],
    ["skills", "Skills", "◈"],
    ["progress", "Progress", "↗"],
    ["programming", "Programming", "⌘"],
    ["contacts", "Contacts", "✉"]
];

const validSectionIds = sections.map(([id]) => id);
const HISTORY_KEY = "portfolioNavigation";

// Create a navigation state
function makeHistoryState(mode, section = null) {
    return {
        [HISTORY_KEY]: true,
        mode,
        section: mode === "gui" && validSectionIds.includes(section)
            ? section
            : null
    };
}

// Add a new entry to browser history
function pushNavigation(mode, section = null) {
    window.history.pushState(
        makeHistoryState(mode, section),
        "",
        window.location.href
    );
}

// Update active GUI section and navigation item
function updateActiveSection(sectionId) {
    document.querySelectorAll(
        ".main-content > .content-section"
    ).forEach((section) => {
        section.classList.toggle(
            "active",
            section.id === sectionId
        );
    });

    document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.toggle(
            "active",
            item.dataset.target === sectionId
        );
    });

    const current = document.getElementById("current-section");

    if (current) {
        current.textContent = sectionId;
    }
}

// Render the selected application state
function renderState(state, { focusTerminal = true } = {}) {
    const mode = ["select", "gui", "terminal"].includes(state?.mode)
        ? state.mode
        : "select";

    document.body.classList.remove(
        "mode-select",
        "mode-gui",
        "mode-terminal"
    );

    if (mode === "select") {
        document.body.classList.add("mode-select");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        return;
    }

    document.body.classList.add(`mode-${mode}`);

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    if (mode === "gui") {
        const sectionId = validSectionIds.includes(state.section)
            ? state.section
            : "about";

        updateActiveSection(sectionId);
        return;
    }

    if (mode === "terminal" && focusTerminal) {
        window.setTimeout(() => input?.focus(), 0);
    }
}

// Navigate between modes and sections
function navigateTo(mode, section = null) {
    const state = makeHistoryState(mode, section);

    pushNavigation(mode, section);
    renderState(state);
}

// Navigate to a specific GUI section
function showSection(sectionId) {
    if (!validSectionIds.includes(sectionId)) return;

    navigateTo("gui", sectionId);
}

// Build GUI navigation and load section content
function renderGui() {
    if (!nav) return;

    nav.innerHTML = sections.map(([id, label, icon]) => `
        <a href="#${id}" class="nav-item" data-target="${id}">
            <span class="nav-icon">${icon}</span>
            <span>${label}</span>
            <span class="nav-arrow">↗</span>
        </a>
    `).join("");

    [
        "about",
        "skills",
        "progress",
        "programming",
        "contacts"
    ].forEach((name) => {
        const content = document.getElementById(`${name}-content`);
        const file = filesystem.children?.[name];

        if (content && file) {
            content.textContent = file.content;
        }
    });

    // Sidebar navigation
    nav.querySelectorAll(".nav-item").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            showSection(link.dataset.target);
        });
    });

    // Other internal section links
    document.querySelectorAll("[data-target]").forEach((control) => {
        if (control.classList.contains("nav-item")) return;

        control.addEventListener("click", (event) => {
            event.preventDefault();
            showSection(control.dataset.target);
        });
    });
}

// Print terminal output
function printOutput(text) {
    if (!output) return;

    const result = document.createElement("pre");

    result.className = "command-output";
    result.textContent = text;

    output.appendChild(result);
    output.scrollTop = output.scrollHeight;
}

// Print entered terminal command
function printCommand(command) {
    if (!output) return;

    const line = document.createElement("div");

    line.className = "command-line";

    line.innerHTML = `
        <span class="prompt">0xsel1u@portfolio</span>
        <span class="path">:${getCurrentPath()}$</span>
        <span> ${command}</span>
    `;

    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

// Synchronize terminal prompt path
function syncPrompt() {
    if (promptPath) {
        promptPath.textContent = getCurrentPath();
    }
}

// Initialize GUI and terminal
renderGui();

printOutput(
    "Welcome to 0xsel1u's interactive portfolio.\n" +
    "Write 'help' to see the available commands.\n" +
    "Type 'gui' to open the visual interface or 'exit' to return to the mode selector."
);

syncPrompt();

// Initialize browser history
window.history.replaceState(
    makeHistoryState("select"),
    "",
    window.location.href
);

// Start at mode selector
renderState(window.history.state, {
    focusTerminal: false
});

// Handle browser Back and Forward buttons
window.addEventListener("popstate", (event) => {
    const state = event.state?.[HISTORY_KEY]
        ? event.state
        : makeHistoryState("select");

    renderState(state);
});

// GUI Mode button
guiButton?.addEventListener("click", () => {
    navigateTo("gui", "about");
});

// Terminal Mode button
terminalButton?.addEventListener("click", () => {
    navigateTo("terminal");
});

// Switch Mode / Return to mode selector
document.querySelectorAll(
    "[data-mode-switch], [data-mode-home]"
).forEach((control) => {
    control.addEventListener("click", (event) => {
        event.preventDefault();
        navigateTo("select");
    });
});

// Open a specific mode from internal controls
document.querySelectorAll("[data-open-mode]").forEach((control) => {
    control.addEventListener("click", (event) => {
        event.preventDefault();

        const mode = control.dataset.openMode;

        if (mode === "gui") {
            navigateTo("gui", "about");
        } else if (mode === "terminal") {
            navigateTo("terminal");
        }
    });
});

// Terminal command handling
input?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    const command = input.value.trim();

    if (!command) return;

    printCommand(command);

    const normalizedCommand = command.toLowerCase();

    // Open GUI Mode
    if (normalizedCommand === "gui") {
        input.value = "";
        navigateTo("gui", "about");
        return;
    }

    // Return to mode selector
    if (normalizedCommand === "exit") {
        input.value = "";
        navigateTo("select");
        return;
    }

    // Execute normal terminal commands
    const result = executeCommand(command);

    if (result === "__CLEAR__") {
        output.innerHTML = "";
    } else if (result) {
        printOutput(result);
    }

    input.value = "";
    syncPrompt();
});
