// A single holding as entered by the investor (the "static" data, e.g. from the Excel sheet).
export interface Holding {
  particulars: string; // Stock name shown in the table
  symbol: string; // Yahoo Finance ticker, e.g. "RELIANCE.NS" (.NS = NSE, .BO = BSE)
  exchange: "NSE" | "BSE";
  exchangeCode: string; // The plain NSE/BSE code shown to the user
  purchasePrice: number;
  quantity: number;
  sector: string;
  // P/E ratio and latest EPS are quarterly fundamentals (not intraday), supplied as
  // reference values. Live CMP is fetched per request; see lib/finance.ts.
  peRatio: number | null;
  latestEarnings: number | null;
}

// Live price map: Yahoo symbol -> Current Market Price (null if unavailable).
export type CmpMap = Map<string, number | null>;

// A fully computed row: the holding + live price + all derived numbers.
export interface PortfolioRow extends Holding {
  investment: number; // purchasePrice * quantity
  cmp: number | null;
  presentValue: number | null; // cmp * quantity
  gainLoss: number | null; // presentValue - investment
  portfolioPercent: number; // this row's investment as a % of the whole portfolio
}

// Per-sector roll-up shown above each group of rows.
export interface SectorSummary {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  rows: PortfolioRow[];
}

// The full API response.
export interface PortfolioResponse {
  sectors: SectorSummary[];
  totals: {
    investment: number;
    presentValue: number;
    gainLoss: number;
  };
  asOf: string; // ISO timestamp of when the data was fetched
  stale: boolean; // true when no live price could be fetched (served last-known / placeholders)
}
