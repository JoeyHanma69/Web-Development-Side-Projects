# Web Development Side Projects

A collection of front-end side projects built with HTML, CSS, and JavaScript.

---

## Projects

| Project | Description |
|---------|-------------|
| [Memory Card Game](Memory-Card/) | Flashcard app to display, add, and remove study cards with question/answer flipping |

---

## Memory Card Game

A browser-based flashcard app that lets you create, flip, navigate, and clear memory cards. Cards are saved to **localStorage** so they persist between sessions.

### Features

- Flip cards to reveal answers
- Navigate between cards with prev/next buttons
- Add new cards via an overlay form
- Clear all cards from local storage

### How to Run

No installation or build step required — this is a static webpage.

**Option 1 — Open directly in the browser**

1. Clone or download this repository:
   ```
   git clone https://github.com/your-username/Web-Development-Side-Projects.git
   ```
2. Open the project folder and navigate to `Memory-Card/`.
3. Double-click `index.html` to open it in your default browser.

**Option 2 — Use VS Code Live Server (recommended for development)**

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
2. Open the `Memory-Card` folder in VS Code.
3. Right-click `index.html` and select **Open with Live Server**.
4. The page will open at `http://127.0.0.1:5500` and auto-reload on file changes.

**Option 3 — Use a local HTTP server**

If you have Node.js installed, run from the repo root:

```bash
npx serve Memory-Card
```

Then open the URL shown in the terminal (usually `http://localhost:3000`).

### File Structure

```
Memory-Card/
├── index.html   # App markup
├── style.css    # Styles and card flip animation
└── script.js    # Card logic and localStorage handling
```

### Requirements

- Any modern browser (Chrome, Firefox, Edge, Safari)
- No Node.js, npm, or other tools needed to run
