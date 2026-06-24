"use client";

import { usePortfolio } from "@/lib/use-portfolio";
import PortfolioTable from "@/components/PortfolioTable";
import { formatCurrency, gainLossColor } from "@/lib/format";

function SummaryCard({
  label,
  value,
  className = "text-slate-100",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/40 px-5 py-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className={`mt-1 text-xl font-semibold ${className}`}>{value}</p>
    </div>
  );
}

export default function Home() {
  const { data, error, loading } = usePortfolio();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Portfolio Dashboard</h1>
          <p className="text-sm text-slate-400">
            Live market data · auto-refreshes every 15 seconds
          </p>
        </div>
        {data && (
          <p className="text-xs text-slate-500">
            Updated {new Date(data.asOf).toLocaleTimeString("en-IN")}
            {data.stale && (
              <span className="ml-2 rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">
                showing last known prices
              </span>
            )}
          </p>
        )}
      </header>

      {/* Error banner — previous data stays visible underneath. */}
      {error && (
        <div className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Couldn&apos;t refresh prices: {error}. Retrying automatically…
        </div>
      )}

      {loading && !data ? (
        <p className="text-slate-400">Loading portfolio…</p>
      ) : data ? (
        <>
          {/* Portfolio-wide totals */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryCard label="Total Investment" value={formatCurrency(data.totals.investment)} />
            <SummaryCard label="Present Value" value={formatCurrency(data.totals.presentValue)} />
            <SummaryCard
              label="Overall Gain / Loss"
              value={formatCurrency(data.totals.gainLoss)}
              className={gainLossColor(data.totals.gainLoss)}
            />
          </section>

          <PortfolioTable sectors={data.sectors} />
        </>
      ) : null}
    </main>
  );
}
