"use client";

import React, { useEffect, useState } from "react";
import { Wind, ShieldAlert, CheckCircle2, CloudMoon } from "lucide-react";
import { api, OxygenData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";
import { OxygenGauge } from "@/components/OxygenGauge";

export default function OxygenPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<OxygenData | null>(null);

  useEffect(() => {
    api.getOxygenData("pond-1").then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

  const n = (v: number) => formatNum(v, { useBanglaDigits });

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900">{t("oxygen.title")}</h1>

      {/* Gauge Card */}
      <div className="bg-white rounded-3xl p-4 border border-orange-200 shadow-xs flex flex-col items-center text-center space-y-2">
        <p className="text-xs font-bold text-slate-500">{data.tonight.for_night_date}</p>
        <OxygenGauge
          score={data.tonight.risk_score}
          level={data.tonight.level}
          levelBn={data.tonight.level_bn}
          useBanglaDigits={useBanglaDigits}
        />
        <p className="text-xs text-slate-700 leading-relaxed pt-1">
          {data.tonight.summary_bn}
        </p>
      </div>

      {/* Factor Breakdown with Points */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <Wind className="w-4 h-4 text-teal-700" />
          {t("oxygen.breakdownTitle")}
        </h2>
        <div className="space-y-2.5">
          {data.tonight.factors.map((f) => (
            <div key={f.key} className="bg-slate-50 rounded-2xl p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-slate-900">{f.label_bn}</span>
                <span
                  className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                    f.points >= 15
                      ? "bg-orange-100 text-orange-800"
                      : f.points > 0
                      ? "bg-amber-100 text-amber-800"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  +{n(f.points)} পয়েন্ট
                </span>
              </div>
              <p className="text-[11px] text-slate-600">{f.reason_bn}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="bg-orange-50 border border-orange-200 rounded-3xl p-4 space-y-2.5">
        <h2 className="text-sm font-bold text-orange-900 flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4" />
          {t("oxygen.actionsTitle")}
        </h2>
        {data.tonight.actions_bn.map((act, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-orange-950">
            <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{act}</span>
          </div>
        ))}
      </div>

      {/* 3-day Outlook */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-2.5">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <CloudMoon className="w-4 h-4 text-teal-700" />
          {t("oxygen.outlookTitle")}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {data.outlook_3day.map((d, i) => (
            <div key={i} className="bg-slate-50 rounded-2xl p-2.5 text-center space-y-1">
              <div className="text-[11px] font-bold text-slate-700">{d.day}</div>
              <div className="text-lg font-extrabold text-slate-900">{n(d.score)}</div>
              <div className="text-[10px] font-bold text-teal-800">{d.level_bn}</div>
              <div className="text-[10px] text-slate-500">{d.weather_bn}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
