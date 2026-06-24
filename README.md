# Portfolio Dashboard

A React app that shows my stock portfolio with live prices, grouped by sector and
refreshed every 15 seconds.

## Stack

- **React** (with Vite) for the frontend
- **Tailwind CSS** for styling
- **Node** serverless function (`/api/portfolio`) for the backend, which fetches the
  prices and does the calculations

## How it works

1. The React app (`src/App.jsx`) calls `GET /api/portfolio` when it loads, then again
   every 15 seconds.
2. The backend (`api/portfolio.js`) fetches the current price of each stock from Yahoo
   Finance, calculates investment / present value / gain-loss / portfolio %, groups the
   stocks by sector, and returns it all as JSON.
3. The app renders the summary cards and one table per sector. Gains are green, losses
   are red.

I keep the data fetching on the backend because the browser can't call Yahoo directly
(CORS), and so no external URLs are exposed to the client.

## Project structure

```
api/portfolio.js                 backend: fetch prices + calculations
src/App.jsx                      main page: loads data, 15s refresh, summary cards
src/components/SectorTable.jsx   one table per sector
src/format.js                    rupee / number / colour helpers
src/index.css                    Tailwind + base styles
```

## Run locally

```
npm install
npm run dev
```

That opens the React app on http://localhost:5173. The `/api/portfolio` function runs on
Vercel; to run the API locally too, use `npx vercel dev`, which serves both the React app
and the function together.

## Deploy

Hosted on Vercel. Push to GitHub and import the repo on Vercel — it builds the Vite app
and runs `api/portfolio.js` as a serverless function automatically.

## Note on the data source

Yahoo Finance has no official public API, so prices come from its public chart endpoint
(`query1.finance.yahoo.com/v8/finance/chart/<symbol>`), which needs no API key. P/E and
latest earnings are quarterly figures kept alongside each holding. See CHALLENGES.md.
