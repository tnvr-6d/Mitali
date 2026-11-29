"use client";

import React from "react";
import { toBanglaDigits } from "@/lib/format";

interface OxygenGaugeProps {
  score: number;
  level: string;
  levelBn: string;
  useBanglaDigits?: boolean;
}

export function OxygenGauge({
  score,
  level,
  levelBn,
  useBanglaDigits = true,
}: OxygenGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const colorMap: Record<string, { stroke: string; badge: string; text: string }> = {
    low: { stroke: "#10b981", badge: "bg-emerald-100 text-emerald-800", text: "text-emerald-700" },
    medium: { stroke: "#eab308", badge: "bg-amber-100 text-amber-800", text: "text-amber-700" },
    high: { stroke: "#f97316", badge: "bg-orange-100 text-orange-800", text: "text-orange-700" },
    critical: { stroke: "#ef4444", badge: "bg-red-100 text-red-800", text: "text-red-700" },
  };
  const palette = colorMap[level] ?? colorMap.medium;

  const radius = 52;
  const circumference = Math.PI * radius; // semi-circle
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-20 flex items-end justify-center">
        <svg viewBox="0 0 128 70" className="w-full h-full overflow-visible">
          <path
            d="M 12 62 A 52 52 0 0 1 116 62"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 12 62 A 52 52 0 0 1 116 62"
            fill="none"
            stroke={palette.stroke}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="absolute bottom-0 text-center">
          <span className={`text-2xl font-extrabold ${palette.text}`}>
            {useBanglaDigits ? toBanglaDigits(clamped) : clamped}
          </span>
          <span className="text-xs text-slate-400">
            /{useBanglaDigits ? "১০০" : "100"}
          </span>
        </div>
      </div>
      <span className={`mt-1.5 px-3 py-0.5 rounded-full text-xs font-bold ${palette.badge}`}>
        {levelBn}
      </span>
    </div>
  );
}
