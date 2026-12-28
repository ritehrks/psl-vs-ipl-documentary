# THE $8.4 MILLION GAMBLE: How PSL Is Raiding the IPL

A **9-minute, 16:9 (1920×1080 @ 60fps) pure 2D investigative documentary** built with **Remotion v4 (React + TypeScript)** in Vox / Johnny Harris / Fern editorial style—featuring fluent **Hindi narration** (`Puck`, `hi-IN`) and compact bottom **English subtitles**.

## Quick Start (3 Steps to Render Locally)

1. **Clone & place the Hindi voiceover track** (`voiceover.mp3` downloaded from the chat handoff) into `public/audio/voiceover.mp3`:
   ```bash
   git clone https://github.com/ritehrks/psl-vs-ipl-documentary.git && cd psl-vs-ipl-documentary
   ```
2. **Fetch verified archival photos, trim B-roll clips, and synthesize ambient bed + SFX:**
   ```bash
   pip install yt-dlp numpy
   python scripts/fetch_assets.py
   ```
3. **Install dependencies and render:**
   ```bash
   npm install
   npm run dev          # Live Remotion Studio preview
   npm run render:draft # Fast 720p30 check render
   npm run render       # Full 1080p60 CRF 16 broadcast MP4
   ```

> **Windows / macOS Helpers:** Run `render.bat` (Windows) or `./render.sh` (macOS/Linux) for an interactive menu, or test individual acts with `npm run render:act1` through `npm run render:act4`.

## Documentary Structure (~8m 37s, 40 Scenes)
- **Act I (`S01–S12`):** The December Shockwave — Mitchell Marsh ($8.4M), Liam Livingstone ($3.5M), 79× valuation & 44× media rights paradox, and the 2025–26 window clash.
- **Act II (`S13–S24`):** Follow the Money — 8-team expansion (PKR 8.82B fees), $93M Walee broadcast deal, 95% revenue split, Mohsin Naqvi's Dec 9 uncapped loophole, Fawad Sarwar's private escrow, and the 46-day arbitrage pitch.
- **Act III (`S25–S34`):** Cracks in the Gamble — Ali Tareen's losses, Sialkot distress, PKR 276.56 currency trap, Pakistani player revolt, BCCI Secretary Devajit Saikia's lifetime 6-league blacklist, and ECB's IPL-only NOC moat.
- **Act IV (`S35–S40`):** The Real Impact on IPL — Parth Jindal's "retirement package" verdict, IPL franchises' "red flag" push, cricket's LIV Golf moment, and the 2029–2030 sustainability test.
