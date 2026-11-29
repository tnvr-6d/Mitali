"use client";

import React, { useEffect, useState } from "react";
import { Camera, Loader2, ShieldAlert, PhoneCall, Stethoscope } from "lucide-react";
import { api, DiseaseData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";

export default function DiseasePage() {
  const { t, useBanglaDigits } = useApp();
  const [data, setData] = useState<DiseaseData | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseData["demo_result"] | null>(null);

  useEffect(() => {
    api.getDiseaseData().then(setData);
  }, []);

  if (!data) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const runCheck = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResult(data.demo_result);
    }, 2000);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900">{t("disease.title")}</h1>

      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
          <Stethoscope className="w-5 h-5" />
          {t("disease.uploadTitle")}
        </div>

        <label className="block w-full cursor-pointer">
          <input type="file" accept="image/*" className="hidden" onChange={runCheck} />
          <div className="w-full py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-2 tap-target">
            <Camera className="w-4 h-4" />
            মাছের ছবি আপলোড করুন
          </div>
        </label>

        <div>
          <p className="text-xs font-bold text-slate-700 mb-2">{t("disease.symptomsTitle")}</p>
          <div className="flex flex-wrap gap-2">
            {data.symptoms.map((sym) => {
              const active = selectedSymptoms.includes(sym);
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => toggleSymptom(sym)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={runCheck}
          className="w-full py-3 rounded-2xl bg-teal-50 text-teal-800 border border-teal-200 font-bold text-xs tap-target"
        >
          {t("disease.checkBtn")}
        </button>

        {analyzing && (
          <div className="py-5 flex flex-col items-center justify-center gap-2 text-teal-800">
            <Loader2 className="w-7 h-7 animate-spin" />
            <span className="text-sm font-bold">{t("common.analyzing")}</span>
          </div>
        )}
      </div>

      {result && (
        <div className="bg-white rounded-3xl p-4 border border-rose-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-rose-900">{result.disease_bn}</h2>
            <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
              {t("disease.confidence")}: {formatNum(result.confidence * 100, { useBanglaDigits })}%
            </span>
          </div>

          <div className="text-xs text-slate-700 space-y-1">
            <p className="font-bold text-slate-900">{t("disease.signs")}:</p>
            {result.visible_signs.map((s, i) => (
              <p key={i}>• {s}</p>
            ))}
          </div>

          <div className="text-xs text-slate-700 space-y-1">
            <p className="font-bold text-slate-900">{t("disease.management")}:</p>
            {result.management_bn.map((m, i) => (
              <p key={i}>• {m}</p>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{result.withdrawal_warning_bn}</span>
          </div>

          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-3 flex items-center gap-2 text-xs font-bold text-teal-900">
            <PhoneCall className="w-4 h-4 text-teal-700 shrink-0" />
            <span>{result.officer_cta_bn}</span>
          </div>
        </div>
      )}
    </div>
  );
}
