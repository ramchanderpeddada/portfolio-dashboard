# Technical Challenges & Solutions

This document explains the key challenges in building the portfolio dashboard and the
decisions I made to address them.

## 1. No official API for Yahoo / Google Finance

**Challenge.** The case study flags this up front: neither Yahoo Finance nor Google
Finance has an official public API. Data has to come from unofficial endpoints, which
can change or be rate-limited.

**Solution.** Live price (CMP) is read from Yahoo's **public chart endpoint**
(`query1.finance.yahoo.com/v8/finance/chart/<symbol>`) — the same endpoint Yahoo's own
website uses to draw charts. It returns `meta.regularMarketPrice` and, crucially, needs
no authentication. P/E ratio and latest earnings are quarterly fundamentals (they don't
change intraday), so they're served as reference values alongside each holding rather
than re-scraped on every 15-second tick.

## 2. The production-only failure: Yahoo blocks datacenter IPs (the big one)

**Challenge.** My first version used the popular `yahoo-finance2` library. It worked in
some local runs, **built clean, and passed type-checks — then returned HTTP 502 on every
request once deployed to Vercel.** This is the most important thing I learned on this
assignment.

**Root cause.** `yahoo-finance2` calls Yahoo's *crumb-gated* quote endpoint (it first
fetches a "crumb" token + cookie, then the quote). Yahoo aggressively rate-limits and
blocks that endpoint from **datacenter IP ranges** (Vercel, AWS, etc.) with `429 / 401`.
So the exact code that compiled and looked correct failed in production, because the
failure was environmental, not logical.

**Solution.** I switched the live-price path to the **public chart endpoint**, which is
not crumb-gated and works from cloud IPs. I confirmed it by hitting it directly from the
server (it returns prices reliably) before rewiring. Lesson: **a green build is not proof
a networked feature works — you have to exercise the real runtime, in the real
environment.**

## 3. Rate limiting & not hammering the source

**Challenge.** The client polls every 15 seconds, for 26 symbols. Naively that's a burst
of requests on a loop and a fast route to being throttled.

**Solution.** Two layers in `lib/finance.ts`:
- **Server-side cache** — the last good price map is held in memory for ~12s, so multiple
  client polls (and React Strict-Mode's double render in dev) collapse onto roughly one
  upstream fetch per cycle.
- **Parallel + isolated fetches** — all symbols are fetched concurrently with
  `Promise.all`, and a single symbol failing returns `null` for just that stock (shown as
  "—") instead of failing the whole table.

## 4. Keeping data fetching off the client

**Challenge.** Fetching must not happen in the browser — for security and because Yahoo's
endpoints reject browser-origin (CORS) calls.

**Solution.** All fetching runs in the Next.js Route Handler (`/api/portfolio`) on the
Node server. The browser only talks to my own endpoint and never sees an external URL.

## 5. Live updates without the table flickering

**Challenge.** Refreshing every 15s must not blank the screen or wipe data on a failed
refresh.

**Solution.** The `usePortfolio` hook keeps the previous response on screen while the
next request is in flight; on success it swaps in fresh data, on failure it keeps the old
data and shows a non-blocking banner. A `mounted` ref avoids post-unmount state updates,
and only the very first load shows a spinner.

## 6. Graceful degradation

If every live fetch fails, the server returns the last good cache flagged `stale` (the UI
shows a "last known prices" badge); any missing single value renders as "—" because every
derived figure is null-guarded. The dashboard never hard-crashes on bad upstream data.

## 7. Correct financial math

Investment = Buy × Qty, Present Value = CMP × Qty, Gain/Loss = Present − Investment,
Portfolio % = this investment ÷ total investment. All of it lives in one pure function,
`buildPortfolio()` (no I/O), so the arithmetic is easy to follow and test. Note some
holdings show large losses because the purchase price predates corporate actions (stock
splits / bonuses, e.g. HDFC Bank, Bajaj Finance) — a real data nuance, not a bug.

## What I'd add with more time

- A second source (e.g. NSE/BSE official quote pages) to cross-check prices.
- Persisting holdings via DB or an Excel upload instead of a static file.
- Live P/E via Yahoo's quoteSummary with a server-side cookie jar, or a proxy, to bypass
  the datacenter block.
- Unit tests around `buildPortfolio()` and a sparkline per row.
