import { useEffect, useState } from "react";
import SectorTable from "./components/SectorTable.jsx";
import { rupees, gainColor } from "./format.js";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  // Load the portfolio from our backend, then refresh every 15 seconds.
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/portfolio");
        if (!res.ok) throw new Error("Could not load data");
        setData(await res.json());
        setError(null);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, []);

  if (error && !data) return <p className="p-8">Error: {error}</p>;
  if (!data) return <p className="p-8">Loading portfolio…</p>;

  return (
    <main className="mx-auto max-w-7xl p-6">
      <h1 className="text-2xl font-bold">Portfolio Dashboard</h1>
      <p className="mb-6 text-sm text-slate-400">Live prices, refreshed every 15 seconds</p>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card label="Total Investment" value={rupees(data.totals.investment)} />
        <Card label="Present Value" value={rupees(data.totals.presentValue)} />
        <Card label="Overall Gain/Loss" value={rupees(data.totals.gainLoss)} color={gainColor(data.totals.gainLoss)} />
      </div>

      {data.sectors.map((sector) => (
        <SectorTable key={sector.sector} sector={sector} />
      ))}
    </main>
  );
}

function Card({ label, value, color }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={"mt-1 text-xl font-semibold " + (color || "")}>{value}</p>
    </div>
  );
}
