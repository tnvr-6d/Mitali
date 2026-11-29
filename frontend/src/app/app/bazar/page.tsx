"use client";

import React, { useState } from "react";
import {
  ShoppingBasket,
  BadgeCheck,
  Star,
  Snowflake,
  Truck,
  PackageCheck,
  CheckCircle2,
  XCircle,
  Send,
  MapPin,
} from "lucide-react";
import { ModuleHeader, PillTabs } from "@/components/ModuleHeader";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";
import data from "@/mock/bazar.json";

type Tab = "demand" | "supply" | "cold" | "export";

const RISK_STYLE: Record<string, string> = {
  low: "bg-emerald-100 text-emerald-800",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-red-100 text-red-700",
};
const RISK_LABEL: Record<string, string> = { low: "কম ঝুঁকি", medium: "মাঝারি", high: "নষ্টের ঝুঁকি" };

export default function BazarPage() {
  const { useBanglaDigits } = useApp();
  const n = (v: number, d = 0) => formatNum(v, { decimals: d, useBanglaDigits });
  const [tab, setTab] = useState<Tab>("demand");
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const stock = data.my_ready_stock;
  const cs = data.cold_storage;

  return (
    <div className="space-y-4">
      <ModuleHeader
        icon={ShoppingBasket}
        title="মিতালি বাজার"
        subtitle="ক্রেতার চাহিদা, সাপ্লায়ার, কোল্ড স্টোরেজ ও রপ্তানি — এক জায়গায়"
        tone="bg-amber-400 text-teal-950"
      />

      <PillTabs<Tab>
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "demand", label: "ক্রেতার চাহিদা" },
          { key: "supply", label: "সাপ্লায়ার" },
          { key: "cold", label: "কোল্ড স্টোরেজ" },
          { key: "export", label: "রপ্তানি" },
        ]}
      />

      {tab === "demand" && (
        <div className="space-y-3">
          <div className="bg-teal-900 text-white rounded-3xl p-4 relative overflow-hidden">
            <div className="absolute inset-0 net-pattern" />
            <div className="relative">
              <p className="text-[11px] font-bold text-amber-300">আপনার বিক্রিযোগ্য মাছ</p>
              <p className="text-lg font-extrabold mt-0.5">
                {stock.pond_bn} · ~{n(stock.est_kg)} কেজি
              </p>
              <p className="text-xs text-teal-100 mt-1">
                {n(stock.ready_in_days)} দিনে প্রস্তুত · গড় {n(stock.avg_size_g)} গ্রাম · ট্রেসেবিলিটি স্কোর{" "}
                <span className="font-extrabold text-amber-300">{n(stock.trace_score)}/১০০</span>
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 px-1">AI আপনার মাছের সাইজ, পরিমাণ, সময় ও ট্রেসেবিলিটি মিলিয়ে ক্রেতা সাজিয়েছে।</p>

          {[...data.demands].sort((a, b) => b.match - a.match).map((d) => (
            <div key={d.id} className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{d.buyer_bn}</p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {d.city_bn} · {d.type_bn}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                    d.match >= 85 ? "bg-emerald-100 text-emerald-800" : d.match >= 70 ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  মিল {n(d.match)}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-slate-50 rounded-xl p-2">
                  <div className="text-[10px] text-slate-500">মাছ ও সাইজ</div>
                  <div className="text-xs font-bold text-slate-800">{d.species_bn}</div>
                  <div className="text-[10px] text-slate-600">{d.size_bn}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-2">
                  <div className="text-[10px] text-slate-500">পরিমাণ</div>
                  <div className="text-xs font-bold text-slate-800">{n(d.qty_kg)} কেজি</div>
                  <div className="text-[10px] text-slate-600">{d.needed_by_bn}</div>
                </div>
                <div className="bg-amber-50 rounded-xl p-2">
                  <div className="text-[10px] text-amber-800">প্রস্তাবিত দর</div>
                  <div className="text-sm font-extrabold text-teal-950">৳{n(d.price_per_kg)}</div>
                  <div className="text-[10px] text-slate-600">প্রতি কেজি</div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                {d.needs_trace ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-800">
                    <BadgeCheck className="w-4 h-4" /> ট্রেসেবিলিটি QR লাগবে — আপনার আছে
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500">ট্রেসেবিলিটি বাধ্যতামূলক নয়</span>
                )}
                <button
                  type="button"
                  onClick={() => setSent((s) => ({ ...s, [d.id]: true }))}
                  disabled={sent[d.id]}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                    sent[d.id] ? "bg-emerald-100 text-emerald-800" : "bg-teal-900 text-amber-300 hover:bg-teal-800"
                  }`}
                >
                  {sent[d.id] ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> অফার পাঠানো হয়েছে
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> অফার পাঠান
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "supply" && (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-500 px-1">কাছের যাচাইকৃত সাপ্লায়ার — দাম, মজুদ ও রেটিংসহ।</p>
          {data.suppliers.map((s) => (
            <div key={s.id} className="bg-white rounded-3xl border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[10px] font-bold mb-1">
                    {s.kind_bn}
                  </span>
                  <p className="text-sm font-extrabold text-slate-900 flex items-center gap-1">
                    {s.name_bn}
                    {s.verified && <BadgeCheck className="w-4 h-4 text-sky-600" aria-label="যাচাইকৃত" />}
                  </p>
                  <p className="text-xs text-slate-600">{s.item_bn}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-extrabold text-teal-950">{s.price_bn}</p>
                  <p className="text-[11px] text-slate-500 inline-flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {n(s.rating, 1)}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 text-[11px]">
                <span className="text-emerald-700 font-bold">{s.stock_bn}</span>
                <span className="text-slate-500 inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> {n(s.distance_km)} কিমি দূরে
                </span>
              </div>
            </div>
          ))}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-[11px] text-amber-900">
            পোনার মান যাচাই: হ্যাচারির রেটিং আসে চাষিদের বেঁচে থাকার হার (survival) ও বৃদ্ধির লগ থেকে।
          </div>
        </div>
      )}

      {tab === "cold" && (
        <div className="space-y-3">
          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Snowflake className="w-5 h-5 text-sky-600" />
              <p className="text-sm font-extrabold text-slate-900">{cs.depot_bn}</p>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                <span>ব্যবহৃত জায়গা</span>
                <span className="font-bold">
                  {n(cs.used_kg)} / {n(cs.capacity_kg)} কেজি
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-teal-800 rounded-full" style={{ width: `${(cs.used_kg / cs.capacity_kg) * 100}%` }} />
              </div>
            </div>
            <p className="text-xs text-slate-700">
              আজ বরফ লাগবে আনুমানিক <span className="font-extrabold text-teal-950">{n(cs.ice_need_kg_today)} কেজি</span>
            </p>
          </div>
          <p className="text-[11px] text-slate-500 px-1">আগে ঢুকেছে বা ঝুঁকি বেশি — সেটা আগে বিক্রি (FEFO)।</p>
          {[...cs.lots]
            .sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.risk as "low"] - { high: 0, medium: 1, low: 2 }[b.risk as "low"]))
            .map((l) => (
              <div key={l.id} className="bg-white rounded-2xl border border-slate-200 p-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    {l.species_bn} · {n(l.kg)} কেজি
                  </p>
                  <p className="text-[11px] text-slate-500">
                    লট {l.id} · {n(l.in_hours)} ঘণ্টা ধরে · {n(l.temp_c, 1)}°সে
                  </p>
                  <p className="text-[11px] font-bold text-teal-800 mt-0.5">{l.action_bn}</p>
                </div>
                <span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${RISK_STYLE[l.risk]}`}>
                  {RISK_LABEL[l.risk]}
                </span>
              </div>
            ))}
        </div>
      )}

      {tab === "export" && (
        <div className="space-y-3">
          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-teal-800" />
              <p className="text-sm font-extrabold text-slate-900">{data.export.batch_bn}</p>
            </div>
            <ul className="space-y-2">
              {data.export.checks.map((c) => (
                <li key={c.label_bn} className="flex items-start gap-2 text-xs">
                  {c.ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  )}
                  <span className={c.ok ? "text-slate-700" : "text-red-700 font-bold"}>{c.label_bn}</span>
                </li>
              ))}
            </ul>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-[11px] text-amber-900">
              ৫টির মধ্যে ৪টি প্রস্তুত। ল্যাব পরীক্ষার রিপোর্ট যোগ হলে রপ্তানিকারকের জন্য ডকুমেন্ট প্যাক তৈরি হবে।
            </div>
          </div>
        </div>
      )}

      <p className="text-[10px] text-slate-400 text-center px-4">{data.note_bn}</p>
    </div>
  );
}
