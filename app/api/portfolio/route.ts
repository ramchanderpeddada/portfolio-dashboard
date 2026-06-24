import { NextResponse } from "next/server";
import { portfolio } from "@/lib/portfolio-data";
import { getQuotes } from "@/lib/finance";
import { buildPortfolio } from "@/lib/build-portfolio";

// This route runs only on the server (Node runtime), so the Yahoo calls and any
// future API keys never reach the browser. The client fetches this endpoint.
export const dynamic = "force-dynamic"; // never statically cache; we want live data

export async function GET() {
  const symbols = portfolio.map((h) => h.symbol);

  try {
    const { quotes, stale } = await getQuotes(symbols);
    const data = buildPortfolio(portfolio, quotes, stale);
    return NextResponse.json(data);
  } catch (err) {
    console.error("[api/portfolio] failed:", err);
    return NextResponse.json(
      { error: "Failed to fetch market data. Please try again shortly." },
      { status: 502 }
    );
  }
}
