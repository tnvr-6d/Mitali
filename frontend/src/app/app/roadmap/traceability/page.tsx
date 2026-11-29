"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, QrCode, ShieldCheck } from "lucide-react";
import { api, RoadmapData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";

export default function TraceabilityRoadmapPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<RoadmapData | null>(null);

  useEffect(() => {
    api.getRoadmapData().then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;
  const tr = data.traceability;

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
        <QrCode className="w-5 h-5 text-teal-700" />
        {t("roadmap.traceability.title")}
      </h1>

      <div className="bg-white rounded-3xl p-5 border border-teal-200 shadow-xs flex flex-col items-center text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
          <ShieldCheck className="w-4 h-4" />
          {t("roadmap.traceability.verifiedSafe")}
        </span>

        {/* Decorative deterministic QR SVG */}
        <div className="p-4 bg-white border-2 border-teal-700 rounded-2xl">
          <svg width="132" height="132" viewBox="0 0 11 11" shapeRendering="crispEdges">
            <rect width="11" height="11" fill="#fff" />
            <path
              d="M0 0h3v3H0zm4 0h1v1H4zm2 0h1v2H6zm2 0h3v3H8zM1 1v1h1V1zm8 0v1h1V1zM0 4h1v1H0zm2 0h2v1H2zm3 0h1v2H5zm2 0h1v1H7zm2 0h2v1H9zM1 5h1v1H1zm5 1h2v1H6zm3 0h1v2H9zM0 8h3v3H0zm4 0h1v2H4zm2 0h1v1H6zm2 1h1v2H8zm2 0h1v2h-1zM1 9v1h1V9z"
              fill="#0d3c52"
            />
          </svg>
        </div>

        <p className="text-xs font-mono font-bold text-slate-700">{tr.batch_code}</p>
        <p className="text-xs text-slate-500">{t("roadmap.traceability.scanHint")}</p>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-teal-100 space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-500">চাষি:</span>
          <span className="font-bold text-slate-900">{tr.farmer_bn}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">প্রজাতি:</span>
          <span className="font-bold text-slate-900">{tr.species_bn}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">চাষের সময়:</span>
          <span className="font-bold text-slate-900">
            {formatNum(tr.culture_days, { useBanglaDigits })} দিন
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">পানি পরীক্ষা:</span>
          <span className="font-bold text-slate-900">
            {formatNum(tr.water_tests_count, { useBanglaDigits })} বার
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">খাবার:</span>
          <span className="font-bold text-slate-900">{tr.feed_quality_bn}</span>
        </div>
      </div>
    </div>
  );
}

