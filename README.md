# Football Lineup Maker

Interactive football lineup builder supporting **6, 7, 8, 9, and 11-a-side** match formats with **real-time team sync** so multiple teammates can update player details and pitch positions together live.

## Features
- **6, 7, 8, 9 & 11-a-Side Formats**: Switch match format anytime with tactical formations tailored to each player count (`2-2-1`, `3-1-2`, `3-3-1`, `3-3-2`, `4-3-3`, `4-2-3-1`, `4-4-2`, `3-5-2`, etc.).
- **Custom Pitch Positioning**: Select any player on the pitch, then drag them, click anywhere on the pitch, or use keyboard arrow keys to move their position (`Reset shape` snaps back to the base formation).
- **Substitutes & Player Roles**: Click **+ Add sub** to enter a substitute's name, jersey number, and role (`GK`, `DEF`, `MID`, `WING`, `FWD`, `SUB`), or update any player's role and kit color from the bottom controls.
- **Live Multiplayer Team Sync**: Click **Copy team link** to share your room (`?room=...`) so when one teammate (**S1**) makes a change, every other teammate (**S2, S3...**) sees it live in real time.

## Project Structure
- `index.html` — Horizontal SVG football pitch, live sync bar, substitutes bench, and player/formation controls
- `style.css` — Dark UI theme, turf stripes, jersey tokens, selection halos, and responsive layout
- `script.js` — Formations (`6/7/8/9/11`), pitch drag/click movement, bench substitutions, and live WebSocket/MQTT + local tab sync

## Quick Run & Deploy
- **Local**: Open `index.html` directly in your browser (or serve with VS Code Live Server / `npx serve .`).
- **Deploy**: Push to **GitHub Pages**, **Vercel**, or drag-and-drop onto **Netlify Drop** (`https://app.netlify.com/drop`).

---

## Contributing (Fork & Merge / Pull Request Guide)

Want to add new formations, kit themes, or features? Follow these steps to **fork the repository** and open a **Merge Request / Pull Request**:

### 1. Fork the Repository
1. Go to [https://github.com/RinSanom/football-line-up-maker](https://github.com/RinSanom/football-line-up-maker).
2. Click the **Fork** button in the top-right corner to create a copy under your own GitHub account.

### 2. Clone Your Fork Locally
Replace `<your-username>` with your GitHub username:
```bash
git clone https://github.com/<your-username>/football-line-up-maker.git
cd football-line-up-maker
```

*(Optional)* Add the original repository as `upstream` so you can pull the latest updates anytime:
```bash
git remote add upstream https://github.com/RinSanom/football-line-up-maker.git
```

### 3. Create a New Feature Branch
Always create a dedicated branch for your changes before editing:
```bash
git checkout -b feature/your-feature-name
```

### 4. Make & Commit Your Changes
Edit the files (`index.html`, `style.css`, `script.js`), test in your browser, then stage and commit:
```bash
git add .
git commit -m "feat: describe your update clearly"
```

### 5. Sync with Upstream (If Needed) & Push to Your Fork
Keep your branch up to date with the main repository, then push to your fork:
```bash
git fetch upstream
git merge upstream/main
git push -u origin feature/your-feature-name
```

### 6. Open a Merge Request / Pull Request
1. Open your forked repository on GitHub (`https://github.com/<your-username>/football-line-up-maker`).
2. Click **Compare & pull request** (or **New merge/pull request**).
3. Set the base repository to `RinSanom/football-line-up-maker` (`main` branch) and compare against your `feature/your-feature-name` branch.
4. Add a short summary (and screenshots if changing the UI), then submit for review!
