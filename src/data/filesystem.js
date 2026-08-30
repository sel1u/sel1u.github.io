const filesystem = {
    type: "directory",
    name: "~",

    children: {
        about: {
            type: "directory",
            name: "about",

            children: {
                "whoami.txt": {
                    type: "file",
                    content: `I'm 0xsel1u.

Cybersecurity student.
Interested in Linux, networks, web security and CTFs.`
                }
            }
        },

        notes: {
            type: "directory",
            name: "notes",

            children: {
                "linux.txt": {
                    type: "file",
                    content: `Linux notes.

Commands.
Permissions.
Processes.
Networking.`
                },

                "web.txt": {
                    type: "file",
                    content: `Web Security notes.

HTTP
Authentication
SQL Injection
XSS`
                }
            }
        },

        writeups: {
            type: "directory",
            name: "writeups",

            children: {
                "example.txt": {
                    type: "file",
                    content: `CTF Writeup

Coming soon...`
                }
            }
        },

        projects: {
            type: "directory",
            name: "projects",

            children: {
                "personal-blog.txt": {
                    type: "file",
                    content: `0xsel1u Personal Blog

Built with:
HTML
CSS
JavaScript
Vite`
                }
            }
        }
    }
};

export default filesystem;