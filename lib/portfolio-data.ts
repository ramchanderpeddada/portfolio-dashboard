import type { Holding } from "./types";

// Sample portfolio. In a real app this would come from the user's uploaded Excel
// sheet or a database; here it is hard-coded so the dashboard has something to show.
// Symbols use Yahoo Finance suffixes: ".NS" for NSE, ".BO" for BSE.
export const portfolio: Holding[] = [
  // ---- Financials ----
  { particulars: "HDFC Bank", symbol: "HDFCBANK.NS", exchange: "NSE", exchangeCode: "HDFCBANK", purchasePrice: 1490, quantity: 50, sector: "Financials" },
  { particulars: "ICICI Bank", symbol: "ICICIBANK.NS", exchange: "NSE", exchangeCode: "ICICIBANK", purchasePrice: 950, quantity: 60, sector: "Financials" },
  { particulars: "Bajaj Finance", symbol: "BAJFINANCE.NS", exchange: "NSE", exchangeCode: "BAJFINANCE", purchasePrice: 6800, quantity: 8, sector: "Financials" },

  // ---- Technology ----
  { particulars: "Infosys", symbol: "INFY.NS", exchange: "NSE", exchangeCode: "INFY", purchasePrice: 1450, quantity: 40, sector: "Technology" },
  { particulars: "Tata Consultancy Services", symbol: "TCS.NS", exchange: "NSE", exchangeCode: "TCS", purchasePrice: 3600, quantity: 15, sector: "Technology" },
  { particulars: "HCL Technologies", symbol: "HCLTECH.NS", exchange: "NSE", exchangeCode: "HCLTECH", purchasePrice: 1280, quantity: 30, sector: "Technology" },

  // ---- Energy ----
  { particulars: "Reliance Industries", symbol: "RELIANCE.NS", exchange: "NSE", exchangeCode: "RELIANCE", purchasePrice: 2450, quantity: 25, sector: "Energy" },
  { particulars: "NTPC", symbol: "NTPC.NS", exchange: "NSE", exchangeCode: "NTPC", purchasePrice: 330, quantity: 100, sector: "Energy" },

  // ---- Consumer ----
  { particulars: "Hindustan Unilever", symbol: "HINDUNILVR.NS", exchange: "NSE", exchangeCode: "HINDUNILVR", purchasePrice: 2400, quantity: 20, sector: "Consumer" },
  { particulars: "ITC", symbol: "ITC.NS", exchange: "NSE", exchangeCode: "ITC", purchasePrice: 410, quantity: 120, sector: "Consumer" },
];
