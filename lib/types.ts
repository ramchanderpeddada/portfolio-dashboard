// A single holding as entered by the investor (the "static" data, e.g. from the Excel sheet).
export interface Holding {
  particulars: string; // Stock name shown in the table
  symbol: string; // Yahoo Finance ticker, e.g. "RELIANCE.NS" (.NS = NSE, .BO = BSE)
  exchange: "NSE" | "BSE";
  exchangeCode: string; // The plain NSE/BSE code shown to the user
  purchasePrice: number;
  quantity: number;
  sector: string;
}

// Live values fetched from the market for one symbol.
export interface Quote {
  cmp: number | null; // Current Market Price
  peRatio: number | null; // Price / Earnings ratio
  latestEarnings: number | null; // Trailing twelve-month EPS
}

// A fully computed row: the holding + live quote + all derived numbers.
export interface PortfolioRow extends Holding {
  investment: number; // purchasePrice * quantity
  cmp: number | null;
  presentValue: number | null; // cmp * quantity
  gainLoss: number | null; // presentValue - investment
  portfolioPercent: number; // this row's investment as a % of the whole portfolio
  peRatio: number | null;
  latestEarnings: number | null;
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
  stale: boolean; // true when the server served cached data after a fetch failure
}
