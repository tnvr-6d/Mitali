"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Store, TrendingUp } from "lucide-react";
import { api, RoadmapData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatTaka } from "@/lib/format";

export default function MarketRoadmapPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<RoadmapData | null>(null);

  useEffect(() => {
    api.getRoadmapData().then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;
  const m = data.market;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/app" className="inline-flex items-center gap-1 text-xs font-bold text-teal-800">
          <ArrowLeft className="w-4 h-4" /> {t("common.back")}
        </Link>
        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
          {t("pilotBadge")}
        </span>
      </div>

      <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
        <Store className="w-5 h-5 text-teal-700" />
        {t("roadmap.market.title")}
      </h1>

      <div className="bg-white rounded-3xl p-4 border border-teal-100 space-y-3">
        <p className="text-xs font-bold text-teal-700">{m.market_name_bn}</p>
        <p className="text-sm font-bold text-slate-800">{m.species_bn}</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 rounded-2xl p-3">
            <div className="text-[11px] text-slate-500">{t("roadmap.market.currentPrice")}</div>
            <div className="text-xl font-extrabold text-slate-900">
              {formatTaka(m.current_price_per_kg, useBanglaDigits)}/কেজি
            </div>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-3">
            <div className="text-[11px] text-emerald-700">৩০ দিন পর সম্ভাব্য দর</div>
            <div className="text-xl font-extrabold text-emerald-800">
              {formatTaka(m.projected_price_30d, useBanglaDigits)}/কেজি
            </div>
          </div>
        </div>
      </div>

      <div className="bg-teal-50 border border-teal-200 rounded-3xl p-4 space-y-2">
        <div className="flex items-center gap-1.5 text-sm font-bold text-teal-900">
          <TrendingUp className="w-4 h-4" />
          {t("roadmap.market.optimalHarvest")}
        </div>
        <p className="text-xs text-teal-950 leading-relaxed">{m.recommendation_bn}</p>
        <p className="text-xs font-extrabold text-teal-800 pt-1">
          {t("roadmap.market.profitEstimate")}: {formatTaka(m.estimated_net_profit_bdt, useBanglaDigits)}
        </p>
      </div>
    </div>
  );
}

