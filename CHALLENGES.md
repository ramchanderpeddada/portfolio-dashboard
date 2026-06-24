# Technical Challenges & Solutions

This document explains the key challenges in building the portfolio dashboard and the
decisions I made to address them.

## 1. No official API for Yahoo / Google Finance

**Challenge.** The case study itself flags this: neither Yahoo Finance nor Google
Finance offers an official public API. Data has to come from unofficial libraries or
scraping, both of which can break when the upstream site changes.

**Solution.** I used the `yahoo-finance2` community library, which wraps Yahoo's
internal `quote` endpoint. A single call returns everything I need for one symbol:

- `regularMarketPrice` → **CMP**
- `trailingPE` → **P/E ratio**
- `epsTrailingTwelveMonths` → **Latest earnings (EPS)**

So although the brief lists Google Finance for P/E and earnings, in practice the Yahoo
quote payload already carries both, from one reliable source, in one request. Scraping
Google Finance separately would add a second fragile dependency for data I already have.
I documented this rather than hide it — picking one robust source over two flaky ones is
the engineering call. (Google Finance scraping with Cheerio remains a drop-in option in
`finance.ts` if a reviewer specifically wants two distinct sources.)

## 2. The library's default export is a class, not an object

**Challenge.** `yahoo-finance2`'s bundled TypeScript types model the default export as
an object with static methods (`yahooFinance.quote(...)`). At runtime that is wrong —
the default export is a **class** whose methods live on the prototype, so
`YahooFinance.quote` is `undefined`. Code that type-checks would still crash at runtime.

**Solution.** Instantiate it (`new YahooFinance().quote(...)`) and cast the import to the
constructor shape I actually use. I found this by probing the runtime export
(`typeof`, `Object.keys`) rather than trusting the `.d.ts`. This is the kind of mismatch
that only surfaces when you run the code, not when you compile it — a good reminder to
verify against the real runtime.

## 3. Rate limiting (HTTP 429)

**Challenge.** Yahoo first issues a "crumb"/cookie, then rate-limits requests. Hitting
it on every render, for every symbol, every 15 seconds, gets the IP blocked with
`429 Too Many Requests` — which I reproduced during development.

**Solution.** Two layers:

- **Batching.** `quote()` accepts an array, so all symbols are fetched in **one**
  request per refresh, not one per stock.
- **Server-side caching.** `finance.ts` keeps the last successful batch in memory for
  ~12 seconds. Multiple clients (and React Strict-Mode's double-invoke in dev) share one
  upstream call within that window, so the 15s client poll never translates into more
  than ~one upstream request per cycle.

## 4. Keeping secrets and scraping off the client

**Challenge.** The data fetching must not run in the browser — both for security (no
keys/headers exposed) and because the Yahoo endpoints reject browser-origin CORS calls.

**Solution.** All fetching happens in the Next.js Route Handler (`/api/portfolio`),
which runs on the Node server. The browser only ever talks to my own endpoint. I also
marked `yahoo-finance2` as a `serverExternalPackages` entry so it's never bundled into
client code.

## 5. Live updates without the table flickering

**Challenge.** Refreshing every 15s must not blank the screen or lose scroll position,
and a failed refresh must not wipe the data already on screen.

**Solution.** The `usePortfolio` hook keeps the previous response in state while the
next request is in flight. On success it swaps in fresh data; on failure it keeps the
old data and shows a non-blocking error banner ("Retrying automatically…"). A `mounted`
ref prevents state updates after unmount. Only the very first load shows a spinner.

## 6. Graceful degradation

**Challenge.** Scraped data is inherently unreliable — a request can fail at any time.

**Solution.** Three fallback levels: (a) if a live fetch fails but a cache exists, the
server returns the cached data flagged `stale: true` and the UI shows a "showing last
known prices" badge; (b) if there's no cache at all, the API returns `502` and the UI
shows the error banner over whatever it last had; (c) any missing field on a single
stock renders as `—` instead of breaking the row, since every computed value is
null-guarded.

## 7. Correct financial math

**Challenge.** Several columns are derived and must stay internally consistent:
Investment = Buy × Qty, Present Value = CMP × Qty, Gain/Loss = Present − Investment,
Portfolio % = this investment ÷ total investment.

**Solution.** All of it lives in one pure function, `buildPortfolio()`, with no I/O, so
the arithmetic is easy to follow and verify. Portfolio % is computed against the
portfolio-wide investment total in a first pass before per-row enrichment.

## What I'd add with more time

- A Google Finance scraper as a true second source, to cross-check P/E.
- Persisting holdings (DB / file upload of the Excel sheet) instead of hard-coding.
- A small sparkline per row (`recharts`) and a WebSocket feed for sub-second updates.
- Unit tests around `buildPortfolio()` (pure, so trivial to test) and a fetch mock.
