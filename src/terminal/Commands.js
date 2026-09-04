import filesystem from "../data/filesystem.js";

let currentDirectory = filesystem;
let currentPath = [];

function getPromptPath() {
    if (currentPath.length === 0) {
        return "~";
    }

    return "~/" + currentPath.join("/");
}

function resolvePath(path) {
    if (!path || path === ".") {
        return currentDirectory;
    }

    if (path === "~") {
        return filesystem;
    }

    const parts = path.split("/").filter(Boolean);

    let directory = path.startsWith("~")
        ? filesystem
        : currentDirectory;

    for (const part of parts) {
        if (part === ".") continue;

        if (part === "..") {
            return null;
        }

        if (
            !directory.children ||
            !directory.children[part] ||
            directory.children[part].type !== "directory"
        ) {
            return null;
        }

        directory = directory.children[part];
    }

    return directory;
}

const commands = {

    "help": () => {
        return `
Available commands:

  whoami      Who am I?
  ls          List available content
  cd          Change directory
  cat         Read a file
  pwd         Show current directory
  clear       Clear terminal
  help        Show available commands
`;
    },

    whoami: () => {
        return "0xsel1u";
    },
    
    pwd: () => {
        return getPromptPath();
    },

    ls: () => {

    if (currentDirectory.content) {
        return currentDirectory.content;
    }

    if (!currentDirectory.children) {
        return "";
    }

    return Object.values(currentDirectory.children)
        .map(item => {
            return item.type === "directory"
                ? `${item.name}/`
                : item.name;
        })
        .join("\n");
},

    cd: (args) => {

        const path = args[0];

        if (!path) {
            currentDirectory = filesystem;
            currentPath = [];
            return "";
        }

        if (path === "..") {

            if (currentPath.length === 0) {
                return "";
            }

            currentPath.pop();

            currentDirectory = filesystem;

            for (const part of currentPath) {
                currentDirectory = currentDirectory.children[part];
            }

            return "";
        }

        const target = resolvePath(path);

        if (!target) {
            return `cd: no such directory: ${path}`;
        }

        currentDirectory = target;

        if (path.startsWith("~")) {
            currentPath = path
                .replace(/^~\/?/, "")
                .split("/")
                .filter(Boolean);
        } else {
            currentPath.push(path);
        }

        return "";
    },

    cat: (args) => {

        const filename = args[0];

        if (!filename) {
            return "cat: missing file operand";
        }

        const file = currentDirectory.children?.[filename];

        if (!file) {
            return `cat: ${filename}: No such file`;
        }

        if (file.type !== "file") {
            return `cat: ${filename}: Is a directory`;
        }

        return file.content;
    },

    clear: () => {
        return "__CLEAR__";
    }
};

export function executeCommand(command) {

    const parts = command.trim().split(/\s+/);

    const cmd = parts[0];

    const args = parts.slice(1);

    if (!commands[cmd]) {
        return `command not found: ${cmd}`;
    }

    return commands[cmd](args);
}

export function getCurrentPath() {
    return getPromptPath();
}