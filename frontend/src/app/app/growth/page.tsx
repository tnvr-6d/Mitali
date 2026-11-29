"use client";

import React, { useEffect, useState } from "react";
import { Scale, CheckCircle2, Info } from "lucide-react";
import { api, GrowthData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";
import { GrowthChart } from "@/components/Charts";

export default function GrowthPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<GrowthData | null>(null);
  const [count, setCount] = useState("25");
  const [totalWeight, setTotalWeight] = useState("5250");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.getGrowthData("batch-1").then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

  const n = (v: number, d = 0) => formatNum(v, { decimals: d, useBanglaDigits });
  const computedAvg =
    Number(count) > 0 ? Math.round(Number(totalWeight) / Number(count)) : 0;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900">{t("growth.title")}</h1>

      {/* Latest Sample Summary */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">{t("growth.lastSample")}</p>
          <p className="text-2xl font-extrabold text-teal-800">
            {n(data.latest_sample.avg_weight_g)} {t("common.gram")}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            {data.latest_sample.date} ({n(data.latest_sample.fish_count_sampled)}টি মাছ)
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
          <Scale className="w-6 h-6" />
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-2">
        <h2 className="text-sm font-bold text-slate-900">{t("growth.chartTitle")}</h2>
        <GrowthChart data={data.growth_series} />
      </div>

      {/* Illustrated Instructions */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-3.5 flex items-start gap-2.5">
        <Info className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
        <div className="text-xs text-teal-950">
          <p className="font-bold mb-0.5">{t("growth.guideTitle")}</p>
          <p className="leading-relaxed">{t("growth.guideText")}</p>
        </div>
      </div>

      {/* Log Sample Form */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3"
      >
        <h2 className="text-sm font-bold text-slate-900">{t("growth.logSampleBtn")}</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              {t("growth.countLabel")}
            </label>
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              {t("growth.totalWeightLabel")}
            </label>
            <input
              type="number"
              value={totalWeight}
              onChange={(e) => setTotalWeight(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
        </div>
        <p className="text-xs font-bold text-teal-800">
          হিসাবকৃত গড় ওজন: {n(computedAvg)} {t("common.gram")}
        </p>
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-teal-700 text-white font-bold text-sm tap-target"
        >
          {t("common.save")}
        </button>
        {saved && (
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            নমুনা ওজন সংরক্ষণ করা হয়েছে!
          </div>
        )}
      </form>
    </div>
  );
}
