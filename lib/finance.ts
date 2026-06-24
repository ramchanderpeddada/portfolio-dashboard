import type { CmpMap } from "./types";

// --- Why this uses the chart endpoint, not yahoo-finance2 ------------------
// Yahoo has no official public API. The popular `yahoo-finance2` library calls
// Yahoo's "crumb"-gated quote endpoint, which Yahoo rate-limits and blocks from
// datacenter IPs (Vercel, AWS, etc.) -> HTTP 429/401 in production. Yahoo's
// public chart endpoint (used by their own charts) needs no crumb and works from
// anywhere, so we read the live price (CMP) from it. P/E and latest earnings are
// quarterly fundamentals served as reference data alongside the holdings.

const CACHE_TTL_MS = 12_000;

interface CacheEntry {
  data: CmpMap;
  fetchedAt: number;
}
let cache: CacheEntry | null = null;

const chartUrl = (symbol: string) =>
  `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`;

async function fetchCmp(symbol: string): Promise<number | null> {
  const res = await fetch(chartUrl(symbol), {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; PortfolioDashboard/1.0)" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`chart ${symbol} -> ${res.status}`);
  const json = await res.json();
  const price = json?.chart?.result?.[0]?.meta?.regularMarketPrice;
  return typeof price === "number" ? price : null;
}

// Fetch all symbols in parallel. A single symbol failing yields null for that
// symbol (rendered as "—") instead of failing the whole batch.
async function fetchAll(symbols: string[]): Promise<CmpMap> {
  const entries = await Promise.all(
    symbols.map(async (s): Promise<[string, number | null]> => {
      try {
        return [s, await fetchCmp(s)];
      } catch (err) {
        console.error("[finance] price fetch failed:", err);
        return [s, null];
      }
    })
  );
  return new Map(entries);
}

// Public entry point. Returns the price map + a `stale` flag. Caches the last
// good batch for CACHE_TTL_MS so the 15s client poll never hammers Yahoo.
export async function getQuotes(
  symbols: string[]
): Promise<{ cmp: CmpMap; stale: boolean }> {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return { cmp: cache.data, stale: false };
  }

  const data = await fetchAll(symbols);
  const anyLive = [...data.values()].some((v) => v !== null);

  if (anyLive) {
    cache = { data, fetchedAt: Date.now() };
    return { cmp: data, stale: false };
  }

  // Total failure: serve the last good cache if we have one, flagged stale.
  if (cache) return { cmp: cache.data, stale: true };
  return { cmp: data, stale: true };
}
