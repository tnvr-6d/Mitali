"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, Fish, CheckCircle2 } from "lucide-react";
import { useApp } from "@/lib/i18n";

const SPECIES_OPTIONS = [
  { id: "pangas", label: "পাঙ্গাস", emoji: "🐟" },
  { id: "tilapia", label: "তেলাপিয়া", emoji: "🐠" },
  { id: "rui", label: "রুই / কার্প", emoji: "🐡" },
  { id: "koi", label: "কৈ", emoji: "🐟" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { t } = useApp();
  const [pondName, setPondName] = useState("নতুন পুকুর");
  const [area, setArea] = useState("40");
  const [depth, setDepth] = useState("5");
  const [hasAerator, setHasAerator] = useState(false);
  const [gpsDone, setGpsDone] = useState(false);
  const [species, setSpecies] = useState("pangas");
  const [count, setCount] = useState("10000");
  const [weight, setWeight] = useState("15");

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/app");
  };

  return (
    <div className="min-h-screen bg-[#FFF8EC] p-4 pb-10">
      <div className="flex items-center gap-2 mb-4">
        <Link
          href="/app/login"
          className="w-11 h-11 rounded-xl bg-white border border-teal-100 flex items-center justify-center text-teal-800"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-lg font-extrabold text-slate-900">
          {t("onboarding.title")}
        </h1>
      </div>

      <form onSubmit={handleFinish} className="space-y-4">
        {/* Step 1: Pond */}
        <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
          <h2 className="text-sm font-extrabold text-teal-800">
            {t("onboarding.step1")}
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t("onboarding.pondName")}
            </label>
            <input
              type="text"
              value={pondName}
              onChange={(e) => setPondName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("onboarding.areaLabel")}
              </label>
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("onboarding.depthLabel")}
              </label>
              <input
                type="number"
                value={depth}
                onChange={(e) => setDepth(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t("onboarding.aeratorLabel")}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHasAerator(true)}
                className={`py-2.5 rounded-xl font-bold text-xs border tap-target ${
                  hasAerator
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {t("onboarding.yes")}
              </button>
              <button
                type="button"
                onClick={() => setHasAerator(false)}
                className={`py-2.5 rounded-xl font-bold text-xs border tap-target ${
                  !hasAerator
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {t("onboarding.no")}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setGpsDone(true)}
            className="w-full py-3 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 font-bold text-xs flex items-center justify-center gap-2 tap-target"
          >
            {gpsDone ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {t("onboarding.gpsCaptured")}
              </>
            ) : (
              <>
                <MapPin className="w-4 h-4" />
                {t("onboarding.gpsBtn")}
              </>
            )}
          </button>
        </div>

        {/* Step 2: Batch */}
        <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-3">
          <h2 className="text-sm font-extrabold text-teal-800">
            {t("onboarding.step2")}
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {t("onboarding.speciesLabel")}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SPECIES_OPTIONS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setSpecies(sp.id)}
                  className={`p-3 rounded-2xl border text-left flex items-center gap-2 tap-target ${
                    species === sp.id
                      ? "bg-teal-50 border-teal-700 text-teal-900"
                      : "bg-white border-slate-200 text-slate-700"
                  }`}
                >
                  <span className="text-xl">{sp.emoji}</span>
                  <span className="text-xs font-bold">{sp.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("onboarding.countLabel")}
              </label>
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("onboarding.initialWeightLabel")}
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md tap-target"
        >
          <Fish className="w-5 h-5" />
          {t("onboarding.finishBtn")}
        </button>
      </form>
    </div>
  );
}
