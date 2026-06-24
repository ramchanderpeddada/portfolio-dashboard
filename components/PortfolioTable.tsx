"use client";

import { useMemo } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { PortfolioRow, SectorSummary } from "@/lib/types";
import {
  formatCurrency,
  formatNumber,
  formatPercent,
  gainLossColor,
} from "@/lib/format";

const columnHelper = createColumnHelper<PortfolioRow>();

// Column definitions are declared once, outside the component, so they are not
// re-created on every render.
const columns = [
  columnHelper.accessor("particulars", {
    header: "Particulars",
    cell: (c) => <span className="font-medium text-slate-100">{c.getValue()}</span>,
  }),
  columnHelper.accessor("exchangeCode", {
    header: "NSE/BSE",
    cell: (c) => (
      <span className="text-slate-400">
        {c.getValue()}
        <span className="ml-1 text-xs text-slate-500">{c.row.original.exchange}</span>
      </span>
    ),
  }),
  columnHelper.accessor("purchasePrice", {
    header: "Buy Price",
    cell: (c) => formatCurrency(c.getValue()),
  }),
  columnHelper.accessor("quantity", {
    header: "Qty",
    cell: (c) => formatNumber(c.getValue(), 0),
  }),
  columnHelper.accessor("investment", {
    header: "Investment",
    cell: (c) => formatCurrency(c.getValue()),
  }),
  columnHelper.accessor("portfolioPercent", {
    header: "Portfolio %",
    cell: (c) => formatPercent(c.getValue()),
  }),
  columnHelper.accessor("cmp", {
    header: "CMP",
    cell: (c) => formatCurrency(c.getValue()),
  }),
  columnHelper.accessor("presentValue", {
    header: "Present Value",
    cell: (c) => formatCurrency(c.getValue()),
  }),
  columnHelper.accessor("gainLoss", {
    header: "Gain / Loss",
    cell: (c) => {
      const v = c.getValue();
      return <span className={gainLossColor(v)}>{formatCurrency(v)}</span>;
    },
  }),
  columnHelper.accessor("peRatio", {
    header: "P/E Ratio",
    cell: (c) => formatNumber(c.getValue()),
  }),
  columnHelper.accessor("latestEarnings", {
    header: "Latest EPS",
    cell: (c) => formatNumber(c.getValue()),
  }),
];

function SectorTable({ sector }: { sector: SectorSummary }) {
  const table = useReactTable({
    data: sector.rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="mb-8 overflow-x-auto rounded-lg border border-slate-800">
      {/* Sector header with roll-up summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/60 px-4 py-3">
        <h2 className="text-base font-semibold text-slate-100">{sector.sector}</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <span className="text-slate-400">
            Invested <span className="text-slate-200">{formatCurrency(sector.totalInvestment)}</span>
          </span>
          <span className="text-slate-400">
            Present <span className="text-slate-200">{formatCurrency(sector.totalPresentValue)}</span>
          </span>
          <span className="text-slate-400">
            Gain/Loss{" "}
            <span className={gainLossColor(sector.totalGainLoss)}>
              {formatCurrency(sector.totalGainLoss)}
            </span>
          </span>
        </div>
      </div>

      <table className="w-full border-collapse text-sm">
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id} className="bg-slate-900/40">
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="whitespace-nowrap px-4 py-2 text-right font-medium text-slate-400 first:text-left"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="border-t border-slate-800/60 hover:bg-slate-900/30"
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="whitespace-nowrap px-4 py-2 text-right text-slate-300 first:text-left"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PortfolioTable({ sectors }: { sectors: SectorSummary[] }) {
  // Memoise so re-renders triggered by unrelated state don't rebuild the list.
  const sectorTables = useMemo(
    () => sectors.map((s) => <SectorTable key={s.sector} sector={s} />),
    [sectors]
  );
  return <>{sectorTables}</>;
}
