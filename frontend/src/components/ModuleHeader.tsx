"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, type LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  tone?: string; // tailwind bg/text classes for the hero card
}

/** Shared hero header for the pilot modules (Bazar, Sagar, Rokkha). */
export function ModuleHeader({ icon: Icon, title, subtitle, tone = "bg-teal-900 text-white" }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Link href="/app" className="inline-flex items-center gap-1 text-xs font-bold text-teal-800">
          <ArrowLeft className="w-4 h-4" /> ফিরে যান
        </Link>
        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
          পাইলট · নমুনা তথ্য
        </span>
      </div>
      <div className={`relative overflow-hidden rounded-3xl p-4 ${tone}`}>
        <div className="absolute inset-0 net-pattern" />
        <div className="relative flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-amber-400 text-teal-950 flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6" />
          </span>
          <div>
            <h1 className="text-xl font-extrabold leading-tight">{title}</h1>
            <p className="text-xs opacity-85 leading-snug mt-0.5">{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TabsProps<T extends string> {
  tabs: { key: T; label: string }[];
  active: T;
  onChange: (k: T) => void;
}

export function PillTabs<T extends string>({ tabs, active, onChange }: TabsProps<T>) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
      {tabs.map((tb) => (
        <button
          key={tb.key}
          type="button"
          onClick={() => onChange(tb.key)}
          className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
            active === tb.key
              ? "bg-teal-900 text-amber-300 border-teal-900"
              : "bg-white text-slate-700 border-slate-200 hover:border-teal-400"
          }`}
        >
          {tb.label}
        </button>
      ))}
    </div>
  );
}
