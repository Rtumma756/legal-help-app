// Legal Help App — browser persistence (localStorage). No backend, no account.
// All matter data stays on the user's own device.

"use client";

import { useCallback, useEffect, useState } from "react";
import type { Matter, StageId } from "./types";

const MATTERS_KEY = "lha-matters-v1";
const STAGE_KEY = "lha-app-stage-v1";
const THEME_KEY = "lha-theme-v1";

export type Theme = "auto" | "light" | "dark";

export function useMatters(): [Matter[], (updater: (prev: Matter[]) => Matter[]) => void] {
  const [matters, setMatters] = useState<Matter[]>([]);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(MATTERS_KEY);
      if (raw) setMatters(JSON.parse(raw) as Matter[]);
    } catch {
      setMatters([]);
    }
  }, []);
  const update = useCallback((updater: (prev: Matter[]) => Matter[]) => {
    setMatters((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(MATTERS_KEY, JSON.stringify(next));
      } catch {
        // storage full or unavailable — keep in-memory state
      }
      return next;
    });
  }, []);
  return [matters, update];
}

export function useAppStage(): [StageId, (s: StageId) => void] {
  const [stage, setStageState] = useState<StageId>("served");
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STAGE_KEY);
      if (raw) setStageState(raw as StageId);
    } catch {
      // ignore
    }
  }, []);
  const setStage = useCallback((s: StageId) => {
    setStageState(s);
    try {
      window.localStorage.setItem(STAGE_KEY, s);
    } catch {
      // ignore
    }
  }, []);
  return [stage, setStage];
}

export type CalculatorState = {
  servedDate: string;
  trackKey: string;
  intentToDefend: boolean;
  matterName: string;
};

const CALC_KEY = "lha-calculator-v1";
const DEFAULT_CALC: CalculatorState = {
  servedDate: "",
  trackKey: "on-20",
  intentToDefend: false,
  matterName: "",
};

// Defence-deadline calculator inputs (Start tab) — persisted like matters so
// they survive tab switches and reloads.
export function useCalculator(): [CalculatorState, (patch: Partial<CalculatorState>) => void] {
  const [calc, setCalcState] = useState<CalculatorState>(DEFAULT_CALC);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CALC_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CalculatorState>;
        setCalcState({
          servedDate: typeof parsed.servedDate === "string" ? parsed.servedDate : "",
          trackKey: typeof parsed.trackKey === "string" ? parsed.trackKey : "on-20",
          intentToDefend: parsed.intentToDefend === true,
          matterName: typeof parsed.matterName === "string" ? parsed.matterName : "",
        });
      }
    } catch {
      // ignore — start with defaults
    }
  }, []);
  const setCalc = useCallback((patch: Partial<CalculatorState>) => {
    setCalcState((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(CALC_KEY, JSON.stringify(next));
      } catch {
        // storage full or unavailable — keep in-memory state
      }
      return next;
    });
  }, []);
  return [calc, setCalc];
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const [theme, setThemeState] = useState<Theme>("auto");
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(THEME_KEY);
      if (raw === "light" || raw === "dark" || raw === "auto") setThemeState(raw);
    } catch {
      // ignore
    }
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "auto") {
      root.setAttribute(
        "data-bs-theme",
        window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
      );
    } else {
      root.setAttribute("data-bs-theme", theme);
    }
  }, [theme]);
  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try {
      window.localStorage.setItem(THEME_KEY, t);
    } catch {
      // ignore
    }
  }, []);
  return [theme, setTheme];
}

export function downloadText(filename: string, text: string, mime = "text/plain"): void {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
