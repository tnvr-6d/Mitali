"use client";

import React, { useState } from "react";
import { Plane, Landmark, Building2, CheckCircle2, Circle, Users, ExternalLink } from "lucide-react";
import { ModuleHeader, PillTabs } from "@/components/ModuleHeader";

type Tab = "govt" | "private" | "steps";

// Public bodies are listed as information only — no partnership implied. Details must be verified.
const GOVT = [
  { name_bn: "মৎস্য অধিদপ্তর (DoF) — মান নিয়ন্ত্রণ শাখা", what_bn: "রপ্তানির জন্য মাছের মান পরীক্ষা, স্বাস্থ্য সনদ, খামার ও কারখানা নিবন্ধন", who_bn: "রপ্তানিকারক ও প্রক্রিয়াজাত কারখানা" },
  { name_bn: "রপ্তানি উন্নয়ন ব্যুরো (EPB)", what_bn: "বিদেশি বাজারের তথ্য, আন্তর্জাতিক মেলায় অংশগ্রহণ, রপ্তানিকারক নিবন্ধন সহায়তা", who_bn: "নতুন ও ছোট রপ্তানিকারক" },
  { name_bn: "বাংলাদেশ ব্যাংক — রপ্তানি প্রণোদনা", what_bn: "নির্দিষ্ট পণ্যে নগদ সহায়তা/প্রণোদনা (হার ও যোগ্যতা সময়ভেদে বদলায় — হালনাগাদ সার্কুলার দেখুন)", who_bn: "নিবন্ধিত রপ্তানিকারক" },
  { name_bn: "উপজেলা মৎস্য অফিস", what_bn: "খামার নিবন্ধন, ভালো চাষ পদ্ধতির (GAP) প্রশিক্ষণ, ক্লাস্টার গঠন", who_bn: "চাষি ও চাষি দল" },
];

const PRIVATE = [
  { name_bn: "হিমায়িত খাদ্য প্রক্রিয়াজাত কারখানা (নমুনা)", what_bn: "চিংড়ি ও মাছ কিনে প্রক্রিয়া ও রপ্তানি করে; ট্রেসেবল লট চায়", need_bn: "ন্যূনতম লট ও ট্রেসেবিলিটি রেকর্ড", match: "golda" },
  { name_bn: "রপ্তানি সংগ্রাহক / এগ্রিগেটর (নমুনা)", what_bn: "অনেক ছোট চাষির মাছ একসাথে করে বড় লট বানায়", need_bn: "নিয়মিত সরবরাহ, সাইজ ঠিক রাখা", match: "pangas" },
  { name_bn: "মধ্যপ্রাচ্য/প্রবাসী বাজারের আমদানিকারক (নমুনা)", what_bn: "প্রবাসী বাংলাদেশিদের জন্য দেশি মাছ (রুই, ইলিশ, শুঁটকি) চায়", need_bn: "হিমায়িত প্যাকেজিং ও স্বাস্থ্য সনদ", match: "carp" },
];

const STEPS = [
  { t: "খামারে ট্রেসেবিলিটি রেকর্ড (খাবার, ওষুধ, পানি)", done: true },
  { t: "ওষুধের প্রত্যাহারকাল (withdrawal) মেনে চলা", done: true },
  { t: "অবশিষ্টাংশ (residue) ল্যাব পরীক্ষা", done: false },
  { t: "অনুমোদিত প্রক্রিয়াজাত কারখানার সাথে চুক্তি", done: false },
  { t: "স্বাস্থ্য সনদ ও রপ্তানি কাগজপত্র", done: false },
  { t: "শিপমেন্ট ও কোল্ড চেইন", done: false },
];

export default function ExportPage() {
  const [tab, setTab] = useState<Tab>("govt");
  const [joined, setJoined] = useState(false);

  return (
    <div className="space-y-4">
      <ModuleHeader icon={Plane} title="রপ্তানির সুযোগ" subtitle="সরকারি সহায়তা, বেসরকারি ক্রেতা ও ধাপে ধাপে প্রস্তুতি" tone="bg-sky-900 text-white" />

      <div className="rounded-3xl bg-amber-50 border border-amber-200 p-4 space-y-2">
        <p className="text-sm font-extrabold text-teal-950 flex items-center gap-2">
          <Users className="w-5 h-5" /> একা নয়, দল হয়ে রপ্তানি
        </p>
        <p className="text-[11px] text-slate-700">
          একজন ছোট চাষির মাছ রপ্তানির লটের জন্য কম। মিতালি আশেপাশের চাষিদের ট্রেসেবল মাছ একসাথে করে একটি লট বানায়। আপনার এলাকায় এখন ৭ জন চাষি পাঙ্গাসের লটে আছেন (নমুনা)।
        </p>
        <button
          type="button"
          onClick={() => setJoined(true)}
          className={`w-full py-2.5 rounded-xl text-xs font-extrabold ${joined ? "bg-emerald-100 text-emerald-800" : "bg-teal-900 text-amber-300"}`}
        >
          {joined ? "আপনি রপ্তানি লটে যুক্ত হয়েছেন (ডেমো)" : "রপ্তানি লটে যুক্ত হন"}
        </button>
      </div>

      <PillTabs<Tab>
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "govt", label: "সরকারি সহায়তা" },
          { key: "private", label: "বেসরকারি ক্রেতা" },
          { key: "steps", label: "প্রস্তুতির ধাপ" },
        ]}
      />

      {tab === "govt" &&
        GOVT.map((g) => (
          <div key={g.name_bn} className="bg-white rounded-3xl border border-slate-200 p-4 space-y-1.5">
            <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Landmark className="w-4 h-4 text-teal-800" /> {g.name_bn}
            </p>
            <p className="text-xs text-slate-700">{g.what_bn}</p>
            <p className="text-[11px] text-slate-500">কার জন্য: {g.who_bn}</p>
          </div>
        ))}

      {tab === "private" &&
        PRIVATE.map((p) => (
          <div key={p.name_bn} className="bg-white rounded-3xl border border-slate-200 p-4 space-y-1.5">
            <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-teal-800" /> {p.name_bn}
            </p>
            <p className="text-xs text-slate-700">{p.what_bn}</p>
            <p className="text-[11px] text-amber-800 font-bold">যা লাগবে: {p.need_bn}</p>
            <button type="button" className="inline-flex items-center gap-1 text-[11px] font-extrabold text-teal-800">
              আগ্রহ জানান <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        ))}

      {tab === "steps" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2.5">
          {STEPS.map((s, i) => (
            <div key={s.t} className="flex items-start gap-2.5">
              {s.done ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <Circle className="w-5 h-5 text-slate-300 shrink-0" />}
              <p className={`text-xs ${s.done ? "text-slate-500 line-through" : "text-slate-800 font-bold"}`}>
                {(i + 1).toLocaleString("bn-BD")}. {s.t}
              </p>
            </div>
          ))}
          <p className="text-[11px] text-teal-800 bg-teal-50 rounded-xl p-2.5">আপনার ২টি ধাপ সম্পন্ন — বাকি ধাপের কাগজপত্র মিতালি থেকে তৈরি করা যাবে।</p>
        </div>
      )}
      <p className="text-[10px] text-slate-400 text-center px-2">
        সরকারি প্রতিষ্ঠানের নাম শুধু তথ্যের জন্য — কোনো অংশীদারিত্ব বোঝায় না। প্রণোদনা ও নিয়ম সময়ভেদে বদলায়, সংশ্লিষ্ট দপ্তরের হালনাগাদ তথ্য দেখুন। বেসরকারি ক্রেতারা নমুনা।
      </p>
    </div>
  );
}
