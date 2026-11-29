"use client";

import React, { useEffect, useState } from "react";
import { Utensils, Mic, CheckCircle2, Clock, Coins, Plus, ChevronDown, ChevronUp } from "lucide-react";
import { api, FeedData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum, formatTaka } from "@/lib/format";
import { FcrChart } from "@/components/Charts";

export default function FeedPage() {
  const { t, useBanglaDigits, setVoiceOpen } = useApp();
  const [data, setData] = useState<FeedData | null>(null);
  const [feedKg, setFeedKg] = useState("44");
  const [meals, setMeals] = useState("2");
  const [leftover, setLeftover] = useState("15");
  const [savedToast, setSavedToast] = useState(false);
  const [showMultipliers, setShowMultipliers] = useState(false);

  useEffect(() => {
    api.getFeedData("batch-1").then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

  const n = (v: number, d = 0) => formatNum(v, { decimals: d, useBanglaDigits });

  const handleManualLog = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900">{t("feed.title")}</h1>

      {/* Today's Plan */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-teal-800 flex items-center gap-1.5">
            <Utensils className="w-4 h-4" />
            {t("feed.todayPlan")}
          </h2>
          <span className="text-xs font-bold bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full">
            {formatTaka(data.today_plan.estimated_cost_bdt, useBanglaDigits)}
          </span>
        </div>

        <div className="text-2xl font-extrabold text-slate-900">
          {n(data.today_plan.daily_feed_kg)} {t("common.kg")} · {n(data.today_plan.meals)} {t("common.meals")}
        </div>

        <div className="flex flex-wrap gap-2">
          {data.today_plan.suggested_times.map((tm, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-teal-50 text-teal-900 text-xs font-semibold"
            >
              <Clock className="w-3.5 h-3.5 text-teal-600" />
              {tm} ({n(data.today_plan.per_meal_kg)} {t("common.kg")})
            </span>
          ))}
        </div>

        {/* Explanation with all multipliers */}
        <div className="bg-slate-50 rounded-2xl p-3 text-xs text-slate-700 space-y-1">
          {data.today_plan.explanation_bn.map((ex, i) => (
            <p key={i}>• {ex}</p>
          ))}
        </div>

        {/* Multiplier breakdown toggle */}
        {"multipliers" in data.today_plan && (
          <div>
            <button
              type="button"
              onClick={() => setShowMultipliers(!showMultipliers)}
              className="inline-flex items-center gap-1 text-xs font-bold text-teal-700"
            >
              {showMultipliers ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              গুণিতক বিস্তারিত ({n(data.today_plan.base_rate_percent, 2)}% → {n(data.today_plan.final_rate_percent, 2)}%)
            </button>

            {showMultipliers && (
              <div className="mt-2 space-y-1.5">
                {data.today_plan.multipliers.map((m, i) => (
                  <div key={i} className="bg-white border border-teal-100 rounded-xl p-2.5 flex items-center justify-between">
                    <div className="text-xs text-slate-800">
                      <span className="font-bold">{m.label_bn}</span>
                      <span className="text-slate-500 ml-1">{m.note_bn}</span>
                    </div>
                    <span className={`text-xs font-extrabold shrink-0 ml-2 ${m.value.includes("০.৭") ? "text-orange-700" : "text-teal-800"}`}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Log Feed */}
      <form
        onSubmit={handleManualLog}
        className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">{t("feed.logManual")}</h2>
          <button
            type="button"
            onClick={() => setVoiceOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200"
          >
            <Mic className="w-3.5 h-3.5" />
            {t("feed.logVoice")}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {t("feed.feedKgLabel")}
            </label>
            <input
              type="number"
              value={feedKg}
              onChange={(e) => setFeedKg(e.target.value)}
              className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {t("feed.mealsLabel")}
            </label>
            <input
              type="number"
              value={meals}
              onChange={(e) => setMeals(e.target.value)}
              className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              সময় (মিনিট)
            </label>
            <input
              type="number"
              value={leftover}
              onChange={(e) => setLeftover(e.target.value)}
              className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-1.5 tap-target"
        >
          <Plus className="w-4 h-4" />
          {t("common.save")}
        </button>

        {savedToast && (
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            {t("feed.saveSuccess")}
          </div>
        )}
      </form>

      {/* FCR Chart & Insight */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">{t("feed.fcrTrend")}</h2>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            FCR {n(data.fcr_summary.current_fcr, 2)}
          </span>
        </div>

        <FcrChart data={data.fcr_trend} />

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-start gap-2.5">
          <Coins className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <p className="text-xs text-emerald-950 leading-relaxed">
            {data.fcr_summary.weekly_insight_bn}
          </p>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-2.5">
        <h2 className="text-sm font-bold text-slate-900">{t("feed.historyTitle")}</h2>
        {data.history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between py-2 border-b last:border-b-0 border-slate-100 text-xs"
          >
            <div>
              <p className="font-bold text-slate-800">{item.date}</p>
              <p className="text-slate-500">
                {n(item.meals)} {t("common.meals")} · {item.source === "voice" ? "🎤 ভয়েস" : "✍️ ম্যানুয়াল"}
              </p>
            </div>
            <span className="font-extrabold text-teal-800 text-sm">
              {n(item.feed_kg)} {t("common.kg")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
