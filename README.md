# 7-a-Side Football Lineup Maker (Live Multiplayer Sync)

## Files Included
- `index.html`: Horizontal SVG pitch, substitutes bench, live sync header, and player editor controls
- `style.css`: Dark theme, turf stripes, selection halos, bench cards, and responsive controls
- `script.js`: Live multi-user room sync (WebSockets/MQTT + BroadcastChannel), per-player conflict resolution, pitch drag/click positioning, and formation presets

## How Live Team Sync Works
1. Deploy this folder to **Netlify Drop** (`https://app.netlify.com/drop`), **Vercel**, **GitHub Pages**, or open `index.html` locally.
2. Click **Copy team link** at the top right and share it with your teammates (`?room=...`).
3. Whenever any teammate (**S1**) updates a player's name, jersey number, pitch position, substitute slot, kit color, or formation, every other teammate (**S2, S3, ...**) sees the change **live in real time**—even if multiple teammates edit different players at the same time.
