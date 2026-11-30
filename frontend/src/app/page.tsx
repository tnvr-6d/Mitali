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
              {bn ? "প্ল্যাটফর্ম দেখুন" : "Open Platform"} <ArrowRight className="w-4 h-4" />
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
                {bn ? "চাষির প্ল্যাটফর্ম দেখুন" : "Open Farmer Platform"} <ArrowRight className="w-5 h-5" />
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-extrabold tracking-widest text-amber-700 uppercase mb-2">
            {bn ? "কীভাবে কাজ করে" : "How it works"}
          </p>
          <h2 className="text-3xl font-extrabold text-center mb-12 text-teal-950">
            {bn ? "তথ্য আসে, AI বোঝে, মানুষ কাজ করে" : "Data comes in, AI understands, people act"}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: bn ? "১" : "1",
                title: bn ? "তথ্য আসে — প্রায় কিছু না লিখেই" : "Data comes in — with almost no typing",
                desc: bn
                  ? "চাষি মুখে বলেন বা ছবি তোলেন; বাকিটা আসে আবহাওয়া, স্যাটেলাইট, খাবারের লগ, বাজার ও নাগরিক রিপোর্ট থেকে।"
                  : "Farmers speak or snap a photo; the rest comes from weather, satellite, feed logs, the market and citizen reports.",
                icon: Mic,
              },
              {
                step: bn ? "২" : "2",
                title: bn ? "মিতালি বিশ্লেষণ করে, কারণসহ" : "Mitali analyses — and shows why",
                desc: bn
                  ? "খাবারের হিসাব, অক্সিজেন ঝুঁকি, পানির অবস্থা, কোন মাছ লাভজনক, কোন রিপোর্ট জরুরি — প্রতিটি সিদ্ধান্তের কারণ দেখায়।"
                  : "Feed plan, oxygen risk, water condition, which fish pays, which report is urgent — every decision with its reasons.",
                icon: Sparkles,
              },
              {
                step: bn ? "৩" : "3",
                title: bn ? "সঠিক মানুষের কাছে সঠিক কাজ" : "The right action reaches the right person",
                desc: bn
                  ? "চাষি পান আজকের করণীয়, ক্রেতা পান সরাসরি মাছ, রাইডার পান রুট, জেলে পান সংকেত, প্রশাসন পান রিপোর্ট।"
                  : "Farmers get today’s steps, buyers get direct fish, riders get routes, fishers get signals, authorities get reports.",
                icon: Users,
              },
            ].map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.step} className="bg-white rounded-3xl border border-slate-200 p-6">
                  <div className="w-14 h-14 rounded-2xl bg-teal-900 text-amber-300 flex items-center justify-center mb-4 relative">
                    <Icon className="w-7 h-7" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-teal-950 text-xs font-extrabold flex items-center justify-center">
                      {st.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">{st.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-[#FFF8EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-extrabold tracking-widest text-amber-700 uppercase mb-2">
            {bn ? "মূল ফিচার" : "Key features"}
          </p>
          <h2 className="text-3xl font-extrabold text-center mb-12 text-teal-950">
            {bn ? "প্রতিটি ফিচার খুলে দেখুন" : "Open any feature and try it"}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { href: "/app", icon: Utensils, title: bn ? "আজকের খাবার" : "Today’s feed plan", desc: bn ? "মাছের ওজন, তাপমাত্রা, ক্ষুধা ও অক্সিজেন ঝুঁকি মিলিয়ে দৈনিক খাবার, প্রতিটি কারণসহ।" : "Daily feed from fish weight, temperature, appetite and oxygen risk, with every reason shown." },
              { href: "/app/oxygen", icon: Wind, title: bn ? "রাতের অক্সিজেন সতর্কতা" : "Overnight oxygen alert", desc: bn ? "আবহাওয়া ও পুকুরের তথ্য থেকে ০–১০০ ঝুঁকি ও রাতের করণীয়।" : "0–100 risk from weather and pond data, with steps for the night." },
              { href: "/app/water/plan", icon: Camera, title: bn ? "স্যাটেলাইট পানি পরীক্ষা" : "Satellite water check", desc: bn ? "কিছু না লিখেই পানির অবস্থা অনুমান; চুন, জিওলাইট, সার কতটুকু ও কোথায় পাবেন।" : "Water estimated with no typing; how much lime, zeolite or fertilizer and where to buy." },
              { href: "/app/disease", icon: Stethoscope, title: bn ? "রোগ ও ভয়েস সহকারী" : "Disease help & voice", desc: bn ? "মাছের ছবি থেকে সম্ভাব্য রোগ, যাচাইকৃত পরামর্শ; বাংলায় মুখে বলে হিসাব।" : "Likely disease from a photo with vetted advice; Bangla voice logging." },
              { href: "/shop", icon: ShoppingBasket, title: bn ? "সরাসরি কেনা ও নিলাম" : "Direct buying & bidding", desc: bn ? "পরিবার ও দোকান চাষি-জেলের কাছ থেকে সরাসরি কেনে বা দাম হাঁকে।" : "Families and shops buy direct from farmers and fishers, or bid." },
              { href: "/dashboard/delivery", icon: TrendingUp, title: bn ? "একসাথে ডেলিভারি" : "Batched delivery", desc: bn ? "একই এলাকার অর্ডার একজন রাইডারকে — ডেমোতে পথ ৭৬% কম।" : "Nearby orders to one rider — 76% less distance in our demo." },
              { href: "/app/rokkha", icon: ShieldCheck, title: bn ? "নদী রক্ষা ও প্রশাসন" : "River protection & authorities", desc: bn ? "৯টি নদীতে গোপন রিপোর্ট, বালু উত্তোলন নজরদারি, প্রশাসনের আলাদা লগইন।" : "Anonymous reports on 9 rivers, sand-mining watch, separate authority login." },
              { href: "/app/start", icon: Leaf, title: bn ? "নতুন চাষ, রপ্তানি ও খবর" : "New farmers, export & news", desc: bn ? "কোন মাছ লাভজনক, লিজের পুকুর, রপ্তানির পথ, দাম ও নতুন জাতের খবর।" : "Which fish pays, ponds for lease, export routes, prices and new breeds." },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <Link key={f.title} href={f.href} className="group bg-white p-5 rounded-3xl border border-slate-200 hover:border-amber-400 hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-2xl bg-amber-100 text-teal-900 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-1.5">{f.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-extrabold text-teal-800">
                    {bn ? "দেখুন" : "Open"} <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-extrabold tracking-widest text-amber-700 uppercase mb-2">
            {bn ? "রোডম্যাপ" : "Roadmap"}
          </p>
          <h2 className="text-3xl font-extrabold text-center mb-12 text-teal-950">
            {bn ? "আজ মকআপ, কাল আসল AI, তারপর মাঠে" : "Mockup today, real AI next, then the field"}
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { when: bn ? "৫ ডিসেম্বর পর্যন্ত" : "Until Dec 5", status: bn ? "সম্পন্ন" : "Done", title: bn ? "রাউন্ড ১: ক্লিকযোগ্য প্ল্যাটফর্ম" : "Round 1: clickable platform", desc: bn ? "৪ মডিউল, ক্রেতার বাজার, ৪টি ড্যাশবোর্ড — নমুনা তথ্যে লাইভ।" : "4 modules, buyer shop, 4 dashboards — live on sample data.", hot: true },
              { when: bn ? "১১–২০ ডিসেম্বর" : "Dec 11–20", status: bn ? "পরবর্তী" : "Next", title: bn ? "রাউন্ড ২: খামার আসল হবে" : "Round 2: Khamar goes real", desc: bn ? "ব্যাকএন্ড ও ডাটাবেস, আসল আবহাওয়া, অক্সিজেন সতর্কতা, বাংলা ভয়েস, ছবি থেকে রোগ ও স্ট্রিপ।" : "Backend and database, real weather, oxygen alerts, Bangla voice, photo disease and strip reading." },
              { when: bn ? "২১ ডিসেম্বর" : "Dec 21", status: bn ? "ডেমো ডে" : "Demo Day", title: bn ? "লাইভ ডেমো" : "Live demo", desc: bn ? "বিচারকরা নিজের ফোনে চাষির প্ল্যাটফর্ম চালিয়ে দেখবেন।" : "Judges try the farmer platform on their own phones." },
              { when: bn ? "২০২৭" : "2027", status: bn ? "পাইলট" : "Pilot", title: bn ? "মাঠ পর্যায়ে পাইলট" : "Field pilot", desc: bn ? "ময়মনসিংহে চাষিদের সাথে, একটি ঋণদাতা ও ক্রেতা অংশীদার; হালদায় স্থানীয় অংশীদারদের সাথে রিপোর্টিং।" : "With farmers in Mymensingh, one lender and one buyer partner; Halda reporting with local partners." },
            ].map((r) => (
              <div key={r.title} className={`rounded-3xl p-5 border ${r.hot ? "bg-teal-900 text-white border-teal-900" : "bg-white border-slate-200"}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-extrabold ${r.hot ? "text-amber-300" : "text-amber-700"}`}>{r.when}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${r.hot ? "bg-amber-400 text-teal-950" : "bg-slate-100 text-slate-600"}`}>{r.status}</span>
                </div>
                <h3 className={`text-base font-extrabold mb-1.5 ${r.hot ? "text-white" : "text-slate-900"}`}>{r.title}</h3>
                <p className={`text-xs leading-relaxed ${r.hot ? "text-teal-100" : "text-slate-600"}`}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 bg-[#FFF8EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-extrabold tracking-widest text-amber-700 uppercase mb-2">{bn ? "টিম" : "Team"}</p>
          <h2 className="text-3xl font-extrabold mb-10 text-teal-950">{bn ? "যারা মিতালি বানাচ্ছে" : "The people building Mitali"}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              bn ? "AI ও ডেটা" : "AI & data",
              bn ? "ব্যাকএন্ড" : "Backend",
              bn ? "ফ্রন্টএন্ড ও ডিজাইন" : "Frontend & design",
              bn ? "ব্যবসা ও মাঠ গবেষণা" : "Business & field research",
            ].map((role) => (
              <div key={role} className="bg-white rounded-3xl p-5 border border-slate-200">
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
                  <Users className="w-7 h-7 text-teal-900" />
                </div>
                <p className="text-sm font-extrabold text-slate-900">{bn ? "[নাম]" : "[Name]"}</p>
                <p className="text-xs text-slate-500">{role}</p>
                <p className="text-[11px] text-slate-400 mt-1">{bn ? "[বিভাগ, বিশ্ববিদ্যালয়]" : "[Dept, University]"}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-950 net-pattern text-teal-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center">
                <Fish className="w-6 h-6 text-teal-950" />
              </span>
              <span className="text-xl font-extrabold text-white font-display">{bn ? "মিতালি" : "Mitali"}</span>
            </div>
            <p className="text-sm">
              {bn ? "মাছ চাষির AI বন্ধু — পুকুর থেকে প্লেট, হালদা থেকে সাগর।" : "The AI companion for Bangladesh’s fish journey — pond to plate, Halda to sea."}
            </p>
            <p className="text-xs text-teal-300">Aethermind 2026 (BUCC) · Agriculture / Agritech · SDG 2.3 · 14.b · 14.4 · 15.1</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">{bn ? "দেখুন" : "Explore"}</p>
            <Link href="/app" className="block hover:text-white">{bn ? "চাষির প্ল্যাটফর্ম" : "Farmer platform"}</Link>
            <Link href="/shop" className="block hover:text-white">{bn ? "মাছ কিনুন" : "Buy fish"}</Link>
            <Link href="/dashboard" className="block hover:text-white">{bn ? "B2B ড্যাশবোর্ড" : "B2B dashboard"}</Link>
            <Link href="/admin/login" className="block hover:text-white">{bn ? "প্রশাসন লগইন" : "Authority login"}</Link>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">{bn ? "প্রকল্প" : "Project"}</p>
            <a href="https://github.com/tnvr-6d/Mitali" target="_blank" rel="noopener noreferrer" className="block hover:text-white">GitHub</a>
            <p className="text-xs text-teal-300">{bn ? "সব তথ্য এই পর্যায়ে নমুনা।" : "All data at this stage is sample data."}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
