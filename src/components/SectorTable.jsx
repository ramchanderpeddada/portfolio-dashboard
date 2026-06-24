import { rupees, number, gainColor } from "../format.js";

// One sector: a heading with totals, then a table of its stocks.
export default function SectorTable({ sector }) {
  return (
    <div className="mb-8 overflow-x-auto rounded-lg border border-slate-800">
      <div className="flex flex-wrap justify-between gap-2 bg-slate-900 px-4 py-3">
        <h2 className="font-semibold">{sector.sector}</h2>
        <div className="flex gap-6 text-sm text-slate-400">
          <span>Invested: {rupees(sector.investment)}</span>
          <span>Present: {rupees(sector.presentValue)}</span>
          <span className={gainColor(sector.gainLoss)}>Gain/Loss: {rupees(sector.gainLoss)}</span>
        </div>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400">
            <th className="px-4 py-2">Stock</th>
            <th className="px-4 py-2">NSE/BSE</th>
            <th className="px-4 py-2 text-right">Buy Price</th>
            <th className="px-4 py-2 text-right">Qty</th>
            <th className="px-4 py-2 text-right">Investment</th>
            <th className="px-4 py-2 text-right">Portfolio %</th>
            <th className="px-4 py-2 text-right">CMP</th>
            <th className="px-4 py-2 text-right">Present Value</th>
            <th className="px-4 py-2 text-right">Gain/Loss</th>
            <th className="px-4 py-2 text-right">P/E</th>
            <th className="px-4 py-2 text-right">Earnings</th>
          </tr>
        </thead>
        <tbody>
          {sector.rows.map((row) => (
            <tr key={row.symbol} className="border-t border-slate-800">
              <td className="px-4 py-2 font-medium">{row.name}</td>
              <td className="px-4 py-2 text-slate-400">{row.code} ({row.exchange})</td>
              <td className="px-4 py-2 text-right">{rupees(row.buyPrice)}</td>
              <td className="px-4 py-2 text-right">{row.qty}</td>
              <td className="px-4 py-2 text-right">{rupees(row.investment)}</td>
              <td className="px-4 py-2 text-right">{number(row.portfolioPercent)}%</td>
              <td className="px-4 py-2 text-right">{rupees(row.cmp)}</td>
              <td className="px-4 py-2 text-right">{rupees(row.presentValue)}</td>
              <td className={"px-4 py-2 text-right " + gainColor(row.gainLoss)}>{rupees(row.gainLoss)}</td>
              <td className="px-4 py-2 text-right">{number(row.pe)}</td>
              <td className="px-4 py-2 text-right">{number(row.eps)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
