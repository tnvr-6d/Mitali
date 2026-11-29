"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Handshake, Star, CheckCircle2 } from "lucide-react";
import { api, RoadmapData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum, formatTaka } from "@/lib/format";

export default function AratdarRoadmapPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<RoadmapData | null>(null);
  const [bookedId, setBookedId] = useState<string | null>(null);

  useEffect(() => {
    api.getRoadmapData().then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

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
        <Handshake className="w-5 h-5 text-teal-700" />
        {t("roadmap.aratdar.title")}
      </h1>

      <p className="text-xs font-bold text-slate-600">{t("roadmap.aratdar.nearbyTitle")}</p>

      <div className="space-y-3">
        {data.aratdars.map((ar) => (
          <div key={ar.id} className="bg-white rounded-3xl p-4 border border-teal-100 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">{ar.name_bn}</h2>
                <p className="text-xs text-slate-500">{ar.location_bn}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                {formatNum(ar.rating, { decimals: 1, useBanglaDigits })}
              </span>
            </div>
            <div className="text-xs font-bold text-teal-800">
              সম্ভাব্য দর: {formatTaka(ar.price_offer, useBanglaDigits)}/কেজি
            </div>
            {bookedId === ar.id ? (
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4" /> বুকিং অনুরোধ পাঠানো হয়েছে (পাইলট)
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setBookedId(ar.id)}
                className="w-full py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold tap-target"
              >
                {t("roadmap.aratdar.bookBtn")}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

