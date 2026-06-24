import YahooFinance from "yahoo-finance2";
const yf = new YahooFinance();
const q = await yf.quote(["HDFCBANK.NS","INFY.NS","RELIANCE.NS"]);
for (const r of q) console.log(r.symbol, "CMP:", r.regularMarketPrice, "P/E:", r.trailingPE, "EPS:", r.epsTrailingTwelveMonths);
console.log("VERIFY_OK rows:", q.length);
