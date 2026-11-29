"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Utensils,
  Wind,
  Scale,
  TrendingUp,
  CalendarDays,
  ChevronRight,
  AlertTriangle,
  Sparkles,
  CreditCard,
  Store,
  Handshake,
  QrCode,
  MapPin,
  LogIn,
  Fish,
  ShoppingBasket,
  Anchor,
  ShieldCheck,
  Calculator,
  Sprout,
  Plane,
  Newspaper,
  FlaskConical,
} from "lucide-react";
import { api, FarmerProfile, FeedData, OxygenData } from "@/lib/api";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";
import { OxygenGauge } from "@/components/OxygenGauge";

export default function HomePage() {
  const { t, selectedPondId, useBanglaDigits } = useApp();
  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [feed, setFeed] = useState<FeedData | null>(null);
  const [oxygen, setOxygen] = useState<OxygenData | null>(null);

  useEffect(() => {
    api.getFarmerProfile().then(setProfile);
  }, []);

  const pond =
    profile?.ponds.find((p) => p.id === selectedPondId) ?? profile?.ponds[0];

  useEffect(() => {
    if (!pond) return;
    api.getFeedData(pond.active_batch.id).then(setFeed);
    api.getOxygenData(pond.id).then(setOxygen);
  }, [pond]);

  if (!profile || !pond || !feed || !oxygen) {
    return (
      <div className="space-y-3 animate-pulse">
        <div className="h-36 bg-teal-100/70 rounded-2xl" />
        <div className="h-36 bg-teal-100/70 rounded-2xl" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-24 bg-teal-100/70 rounded-2xl" />
          <div className="h-24 bg-teal-100/70 rounded-2xl" />
        </div>
      </div>
    );
  }

  const batch = pond.active_batch;
  const n = (val: number, decimals = 0) =>
    formatNum(val, { decimals, useBanglaDigits });

  return (
    <div className="space-y-4">
      {/* Greeting & Pond Summary */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-teal-700 font-semibold">
            {t("home.greeting")}, {profile.farmer.name}
          </p>
          <h1 className="text-xl font-extrabold text-slate-900">
            {t("home.title")}
          </h1>
        </div>
        <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
          {batch.species_bn} · {n(pond.area_decimal)} {t("common.decimal")}
        </span>
      </div>

      {/* Mitali modules */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { href: "/app", label: "খামার", icon: Fish, on: true },
          { href: "/app/bazar", label: "বাজার", icon: ShoppingBasket, on: false },
          { href: "/app/sagar", label: "সাগর", icon: Anchor, on: false },
          { href: "/app/rokkha", label: "রক্ষা", icon: ShieldCheck, on: false },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.href}
              href={m.href}
              className={`rounded-2xl py-2.5 flex flex-col items-center gap-1 text-[11px] font-extrabold tap-target border ${
                m.on ? "bg-amber-400 border-amber-400 text-teal-950" : "bg-white border-slate-200 text-teal-900 hover:border-amber-400"
              }`}
            >
              <Icon className="w-5 h-5" />
              {m.label}
            </Link>
          );
        })}
      </div>

      {/* Services */}
      <div className="grid grid-cols-5 gap-1.5">
        {[
          { href: "/app/farm", label: "আমার হিসাব", icon: Calculator },
          { href: "/app/water/plan", label: "পানি পরীক্ষা", icon: FlaskConical },
          { href: "/app/start", label: "নতুন চাষ", icon: Sprout },
          { href: "/app/export", label: "রপ্তানি", icon: Plane },
          { href: "/app/news", label: "খবর", icon: Newspaper },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.href}
              href={m.href}
              className="rounded-2xl py-2 flex flex-col items-center gap-1 text-[10px] font-bold text-slate-700 bg-white border border-slate-200 hover:border-amber-400 tap-target"
            >
              <Icon className="w-4 h-4 text-teal-800" />
              {m.label}
            </Link>
          );
        })}
      </div>

      {/* Big Card 1: Today's Feed */}
      <div className="bg-teal-800 net-pattern text-white rounded-3xl p-4 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </span>
            <span className="font-bold text-sm text-teal-50">
              {t("home.todayFeedTitle")}
            </span>
          </div>
          <Link
            href="/app/feed"
            className="text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-full flex items-center gap-1"
          >
            বিস্তারিত <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="text-2xl font-extrabold tracking-tight">
          {n(feed.today_plan.daily_feed_kg)} {t("common.kg")} (
          {n(feed.today_plan.bags)} {t("common.bags")}) ·{" "}
          {n(feed.today_plan.meals)} {t("common.meals")}
        </div>

        <div className="mt-2.5 bg-white/12 rounded-2xl p-3 text-xs text-teal-50 space-y-1">
          <p className="font-bold text-white flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> {t("home.whyLabel")}
          </p>
          {feed.today_plan.explanation_bn.slice(0, 2).map((line, i) => (
            <p key={i} className="leading-relaxed">
              • {line}
            </p>
          ))}
        </div>
      </div>

      {/* Big Card 2: Tonight's Oxygen Risk */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-orange-200">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
              <Wind className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-bold text-sm text-slate-900">
                {t("home.oxygenTitle")}
              </h2>
              <p className="text-[11px] text-slate-500">
                {oxygen.tonight.for_night_date}
              </p>
            </div>
          </div>
          <Link
            href="/app/oxygen"
            className="text-xs font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-2 rounded-xl flex items-center gap-1 tap-target"
          >
            {t("home.oxygenActionBtn")} <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-4 mt-1">
          <OxygenGauge
            score={oxygen.tonight.risk_score}
            level={oxygen.tonight.level}
            levelBn={oxygen.tonight.level_bn}
            useBanglaDigits={useBanglaDigits}
          />
          <div className="flex-1 text-xs text-slate-700 space-y-1.5">
            <p className="font-bold text-orange-800 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              সন্ধ্যার খাবার বন্ধ রাখুন
            </p>
            <p className="text-slate-600 leading-relaxed">
              {oxygen.tonight.actions_bn[1]}
            </p>
          </div>
        </div>
      </div>

      {/* Mini Stats 2x2 */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/app/growth"
          className="bg-white rounded-2xl p-3.5 border border-teal-100 shadow-xs hover:border-teal-300 transition-colors"
        >
          <div className="flex items-center justify-between text-teal-700 mb-1">
            <span className="text-xs font-semibold">{t("home.avgWeight")}</span>
            <Scale className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-slate-900">
            {n(batch.current_avg_weight_g)} {t("common.gram")}
          </div>
          <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
            নমুনা ওজন দেখুন →
          </div>
        </Link>

        <div className="bg-white rounded-2xl p-3.5 border border-teal-100 shadow-xs">
          <div className="flex items-center justify-between text-teal-700 mb-1">
            <span className="text-xs font-semibold">{t("home.totalBiomass")}</span>
            <Scale className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-slate-900">
            {n(batch.biomass_kg, 0)} {t("common.kg")}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            জীবিত: ~{n(batch.alive_count)}টি
          </div>
        </div>

        <Link
          href="/app/feed"
          className="bg-white rounded-2xl p-3.5 border border-teal-100 shadow-xs hover:border-teal-300 transition-colors"
        >
          <div className="flex items-center justify-between text-teal-700 mb-1">
            <span className="text-xs font-semibold">{t("home.fcr")}</span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-slate-900">
            {n(batch.fcr, 2)}
          </div>
          <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
            লক্ষ্য: ১.৫–১.৮ (ভালো)
          </div>
        </Link>

        <div className="bg-white rounded-2xl p-3.5 border border-teal-100 shadow-xs">
          <div className="flex items-center justify-between text-teal-700 mb-1">
            <span className="text-xs font-semibold">{t("home.cultureAge")}</span>
            <CalendarDays className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-slate-900">
            {n(batch.culture_days)} {t("common.days")}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            পুকুর: {pond.name.split(" ")[0]}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          {t("home.quickLinks")}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <Link
            href="/app/growth"
            className="bg-white border border-teal-100 rounded-2xl p-3 flex flex-col items-center text-center gap-1.5 tap-target"
          >
            <Scale className="w-5 h-5 text-teal-700" />
            <span className="text-xs font-bold text-slate-800">নমুনা ওজন</span>
          </Link>
          <Link
            href="/app/alerts"
            className="bg-white border border-teal-100 rounded-2xl p-3 flex flex-col items-center text-center gap-1.5 tap-target"
          >
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span className="text-xs font-bold text-slate-800">{t("home.alertsLink")}</span>
          </Link>
          <Link
            href="/app/login"
            className="bg-white border border-teal-100 rounded-2xl p-3 flex flex-col items-center text-center gap-1.5 tap-target"
          >
            <LogIn className="w-5 h-5 text-teal-700" />
            <span className="text-xs font-bold text-slate-800">লগইন / শুরু</span>
          </Link>
        </div>
      </div>

      {/* Roadmap Pilot Features */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t("home.roadmapTitle")}
          </h3>
          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
            {t("pilotBadge")}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            { href: "/app/roadmap/credit", label: t("home.creditLink"), icon: CreditCard },
            { href: "/app/roadmap/market", label: t("home.marketLink"), icon: Store },
            { href: "/app/roadmap/aratdar", label: t("home.aratdarLink"), icon: Handshake },
            { href: "/app/roadmap/traceability", label: t("home.traceLink"), icon: QrCode },
            { href: "/app/roadmap/outbreak", label: t("home.outbreakLink"), icon: MapPin },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center gap-2.5 hover:border-teal-400 transition-colors tap-target"
              >
                <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 leading-snug">
                    {item.label}
                  </div>
                  <span className="inline-block text-[10px] font-bold text-amber-700">
                    {t("pilotBadge")}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
