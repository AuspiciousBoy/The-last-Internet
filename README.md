# THE LAST INTERNET — Emergency Terminal OS

> **"THE LAST INTERNET"** is a browser-based mystery investigation game built for a Web Game Hackathon. The player uses a simulated retro-modern OS and dying web browser to uncover why the global Internet collapsed before the remaining battery and satellite network permanently shut down.

---

## ⚡ Tech Stack & Architecture
- **Frontend:** React 18 (Vite), Tailwind CSS, `lucide-react` icons, custom retro CRT scanlines & cyber aesthetics.
- **Backend:** Node.js + Express.js REST API with in-memory state fallback + `localStorage` synchronization (guaranteeing zero crashes during live demos).
- **State Management:** Centralized `GameContext` syncing navigation history, countdown timer, discovered clues, credentials, unlocked facilities, and detective notes.

---

## 🚀 Quick Start & Run Commands

```bash
# 1. Install dependencies (already pre-installed)
npm install

# 2. Start both backend and frontend concurrently:
npm run dev

# Or run separately:
npm run server  # Runs Express REST API on http://localhost:3001
npm run client  # Runs Vite Frontend on http://localhost:5173
```

- Open your browser at **`http://localhost:5173`**.

---

## 🌐 The 6 Simulated Interactive Websites
1. **`search.net` (Search Engine):**
   - Autonomous query crawler indexing surviving cached nodes.
   - Supports search terms like `blackout`, `Aris Thorne`, `Substation 7`, `Lyra`, etc.
2. **`news.net` (Fragmented News Portal):**
   - Surviving wire reports ("Global Blackout", "Substation 7 Memo", "IEEE Keynote Archive").
   - Automatically extracts critical clues to your locker.
3. **`forum.net` (Underground Tech Forum):**
   - Whistleblower discussions with `1 USER ONLINE` in P2P fallback mode.
   - Thread #404 contains Dr. Thorne's email and password riddle.
4. **`mail.net` (Leaked Webmail Gateway):**
   - Authenticated corporate inbox/sent/drafts.
   - Contains Dr. Thorne's coordinates and master drive key in his urgent Sent mail.
5. **`maps.net` (Network & Facility Map):**
   - Mercator radar telemetry showing severed undersea backbones and survivor beacons.
   - Enter coordinates `78.2232, 15.6267` to triangulate **Svalbard Bunker Node 09** and unlock `PROTOCOL_9`.
6. **`drive.net` (Encrypted Cold Storage Drive):**
   - Decrypt the vault using `OMEGA-ZERO`.
   - Read the final confidential report and submit **Hypothesis C** to trigger the victory ending.

---

## 🕵️‍♂️ Full 5-Step Mystery Walkthrough (For Judges & Testers)

1. **Step 1:** In `search.net`, query `"blackout"` or click the suggestion tag. Click the result for `news.net/blackout-report` to learn about **Dr. Aris Thorne** and **Substation 7**.
2. **Step 2:** Query `"Aris Thorne"` or navigate to `forum.net/thread/404`. Read `ghost_packet`'s leak noting his email is `a.thorne@aether.net` and his password is his daughter's name and birth year from an archived keynote (`lyra2019`).
3. **Step 3:** Go to `mail.net` and login using:
   - **Email:** `a.thorne@aether.net`
   - **Password:** `lyra2019`
   *(Or click the handy [Auto-Fill] button).*
   Inspect the **Sent Mail** to find:
   - **Coordinates:** `78.2232, 15.6267`
   - **Drive Passphrase:** `OMEGA-ZERO`
4. **Step 4:** Go to `maps.net`, enter `78.2232, 15.6267` into the coordinate box, and press **LOCK**. This activates **Bunker Node 09 (Svalbard)** and reveals the dossier ID: `PROTOCOL_9`.
5. **Step 5:** Go to `drive.net`, enter `OMEGA-ZERO` to unlock the cold storage drive. Open `PROTOCOL_9_FINAL_DOSSIER.enc`, read the revelation, and submit **Hypothesis C (Intentional Containment Protocol)** to preserve the truth for humanity and win the game!

> 💡 **Hackathon Judge Shortcuts:** Click the **`?` (Help)** icon or open the **Evidence Locker** in the top navigation bar to access one-click fast-forward buttons (`Solve 1-2`, `Solve 3-4`, `Unlock All`) or reset the session at any time.
