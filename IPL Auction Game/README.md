# 🏏 IPL Auction Arena

A multiplayer IPL mega-auction game in plain **HTML + CSS + JS** with **localStorage** for rooms (multiple tabs on one device).
No build step. Works as a static site on Netlify, Vercel or Render.

## Run locally
Open `index.html` (or run `npx serve .`). **Solo vs AI works immediately.**

## Multiplayer
No backend needed. Rooms are saved in the browser's **localStorage** and sync live between tabs/windows of the same browser (and profile). Click **Create a room**, then open the same page in another tab, enter the room code and **Join**. Rooms are not shared between different devices or browsers.

## Deploy (all three are static hosting — no build command)
| Host | Steps |
|---|---|
| **Netlify** | Drag the folder onto app.netlify.com/drop, or connect the repo. Publish dir: `.` (see `netlify.toml`) |
| **Vercel** | `npx vercel --prod` in this folder (framework: Other, no build command, output dir `.`) |
| **Render** | New → **Static Site** → Build command: *(empty)* → Publish directory: `.` |

## Features
- Create / join rooms by code or invite link, pick any of the 10 franchises, host-configurable rules (purse, timer, squad size, overseas cap, AI aggression)
- AI franchises with personalities that value players by rating, squad needs and remaining budget (also take over if a human disconnects)
- Server-synced countdown, transactional bidding (no double-bids), bid jumps, **auto-bid** with a limit
- Sets (Marquee → Batters → Keepers → All-rounders → Pacers → Spinners → Uncapped), **accelerated round** for unsold players
- Watchlist alerts, chat, emoji reactions, sound effects, confetti
- Host controls: pause/resume, sell now, skip, end; automatic **host failover**
- Results: best-XI team ratings, leaderboard, bargains/overpays, full **season + playoff simulation**

## Customise
- Data: `assets/*.csv` (real 2018–2027 retentions, auction results, player stats). Run the generator to rebuild `js/seasons.js`; ratings blend each player's price and previous-season stats.
- Franchise colours & AI/pricing logic: `js/engine.js`
- Look & feel: `css/style.css`

Player ratings are fictional game values, not official statistics. Not affiliated with the IPL or BCCI.
