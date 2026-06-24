// Format a number as Indian rupees, e.g. 1234567 -> "₹12,34,567".
export function rupees(value) {
  if (value === null || value === undefined) return "—";
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

// Format a plain number with two decimals; "—" when missing.
export function number(value) {
  if (value === null || value === undefined) return "—";
  return value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Green for a gain, red for a loss.
export function gainColor(value) {
  if (!value) return "text-slate-300";
  return value > 0 ? "text-green-400" : "text-red-400";
}
