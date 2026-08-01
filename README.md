# 🏀 Basketball Scorecard

A clean, interactive basketball scorecard web application for tracking live scores between **Home** and **Guest** teams. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies.

### 🔗 [Live Demo](https://muhammadusmanDasti.github.io/Basketball-Scorecard/)

---

## ✨ Features

- **Real-Time Score Tracking** — Independently track points for Home and Guest teams.
- **Flexible Scoring** — Add **+1**, **+2**, or **+3** points per play, matching real basketball scoring rules (free throws, field goals, three-pointers).
- **Save & Log Scores** — Save the current period's scores and view a running history of all saved periods.
- **Score Reset on Save** — Scores automatically reset to `0` after each save, ready for the next period.
- **Retro Digital Display** — Scores are rendered in the [Orbitron](https://fonts.google.com/specimen/Orbitron) font for a scoreboard-authentic look.

---

## 📸 Preview

| Scoreboard Panel | Score Log Panel |
|---|---|
| Dark blue panel with large digital score displays for Home & Guest | Light blue panel showing saved score history per period |

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- No build tools or package managers required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadUsmanDasti/Basketball-Scorecard.git
   cd Basketball-Scorecard
   ```

2. **Open the app**
   ```bash
   # Simply open index.html in your browser
   start index.html        # Windows
   open index.html          # macOS
   xdg-open index.html      # Linux
   ```

   Or drag and drop `index.html` into any browser window.

---

## 🎮 How to Use

1. Click the **+1**, **+2**, or **+3** buttons under a team to add points.
2. The large score display updates instantly.
3. Click **SAVE** to log the current scores for both teams.
4. After saving, scores reset to `0` — start tracking the next period.
5. All saved scores appear in the log panel below the scoreboard.

---

## 🗂️ Project Structure

```
Basketball-Scorecard/
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── index.js        # Game logic and DOM manipulation
└── README.md       # Project documentation
```

| File | Purpose |
|---|---|
| `index.html` | Defines the scoreboard UI with two team panels, scoring buttons, and a save/log section |
| `style.css` | Responsive layout using Flexbox, dark-themed scoreboard, Orbitron font for scores |
| `index.js` | Manages score state, button click handlers, save functionality, and score history logging |

---

## 🛠️ Built With

- **HTML5** — Semantic markup and structure
- **CSS3** — Flexbox layout, custom styling, responsive design
- **JavaScript (ES6)** — Vanilla JS for DOM manipulation and state management
- **Google Fonts** — [Orbitron](https://fonts.google.com/specimen/Orbitron) for the digital scoreboard aesthetic

---

## 🤝 Contributing

Contributions are welcome! Here are some ideas for enhancements:

- [ ] Add a **Reset** button to clear all scores and history
- [ ] Implement a **game timer** with countdown functionality
- [ ] Add **team name customization**
- [ ] Make the layout **fully responsive** for mobile devices
- [ ] Add **sound effects** on score updates
- [ ] Support **dark/light theme toggle**

### Steps to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available for personal and educational use.

---

## 👤 Author

**Muhammad Usman**

- GitHub: [@muhammadUsmanDasti](https://github.com/muhammadUsmanDasti)

---

> *Built as a hands-on project to practice JavaScript fundamentals, DOM manipulation, and front-end web development.*
