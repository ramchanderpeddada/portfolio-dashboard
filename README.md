# Portfolio Dashboard

A dynamic portfolio dashboard that shows your stock holdings with **live market data**,
grouped by sector, refreshing automatically every 15 seconds.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. The Next.js
API route acts as the Node.js backend that talks to the market data source, so no
financial API ever runs in the browser.

## Features

- **Live holdings table** — Particulars, Buy Price, Qty, Investment, Portfolio %,
  NSE/BSE code, CMP, Present Value, Gain/Loss, P/E ratio, Latest EPS.
- **Auto-refresh** — CMP, Present Value and Gain/Loss update every 15 seconds.
- **Colour coding** — gains in green, losses in red.
- **Sector grouping** — stocks grouped by sector (Financials, Technology, …) with
  per-sector Investment / Present Value / Gain-Loss totals, plus portfolio-wide totals.
- **Resilient** — server-side caching to avoid rate limits, graceful error handling,
  and a "last known prices" fallback if a refresh fails.
- **Responsive** — adapts from mobile to desktop; wide tables scroll horizontally.

## Tech stack

| Layer        | Choice                                              |
| ------------ | --------------------------------------------------- |
| Framework    | Next.js 15 (App Router)                             |
| Language     | TypeScript                                          |
| Styling      | Tailwind CSS v4                                     |
| Table        | TanStack Table (`@tanstack/react-table`)            |
| Market data  | Yahoo Finance public chart endpoint (no API key)     |
| Backend      | Next.js Route Handler (`/api/portfolio`) — Node     |

## Project structure

```
app/
  api/portfolio/route.ts   # Node backend: fetches quotes, returns computed portfolio JSON
  page.tsx                 # Dashboard UI (client component, 15s polling)
  layout.tsx, globals.css
components/
  PortfolioTable.tsx       # Sector-grouped table built with TanStack Table
lib/
  types.ts                 # Shared TypeScript types
  portfolio-data.ts        # The holdings (sample data — swap for the real sheet)
  finance.ts               # Yahoo chart-endpoint fetch + in-memory cache + stale fallback
  build-portfolio.ts       # Pure: holdings + quotes -> computed rows, sectors, totals
  format.ts                # Currency / number / colour helpers
  use-portfolio.ts         # Client hook: polls the API every 15s
```

## Data flow

1. The browser mounts `page.tsx`, which calls `usePortfolio()`.
2. `usePortfolio` fetches `GET /api/portfolio` immediately, then every 15s.
3. The route handler reads the holdings, calls `getQuotes()` (Yahoo, cached ~12s),
   then `buildPortfolio()` computes Investment, Present Value, Gain/Loss, Portfolio %,
   groups by sector and sums the totals.
4. The UI renders the grouped table and colour-codes gains/losses.

All derived numbers are computed in `build-portfolio.ts`, which is a pure function —
no network, easy to read and test.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Configuring your portfolio

Edit `lib/portfolio-data.ts`. Each holding needs a Yahoo Finance `symbol`
(`.NS` suffix for NSE, `.BO` for BSE), e.g. `RELIANCE.NS`, plus the buy price,
quantity and sector.

## Deployment

Deploys to **Vercel** with zero config (it auto-detects Next.js). Push the repo to
GitHub, import it on Vercel, deploy. The `/api/portfolio` route runs as a serverless
Node function. Netlify works too via its Next.js adapter.

## Notes on the data source

Yahoo and Google Finance have no official public API. Live price (CMP) is read from
Yahoo's **public chart endpoint** (no auth, works from cloud IPs). P/E and latest
earnings are quarterly fundamentals served as reference data with each holding. See
[`CHALLENGES.md`](./CHALLENGES.md) for the production datacenter-IP issue and the fix.
