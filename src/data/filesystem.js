const filesystem = {
    type: "directory",
    name: "~",

    children: {

        about: {
    type: "directory",
    name: "about",

    content: `// PROFILE

About

I'm a final-year Computer Science student at Misr University for Science and Technology, building a focused path into cybersecurity with a strong interest in offensive security and web application security. I enjoy understanding how applications are built, identifying where their assumptions break, and turning that understanding into practical security skills.

My current focus is web application security, API testing, networking, and vulnerability research. I develop my skills through hands-on labs, CTFs, and practical projects, with a particular focus on learning how real-world vulnerabilities work rather than relying only on automated tools.

EDUCATION

faculty of Computer Science / Misr University for Science and Technology / Final Year 
`
},

        skills: {
            type: "directory",
            name: "skills",

             content: `// SKILLS

OFFENSIVE SECURITY

Web Application Security
API Security
Authentication & Authorization
Access Control
Business Logic Vulnerabilities
SQL Injection
XSS
SSRF
File Upload Vulnerabilities


SECURITY TOOLS

Burp Suite
Nmap
Wireshark
Linux
Git / GitHub


PRACTICAL EXPERIENCE

PortSwigger Web Security Academy
TryHackMe
Hack The Box
CTFs`
},

       progress: {
    type: "directory",
    name: "progress",

    content: `// PROGRESS

CURRENT LEVEL

Computer Science Student — Final Year
Cybersecurity / Offensive Security


CURRENTLY LEARNING

Web Application Security
API Security
Advanced SQL Injection
Authentication & Authorization
Networking
Linux


PRACTICE

PortSwigger Web Security Academy
TryHackMe
Hack The Box
CTFs


BUILDING

Personal Security Portfolio
Web Security Labs & Writeups
Practical Cybersecurity Projects


NEXT GOALS

Complete Advanced Web Security Labs
Strengthen Network Security Fundamentals
Start Bug Bounty Hunting
Work Toward eWAPT / eMAPT`
},

        programming: {
            type: "directory",
            name: "programming",

            content: `// DEVELOPMENT
LANGUAGES: c++, python, js, sql

WEB DEVELOPMENT: html5, css3, js, responsive design

DATABASE: sql, mysql

TOOLS & TECHNOLOGIES: git, github, linux, vscode, vite, nps, node.js

CURRENTLY IMPROVING: Backend Development / Database Design / API Development

NEXT GOALS: Build Full-Stack Applications / Contribute to Open Source Projects / Learn Advanced JavaScript Frameworks`
        },

        contacts: {
            type: "directory",
            name: "contacts",

            content: `// CONTACTS

EMAIL

yousifsoliman105@gmail.com

GITHUB

github.com/sel1u


LINKEDIN

https://www.linkedin.com/in/yousif-soliman-1a31b42a3/

TRYHACKME

https://tryhackme.com/p/sel1u`
        }
    }
};

export default filesystem;