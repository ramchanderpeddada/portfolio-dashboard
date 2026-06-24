"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PortfolioResponse } from "./types";

const REFRESH_INTERVAL_MS = 15_000;

interface State {
  data: PortfolioResponse | null;
  error: string | null;
  loading: boolean; // only true on the very first load
}

// Polls /api/portfolio every 15s. Keeps showing the last good data while a
// refresh is in flight so the table never blanks out between ticks.
export function usePortfolio() {
  const [state, setState] = useState<State>({
    data: null,
    error: null,
    loading: true,
  });

  // Avoids a state update after the component unmounts.
  const mounted = useRef(true);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data: PortfolioResponse = await res.json();
      if (mounted.current) setState({ data, error: null, loading: false });
    } catch (err) {
      // Keep the previous data on screen; surface the error as a banner.
      if (mounted.current)
        setState((prev) => ({
          ...prev,
          error: err instanceof Error ? err.message : "Unknown error",
          loading: false,
        }));
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    load();
    const id = setInterval(load, REFRESH_INTERVAL_MS);
    return () => {
      mounted.current = false;
      clearInterval(id);
    };
  }, [load]);

  return { ...state, refresh: load };
}
