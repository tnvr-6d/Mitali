"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Camera, Droplets, Loader2, CheckCircle2, AlertTriangle, FlaskConical, ChevronRight } from "lucide-react";
import { api, WaterData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";

export default function WaterPage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<WaterData | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [stripResult, setStripResult] = useState<WaterData["strip_demo_result"] | null>(null);
  const [manualSaved, setManualSaved] = useState(false);
  const [ph, setPh] = useState("7.5");
  const [ammonia, setAmmonia] = useState("0.4");

  useEffect(() => {
    api.getWaterData("pond-1").then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

  const n = (v: number, d = 1) => formatNum(v, { decimals: d, useBanglaDigits });

  const simulateStripUpload = () => {
    setAnalyzing(true);
    setStripResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setStripResult(data.strip_demo_result);
    }, 2000);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900">{t("water.title")}</h1>

      <Link
        href="/app/water/plan"
        className="relative overflow-hidden flex items-center gap-3 rounded-3xl bg-teal-900 text-white p-4 shadow-md"
      >
        <div className="absolute inset-0 net-pattern" />
        <span className="relative w-11 h-11 rounded-2xl bg-amber-400 text-teal-950 flex items-center justify-center shrink-0">
          <FlaskConical className="w-6 h-6" />
        </span>
        <span className="relative min-w-0 flex-1">
          <span className="block text-sm font-extrabold">পূর্ণ পানি পরীক্ষা ও করণীয়</span>
          <span className="block text-[11px] text-teal-100">DO, pH, অ্যামোনিয়া, ক্ষারত্ব, স্বচ্ছতা, BOD/COD + আবহাওয়া → চুন, সার, জিওলাইট কতটুকু ও কোথায় পাবেন</span>
        </span>
        <ChevronRight className="relative w-5 h-5 text-amber-300 shrink-0" />
      </Link>

      {/* Strip Photo Reader */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
          <Camera className="w-5 h-5" />
          {t("water.uploadTitle")}
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{t("water.uploadTip")}</p>

        <label className="block w-full cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={simulateStripUpload}
          />
          <div className="w-full py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-2 tap-target">
            <Camera className="w-4 h-4" />
            ছবি আপলোড করুন
          </div>
        </label>

        <button
          type="button"
          onClick={simulateStripUpload}
          className="w-full py-3 rounded-2xl bg-teal-50 text-teal-800 border border-teal-200 font-bold text-xs tap-target"
        >
          {t("water.takePhotoBtn")}
        </button>

        {analyzing && (
          <div className="py-5 flex flex-col items-center justify-center gap-2 text-teal-800">
            <Loader2 className="w-7 h-7 animate-spin" />
            <span className="text-sm font-bold">{t("common.analyzing")}</span>
          </div>
        )}

        {stripResult && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-amber-900 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                {stripResult.status_bn}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white rounded-xl p-2">
                <div className="text-[11px] text-slate-500">{t("water.ph")}</div>
                <div className="text-base font-extrabold text-slate-900">{n(stripResult.ph)}</div>
              </div>
              <div className="bg-white rounded-xl p-2">
                <div className="text-[11px] text-slate-500">অ্যামোনিয়া</div>
                <div className="text-base font-extrabold text-amber-700">{n(stripResult.ammonia_mgL)}</div>
              </div>
              <div className="bg-white rounded-xl p-2">
                <div className="text-[11px] text-slate-500">নাইট্রাইট</div>
                <div className="text-base font-extrabold text-slate-900">{n(stripResult.nitrite_mgL)}</div>
              </div>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{stripResult.advice_bn}</p>
          </div>
        )}
      </div>

      {/* Manual Entry */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setManualSaved(true);
          setTimeout(() => setManualSaved(false), 2500);
        }}
        className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3"
      >
        <h2 className="text-sm font-bold text-slate-900">{t("common.manualEntry")}</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">{t("water.ph")}</label>
            <input
              type="number"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">{t("water.ammonia")}</label>
            <input
              type="number"
              step="0.1"
              value={ammonia}
              onChange={(e) => setAmmonia(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-teal-700 text-white font-bold text-sm tap-target"
        >
          {t("common.save")}
        </button>
        {manualSaved && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" /> পানির তথ্য সংরক্ষণ করা হয়েছে!
          </div>
        )}
      </form>

      {/* Thresholds Legend */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-2">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <Droplets className="w-4 h-4 text-teal-700" />
          {t("water.thresholdsTitle")}
        </h2>
        <div className="space-y-2 text-xs">
          {data.thresholds.map((row, i) => (
            <div key={i} className="bg-slate-50 rounded-xl p-2.5 flex justify-between items-center">
              <span className="font-bold text-slate-800">{row.param}</span>
              <span className="text-emerald-700 font-bold">আদর্শ: {row.ideal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-2">
        <h2 className="text-sm font-bold text-slate-900">{t("water.historyTitle")}</h2>
        {data.history.map((h) => (
          <div
            key={h.id}
            className="flex items-center justify-between py-2 border-b last:border-b-0 border-slate-100 text-xs"
          >
            <div>
              <p className="font-bold text-slate-800">{h.date} · {h.water_color_bn}</p>
              <p className="text-slate-500">
                pH {n(h.ph)} · অ্যামোনিয়া {n(h.ammonia_mgL)}
              </p>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full font-bold ${
                h.status === "warn"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-emerald-100 text-emerald-800"
              }`}
            >
              {h.status === "warn" ? "সতর্কতা" : "স্বাভাবিক"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
