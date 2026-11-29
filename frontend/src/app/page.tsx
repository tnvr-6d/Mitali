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
} from "lucide-react";

export default function LandingPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const bn = lang === "bn";

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center">
              <Fish className="w-6 h-6 text-white" />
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
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-teal-800 border border-teal-200 hover:bg-teal-50"
            >
              <LayoutDashboard className="w-4 h-4" />
              {bn ? "B2B ড্যাশবোর্ড" : "B2B Dashboard"}
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold shadow-sm"
            >
              {bn ? "অ্যাপ দেখুন" : "View App"} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-teal-100 text-xs font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Aethermind 2026 · Agriculture Track
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              {bn ? (
                <>মিতালি — <span className="text-emerald-300">মাছ চাষির AI বন্ধু</span></>
              ) : (
                <>Mitali — <span className="text-emerald-300">AI Companion for Fish Farmers</span></>
              )}
            </h1>
            <p className="text-lg sm:text-xl text-teal-100 mt-5 max-w-2xl mx-auto leading-relaxed">
              {bn
                ? "কম খাবারে বেশি মাছ, রাতে মাছ মরা বন্ধ। বাংলায় ভয়েস-ফার্স্ট পুকুর ব্যবস্থাপনা।"
                : "Less feed waste, no overnight fish kills. Voice-first pond management in Bangla."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white text-teal-800 font-extrabold text-base shadow-lg hover:bg-teal-50"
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
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">
              {bn ? "সমস্যা" : "The Problem"}
            </h2>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
              {bn
                ? "বাংলাদেশের ক্ষুদ্র পুকুর মৎস্যচাষিরা প্রতিরোধযোগ্য দুটি কারণে নিয়মিত লোকসানে পড়েন: আন্দাজে খাবার দেওয়া এবং রাতের অক্সিজেন সংকট।"
                : "Smallholder pond fish farmers in Bangladesh regularly lose money to two preventable causes: guesswork feeding and overnight oxygen crashes."}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                {bn ? "অতিরিক্ত বা কম খাবার" : "Over- or Under-Feeding"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {bn
                  ? "বায়োমাস হিসাব ছাড়া খাবার দেওয়ায় ব্যয়বহুল খাবার নষ্ট হয় অথবা মাছের বৃদ্ধি কমে যায়। FCR (Feed Conversion Ratio) কোনো চাষিই ট্র্যাক করেন না।"
                  : "Without biomass calculation, expensive feed is wasted or fish growth suffers. Almost no farmer tracks FCR."}
              </p>
              {/* <!-- TODO: sourced stat for feed waste percentage --> */}
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center mb-4">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                {bn ? "রাতের অক্সিজেন ক্র্যাশ" : "Overnight Oxygen Crashes"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {bn
                  ? "মেঘলা দিনের পর উষ্ণ, শান্ত রাতে হঠাৎ ভোরে মাছ মারা যায়। চাষির কোনো পূর্বসতর্কতা থাকে না।"
                  : "Cloudy days followed by warm, calm nights cause sudden dawn fish kills with no advance warning."}
              </p>
              {/* <!-- TODO: sourced stat for fish kill losses --> */}
            </div>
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
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-extrabold text-lg">
                  2.3
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-emerald-900">SDG 2.3</h3>
                  <p className="text-xs text-emerald-700 font-semibold">{bn ? "প্রাথমিক লক্ষ্য" : "Primary Target"}</p>
                </div>
              </div>
              <p className="text-sm text-emerald-950 leading-relaxed">
                {bn
                  ? "ক্ষুদ্র খাদ্য উৎপাদনকারীদের উৎপাদনশীলতা ও আয় দ্বিগুণ করা — সুনির্দিষ্ট খাবার হিসাব ও FCR ট্র্যাকিংয়ের মাধ্যমে।"
                  : "Double productivity and incomes of small-scale food producers through precision feeding and FCR tracking."}
              </p>
              {/* <!-- TODO: sourced stat for income improvement potential --> */}
            </div>
            <div className="bg-teal-50 border border-teal-200 p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-2xl bg-teal-700 text-white flex items-center justify-center font-extrabold text-lg">
                  2.4
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-teal-900">SDG 2.4</h3>
                  <p className="text-xs text-teal-700 font-semibold">{bn ? "সহায়ক লক্ষ্য" : "Supporting Target"}</p>
                </div>
              </div>
              <p className="text-sm text-teal-950 leading-relaxed">
                {bn
                  ? "টেকসই খাদ্য উৎপাদন ব্যবস্থা — খাবার অপচয় কমিয়ে, অ্যান্টিবায়োটিক-মুক্ত চাষ উৎসাহিত করে এবং পানি দূষণ হ্রাস করে।"
                  : "Sustainable food production — reducing feed waste, promoting antibiotic-free farming, and reducing water pollution."}
              </p>
            </div>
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
              ? "চাষিদের জন্য বিনামূল্যে। ফিড ডিলার, MFI ও মৎস্য বিভাগকে B2B ড্যাশবোর্ড ও ডেটা ইনসাইট দিয়ে মানিটাইজেশন।"
              : "Free for farmers. Monetize via B2B dashboards and data insights for feed dealers, MFIs, and fisheries departments."}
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
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs text-center">
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-3">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-700 text-white font-bold text-sm shadow-sm hover:bg-teal-800"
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
