import type { Holding } from "./types";

// Real portfolio (from the provided Excel sheet). Sold positions (Infy, Happiest
// Mind, Easemytrip) are excluded — only currently-held stocks are shown.
//
// `symbol` is the Yahoo Finance ticker used to fetch live data. NSE-listed stocks
// use the ".NS" suffix, which Yahoo serves most reliably; `exchangeCode` keeps the
// exact NSE symbol / BSE scrip code shown in the source sheet.
export const portfolio: Holding[] = [
  // ---- Financials ----
  { particulars: "HDFC Bank", symbol: "HDFCBANK.NS", exchange: "NSE", exchangeCode: "HDFCBANK", purchasePrice: 1490, quantity: 50, sector: "Financials" },
  { particulars: "Bajaj Finance", symbol: "BAJFINANCE.NS", exchange: "NSE", exchangeCode: "BAJFINANCE", purchasePrice: 6466, quantity: 15, sector: "Financials" },
  { particulars: "ICICI Bank", symbol: "ICICIBANK.NS", exchange: "BSE", exchangeCode: "532174", purchasePrice: 780, quantity: 84, sector: "Financials" },
  { particulars: "Bajaj Housing", symbol: "BAJAJHFL.NS", exchange: "BSE", exchangeCode: "544252", purchasePrice: 130, quantity: 504, sector: "Financials" },
  { particulars: "Savani Financials", symbol: "511577.BO", exchange: "BSE", exchangeCode: "511577", purchasePrice: 24, quantity: 1080, sector: "Financials" },

  // ---- Technology ----
  { particulars: "Affle India", symbol: "AFFLE.NS", exchange: "NSE", exchangeCode: "AFFLE", purchasePrice: 1151, quantity: 50, sector: "Technology" },
  { particulars: "LTI Mindtree", symbol: "LTIM.NS", exchange: "NSE", exchangeCode: "LTIM", purchasePrice: 4775, quantity: 16, sector: "Technology" },
  { particulars: "KPIT Tech", symbol: "KPITTECH.NS", exchange: "BSE", exchangeCode: "542651", purchasePrice: 672, quantity: 61, sector: "Technology" },
  { particulars: "Tata Tech", symbol: "TATATECH.NS", exchange: "BSE", exchangeCode: "544028", purchasePrice: 1072, quantity: 63, sector: "Technology" },
  { particulars: "BLS E-Services", symbol: "BLSE.NS", exchange: "BSE", exchangeCode: "544107", purchasePrice: 232, quantity: 191, sector: "Technology" },
  { particulars: "Tanla", symbol: "TANLA.NS", exchange: "BSE", exchangeCode: "532790", purchasePrice: 1134, quantity: 45, sector: "Technology" },

  // ---- Consumer ----
  { particulars: "DMart", symbol: "DMART.NS", exchange: "NSE", exchangeCode: "DMART", purchasePrice: 3777, quantity: 27, sector: "Consumer" },
  { particulars: "Tata Consumer", symbol: "TATACONSUM.NS", exchange: "BSE", exchangeCode: "532540", purchasePrice: 845, quantity: 90, sector: "Consumer" },
  { particulars: "Pidilite", symbol: "PIDILITIND.NS", exchange: "BSE", exchangeCode: "500331", purchasePrice: 2376, quantity: 36, sector: "Consumer" },

  // ---- Power ----
  { particulars: "Tata Power", symbol: "TATAPOWER.NS", exchange: "BSE", exchangeCode: "500400", purchasePrice: 224, quantity: 225, sector: "Power" },
  { particulars: "KPI Green", symbol: "KPIGREEN.NS", exchange: "BSE", exchangeCode: "542323", purchasePrice: 875, quantity: 50, sector: "Power" },
  { particulars: "Suzlon", symbol: "SUZLON.NS", exchange: "BSE", exchangeCode: "532667", purchasePrice: 44, quantity: 450, sector: "Power" },
  { particulars: "Gensol", symbol: "GENSOL.NS", exchange: "BSE", exchangeCode: "542851", purchasePrice: 998, quantity: 45, sector: "Power" },

  // ---- Pipe ----
  { particulars: "Hariom Pipes", symbol: "HARIOMPIPE.NS", exchange: "BSE", exchangeCode: "543517", purchasePrice: 580, quantity: 60, sector: "Pipe" },
  { particulars: "Astral", symbol: "ASTRAL.NS", exchange: "NSE", exchangeCode: "ASTRAL", purchasePrice: 1517, quantity: 56, sector: "Pipe" },
  { particulars: "Polycab", symbol: "POLYCAB.NS", exchange: "BSE", exchangeCode: "542652", purchasePrice: 2818, quantity: 28, sector: "Pipe" },

  // ---- Others ----
  { particulars: "Clean Science", symbol: "CLEAN.NS", exchange: "BSE", exchangeCode: "543318", purchasePrice: 1610, quantity: 32, sector: "Others" },
  { particulars: "Deepak Nitrite", symbol: "DEEPAKNTR.NS", exchange: "BSE", exchangeCode: "506401", purchasePrice: 2248, quantity: 27, sector: "Others" },
  { particulars: "Fine Organic", symbol: "FINEORG.NS", exchange: "BSE", exchangeCode: "541557", purchasePrice: 4284, quantity: 16, sector: "Others" },
  { particulars: "Gravita", symbol: "GRAVITA.NS", exchange: "BSE", exchangeCode: "533282", purchasePrice: 2037, quantity: 8, sector: "Others" },
  { particulars: "SBI Life", symbol: "SBILIFE.NS", exchange: "BSE", exchangeCode: "540719", purchasePrice: 1197, quantity: 49, sector: "Others" },
];
