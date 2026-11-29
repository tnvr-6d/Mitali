"use client";

import React from "react";
import Link from "next/link";
import { Settings, LogOut, User } from "lucide-react";
import { useApp } from "@/lib/i18n";
import farmerMock from "@/mock/farmer.json";

export default function SettingsPage() {
  const {
    t,
    lang,
    setLang,
    useBanglaDigits,
    setUseBanglaDigits,
    bagSizeKg,
    setBagSizeKg,
    bighaDecimal,
    setBighaDecimal,
  } = useApp();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
        <Settings className="w-5 h-5 text-teal-700" />
        {t("settings.title")}
      </h1>

      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
          <User className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-extrabold text-slate-900">{farmerMock.farmer.name}</p>
          <p className="text-xs text-slate-500">
            {farmerMock.farmer.upazila}, {farmerMock.farmer.district} · {farmerMock.farmer.phone}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-xs space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            {t("settings.bagSize")}
          </label>
          <input
            type="number"
            value={bagSizeKg}
            onChange={(e) => setBagSizeKg(Number(e.target.value) || 25)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            {t("settings.bighaSize")}
          </label>
          <input
            type="number"
            value={bighaDecimal}
            onChange={(e) => setBighaDecimal(Number(e.target.value) || 33)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-bold text-slate-700">{t("settings.language")}</span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                lang === "bn" ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                lang === "en" ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              English
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-bold text-slate-700">{t("settings.banglaDigits")}</span>
          <button
            type="button"
            onClick={() => setUseBanglaDigits(!useBanglaDigits)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold ${
              useBanglaDigits ? "bg-teal-700 text-white" : "bg-slate-200 text-slate-700"
            }`}
          >
            {useBanglaDigits ? "চালু" : "বন্ধ"}
          </button>
        </div>
      </div>

      <Link
        href="/app/login"
        className="w-full py-3.5 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 font-bold text-sm flex items-center justify-center gap-2 tap-target"
      >
        <LogOut className="w-4 h-4" />
        {t("settings.logout")}
      </Link>
    </div>
  );
}
