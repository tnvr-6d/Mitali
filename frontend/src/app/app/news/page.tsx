"use client";

import React, { useState } from "react";
import { Newspaper, TrendingUp, TrendingDown, Snowflake, Dna, Megaphone, CloudRain, MapPin, Store } from "lucide-react";
import { ModuleHeader } from "@/components/ModuleHeader";

type Cat = "all" | "price" | "breed" | "cold" | "notice" | "weather";

const CATS: { key: Cat; label: string }[] = [
  { key: "all", label: "সব" },
  { key: "price", label: "খাবার ও বাজারদর" },
  { key: "breed", label: "নতুন জাত" },
  { key: "cold", label: "কাছের ফ্রিজার" },
  { key: "notice", label: "সরকারি নোটিশ" },
  { key: "weather", label: "আবহাওয়া" },
];

const PRICES = [
  { item: "ভাসমান ফিড (গ্রোয়ার, ২৫ কেজি)", now: 1550, prev: 1500 },
  { item: "ডুবন্ত ফিড (২৫ কেজি)", now: 1280, prev: 1300 },
  { item: "পাঙ্গাস (পাইকারি, প্রতি কেজি)", now: 150, prev: 142 },
  { item: "তেলাপিয়া (পাইকারি, প্রতি কেজি)", now: 175, prev: 180 },
  { item: "রুই ২ কেজি+ (পাইকারি, প্রতি কেজি)", now: 320, prev: 310 },
];

const FREEZERS = [
  { name: "ত্রিশাল কোল্ড স্টোরেজ (নমুনা)", km: 4, free: "৮ টন খালি", rent: "৳২/কেজি/দিন", open: true },
  { name: "ময়মনসিংহ মাছ ডিপো ফ্রিজার (নমুনা)", km: 22, free: "২ টন খালি", rent: "৳১.৫/কেজি/দিন", open: true },
  { name: "ভালুকা আইস প্ল্যান্ট (নমুনা)", km: 31, free: "বরফ পাওয়া যাচ্ছে", rent: "৳৫/কেজি বরফ", open: false },
];

const NEWS = [
  { cat: "breed" as Cat, icon: Dna, title: "দ্রুত বর্ধনশীল উন্নত জাতের রুই পোনা হ্যাচারিতে", body: "গবেষণা প্রতিষ্ঠানের উন্নত জাতের রুই সাধারণ রুইয়ের চেয়ে দ্রুত বাড়ে বলে জানানো হয়েছে। ময়মনসিংহের ২টি যাচাইকৃত হ্যাচারিতে পোনা পাওয়া যাচ্ছে।", time: "২ ঘণ্টা আগে", tag: "পোনা" },
  { cat: "price" as Cat, icon: TrendingUp, title: "ভাসমান ফিডের দাম বস্তাপ্রতি ৳৫০ বেড়েছে", body: "কাঁচামালের দাম বাড়ায় কয়েকটি কোম্পানি দাম বাড়িয়েছে। আগামী ২ সপ্তাহের খাবার আগেই কিনে রাখলে খরচ কমতে পারে।", time: "আজ সকাল", tag: "খাবার" },
  { cat: "notice" as Cat, icon: Megaphone, title: "মা ইলিশ সংরক্ষণ অভিযানের সময়সূচি", body: "প্রজনন মৌসুমে নির্দিষ্ট নদী এলাকায় ইলিশ ধরা নিষেধ। সঠিক তারিখ মৎস্য অধিদপ্তরের নোটিশে দেখুন।", time: "গতকাল", tag: "নিষেধাজ্ঞা" },
  { cat: "weather" as Cat, icon: CloudRain, title: "আগামী ৩ দিন মেঘলা আকাশ, রাতে অক্সিজেন ঝুঁকি", body: "ময়মনসিংহ অঞ্চলে দিনের বেলা মেঘ থাকবে। সন্ধ্যার খাবার কমান ও রাতে এয়ারেটর প্রস্তুত রাখুন।", time: "আজ", tag: "সতর্কতা" },
  { cat: "price" as Cat, icon: Store, title: "ঢাকার পাইকারি বাজারে পাঙ্গাসের চাহিদা বাড়ছে", body: "শীতের শুরুতে বড় সাইজের পাঙ্গাসের দাম কেজিপ্রতি ৳৮ বেড়েছে। ৮০০ গ্রাম+ মাছ থাকলে বিক্রির ভালো সময়।", time: "আজ", tag: "বাজার" },
  { cat: "breed" as Cat, icon: Dna, title: "মনোসেক্স তেলাপিয়া পোনার মান যাচাই", body: "নিম্নমানের পোনায় বৃদ্ধি কম হয়। মিতালিতে হ্যাচারির রেটিং চাষিদের আসল ফলাফল থেকে তৈরি।", time: "৩ দিন আগে", tag: "পোনা" },
];

export default function NewsPage() {
  const [cat, setCat] = useState<Cat>("all");
  const show = (c: Cat) => cat === "all" || cat === c;
  const bn = (v: number) => v.toLocaleString("bn-BD");

  return (
    <div className="space-y-4">
      <ModuleHeader icon={Newspaper} title="মিতালি খবর" subtitle="আপনার এলাকা ও মাছ অনুযায়ী বাছাই করা খবর" tone="bg-teal-900 text-white" />

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {CATS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCat(c.key)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border ${cat === c.key ? "bg-teal-900 text-amber-300 border-teal-900" : "bg-white text-slate-700 border-slate-200"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {show("price") && (
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2">
          <p className="text-sm font-extrabold text-slate-900">আজকের দাম (গত সপ্তাহের তুলনায়)</p>
          {PRICES.map((p) => {
            const diff = p.now - p.prev;
            const up = diff > 0;
            return (
              <div key={p.item} className="flex items-center justify-between text-xs">
                <span className="text-slate-700">{p.item}</span>
                <span className="flex items-center gap-1.5">
                  <b className="text-slate-900">৳{bn(p.now)}</b>
                  <span className={`inline-flex items-center gap-0.5 text-[10px] font-extrabold ${up ? "text-red-600" : "text-emerald-700"}`}>
                    {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {up ? "+" : "−"}৳{bn(Math.abs(diff))}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      )}

      {show("cold") && (
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2">
          <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Snowflake className="w-5 h-5 text-sky-600" /> আশেপাশের ফ্রিজার ও বরফ
          </p>
          {FREEZERS.map((f) => (
            <div key={f.name} className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 first:border-0 first:pt-0">
              <div>
                <p className="text-xs font-bold text-slate-900">{f.name}</p>
                <p className="text-[11px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {bn(f.km)} কিমি · {f.rent}
                </p>
              </div>
              <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${f.open ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"}`}>
                {f.open ? f.free : "এখন বন্ধ"}
              </span>
            </div>
          ))}
        </div>
      )}

      {NEWS.filter((n) => show(n.cat)).map((n) => {
        const Icon = n.icon;
        return (
          <div key={n.title} className="bg-white rounded-3xl border border-slate-200 p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                <Icon className="w-3 h-3" /> {n.tag}
              </span>
              <span className="text-[10px] text-slate-400">{n.time}</span>
            </div>
            <p className="text-sm font-extrabold text-slate-900">{n.title}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{n.body}</p>
          </div>
        );
      })}
      <p className="text-[10px] text-slate-400 text-center px-2">সব খবর, দাম ও ফ্রিজারের তথ্য নমুনা। আসল সংস্করণে DoF, DAM ও যাচাইকৃত সাপ্লায়ার থেকে আসবে।</p>
    </div>
  );
}
