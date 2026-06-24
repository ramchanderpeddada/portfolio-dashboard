import type {
  Holding,
  CmpMap,
  PortfolioRow,
  SectorSummary,
  PortfolioResponse,
} from "./types";

// Pure function: given the static holdings and the live price map, compute every
// derived value, group by sector, and roll up the totals. No I/O here so the math
// is easy to reason about (and unit-test).
export function buildPortfolio(
  holdings: Holding[],
  cmpMap: CmpMap,
  stale: boolean
): PortfolioResponse {
  // 1. Total invested across the whole portfolio — needed for Portfolio %.
  const totalInvestment = holdings.reduce(
    (sum, h) => sum + h.purchasePrice * h.quantity,
    0
  );

  // 2. Enrich each holding into a fully computed row.
  const rows: PortfolioRow[] = holdings.map((h) => {
    const investment = h.purchasePrice * h.quantity;
    const cmp = cmpMap.get(h.symbol) ?? null;
    const presentValue = cmp !== null ? cmp * h.quantity : null;
    const gainLoss = presentValue !== null ? presentValue - investment : null;

    return {
      ...h, // carries peRatio + latestEarnings through
      investment,
      cmp,
      presentValue,
      gainLoss,
      portfolioPercent:
        totalInvestment > 0 ? (investment / totalInvestment) * 100 : 0,
    };
  });

  // 3. Group rows by sector and compute per-sector summaries.
  const bySector = new Map<string, PortfolioRow[]>();
  for (const row of rows) {
    const group = bySector.get(row.sector) ?? [];
    group.push(row);
    bySector.set(row.sector, group);
  }

  const sectors: SectorSummary[] = [...bySector.entries()].map(
    ([sector, sectorRows]) => ({
      sector,
      totalInvestment: sectorRows.reduce((s, r) => s + r.investment, 0),
      totalPresentValue: sectorRows.reduce((s, r) => s + (r.presentValue ?? 0), 0),
      totalGainLoss: sectorRows.reduce((s, r) => s + (r.gainLoss ?? 0), 0),
      rows: sectorRows,
    })
  );

  // 4. Portfolio-wide totals.
  const totals = {
    investment: totalInvestment,
    presentValue: rows.reduce((s, r) => s + (r.presentValue ?? 0), 0),
    gainLoss: rows.reduce((s, r) => s + (r.gainLoss ?? 0), 0),
  };

  return { sectors, totals, asOf: new Date().toISOString(), stale };
}
