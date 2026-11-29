"use client";

import React, { createContext, useContext, useState } from "react";
import bn from "@/i18n/bn.json";
import en from "@/i18n/en.json";

type Lang = "bn" | "en";

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  useBanglaDigits: boolean;
  setUseBanglaDigits: (v: boolean) => void;
  bagSizeKg: number;
  setBagSizeKg: (v: number) => void;
  bighaDecimal: number;
  setBighaDecimal: (v: number) => void;
  selectedPondId: string;
  setSelectedPondId: (id: string) => void;
  voiceOpen: boolean;
  setVoiceOpen: (open: boolean) => void;
  t: (path: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

function lookup(obj: Record<string, unknown>, path: string): string | undefined {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in cur) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return undefined;
    }
  }
  return typeof cur === "string" ? cur : undefined;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("bn");
  const [useBanglaDigits, setUseBanglaDigits] = useState(true);
  const [bagSizeKg, setBagSizeKg] = useState(25);
  const [bighaDecimal, setBighaDecimal] = useState(33);
  const [selectedPondId, setSelectedPondId] = useState("pond-1");
  const [voiceOpen, setVoiceOpen] = useState(false);

  const t = (path: string) => {
    const primary = lang === "bn" ? bn : en;
    return lookup(primary as unknown as Record<string, unknown>, path)
      ?? lookup(bn as unknown as Record<string, unknown>, path)
      ?? path;
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        useBanglaDigits,
        setUseBanglaDigits,
        bagSizeKg,
        setBagSizeKg,
        bighaDecimal,
        setBighaDecimal,
        selectedPondId,
        setSelectedPondId,
        voiceOpen,
        setVoiceOpen,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
