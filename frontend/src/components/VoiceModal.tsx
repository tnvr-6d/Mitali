"use client";

import React, { useEffect, useState } from "react";
import { Mic, Check, Pencil, X, Volume2 } from "lucide-react";
import { useApp } from "@/lib/i18n";

type Step = "recording" | "confirm" | "saved";

export function VoiceModal() {
  const { voiceOpen, setVoiceOpen, t } = useApp();
  const [step, setStep] = useState<Step>("recording");
  const [kg, setKg] = useState("22");

  useEffect(() => {
    if (!voiceOpen) {
      setStep("recording");
      return;
    }
    const timer = setTimeout(() => {
      setStep("confirm");
    }, 1800);
    return () => clearTimeout(timer);
  }, [voiceOpen]);

  if (!voiceOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
      <div className="w-full max-w-[400px] bg-white rounded-3xl p-5 shadow-2xl border border-teal-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-teal-800 font-bold">
            <Volume2 className="w-5 h-5 text-teal-600" />
            <span>মিতালি ভয়েস লগিং</span>
          </div>
          <button
            type="button"
            onClick={() => setVoiceOpen(false)}
            aria-label="বন্ধ করুন"
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === "recording" && (
          <div className="py-6 flex flex-col items-center text-center">
            <div className="relative flex items-center justify-center mb-4">
              <span className="absolute w-24 h-24 rounded-full bg-teal-400/30 animate-ping" />
              <span className="relative w-18 h-18 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-lg">
                <Mic className="w-8 h-8" />
              </span>
            </div>
            <p className="text-lg font-bold text-slate-800">{t("voiceModal.listening")}</p>
            <p className="text-sm text-slate-500 mt-1">{t("voiceModal.hint")}</p>
            <button
              type="button"
              onClick={() => setStep("confirm")}
              className="mt-5 px-6 py-3 rounded-xl bg-teal-100 text-teal-800 font-bold text-sm tap-target"
            >
              {t("voiceModal.stopBtn")}
            </button>
          </div>
        )}

        {step === "confirm" && (
          <div className="py-2">
            <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-2">
              {t("voiceModal.confirmTitle")}
            </p>
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 mb-4">
              <p className="text-xs text-slate-500 mb-1">আপনি বলেছেন: &ldquo;সকালে ২২ কেজি খাবার দিলাম&rdquo;</p>
              <p className="text-lg font-bold text-teal-950">
                সকালের বেলায় ২২ কেজি খাবার — ঠিক আছে?
              </p>
              <div className="mt-3 flex items-center gap-2">
                <label className="text-xs text-slate-600">সংশোধন (কেজি):</label>
                <input
                  type="number"
                  value={kg}
                  onChange={(e) => setKg(e.target.value)}
                  className="w-20 px-2.5 py-1.5 rounded-lg border border-teal-300 bg-white text-sm font-bold text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setStep("recording")}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm tap-target"
              >
                <Pencil className="w-4 h-4" />
                {t("common.edit")}
              </button>
              <button
                type="button"
                onClick={() => setStep("saved")}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-teal-700 text-white font-bold text-sm tap-target shadow-sm"
              >
                <Check className="w-4 h-4" />
                {t("common.confirm")}
              </button>
            </div>
          </div>
        )}

        {step === "saved" && (
          <div className="py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
              <Check className="w-7 h-7" />
            </div>
            <p className="text-base font-bold text-slate-800">{t("voiceModal.saved")}</p>
            <button
              type="button"
              onClick={() => setVoiceOpen(false)}
              className="mt-4 w-full py-3 rounded-xl bg-teal-700 text-white font-bold text-sm tap-target"
            >
              {t("common.confirm")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
