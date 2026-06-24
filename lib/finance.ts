import YahooFinanceClass from "yahoo-finance2";
import type { Quote } from "./types";

// The fields we read off a Yahoo quote. (Yahoo returns many more.)
interface YahooQuote {
  symbol: string;
  regularMarketPrice?: number;
  trailingPE?: number;
  epsTrailingTwelveMonths?: number;
}

interface YahooFinanceInstance {
  quote(symbols: string[]): Promise<YahooQuote[]>;
}

// The default export is a *class* whose data methods live on the prototype, so it
// must be instantiated — `YahooFinance.quote` is undefined, `new YahooFinance().quote`
// is the real method. The bundled types model it as a static-method object, which
// doesn't match runtime, so we cast to the constructor shape we actually use.
const YahooFinanceCtor = YahooFinanceClass as unknown as new () => YahooFinanceInstance;
const yahooFinance = new YahooFinanceCtor();

// --- In-memory cache -------------------------------------------------------
// The client polls every 15s. Without a cache, every poll would hit Yahoo for
// every symbol, which risks rate-limiting / IP blocks. We cache the last good
// batch for CACHE_TTL_MS and serve it to all callers within that window.
const CACHE_TTL_MS = 12_000;

interface CacheEntry {
  data: Map<string, Quote>;
  fetchedAt: number;
}

let cache: CacheEntry | null = null;

function isFresh(entry: CacheEntry | null): entry is CacheEntry {
  return entry !== null && Date.now() - entry.fetchedAt < CACHE_TTL_MS;
}

// Fetch quotes for many symbols at once. Yahoo's `quote` endpoint accepts an
// array, so this is a single batched request rather than N requests.
async function fetchQuotes(symbols: string[]): Promise<Map<string, Quote>> {
  const result = new Map<string, Quote>();
  const quotes = await yahooFinance.quote(symbols);

  for (const q of quotes) {
    if (!q?.symbol) continue;
    result.set(q.symbol, {
      cmp: q.regularMarketPrice ?? null,
      // P/E and EPS (latest earnings) come from the same Yahoo quote payload.
      // Google Finance has no official API; see CHALLENGES.md for why we source
      // these from Yahoo instead of scraping Google.
      peRatio: q.trailingPE ?? null,
      latestEarnings: q.epsTrailingTwelveMonths ?? null,
    });
  }
  return result;
}

// Public entry point used by the API route. Returns { quotes, stale }.
// `stale` is true when a live fetch failed and we fell back to the last cache.
export async function getQuotes(
  symbols: string[]
): Promise<{ quotes: Map<string, Quote>; stale: boolean }> {
  if (isFresh(cache)) {
    return { quotes: cache.data, stale: false };
  }

  try {
    const data = await fetchQuotes(symbols);
    cache = { data, fetchedAt: Date.now() };
    return { quotes: data, stale: false };
  } catch (err) {
    console.error("[finance] live fetch failed:", err);
    // Graceful degradation: if we have any previous data, serve it and flag it
    // as stale so the UI can warn the user instead of showing nothing.
    if (cache) {
      return { quotes: cache.data, stale: true };
    }
    throw err; // No cache at all — let the API route return a 502.
  }
}
