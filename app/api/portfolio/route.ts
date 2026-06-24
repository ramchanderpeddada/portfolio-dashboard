import { NextResponse } from "next/server";
import { portfolio } from "@/lib/portfolio-data";
import { getQuotes } from "@/lib/finance";
import { buildPortfolio } from "@/lib/build-portfolio";

// Runs only on the server (Node runtime), so data fetching never reaches the
// browser. The client polls this endpoint every 15s.
export const dynamic = "force-dynamic"; // never statically cache; we want live data

export async function GET() {
  const symbols = portfolio.map((h) => h.symbol);

  try {
    const { cmp, stale } = await getQuotes(symbols);
    return NextResponse.json(buildPortfolio(portfolio, cmp, stale));
  } catch (err) {
    console.error("[api/portfolio] failed:", err);
    return NextResponse.json(
      { error: "Failed to fetch market data. Please try again shortly." },
      { status: 502 }
    );
  }
}
