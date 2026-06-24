// Node serverless function (the backend). Fetches live prices from Yahoo's public
// chart endpoint, computes the portfolio numbers, and returns JSON to the React app.

const holdings = [
  // Financials
  { name: "HDFC Bank", symbol: "HDFCBANK.NS", exchange: "NSE", code: "HDFCBANK", buyPrice: 1490, qty: 50, sector: "Financials", pe: 18.69, eps: 91.02 },
  { name: "Bajaj Finance", symbol: "BAJFINANCE.NS", exchange: "NSE", code: "BAJFINANCE", buyPrice: 6466, qty: 15, sector: "Financials", pe: 32.63, eps: 257.8 },
  { name: "ICICI Bank", symbol: "ICICIBANK.NS", exchange: "BSE", code: "532174", buyPrice: 780, qty: 84, sector: "Financials", pe: 17.68, eps: 68.72 },
  { name: "Bajaj Housing", symbol: "BAJAJHFL.NS", exchange: "BSE", code: "544252", buyPrice: 130, qty: 504, sector: "Financials", pe: 85.72, eps: 2.53 },
  { name: "Savani Financials", symbol: "511577.BO", exchange: "BSE", code: "511577", buyPrice: 24, qty: 1080, sector: "Financials", pe: null, eps: null },
  // Technology
  { name: "Affle India", symbol: "AFFLE.NS", exchange: "NSE", code: "AFFLE", buyPrice: 1151, qty: 50, sector: "Technology", pe: 55.53, eps: 26.11 },
  { name: "LTI Mindtree", symbol: "LTIM.NS", exchange: "NSE", code: "LTIM", buyPrice: 4775, qty: 16, sector: "Technology", pe: 34.69, eps: 145.92 },
  { name: "KPIT Tech", symbol: "KPITTECH.NS", exchange: "BSE", code: "542651", buyPrice: 672, qty: 61, sector: "Technology", pe: 46.57, eps: 27.77 },
  { name: "Tata Tech", symbol: "TATATECH.NS", exchange: "BSE", code: "544028", buyPrice: 1072, qty: 63, sector: "Technology", pe: 41.68, eps: 15.88 },
  { name: "BLS E-Services", symbol: "BLSE.NS", exchange: "BSE", code: "544107", buyPrice: 232, qty: 191, sector: "Technology", pe: 26.3, eps: 5.8 },
  { name: "Tanla", symbol: "TANLA.NS", exchange: "BSE", code: "532790", buyPrice: 1134, qty: 45, sector: "Technology", pe: 11.64, eps: 39.48 },
  // Consumer
  { name: "DMart", symbol: "DMART.NS", exchange: "NSE", code: "DMART", buyPrice: 3777, qty: 27, sector: "Consumer", pe: 82.63, eps: 41.75 },
  { name: "Tata Consumer", symbol: "TATACONSUM.NS", exchange: "BSE", code: "532540", buyPrice: 845, qty: 90, sector: "Consumer", pe: 26.56, eps: 134.77 },
  { name: "Pidilite", symbol: "PIDILITIND.NS", exchange: "BSE", code: "500331", buyPrice: 2376, qty: 36, sector: "Consumer", pe: 71.13, eps: 38.36 },
  // Power
  { name: "Tata Power", symbol: "TATAPOWER.NS", exchange: "BSE", code: "500400", buyPrice: 224, qty: 225, sector: "Power", pe: 29.36, eps: 11.94 },
  { name: "KPI Green", symbol: "KPIGREEN.NS", exchange: "BSE", code: "542323", buyPrice: 875, qty: 50, sector: "Power", pe: 29.26, eps: 13.75 },
  { name: "Suzlon", symbol: "SUZLON.NS", exchange: "BSE", code: "532667", buyPrice: 44, qty: 450, sector: "Power", pe: 61.25, eps: 0.84 },
  { name: "Gensol", symbol: "GENSOL.NS", exchange: "BSE", code: "542851", buyPrice: 998, qty: 45, sector: "Power", pe: 39.51, eps: 5.57 },
  // Pipe
  { name: "Hariom Pipes", symbol: "HARIOMPIPE.NS", exchange: "BSE", code: "543517", buyPrice: 580, qty: 60, sector: "Pipe", pe: 17.98, eps: 19.78 },
  { name: "Astral", symbol: "ASTRAL.NS", exchange: "NSE", code: "ASTRAL", buyPrice: 1517, qty: 56, sector: "Pipe", pe: 67.13, eps: 19.59 },
  { name: "Polycab", symbol: "POLYCAB.NS", exchange: "BSE", code: "542652", buyPrice: 2818, qty: 28, sector: "Pipe", pe: 40.91, eps: 121.97 },
  // Others
  { name: "Clean Science", symbol: "CLEAN.NS", exchange: "BSE", code: "543318", buyPrice: 1610, qty: 32, sector: "Others", pe: 50.37, eps: 24.52 },
  { name: "Deepak Nitrite", symbol: "DEEPAKNTR.NS", exchange: "BSE", code: "506401", buyPrice: 2248, qty: 27, sector: "Others", pe: 41.86, eps: 37.26 },
  { name: "Fine Organic", symbol: "FINEORG.NS", exchange: "BSE", code: "541557", buyPrice: 4284, qty: 16, sector: "Others", pe: 41.86, eps: 37.26 },
  { name: "Gravita", symbol: "GRAVITA.NS", exchange: "BSE", code: "533282", buyPrice: 2037, qty: 8, sector: "Others", pe: 41.86, eps: 37.26 },
  { name: "SBI Life", symbol: "SBILIFE.NS", exchange: "BSE", code: "540719", buyPrice: 1197, qty: 49, sector: "Others", pe: null, eps: -5.82 },
];

// Get the current price for one stock from Yahoo's public chart endpoint.
async function getPrice(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) return null;
  const data = await res.json();
  const price = data?.chart?.result?.[0]?.meta?.regularMarketPrice;
  return typeof price === "number" ? price : null;
}

export default async function handler(req, res) {
  // Fetch all prices at once.
  const prices = await Promise.all(holdings.map((h) => getPrice(h.symbol).catch(() => null)));

  const totalInvestment = holdings.reduce((sum, h) => sum + h.buyPrice * h.qty, 0);

  const rows = holdings.map((h, i) => {
    const cmp = prices[i];
    const investment = h.buyPrice * h.qty;
    const presentValue = cmp === null ? null : cmp * h.qty;
    const gainLoss = presentValue === null ? null : presentValue - investment;
    return {
      ...h,
      cmp,
      investment,
      presentValue,
      gainLoss,
      portfolioPercent: (investment / totalInvestment) * 100,
    };
  });

  // Group rows by sector with per-sector totals.
  const sectors = [];
  for (const row of rows) {
    let group = sectors.find((s) => s.sector === row.sector);
    if (!group) {
      group = { sector: row.sector, rows: [], investment: 0, presentValue: 0, gainLoss: 0 };
      sectors.push(group);
    }
    group.rows.push(row);
    group.investment += row.investment;
    group.presentValue += row.presentValue || 0;
    group.gainLoss += row.gainLoss || 0;
  }

  const totals = {
    investment: totalInvestment,
    presentValue: rows.reduce((s, r) => s + (r.presentValue || 0), 0),
    gainLoss: rows.reduce((s, r) => s + (r.gainLoss || 0), 0),
  };

  res.status(200).json({ sectors, totals, updatedAt: new Date().toISOString() });
}
