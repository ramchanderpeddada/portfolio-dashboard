import type { Holding } from "./types";

// Real portfolio (from the provided Excel sheet). Sold positions (Infy, Happiest
// Mind, Easemytrip) are excluded — only currently-held stocks are shown.
//
// `symbol` is the Yahoo Finance ticker used to fetch the live price. NSE-listed
// stocks use the ".NS" suffix (most reliable on Yahoo); `exchangeCode` keeps the
// exact NSE symbol / BSE scrip code from the source sheet. `peRatio` and
// `latestEarnings` are quarterly fundamentals carried from the sheet.
export const portfolio: Holding[] = [
  // ---- Financials ----
  { particulars: "HDFC Bank", symbol: "HDFCBANK.NS", exchange: "NSE", exchangeCode: "HDFCBANK", purchasePrice: 1490, quantity: 50, sector: "Financials", peRatio: 18.69, latestEarnings: 91.02 },
  { particulars: "Bajaj Finance", symbol: "BAJFINANCE.NS", exchange: "NSE", exchangeCode: "BAJFINANCE", purchasePrice: 6466, quantity: 15, sector: "Financials", peRatio: 32.63, latestEarnings: 257.8 },
  { particulars: "ICICI Bank", symbol: "ICICIBANK.NS", exchange: "BSE", exchangeCode: "532174", purchasePrice: 780, quantity: 84, sector: "Financials", peRatio: 17.68, latestEarnings: 68.72 },
  { particulars: "Bajaj Housing", symbol: "BAJAJHFL.NS", exchange: "BSE", exchangeCode: "544252", purchasePrice: 130, quantity: 504, sector: "Financials", peRatio: 85.72, latestEarnings: 2.53 },
  { particulars: "Savani Financials", symbol: "511577.BO", exchange: "BSE", exchangeCode: "511577", purchasePrice: 24, quantity: 1080, sector: "Financials", peRatio: null, latestEarnings: null },

  // ---- Technology ----
  { particulars: "Affle India", symbol: "AFFLE.NS", exchange: "NSE", exchangeCode: "AFFLE", purchasePrice: 1151, quantity: 50, sector: "Technology", peRatio: 55.53, latestEarnings: 26.11 },
  { particulars: "LTI Mindtree", symbol: "LTIM.NS", exchange: "NSE", exchangeCode: "LTIM", purchasePrice: 4775, quantity: 16, sector: "Technology", peRatio: 34.69, latestEarnings: 145.92 },
  { particulars: "KPIT Tech", symbol: "KPITTECH.NS", exchange: "BSE", exchangeCode: "542651", purchasePrice: 672, quantity: 61, sector: "Technology", peRatio: 46.57, latestEarnings: 27.77 },
  { particulars: "Tata Tech", symbol: "TATATECH.NS", exchange: "BSE", exchangeCode: "544028", purchasePrice: 1072, quantity: 63, sector: "Technology", peRatio: 41.68, latestEarnings: 15.88 },
  { particulars: "BLS E-Services", symbol: "BLSE.NS", exchange: "BSE", exchangeCode: "544107", purchasePrice: 232, quantity: 191, sector: "Technology", peRatio: 26.3, latestEarnings: 5.8 },
  { particulars: "Tanla", symbol: "TANLA.NS", exchange: "BSE", exchangeCode: "532790", purchasePrice: 1134, quantity: 45, sector: "Technology", peRatio: 11.64, latestEarnings: 39.48 },

  // ---- Consumer ----
  { particulars: "DMart", symbol: "DMART.NS", exchange: "NSE", exchangeCode: "DMART", purchasePrice: 3777, quantity: 27, sector: "Consumer", peRatio: 82.63, latestEarnings: 41.75 },
  { particulars: "Tata Consumer", symbol: "TATACONSUM.NS", exchange: "BSE", exchangeCode: "532540", purchasePrice: 845, quantity: 90, sector: "Consumer", peRatio: 26.56, latestEarnings: 134.77 },
  { particulars: "Pidilite", symbol: "PIDILITIND.NS", exchange: "BSE", exchangeCode: "500331", purchasePrice: 2376, quantity: 36, sector: "Consumer", peRatio: 71.13, latestEarnings: 38.36 },

  // ---- Power ----
  { particulars: "Tata Power", symbol: "TATAPOWER.NS", exchange: "BSE", exchangeCode: "500400", purchasePrice: 224, quantity: 225, sector: "Power", peRatio: 29.36, latestEarnings: 11.94 },
  { particulars: "KPI Green", symbol: "KPIGREEN.NS", exchange: "BSE", exchangeCode: "542323", purchasePrice: 875, quantity: 50, sector: "Power", peRatio: 29.26, latestEarnings: 13.75 },
  { particulars: "Suzlon", symbol: "SUZLON.NS", exchange: "BSE", exchangeCode: "532667", purchasePrice: 44, quantity: 450, sector: "Power", peRatio: 61.25, latestEarnings: 0.84 },
  { particulars: "Gensol", symbol: "GENSOL.NS", exchange: "BSE", exchangeCode: "542851", purchasePrice: 998, quantity: 45, sector: "Power", peRatio: 39.51, latestEarnings: 5.57 },

  // ---- Pipe ----
  { particulars: "Hariom Pipes", symbol: "HARIOMPIPE.NS", exchange: "BSE", exchangeCode: "543517", purchasePrice: 580, quantity: 60, sector: "Pipe", peRatio: 17.98, latestEarnings: 19.78 },
  { particulars: "Astral", symbol: "ASTRAL.NS", exchange: "NSE", exchangeCode: "ASTRAL", purchasePrice: 1517, quantity: 56, sector: "Pipe", peRatio: 67.13, latestEarnings: 19.59 },
  { particulars: "Polycab", symbol: "POLYCAB.NS", exchange: "BSE", exchangeCode: "542652", purchasePrice: 2818, quantity: 28, sector: "Pipe", peRatio: 40.91, latestEarnings: 121.97 },

  // ---- Others ----
  { particulars: "Clean Science", symbol: "CLEAN.NS", exchange: "BSE", exchangeCode: "543318", purchasePrice: 1610, quantity: 32, sector: "Others", peRatio: 50.37, latestEarnings: 24.52 },
  { particulars: "Deepak Nitrite", symbol: "DEEPAKNTR.NS", exchange: "BSE", exchangeCode: "506401", purchasePrice: 2248, quantity: 27, sector: "Others", peRatio: 41.86, latestEarnings: 37.26 },
  { particulars: "Fine Organic", symbol: "FINEORG.NS", exchange: "BSE", exchangeCode: "541557", purchasePrice: 4284, quantity: 16, sector: "Others", peRatio: 41.86, latestEarnings: 37.26 },
  { particulars: "Gravita", symbol: "GRAVITA.NS", exchange: "BSE", exchangeCode: "533282", purchasePrice: 2037, quantity: 8, sector: "Others", peRatio: 41.86, latestEarnings: 37.26 },
  { particulars: "SBI Life", symbol: "SBILIFE.NS", exchange: "BSE", exchangeCode: "540719", purchasePrice: 1197, quantity: 49, sector: "Others", peRatio: null, latestEarnings: -5.82 },
];
