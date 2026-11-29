"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Target, Wallet, TrendingUp, Package, Gavel, Check, X, CalendarClock } from "lucide-react";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";

// Sample farm accounts for বড় পুকুর (পাঙ্গাস, 40 শতক, দিন ৬০ of ~১৮০). Mock data.
const TARGET = { harvestKg: 3200, revenueBdt: 528000, cycleDays: 180, dayNow: 60, currentKg: 2293 };
const COSTS = [
  { label: "পোনা", bdt: 28800, color: "#226d8c" },
  { label: "খাবার", bdt: 186400, color: "#0d3c52" },
  { label: "চুন, জিওলাইট ও ওষুধ", bdt: 7400, color: "#c98f00" },
  { label: "শ্রমিক", bdt: 24000, color: "#76abc2" },
  { label: "বিদ্যুৎ/ডিজেল", bdt: 6200, color: "#ffc41f" },
  { label: "পুকুর লিজ", bdt: 20000, color: "#94a3b8" },
];
const PROJECTED_REMAINING_COST = 196000;
const ORDERS = [
  { id: "O-505", buyer_bn: "সুপারশপ চেইন, ঢাকা", kg: 2000, price: 165, kind: "contract", when_bn: "১৮ ডিসেম্বর", status: "confirmed" },
  { id: "B-221", buyer_bn: "অনলাইন গ্রাহক (নিলাম)", kg: 40, price: 182, kind: "bid", when_bn: "আজ", status: "pending" },
  { id: "B-224", buyer_bn: "রেস্টুরেন্ট, ময়মনসিংহ", kg: 150, price: 168, kind: "bid", when_bn: "আজ", status: "pending" },
  { id: "O-498", buyer_bn: "পরিবার, মিরপুর", kg: 5, price: 175, kind: "direct", when_bn: "গতকাল", status: "delivered" },
];

export default function FarmOverviewPage() {
  const { useBanglaDigits } = useApp();
  const n = (v: number, d = 0) => formatNum(v, { decimals: d, useBanglaDigits });
  const [orderStatus, setOrderStatus] = useState<Record<string, string>>(Object.fromEntries(ORDERS.map((o) => [o.id, o.status])));

  const spent = COSTS.reduce((s, c) => s + c.bdt, 0);
  const totalCost = spent + PROJECTED_REMAINING_COST;
  const profit = TARGET.revenueBdt - totalCost;
  const costPerKg = totalCost / TARGET.harvestKg;
  const breakEven = costPerKg;
  const progress = TARGET.currentKg / TARGET.harvestKg;
  const timeProgress = TARGET.dayNow / TARGET.cycleDays;
  const booked = ORDERS.filter((o) => orderStatus[o.id] === "confirmed" || orderStatus[o.id] === "delivered").reduce((s, o) => s + o.kg, 0);

  return (
    <div className="space-y-4">
      <Link href="/app" className="inline-flex items-center gap-1 text-xs font-bold text-teal-800">
        <ArrowLeft className="w-4 h-4" /> ফিরে যান
      </Link>
      <div className="relative overflow-hidden rounded-3xl p-4 bg-teal-900 text-white">
        <div className="absolute inset-0 net-pattern" />
        <div className="relative">
          <p className="text-[11px] font-bold text-amber-300">আমার খামার · বড় পুকুর (পাঙ্গাস, ৪০ শতক)</p>
          <h1 className="text-xl font-extrabold">এই মৌসুমের হিসাব</h1>
          <div className="grid grid-cols-3 gap-2 mt-3 text-center">
            <div className="bg-white/10 rounded-xl py-2">
              <div className="text-[10px] text-teal-100">মোট খরচ (অনুমান)</div>
              <div className="text-sm font-extrabold">৳{n(totalCost)}</div>
            </div>
            <div className="bg-white/10 rounded-xl py-2">
              <div className="text-[10px] text-teal-100">লক্ষ্য বিক্রি</div>
              <div className="text-sm font-extrabold">৳{n(TARGET.revenueBdt)}</div>
            </div>
            <div className="bg-amber-400 text-teal-950 rounded-xl py-2">
              <div className="text-[10px]">সম্ভাব্য লাভ</div>
              <div className="text-sm font-extrabold">৳{n(profit)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Target */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
        <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Target className="w-5 h-5 text-teal-800" /> লক্ষ্য ও অগ্রগতি
        </p>
        {[
          { label: `উৎপাদন: ${n(TARGET.currentKg)} / ${n(TARGET.harvestKg)} কেজি`, v: progress, color: "bg-teal-800" },
          { label: `সময়: দিন ${n(TARGET.dayNow)} / ${n(TARGET.cycleDays)}`, v: timeProgress, color: "bg-amber-400" },
          { label: `বিক্রি নিশ্চিত: ${n(booked)} / ${n(TARGET.harvestKg)} কেজি`, v: booked / TARGET.harvestKg, color: "bg-emerald-600" },
        ].map((b) => (
          <div key={b.label}>
            <div className="flex justify-between text-[11px] text-slate-700 mb-1">
              <span className="font-bold">{b.label}</span>
              <span>{n(Math.round(b.v * 100))}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div className={`h-full rounded-full ${b.color}`} style={{ width: `${Math.min(100, b.v * 100)}%` }} />
            </div>
          </div>
        ))}
        <p className="text-[11px] text-emerald-800 bg-emerald-50 rounded-xl p-2.5">
          সময়ের তুলনায় উৎপাদন এগিয়ে আছে — মাছ ভালো বাড়ছে। এই হারে ~১৫০ দিনে লক্ষ্য পূরণ হতে পারে।
        </p>
      </div>

      {/* Costs */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
        <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-teal-800" /> এ পর্যন্ত খরচ: ৳{n(spent)}
        </p>
        <div className="flex h-3 rounded-full overflow-hidden">
          {COSTS.map((c) => (
            <div key={c.label} style={{ width: `${(c.bdt / spent) * 100}%`, background: c.color }} />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {COSTS.map((c) => (
            <div key={c.label} className="flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: c.color }} />
                {c.label}
              </span>
              <b>৳{n(c.bdt)}</b>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-slate-50 rounded-xl py-2">
            <div className="text-[10px] text-slate-500">প্রতি কেজি উৎপাদন খরচ</div>
            <div className="text-sm font-extrabold text-slate-900">৳{n(costPerKg)}</div>
          </div>
          <div className="bg-slate-50 rounded-xl py-2">
            <div className="text-[10px] text-slate-500">লাভ-ক্ষতি সমান দাম</div>
            <div className="text-sm font-extrabold text-slate-900">৳{n(breakEven)}/কেজি</div>
          </div>
        </div>
        <p className="text-[11px] text-slate-600 flex items-start gap-1.5">
          <TrendingUp className="w-4 h-4 text-amber-600 shrink-0" />
          খাবারই মোট খরচের {n(Math.round((COSTS[1].bdt / spent) * 100))}%। FCR ১.৬২ থেকে ১.৫-এ নামালে বাকি মৌসুমে আনুমানিক ৳{n(14500)} বাঁচবে।
        </p>
      </div>

      {/* Orders & bids */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
        <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Package className="w-5 h-5 text-teal-800" /> অর্ডার ও বিড
        </p>
        {ORDERS.map((o) => {
          const st = orderStatus[o.id];
          return (
            <div key={o.id} className="border border-slate-200 rounded-2xl p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                    {o.kind === "bid" && <Gavel className="w-3.5 h-3.5 text-amber-600" />}
                    {o.buyer_bn}
                  </p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <CalendarClock className="w-3 h-3" /> {o.when_bn} · {n(o.kg)} কেজি × ৳{n(o.price)} = <b className="text-slate-800">৳{n(o.kg * o.price)}</b>
                  </p>
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    st === "pending"
                      ? "bg-amber-100 text-amber-800"
                      : st === "rejected"
                        ? "bg-slate-100 text-slate-500"
                        : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {st === "pending" ? "সিদ্ধান্ত বাকি" : st === "confirmed" ? "নিশ্চিত" : st === "delivered" ? "ডেলিভারি হয়েছে" : "বাতিল"}
                </span>
              </div>
              {st === "pending" && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderStatus((s) => ({ ...s, [o.id]: "confirmed" }))}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-teal-900 text-amber-300 text-xs font-extrabold"
                  >
                    <Check className="w-4 h-4" /> গ্রহণ করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderStatus((s) => ({ ...s, [o.id]: "rejected" }))}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                  >
                    <X className="w-4 h-4" /> বাতিল
                  </button>
                </div>
              )}
              {o.kind === "bid" && st === "pending" && o.price < breakEven * 1.1 && (
                <p className="text-[10px] text-orange-700">সতর্কতা: এই দাম আপনার উৎপাদন খরচের খুব কাছে (৳{n(breakEven)}/কেজি)।</p>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-[10px] text-slate-400 text-center">সব হিসাব নমুনা তথ্য থেকে। আসল সংস্করণে খাবার, পোনা ও বিক্রির লগ থেকে স্বয়ংক্রিয়ভাবে তৈরি হবে।</p>
    </div>
  );
}
