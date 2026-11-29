"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, CheckCircle2 } from "lucide-react";
import { api, RoadmapData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum, formatTaka } from "@/lib/format";

export default function CreditRoadmapPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<RoadmapData | null>(null);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    api.getRoadmapData().then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;
  const c = data.credit;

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
        <CreditCard className="w-5 h-5 text-teal-700" />
        {t("roadmap.credit.title")}
      </h1>

      <div className="bg-gradient-to-br from-teal-700 to-teal-900 text-white rounded-3xl p-5 space-y-2 shadow-md">
        <p className="text-xs text-teal-100">{t("roadmap.credit.scoreLabel")}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-extrabold">
            {formatNum(c.score, { useBanglaDigits })}
          </span>
          <span className="text-sm text-teal-200">/ {formatNum(c.max_score, { useBanglaDigits })}</span>
          <span className="ml-auto px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
            {c.tier_bn}
          </span>
        </div>
        <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs">
          <span className="text-teal-100">{t("roadmap.credit.limitLabel")}:</span>
          <span className="text-base font-extrabold">
            {formatTaka(c.credit_limit_bdt, useBanglaDigits)}
          </span>
        </div>
        <p className="text-[11px] text-teal-200">{c.partner_bn}</p>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-teal-100 space-y-3">
        <h2 className="text-sm font-bold text-slate-900">{t("roadmap.credit.factorsTitle")}</h2>
        {c.factors.map((f, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>{f.label_bn}</span>
              <span className="font-bold text-teal-800">
                {formatNum(f.score, { useBanglaDigits })}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-600 rounded-full" style={{ width: `${f.score}%` }} />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setApplied(true)}
        className="w-full py-3.5 rounded-2xl bg-teal-700 text-white font-bold text-sm tap-target"
      >
        {t("roadmap.credit.applyBtn")}
      </button>

      {applied && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-2 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="w-4 h-4" />
          পাইলট তালিকায় আপনার আগ্রহ নথিভুক্ত হয়েছে।
        </div>
      )}
    </div>
  );
}

