"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FlaskConical,
  CloudSun,
  Sparkles,
  Clock,
  Moon,
  CalendarDays,
  ShoppingCart,
  ChevronDown,
  Info,
} from "lucide-react";
import { useApp } from "@/lib/i18n";
import { toBanglaDigits } from "@/lib/format";
import {
  buildPlan,
  evaluateParams,
  weatherPressure,
  type WaterInput,
  type WaterColor,
  type When,
  type Status,
} from "@/lib/waterAdvisor";

// Demo values: tonight's weather from the oxygen predictor mock, pond = বড় পুকুর (40 শতক, no aerator).
const WEATHER = { cloudPct: 75, nightTempC: 28.5, windMs: 1.4, rainNext24hMm: 0 };
const POND = { areaDecimal: 40, depthFt: 5, hasAerator: false };

const FIELDS: { key: keyof WaterInput; label: string; unit: string; hint: string; step: string; lab?: boolean }[] = [
  { key: "tempC", label: "পানির তাপমাত্রা", unit: "°সে", hint: "থার্মোমিটার", step: "0.1" },
  { key: "doMgL", label: "অক্সিজেন (DO)", unit: "mg/L", hint: "DO কিট/মিটার, ভোরে মাপুন", step: "0.1" },
  { key: "ph", label: "পিএইচ (pH)", unit: "", hint: "স্ট্রিপ/মিটার", step: "0.1" },
  { key: "ammoniaMgL", label: "অ্যামোনিয়া", unit: "mg/L", hint: "স্ট্রিপ/কিট", step: "0.1" },
  { key: "nitriteMgL", label: "নাইট্রাইট", unit: "mg/L", hint: "স্ট্রিপ/কিট", step: "0.05" },
  { key: "alkalinityMgL", label: "ক্ষারত্ব", unit: "mg/L", hint: "কিট", step: "1" },
  { key: "hardnessMgL", label: "খরতা", unit: "mg/L", hint: "কিট", step: "1" },
  { key: "secchiCm", label: "স্বচ্ছতা", unit: "সেমি", hint: "সেকি ডিস্ক বা হাত ডুবিয়ে", step: "1" },
  { key: "bodMgL", label: "BOD", unit: "mg/L", hint: "ল্যাব রিপোর্ট", step: "0.1", lab: true },
  { key: "codMgL", label: "COD", unit: "mg/L", hint: "ল্যাব রিপোর্ট", step: "0.1", lab: true },
];

const COLORS: { key: WaterColor; label: string; swatch: string }[] = [
  { key: "light_green", label: "হালকা সবুজ", swatch: "#8bc34a" },
  { key: "dark_green", label: "গাঢ় সবুজ", swatch: "#2e7d32" },
  { key: "brown", label: "বাদামি", swatch: "#8d6e63" },
  { key: "clear", label: "একদম পরিষ্কার", swatch: "#b3e5fc" },
  { key: "muddy", label: "ঘোলা", swatch: "#bcaaa4" },
  { key: "black", label: "কালচে", swatch: "#37474f" },
];

const STATUS_UI: Record<Status, { cls: string; label: string }> = {
  good: { cls: "bg-emerald-50 border-emerald-200 text-emerald-800", label: "ভালো" },
  warn: { cls: "bg-amber-50 border-amber-200 text-amber-800", label: "সতর্ক" },
  danger: { cls: "bg-red-50 border-red-200 text-red-700", label: "বিপদ" },
  unknown: { cls: "bg-slate-50 border-slate-200 text-slate-400", label: "মাপা হয়নি" },
};

const WHEN_UI: Record<When, { label: string; icon: React.ElementType; cls: string }> = {
  now: { label: "এখনই", icon: Clock, cls: "bg-red-600 text-white" },
  tonight: { label: "আজ রাতে", icon: Moon, cls: "bg-teal-900 text-amber-300" },
  next3days: { label: "আগামী ৩ দিনে", icon: CalendarDays, cls: "bg-amber-400 text-teal-950" },
};

const DEMO: Record<string, string> = {
  tempC: "31",
  doMgL: "3.6",
  ph: "6.6",
  ammoniaMgL: "0.9",
  nitriteMgL: "0.2",
  alkalinityMgL: "60",
  hardnessMgL: "90",
  secchiCm: "18",
  bodMgL: "",
  codMgL: "",
};

export default function WaterPlanPage() {
  const { useBanglaDigits } = useApp();
  const bd = (v: string | number) => (useBanglaDigits ? toBanglaDigits(v) : String(v));
  const [vals, setVals] = useState<Record<string, string>>(DEMO);
  const [color, setColor] = useState<WaterColor | undefined>("dark_green");
  const [smell, setSmell] = useState(false);
  const [gasping, setGasping] = useState(false);
  const [showLab, setShowLab] = useState(false);
  const [planned, setPlanned] = useState(false);
  const [thinking, setThinking] = useState(false);

  const input: WaterInput = useMemo(() => {
    const o: WaterInput = { color, badSmellOrBlackMud: smell, fishGasping: gasping };
    for (const f of FIELDS) {
      const raw = vals[f.key];
      if (raw !== undefined && raw.trim() !== "" && !Number.isNaN(Number(raw))) {
        (o as Record<string, unknown>)[f.key] = Number(raw);
      }
    }
    return o;
  }, [vals, color, smell, gasping]);

  const params = useMemo(() => evaluateParams(input), [input]);
  const plan = useMemo(() => buildPlan(input, WEATHER, POND), [input]);
  const wp = weatherPressure(WEATHER);
  const totalCost = plan.reduce((s, a) => s + (a.product?.approxCostBdt ?? 0), 0);

  const run = () => {
    setThinking(true);
    setPlanned(false);
    setTimeout(() => {
      setThinking(false);
      setPlanned(true);
    }, 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/app/water" className="inline-flex items-center gap-1 text-xs font-bold text-teal-800">
          <ArrowLeft className="w-4 h-4" /> পানির পাতা
        </Link>
        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">নমুনা মান দেওয়া আছে</span>
      </div>

      <div className="relative overflow-hidden rounded-3xl p-4 bg-teal-900 text-white">
        <div className="absolute inset-0 net-pattern" />
        <div className="relative flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-amber-400 text-teal-950 flex items-center justify-center shrink-0">
            <FlaskConical className="w-6 h-6" />
          </span>
          <div>
            <h1 className="text-xl font-extrabold leading-tight">পূর্ণ পানি পরীক্ষা ও করণীয়</h1>
            <p className="text-xs text-teal-100 mt-0.5">পানির মান + আজকের আবহাওয়া + পুকুরের মাপ মিলিয়ে ধাপে ধাপে পরামর্শ</p>
          </div>
        </div>
      </div>

      {/* Inputs */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-4">
        <p className="text-sm font-extrabold text-slate-900">যা মাপতে পেরেছেন দিন (সব লাগবে না)</p>
        <div className="grid grid-cols-2 gap-2.5">
          {FIELDS.filter((f) => !f.lab).map((f) => (
            <label key={f.key} className="block">
              <span className="text-[11px] font-bold text-slate-700">
                {f.label} {f.unit && <span className="text-slate-400">({f.unit})</span>}
              </span>
              <input
                type="number"
                inputMode="decimal"
                step={f.step}
                value={vals[f.key] ?? ""}
                onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <span className="text-[10px] text-slate-400">{f.hint}</span>
            </label>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowLab((s) => !s)}
          className="w-full flex items-center justify-between text-xs font-bold text-teal-800 bg-teal-50 rounded-xl px-3 py-2.5"
        >
          ল্যাব রিপোর্ট আছে? BOD / COD যোগ করুন
          <ChevronDown className={`w-4 h-4 transition-transform ${showLab ? "rotate-180" : ""}`} />
        </button>
        {showLab && (
          <div className="grid grid-cols-2 gap-2.5">
            {FIELDS.filter((f) => f.lab).map((f) => (
              <label key={f.key} className="block">
                <span className="text-[11px] font-bold text-slate-700">
                  {f.label} <span className="text-slate-400">({f.unit})</span>
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  step={f.step}
                  value={vals[f.key] ?? ""}
                  onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <span className="text-[10px] text-slate-400">{f.hint}</span>
              </label>
            ))}
          </div>
        )}

        <div>
          <p className="text-[11px] font-bold text-slate-700 mb-1.5">পানির রঙ</p>
          <div className="grid grid-cols-3 gap-2">
            {COLORS.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setColor(c.key)}
                className={`flex items-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-bold ${
                  color === c.key ? "border-teal-900 bg-teal-50 text-teal-950" : "border-slate-200 text-slate-600"
                }`}
              >
                <span className="w-4 h-4 rounded-full border border-black/10 shrink-0" style={{ background: c.swatch }} />
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {[
            { v: smell, set: setSmell, label: "পচা ডিমের গন্ধ / তলায় কালো কাদা" },
            { v: gasping, set: setGasping, label: "ভোরে মাছ পানির উপরে খাবি খাচ্ছে" },
          ].map((t) => (
            <label key={t.label} className="flex items-center justify-between gap-3 bg-slate-50 rounded-xl px-3 py-2.5 cursor-pointer">
              <span className="text-xs font-bold text-slate-800">{t.label}</span>
              <input type="checkbox" checked={t.v} onChange={(e) => t.set(e.target.checked)} className="w-5 h-5 accent-teal-800" />
            </label>
          ))}
        </div>
      </div>

      {/* Weather context */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2">
        <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-amber-600" /> আজকের আবহাওয়া ও পুকুর
        </p>
        <div className="grid grid-cols-4 gap-1.5 text-center">
          {[
            { k: "মেঘ", v: `${bd(WEATHER.cloudPct)}%` },
            { k: "রাতের তাপ", v: `${bd(WEATHER.nightTempC)}°` },
            { k: "বাতাস", v: `${bd(WEATHER.windMs)} মি/সে` },
            { k: "পুকুর", v: `${bd(POND.areaDecimal)} শতক` },
          ].map((x) => (
            <div key={x.k} className="bg-slate-50 rounded-xl py-2">
              <div className="text-[10px] text-slate-500">{x.k}</div>
              <div className="text-xs font-extrabold text-slate-900">{x.v}</div>
            </div>
          ))}
        </div>
        {wp.p >= 2 && <p className="text-[11px] font-bold text-orange-700">আজ রাতে অক্সিজেন কমার আবহাওয়া ({bd(wp.p)}/৩ কারণ মিলেছে)</p>}
      </div>

      <button
        type="button"
        onClick={run}
        className="w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-teal-950 text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-md tap-target"
      >
        <Sparkles className={`w-5 h-5 ${thinking ? "animate-spin" : ""}`} />
        {thinking ? "বিশ্লেষণ চলছে..." : "করণীয় বের করুন"}
      </button>

      {planned && (
        <>
          {/* Parameter status */}
          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2">
            <p className="text-sm font-extrabold text-slate-900">পানির মানের অবস্থা</p>
            <div className="grid grid-cols-2 gap-2">
              {params
                .filter((p) => p.status !== "unknown")
                .map((p) => (
                  <div key={p.key} className={`rounded-xl border px-3 py-2 ${STATUS_UI[p.status].cls}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold">{p.label}</span>
                      <span className="text-[10px] font-extrabold">{STATUS_UI[p.status].label}</span>
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {bd(p.value ?? "")} <span className="text-[10px] font-semibold text-slate-500">{p.unit}</span>
                    </div>
                    <div className="text-[10px] text-slate-500">আদর্শ: {p.ideal}</div>
                  </div>
                ))}
            </div>
          </div>

          {/* Action plan */}
          <div className="space-y-3">
            <p className="text-sm font-extrabold text-slate-900 px-1">ধাপে ধাপে করণীয়</p>
            {plan.map((a, i) => {
              const W = WHEN_UI[a.when];
              const WIcon = W.icon;
              return (
                <div key={a.id} className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-teal-900 text-amber-300 text-xs font-extrabold flex items-center justify-center shrink-0">
                      {bd(i + 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${W.cls}`}>
                        <WIcon className="w-3 h-3" /> {W.label}
                      </span>
                      <p className="text-sm font-extrabold text-slate-900 mt-1">{a.title}</p>
                      <p className="text-[11px] text-slate-600 mt-0.5">কারণ: {bd(a.why)}</p>
                    </div>
                  </div>
                  <ol className="space-y-1.5 pl-10">
                    {a.steps.map((s) => (
                      <li key={s} className="text-xs text-slate-800 list-disc">
                        {bd(s)}
                      </li>
                    ))}
                  </ol>
                  {a.product && (
                    <div className="ml-10 rounded-2xl bg-amber-50 border border-amber-200 p-3 space-y-1">
                      <p className="text-xs font-extrabold text-teal-950">{a.product.name}</p>
                      <p className="text-[11px] text-slate-700">মাত্রা: {bd(a.product.ratePerDecimal)}</p>
                      <p className="text-[11px] text-slate-700">
                        আপনার {bd(POND.areaDecimal)} শতকের জন্য: <b>{bd(a.product.totalQty)}</b>
                        {a.product.approxCostBdt ? <> · আনুমানিক ৳{bd(a.product.approxCostBdt)}</> : null}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-[10px] text-slate-500">কোথায় পাবেন: {a.product.whereToBuy}</span>
                        {a.product.supplierHref && (
                          <Link
                            href={a.product.supplierHref}
                            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-900 text-amber-300 text-[10px] font-extrabold"
                          >
                            <ShoppingCart className="w-3 h-3" /> সাপ্লায়ার
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {totalCost > 0 && (
            <div className="bg-teal-900 text-white rounded-2xl p-4 flex items-center justify-between">
              <span className="text-xs font-bold text-teal-100">উপকরণের আনুমানিক মোট খরচ</span>
              <span className="text-lg font-extrabold text-amber-300">৳{bd(totalCost)}</span>
            </div>
          )}

          <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-600">
              মাত্রা ও সীমাগুলো পুকুরে মাছ চাষের সাধারণ নির্দেশিকা থেকে নেওয়া, মৎস্য অধিদপ্তরের নির্দেশিকা দিয়ে যাচাই চলছে। দাম নমুনা।
              কোনো অ্যান্টিবায়োটিক বা ওষুধের মাত্রা এখানে দেওয়া হয় না — নিশ্চিত হতে উপজেলা মৎস্য কর্মকর্তার সাথে যোগাযোগ করুন।
            </p>
          </div>
        </>
      )}
    </div>
  );
}
