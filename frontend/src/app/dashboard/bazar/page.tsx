"use client";

import React from "react";
import { BadgeCheck, CalendarClock, Scale, Store } from "lucide-react";
import { DashboardFrame } from "@/components/DashboardNav";
import data from "@/mock/bazar.json";

// Sample "ready farms" a buyer would see for an open demand (mock).
const READY_FARMS = [
  { farmer_bn: "রহিম মিয়া", upazila_bn: "ত্রিশাল", species_bn: "পাঙ্গাস", kg: 2900, size_g: 850, ready_bn: "১৮ দিন", trace: 92, antibiotic_free: true },
  { farmer_bn: "সালমা বেগম", upazila_bn: "ভালুকা", species_bn: "পাঙ্গাস", kg: 1600, size_g: 920, ready_bn: "১০ দিন", trace: 88, antibiotic_free: true },
  { farmer_bn: "করিম উদ্দিন", upazila_bn: "মুক্তাগাছা", species_bn: "পাঙ্গাস", kg: 3400, size_g: 780, ready_bn: "২৫ দিন", trace: 71, antibiotic_free: false },
  { farmer_bn: "নাসির হোসেন", upazila_bn: "ফুলবাড়িয়া", species_bn: "পাঙ্গাস", kg: 1200, size_g: 1050, ready_bn: "৫ দিন", trace: 95, antibiotic_free: true },
];

export default function BazarDashboardPage() {
  const demand = data.demands[0];
  const supply = READY_FARMS.reduce((a, f) => a + f.kg, 0);

  return (
    <DashboardFrame title="মিতালি বাজার — ক্রেতা ড্যাশবোর্ড" subtitle="সুপারশপ · অনলাইন গ্রোসারি · রেস্টুরেন্ট · রপ্তানিকারক">
      <div className="bg-teal-900 text-white rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute inset-0 net-pattern" />
        <div className="relative grid sm:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <p className="text-[11px] font-bold text-amber-300">আপনার খোলা চাহিদা (নমুনা)</p>
            <p className="text-lg font-extrabold">
              {demand.species_bn} · {demand.size_bn}
            </p>
            <p className="text-xs text-teal-100">
              {demand.qty_kg.toLocaleString("bn-BD")} কেজি · {demand.needed_by_bn}-এর মধ্যে · ৳{demand.price_per_kg.toLocaleString("bn-BD")}/কেজি
            </p>
          </div>
          <div>
            <p className="text-[11px] text-teal-200">মিলে যাওয়া খামার</p>
            <p className="text-2xl font-extrabold font-display">{READY_FARMS.length.toLocaleString("bn-BD")}টি</p>
          </div>
          <div>
            <p className="text-[11px] text-teal-200">মোট প্রস্তুত মাছ</p>
            <p className="text-2xl font-extrabold font-display text-amber-300">{supply.toLocaleString("bn-BD")} কেজি</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead className="bg-slate-50 text-[11px] text-slate-600">
            <tr>
              <th className="text-left font-bold px-4 py-3">চাষি</th>
              <th className="text-left font-bold px-4 py-3">পরিমাণ</th>
              <th className="text-left font-bold px-4 py-3">গড় সাইজ</th>
              <th className="text-left font-bold px-4 py-3">প্রস্তুত</th>
              <th className="text-left font-bold px-4 py-3">ট্রেসেবিলিটি</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {[...READY_FARMS].sort((a, b) => b.trace - a.trace).map((f) => (
              <tr key={f.farmer_bn} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <p className="font-bold text-slate-900">{f.farmer_bn}</p>
                  <p className="text-[11px] text-slate-500">{f.upazila_bn}, ময়মনসিংহ</p>
                </td>
                <td className="px-4 py-3 font-bold">
                  <Scale className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                  {f.kg.toLocaleString("bn-BD")} কেজি
                </td>
                <td className="px-4 py-3">{f.size_g.toLocaleString("bn-BD")} গ্রাম</td>
                <td className="px-4 py-3">
                  <CalendarClock className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                  {f.ready_bn}
                </td>
                <td className="px-4 py-3">
                  <span className="font-extrabold text-teal-950">{f.trace.toLocaleString("bn-BD")}/১০০</span>
                  {f.antibiotic_free && (
                    <span className="ml-2 inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700">
                      <BadgeCheck className="w-3.5 h-3.5" /> প্রত্যাহারকাল পূর্ণ
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button type="button" className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-teal-950 text-xs font-extrabold">
                    প্রি-বুক করুন
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { t: "সরাসরি খামার থেকে", d: "মধ্যস্বত্বভোগী কমায়, চাষি বেশি দাম পায়, ক্রেতা কম দামে পায়।" },
          { t: "ট্রেসেবিলিটি স্কোর", d: "খাবার, ওষুধ ও পানির লগ থেকে তৈরি — প্রতিটি ব্যাচে QR।" },
          { t: "সময়মতো সরবরাহ", d: "বৃদ্ধির হিসাব থেকে কোন খামার কবে প্রস্তুত, আগেই জানা যায়।" },
        ].map((c) => (
          <div key={c.t} className="bg-white rounded-2xl border border-slate-200 p-4">
            <Store className="w-5 h-5 text-teal-800 mb-2" />
            <p className="text-sm font-extrabold text-slate-900">{c.t}</p>
            <p className="text-xs text-slate-600 mt-1">{c.d}</p>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-400 text-center">{data.note_bn}</p>
    </DashboardFrame>
  );
}
