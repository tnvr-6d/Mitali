"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, AlertTriangle } from "lucide-react";
import { api, RoadmapData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";

export default function OutbreakRoadmapPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<RoadmapData | null>(null);

  useEffect(() => {
    api.getRoadmapData().then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;
  const ob = data.outbreak;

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
        <MapPin className="w-5 h-5 text-teal-700" />
        {t("roadmap.outbreak.title")}
      </h1>

      <div className="bg-teal-900/5 border border-teal-200 rounded-3xl p-4 relative overflow-hidden">
        <p className="text-xs font-bold text-teal-900 mb-3">{ob.upazila_bn}</p>
        <div className="h-44 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-50 border border-teal-200 relative flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-teal-700 ring-4 ring-teal-300" title="আপনার পুকুর" />
          <span className="absolute top-6 left-10 px-2 py-1 rounded-full bg-orange-500 text-white text-[10px] font-bold shadow">
            বইলার (৩টি)
          </span>
          <span className="absolute bottom-8 right-8 px-2 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold shadow">
            কানিহারী (১টি)
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        <h2 className="text-xs font-bold text-slate-600">{t("roadmap.outbreak.nearbyAlert")}</h2>
        {ob.nearby_alerts.map((al, i) => (
          <div key={i} className="bg-white rounded-2xl p-3.5 border border-orange-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-900">{al.area_bn}</div>
                <div className="text-[11px] text-slate-600">{al.disease_bn}</div>
              </div>
            </div>
            <span className="text-xs font-extrabold text-orange-800 bg-orange-100 px-2.5 py-1 rounded-full">
              {formatNum(al.cases, { useBanglaDigits })}টি পুকুর
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

