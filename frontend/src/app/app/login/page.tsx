"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fish, Phone, Lock, Globe, ArrowRight } from "lucide-react";
import { useApp } from "@/lib/i18n";

export default function LoginPage() {
  const router = useRouter();
  const { t, lang, setLang } = useApp();
  const [phone, setPhone] = useState("01712345678");
  const [pin, setPin] = useState("1234");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/app");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-900 via-teal-800 to-[#FFF8EC] flex flex-col justify-between p-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setLang(lang === "bn" ? "en" : "bn")}
          className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/15 text-white text-xs font-bold tap-target"
        >
          <Globe className="w-4 h-4" />
          {t("auth.languageToggle")}
        </button>
      </div>

      <div className="my-auto">
        <div className="flex flex-col items-center text-center text-white mb-6">
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-xs flex items-center justify-center mb-3 shadow-lg">
            <Fish className="w-11 h-11 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold">{t("appName")}</h1>
          <p className="text-sm text-teal-100 mt-1">{t("appTagline")}</p>
          <p className="text-xs text-teal-50/90 mt-1 max-w-[260px]">
            {t("appPromise")}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-5 shadow-xl space-y-4 border border-teal-100"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t("auth.welcome")}</h2>
            <p className="text-xs text-slate-500">{t("auth.subtitle")}</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t("auth.phoneLabel")}
            </label>
            <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2.5 bg-slate-50">
              <Phone className="w-4 h-4 text-teal-700 shrink-0" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t("auth.phonePlaceholder")}
                className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t("auth.pinLabel")}
            </label>
            <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2.5 bg-slate-50">
              <Lock className="w-4 h-4 text-teal-700 shrink-0" />
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder={t("auth.pinPlaceholder")}
                className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none tracking-widest"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md tap-target"
          >
            {t("auth.loginBtn")} <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            href="/app"
            className="block w-full text-center py-3 rounded-2xl bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200 tap-target"
          >
            {t("auth.demoLogin")}
          </Link>

          <Link
            href="/app/onboarding"
            className="block text-center text-xs font-bold text-teal-700 underline pt-1"
          >
            {t("auth.newFarmer")}
          </Link>
        </form>
      </div>

      <p className="text-center text-[11px] text-slate-500 mt-4">
        Round 1 Static Mockup · Mitali
      </p>
    </div>
  );
}
