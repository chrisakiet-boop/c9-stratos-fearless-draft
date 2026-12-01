# Cloud9 StratOS · Fearless Draft Bo5 & Macro Studio

> **Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 — Category 2: League of Legends Macro Scouting & Draft Management**

A real-time **Bo5 Fearless Draft Simulator**, **AI Pick/Ban Recommendation Engine**, and **Interactive Summoner's Rift Macro Scouting Board** built for professional League of Legends coaching staffs.

## Key Coaching Capabilities
- **Authentic Bo5 Fearless Draft Lockout (Games 1–5):** Automatically locks all 10 picked champions from previous games across the entire series, alerting coaches when high-priority roles (e.g., pro Jungle pool) face Fearless pinch risk.
- **Live Composition Telemetry:** Real-time Early (0–15m), Mid (15–25m), Late (25m+), Engage, and AD/AP damage balance meters for both Blue (Cloud9) and Red sides.
- **AI Coach Pick/Ban Recommender:** Scores remaining legal champions dynamically for synergy, missing damage profiles, engage anchors, and counter denials.
- **Interactive Summoner's Rift Macro Map:** Toggle Level-1 Vision, 3:30 Jungle Pathing, 6:00 Voidgrubs vs Dragon trade matrix, and 20:00 Baron control—plus click anywhere to drop custom Coach Tactical Pins and export the full Bo5 briefing JSON.

## JetBrains Workflow
Architected and verified using JetBrains WebStorm / PyCharm tooling as a zero-dependency ES module static web app deployable directly on GitHub Pages.

## Run Locally
```bash
python3 -m http.server 3893
```
Open `http://localhost:3893/`.
