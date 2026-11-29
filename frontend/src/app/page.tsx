"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Fish,
  Utensils,
  Wind,
  Mic,
  Camera,
  Stethoscope,
  Leaf,
  Users,
  ArrowRight,
  LayoutDashboard,
  Globe,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  CreditCard,
  BarChart3,
  ShoppingBasket,
  Waves,
  Anchor,
} from "lucide-react";

const MODULES = [
  {
    key: "khamar",
    href: "/app",
    icon: Fish,
    bn: { name: "মিতালি খামার", who: "পুকুরের মাছ চাষি", desc: "খাবারের হিসাব, রাতের অক্সিজেন সতর্কতা, রোগ ও পানি পরীক্ষা, বাংলা ভয়েস।" },
    en: { name: "Mitali Khamar", who: "Pond fish farmers", desc: "Feed planning, overnight oxygen alerts, disease & water checks, Bangla voice." },
    tone: "bg-teal-800 text-white",
    chip: "bg-amber-400 text-teal-950",
  },
  {
    key: "bazar",
    href: "/app/bazar",
    icon: ShoppingBasket,
    bn: { name: "মিতালি বাজার", who: "সুপারশপ, অনলাইন গ্রোসারি, আড়তদার, সাপ্লায়ার", desc: "ক্রেতার চাহিদার সাথে খামারের মিল, পোনা-খাবার সাপ্লায়ার, কোল্ড স্টোরেজ ও রপ্তানি ট্রেসেবিলিটি।" },
    en: { name: "Mitali Bazar", who: "Superstores, online grocers, aratdars, suppliers", desc: "Buyer demand matched to ready farms, input suppliers, cold storage and export traceability." },
    tone: "bg-amber-400 text-teal-950",
    chip: "bg-teal-900 text-amber-300",
  },
  {
    key: "sagar",
    href: "/app/sagar",
    icon: Anchor,
    bn: { name: "মিতালি সাগর", who: "সমুদ্রগামী জেলে", desc: "সাগরের সংকেত ও আবহাওয়া ভয়েসে, স্যাটেলাইট থেকে সম্ভাব্য মাছ ধরার এলাকা, নিষেধাজ্ঞার সতর্কতা, SOS।" },
    en: { name: "Mitali Sagar", who: "Marine fishers", desc: "Sea signals and weather by voice, satellite-based potential fishing zones, ban-period alerts, SOS." },
    tone: "bg-sky-900 text-white",
    chip: "bg-amber-400 text-teal-950",
  },
  {
    key: "rokkha",
    href: "/app/rokkha",
    icon: ShieldCheck,
    bn: { name: "মিতালি রক্ষা", who: "হালদা ও নদী রক্ষায় নাগরিক ও কর্তৃপক্ষ", desc: "মা মাছ শিকার ও অবৈধ জালের গোপন রিপোর্ট, কর্তৃপক্ষের ড্যাশবোর্ড, ডিম ছাড়ার সম্ভাব্য দিনের পূর্বাভাস।" },
    en: { name: "Mitali Rokkha", who: "Citizens & authorities protecting Halda and rivers", desc: "Anonymous reports of brood-fish poaching and illegal nets, an authority dashboard, spawning-day forecasts." },
    tone: "bg-rose-900 text-white",
    chip: "bg-amber-400 text-teal-950",
  },
];

export default function LandingPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const bn = lang === "bn";

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center">
              <Fish className="w-6 h-6 text-teal-950" />
            </span>
            <span className="text-xl font-extrabold text-teal-800">
              {bn ? "মিতালি" : "Mitali"}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              <Globe className="w-4 h-4" />
              {bn ? "English" : "বাংলা"}
            </button>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-teal-800 hover:bg-teal-50"
            >
              <ShoppingBasket className="w-4 h-4" />
              {bn ? "মাছ কিনুন" : "Buy Fish"}
            </Link>
            <Link
              href="/admin/login"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-teal-800 hover:bg-teal-50"
            >
              <ShieldCheck className="w-4 h-4" />
              {bn ? "প্রশাসন লগইন" : "Authority Login"}
            </Link>
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-teal-800 border border-teal-200 hover:bg-teal-50"
            >
              <LayoutDashboard className="w-4 h-4" />
              {bn ? "B2B ড্যাশবোর্ড" : "B2B Dashboard"}
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-900 hover:bg-teal-800 text-amber-300 text-sm font-bold shadow-sm"
            >
              {bn ? "অ্যাপ দেখুন" : "View App"} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-teal-900 net-pattern text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-teal-100 text-xs font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Aethermind 2026 · Agriculture Track · {bn ? "পুকুর থেকে সাগর" : "Pond to Sea"}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              {bn ? (
                <>মিতালি — <span className="text-amber-300">মাছ চাষির AI বন্ধু</span></>
              ) : (
                <>Mitali — <span className="text-amber-300">AI Companion for Fish Farmers</span></>
              )}
            </h1>
            <p className="text-lg sm:text-xl text-teal-100 mt-5 max-w-2xl mx-auto leading-relaxed">
              {bn
                ? "পুকুর থেকে প্লেট পর্যন্ত, হালদা থেকে সাগর পর্যন্ত — বাংলাদেশের মাছের পুরো যাত্রার সাথী। চাষি, জেলে, ক্রেতা ও কর্তৃপক্ষকে এক প্ল্যাটফর্মে আনা বাংলা ভয়েস-ফার্স্ট AI।"
                : "From pond to plate, from the Halda to the sea — one Bangla, voice-first AI platform connecting farmers, fishers, buyers and authorities."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-amber-400 text-teal-950 font-extrabold text-base shadow-lg hover:bg-amber-300"
              >
                {bn ? "চাষির অ্যাপ দেখুন" : "View Farmer App"} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/10 text-white font-bold text-base border border-white/20 hover:bg-white/20"
              >
                <LayoutDashboard className="w-5 h-5" />
                {bn ? "B2B ড্যাশবোর্ড দেখুন" : "View B2B Dashboard"}
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/10 text-white font-bold text-base border border-white/20 hover:bg-white/20"
              >
                <ShoppingBasket className="w-5 h-5" />
                {bn ? "ক্রেতা হিসেবে মাছ কিনুন" : "Buy Fish as a Customer"}
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {MODULES.map((m) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={m.key}
                    href={m.href}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white hover:bg-white/20"
                  >
                    <Icon className="w-3.5 h-3.5 text-amber-300" />
                    {bn ? m.bn.name : m.en.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 lg:py-24 bg-[#FFF8EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-extrabold tracking-widest text-amber-700 uppercase mb-2">
            {bn ? "একটি প্ল্যাটফর্ম, চারটি মডিউল" : "One platform, four modules"}
          </p>
          <h2 className="text-3xl font-extrabold text-center mb-3 text-teal-950">
            {bn ? "মাছের পুরো যাত্রা, এক জায়গায়" : "The whole fish journey, in one place"}
          </h2>
          <p className="text-center text-slate-600 text-sm mb-10 max-w-2xl mx-auto">
            {bn
              ? "খামার মডিউল লাইভ ডেমোর জন্য তৈরি। বাজার, সাগর ও রক্ষা মডিউল পাইলট পর্যায়ের মকআপ।"
              : "Khamar is built for the live demo. Bazar, Sagar and Rokkha are pilot-stage mockups."}
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {MODULES.map((m) => {
              const Icon = m.icon;
              const c = bn ? m.bn : m.en;
              return (
                <Link
                  key={m.key}
                  href={m.href}
                  className={`group relative overflow-hidden rounded-3xl p-6 ${m.tone} shadow-md hover:-translate-y-0.5 transition-transform`}
                >
                  <div className="absolute inset-0 net-pattern opacity-60" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`w-12 h-12 rounded-2xl ${m.chip} flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </span>
                      {m.key === "khamar" ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-400 text-emerald-950 text-[11px] font-extrabold">
                          {bn ? "লাইভ ডেমো" : "Live demo"}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-white/80 text-slate-900 text-[11px] font-extrabold">
                          {bn ? "পাইলট" : "Pilot"}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-extrabold">{c.name}</h3>
                    <p className="text-xs font-bold opacity-80 mt-1">{c.who}</p>
                    <p className="text-sm leading-relaxed mt-3 opacity-95">{c.desc}</p>
                    <span className="inline-flex items-center gap-1 mt-4 text-sm font-extrabold">
                      {bn ? "দেখুন" : "Open"} <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">
              {bn ? "সমস্যা" : "The Problem"}
            </h2>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
              {bn
                ? "পুকুর থেকে সাগর পর্যন্ত, মাছের পুরো যাত্রায় তথ্যের অভাবে লোকসান হয়। চাষি আন্দাজে চলেন, জেলে ঝুঁকি নিয়ে সাগরে যান, ক্রেতা নিরাপদ মাছ খুঁজে পান না, আর নদীর মা মাছ অরক্ষিত থাকে।"
                : "From pond to sea, the whole fish journey loses money for lack of information. Farmers guess, fishers take risks at sea, buyers can't find safe fish, and the river's brood fish stay unprotected."}
            </p>
            {/* <!-- TODO: add sourced statistics (DoF yearbook, FAO) before the pitch --> */}
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                icon: Fish,
                module: bn ? "খামার" : "Khamar",
                title: bn ? "আন্দাজে খাবার, রাতে মাছ মরা" : "Guesswork feeding, overnight fish kills",
                points: bn
                  ? [
                      "বায়োমাস না জেনে খাবার দেওয়ায় দামি খাবার নষ্ট হয় বা মাছ ঠিকমতো বাড়ে না।",
                      "খাবার কত মাছে রূপ নিল (FCR), সেই হিসাব সাধারণত রাখা হয় না।",
                      "মেঘলা দিনের পর গরম, শান্ত রাতে অক্সিজেন কমে ভোরে মাছ মরে, আগে কোনো সতর্কতা থাকে না।",
                    ]
                  : [
                      "Feeding without knowing biomass wastes costly feed or slows growth.",
                      "Feed conversion (FCR) is rarely tracked.",
                      "After cloudy days, warm calm nights crash oxygen and fish die at dawn with no warning.",
                    ],
                tone: "bg-teal-100 text-teal-900",
              },
              {
                icon: ShoppingBasket,
                module: bn ? "বাজার" : "Bazar",
                title: bn ? "ন্যায্য দাম নেই, ভরসার যোগান নেই" : "No fair price, no trusted supply",
                points: bn
                  ? [
                      "কয়েক হাত ঘুরে বিক্রি হওয়ায় চাষি কম দাম পান, ক্রেতা বেশি দেন।",
                      "সুপারশপ ও রপ্তানিকারক খাবার-ওষুধের রেকর্ডসহ ট্রেসেবল মাছ সহজে খুঁজে পান না।",
                      "নিম্নমানের পোনা আর দুর্বল কোল্ড চেইনে মাছ ও টাকা দুটোই নষ্ট হয়।",
                    ]
                  : [
                      "Fish pass through many hands, so farmers earn less and buyers pay more.",
                      "Superstores and exporters struggle to find traceable fish with feed and medicine records.",
                      "Poor-quality fingerlings and weak cold chains waste both fish and money.",
                    ],
                tone: "bg-amber-100 text-amber-900",
              },
              {
                icon: Anchor,
                module: bn ? "সাগর" : "Sagar",
                title: bn ? "সাগরে জীবন আর জীবিকার ঝুঁকি" : "Lives and livelihoods at risk at sea",
                points: bn
                  ? [
                      "আবহাওয়ার সংকেত সবসময় সময়মতো ও সহজ ভাষায় জেলের কাছে পৌঁছায় না।",
                      "মাছ কোথায় আছে, তা আন্দাজে খুঁজতে গিয়ে জ্বালানি ও সময় নষ্ট হয়।",
                      "নিষেধাজ্ঞার সময় ও সংরক্ষিত এলাকা না জানায় জরিমানা ও মাছের মজুদের ক্ষতি হয়।",
                    ]
                  : [
                      "Weather signals don't always reach fishers on time and in plain language.",
                      "Searching for fish by guesswork burns fuel and time.",
                      "Not knowing ban periods and protected zones leads to fines and depleted stocks.",
                    ],
                tone: "bg-sky-100 text-sky-900",
              },
              {
                icon: ShieldCheck,
                module: bn ? "রক্ষা" : "Rokkha",
                title: bn ? "হালদার মা মাছ অরক্ষিত" : "Halda's brood fish unprotected",
                points: bn
                  ? [
                      "প্রাকৃতিক প্রজননক্ষেত্র হালদায় মা মাছ শিকার, কারেন্ট জাল ও বালু উত্তোলন চলে।",
                      "স্থানীয় মানুষ দেখলেও নিরাপদে, নাম গোপন রেখে জানানোর সহজ উপায় নেই।",
                      "কর্তৃপক্ষ সময়মতো খবর পায় না, আর ডিম ছাড়ার দিনগুলোতে পাহারা আগে থেকে সাজানো যায় না।",
                    ]
                  : [
                      "Brood-fish poaching, current nets and sand mining threaten the Halda's natural breeding ground.",
                      "Locals who see it have no safe, anonymous way to report.",
                      "Authorities learn too late and can't plan patrols for spawning days in advance.",
                    ],
                tone: "bg-rose-100 text-rose-900",
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.module} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${p.tone} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${p.tone}`}>{p.module}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-3">{p.title}</h3>
                  <ul className="space-y-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="text-sm text-slate-600 leading-relaxed flex gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works — 3 steps */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            {bn ? "কীভাবে কাজ করে?" : "How It Works"}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: bn ? "১" : "1",
                title: bn ? "পুকুর সেটআপ ও পোনা তথ্য দিন" : "Set Up Pond & Stock Info",
                desc: bn
                  ? "আয়তন (শতক), গভীরতা, প্রজাতি, পোনার সংখ্যা ও গড় ওজন দিন — এক মিনিটে শেষ।"
                  : "Enter area, depth, species, stocking count, and avg weight in under a minute.",
                icon: Fish,
              },
              {
                step: bn ? "২" : "2",
                title: bn ? "মিতালি হিসাব করে বলে দেয়" : "Mitali Calculates & Advises",
                desc: bn
                  ? "বায়োমাস, দৈনিক খাবার, FCR, এবং রাতের অক্সিজেন ঝুঁকি — প্রতিটি গুণিতকের ব্যাখ্যাসহ।"
                  : "Biomass, daily feed, FCR, and nightly oxygen risk — each multiplier fully explained.",
                icon: Sparkles,
              },
              {
                step: bn ? "৩" : "3",
                title: bn ? "মুখে বলে লগ করুন, ছবিতে পরীক্ষা করুন" : "Log by Voice, Check by Photo",
                desc: bn
                  ? "\"আজ ৩ বস্তা খাবার দিলাম\" — ভয়েস লগিং, টেস্ট স্ট্রিপ ফটো, অসুস্থ মাছের ছবি থেকে রোগ শনাক্ত।"
                  : "Voice logging, test strip photo reading, and fish disease detection from photos.",
                icon: Mic,
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="text-center">
                  <div className="w-16 h-16 rounded-3xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-4 relative">
                    <Icon className="w-7 h-7" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-extrabold flex items-center justify-center">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-teal-50/50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            {bn ? "মূল ফিচারসমূহ" : "Core Features"}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Utensils,
                title: bn ? "স্মার্ট খাবার হিসাব" : "Smart Feed Planner",
                desc: bn
                  ? "বায়োমাস, তাপমাত্রা, ক্ষুধা ও রাতের অক্সিজেন ঝুঁকি মিলিয়ে দৈনিক খাবারের হিসাব"
                  : "Daily feed from biomass × temperature × appetite × oxygen risk multipliers",
                color: "bg-emerald-100 text-emerald-700",
              },
              {
                icon: Wind,
                title: bn ? "অক্সিজেন ক্র্যাশ প্রিডিক্টর" : "Oxygen Crash Predictor",
                desc: bn
                  ? "আবহাওয়া + পুকুরের তথ্য থেকে ব্যাখ্যাযোগ্য ০–১০০ ঝুঁকি স্কোর ও করণীয়"
                  : "Explainable 0–100 risk score from weather + pond data with action steps",
                color: "bg-orange-100 text-orange-700",
              },
              {
                icon: Mic,
                title: bn ? "বাংলা ভয়েস লগিং" : "Bangla Voice Logging",
                desc: bn
                  ? "\"আজ ৩ বস্তা দিলাম\" বললেই হিসাব হয়ে যাবে — নিশ্চিতকরণ কার্ডসহ"
                  : "Speak feed logs in Bangla — parsed, confirmed, and saved",
                color: "bg-teal-100 text-teal-700",
              },
              {
                icon: Camera,
                title: bn ? "স্ট্রিপ রিডার ও রোগ শনাক্ত" : "Strip Reader & Disease Check",
                desc: bn
                  ? "pH/অ্যামোনিয়া স্ট্রিপের ছবি ও মাছের ছবি থেকে রোগ শনাক্ত — ডোজ নয়, করণীয়"
                  : "Photo-based water test and fish disease ID — curated advice, no invented doses",
                color: "bg-rose-100 text-rose-700",
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
                  <div className={`w-11 h-11 rounded-2xl ${f.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">{f.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SDG */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            {bn ? "টেকসই উন্নয়ন লক্ষ্যমাত্রা (SDG)" : "Sustainable Development Goals"}
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                code: "2.3",
                tag: bn ? "প্রাথমিক লক্ষ্য" : "Primary target",
                text: bn
                  ? "ক্ষুদ্র খাদ্য উৎপাদনকারীদের উৎপাদনশীলতা ও আয় দ্বিগুণ করা, বাজারে প্রবেশাধিকারসহ — খামার ও বাজার মডিউল।"
                  : "Double productivity and incomes of small-scale food producers, including market access — Khamar & Bazar.",
                box: "bg-teal-900 text-white",
                badge: "bg-amber-400 text-teal-950",
              },
              {
                code: "14.b",
                tag: bn ? "ক্ষুদ্র জেলে" : "Small-scale fishers",
                text: bn
                  ? "ক্ষুদ্র জেলেদের সামুদ্রিক সম্পদ ও বাজারে প্রবেশাধিকার — সাগর ও বাজার মডিউল।"
                  : "Access for small-scale artisanal fishers to marine resources and markets — Sagar & Bazar.",
                box: "bg-white border border-slate-200",
                badge: "bg-sky-800 text-white",
              },
              {
                code: "14.4",
                tag: bn ? "অবৈধ মাছ ধরা বন্ধ" : "End illegal fishing",
                text: bn
                  ? "অতিরিক্ত ও অবৈধ মাছ ধরা নিয়ন্ত্রণ — নিষেধাজ্ঞার সতর্কতা ও নাগরিক রিপোর্টিং।"
                  : "Regulate harvesting and end illegal fishing — ban-period alerts and citizen reporting.",
                box: "bg-white border border-slate-200",
                badge: "bg-sky-800 text-white",
              },
              {
                code: "15.1",
                tag: bn ? "নদী ও মিঠাপানির বাস্তুতন্ত্র" : "Freshwater ecosystems",
                text: bn
                  ? "হালদার মতো নদী ও মিঠাপানির বাস্তুতন্ত্র সংরক্ষণ — রক্ষা মডিউল।"
                  : "Conserve rivers like the Halda and inland freshwater ecosystems — Rokkha.",
                box: "bg-white border border-slate-200",
                badge: "bg-rose-800 text-white",
              },
            ].map((g) => (
              <div key={g.code} className={`p-6 rounded-3xl ${g.box}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-14 h-14 rounded-2xl ${g.badge} flex items-center justify-center font-extrabold text-lg`}>
                    {g.code}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold">SDG {g.code}</h3>
                    <p className="text-xs font-semibold opacity-75">{g.tag}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed opacity-90">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-4">
            {bn ? "ব্যবসায়িক মডেল (B2B2C)" : "Business Model (B2B2C)"}
          </h2>
          <p className="text-center text-slate-600 text-sm mb-10 max-w-2xl mx-auto">
            {bn
              ? "চাষি ও জেলেদের জন্য বিনামূল্যে। আয় আসবে ক্রেতা, সাপ্লায়ার, ঋণদাতা, রপ্তানিকারক ও সরকারি/উন্নয়ন প্রকল্প থেকে।"
              : "Free for farmers and fishers. Revenue from buyers, suppliers, lenders, exporters and government/development programs."}
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: TrendingUp,
                title: bn ? "ফিড ডিলার" : "Feed Dealers",
                desc: bn ? "এলাকার চাষিদের খাবারের চাহিদা, FCR পারফরম্যান্স, ও ডেলিভারি সময় দেখুন" : "View regional feed demand, FCR data, and optimize delivery",
              },
              {
                icon: CreditCard,
                title: bn ? "মাইক্রোফিন্যান্স (MFI)" : "Microfinance Institutions",
                desc: bn ? "চাষির ডেটা-চালিত ক্রেডিট স্কোর, ঋণ আবেদন ফিল্টারিং" : "Data-driven credit scoring, loan application filtering from farming data",
              },
              {
                icon: ShieldCheck,
                title: bn ? "উপজেলা মৎস্য কর্মকর্তা" : "Upazila Fisheries Officer",
                desc: bn ? "এলাকার পুকুরের অক্সিজেন ম্যাপ, রোগের সতর্কতা, ও সম্মিলিত পর্যবেক্ষণ" : "Area-wide oxygen risk map, disease alerts, and aggregated monitoring",
              },
              {
                icon: ShoppingBasket,
                title: bn ? "সুপারশপ ও অনলাইন গ্রোসারি" : "Superstores & Online Grocers",
                desc: bn ? "ট্রেসেবল মাছের সরাসরি সংগ্রহ — প্রতি লেনদেনে কমিশন" : "Direct sourcing of traceable fish — commission per transaction",
              },
              {
                icon: Waves,
                title: bn ? "রপ্তানিকারক ও কোল্ড স্টোরেজ" : "Exporters & Cold Storage",
                desc: bn ? "ট্রেসেবিলিটি ও কমপ্লায়েন্স রেকর্ড, স্টক ব্যবস্থাপনা — সাবস্ক্রিপশন" : "Traceability & compliance records, stock management — subscription",
              },
              {
                icon: Anchor,
                title: bn ? "সরকার ও উন্নয়ন সংস্থা" : "Government & Development Partners",
                desc: bn ? "সাগর ও রক্ষা ড্যাশবোর্ড — প্রকল্পভিত্তিক চুক্তি" : "Sagar & Rokkha dashboards — project-based contracts",
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs text-center">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-teal-900 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">{b.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-teal-950 font-extrabold text-sm shadow-sm hover:bg-amber-300"
            >
              <LayoutDashboard className="w-4 h-4" />
              {bn ? "B2B ড্যাশবোর্ড দেখুন (মক ডেটা)" : "View B2B Dashboard (Mock Data)"}
            </Link>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            {bn ? "রোডম্যাপ" : "Roadmap"}
          </h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              { phase: bn ? "ফেজ ০" : "Phase 0", status: "✅", label: bn ? "স্ট্যাটিক মকআপ ও ল্যান্ডিং পেজ" : "Static Mockup & Landing Page" },
              { phase: bn ? "ফেজ ১" : "Phase 1", status: "⏳", label: bn ? "ব্যাকএন্ড + ডিটারমিনিস্টিক ইঞ্জিন" : "Backend + Deterministic Engines" },
              { phase: bn ? "ফেজ ২" : "Phase 2", status: "⏳", label: bn ? "আবহাওয়া + অক্সিজেন প্রিডিক্টর + অ্যালার্ট" : "Weather + Oxygen Predictor + Alerts" },
              { phase: bn ? "ফেজ ৩" : "Phase 3", status: "⏳", label: bn ? "ভয়েস, স্ট্রিপ রিডার, রোগ শনাক্ত, AI সহায়ক" : "Voice, Strip Reader, Disease Check, AI Assistant" },
              { phase: bn ? "ফেজ ৪–৫" : "Phase 4–5", status: "⏳", label: bn ? "ডেমো মোড, ডিপ্লয়, চূড়ান্ত QA" : "Demo Mode, Deploy, Final QA" },
              { phase: bn ? "পাইলট" : "Pilot", status: "🧭", label: bn ? "বাজার, সাগর ও রক্ষা মডিউল — অংশীদারদের সাথে পাইলট" : "Bazar, Sagar & Rokkha modules — pilots with partners" },
            ].map((r) => (
              <div key={r.phase} className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4">
                <span className="text-xl">{r.status}</span>
                <div>
                  <span className="text-xs font-extrabold text-teal-800">{r.phase}</span>
                  <p className="text-sm font-semibold text-slate-800">{r.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Placeholder */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">
            {bn ? "টিম" : "Team"}
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs">
                <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-3">
                  <Users className="w-7 h-7 text-teal-700" />
                </div>
                <p className="text-sm font-bold text-slate-500">{bn ? "নাম যোগ করুন" : "Add Name"}</p>
                <p className="text-xs text-slate-400">{bn ? "ভূমিকা" : "Role"}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-900 text-teal-100 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Fish className="w-6 h-6 text-white" />
            <span className="text-lg font-extrabold text-white">{bn ? "মিতালি" : "Mitali"}</span>
          </div>
          <p className="text-sm">
            {bn ? "মাছ চাষির AI বন্ধু — Aethermind 2026 (BUCC)" : "AI Companion for Fish Farmers — Aethermind 2026 (BUCC)"}
          </p>
          <div className="flex items-center justify-center gap-4 text-xs">
            <Link href="/app" className="hover:text-white">
              {bn ? "অ্যাপ" : "App"}
            </Link>
            <Link href="/dashboard" className="hover:text-white">
              {bn ? "ড্যাশবোর্ড" : "Dashboard"}
            </Link>
            <a href="https://github.com/tnvr-6d/Mitali" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
          </div>
          <p className="text-xs text-teal-300">SDG 2.3 &amp; 2.4 · Track: Agriculture / Agritech</p>
        </div>
      </footer>
    </div>
  );
}
