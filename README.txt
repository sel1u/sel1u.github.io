0xsel1u Multi-Page GUI Update

Replace these files in your existing Vite project:
- index.html
- src/main.js
- src/style.css

Keep your existing files:
- src/data/filesystem.js
- src/terminal/Commands.js
- package.json
- vite.config.js

The GUI now displays one section at a time. The sidebar navigation switches between About, Skills, Progress, Programming, and Contacts. The Matrix mode selector and terminal mode are retained.

Run locally:
  npm run dev

Build:
  npm run build

Note: main.js expects the existing filesystem module to export a default object with filesystem.children entries named about, skills, progress, programming, and contacts, each containing a content property.
