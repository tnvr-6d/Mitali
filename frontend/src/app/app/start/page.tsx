"use client";

import React, { useMemo, useState } from "react";
import { Sprout, MapPin, Ruler, Droplets, CalendarDays, Sparkles, CheckCircle2, AlertTriangle, Phone } from "lucide-react";
import { ModuleHeader, PillTabs } from "@/components/ModuleHeader";
import { MockMap } from "@/components/MockMap";
import { recommend, type AdvisorInput, type Salinity, type WaterSource } from "@/lib/speciesAdvisor";

type Tab = "advisor" | "lease";
const bn = (v: number) => Math.round(v).toLocaleString("bn-BD");

const LEASES = [
  { id: "P1", name_bn: "খালপাড়ের পুকুর", place_bn: "ত্রিশাল, ময়মনসিংহ", lat: 24.59, lon: 90.4, area: 60, depth: 6, source_bn: "নলকূপ + বৃষ্টি", lease: 1100, from_bn: "জানুয়ারি ২০২৭", score: 88 },
  { id: "P2", name_bn: "বাড়ির পেছনের পুকুর", place_bn: "ভালুকা, ময়মনসিংহ", lat: 24.4, lon: 90.38, area: 25, depth: 4, source_bn: "বৃষ্টি", lease: 900, from_bn: "এখনই", score: 71 },
  { id: "P3", name_bn: "বড় দিঘি", place_bn: "চান্দিনা, কুমিল্লা", lat: 23.48, lon: 90.98, area: 120, depth: 7, source_bn: "নলকূপ", lease: 1300, from_bn: "ফেব্রুয়ারি ২০২৭", score: 92 },
  { id: "P4", name_bn: "ঘের (লবণাক্ত)", place_bn: "পাইকগাছা, খুলনা", lat: 22.59, lon: 89.33, area: 200, depth: 3, source_bn: "নদী-খাল (জোয়ার)", lease: 600, from_bn: "এখনই", score: 76 },
  { id: "P5", name_bn: "মাঠের পুকুর", place_bn: "মনিরামপুর, যশোর", lat: 23.02, lon: 89.24, area: 45, depth: 5, source_bn: "নলকূপ", lease: 1000, from_bn: "মার্চ ২০২৭", score: 83 },
];

export default function StartFarmingPage() {
  const [tab, setTab] = useState<Tab>("advisor");
  const [inp, setInp] = useState<AdvisorInput>({ areaDecimal: 30, budgetBdt: 150000, depthFt: 5, months: 6, salinity: "fresh", source: "tubewell", experience: "new" });
  const [run, setRun] = useState(false);
  const [contacted, setContacted] = useState<Record<string, boolean>>({});
  const recs = useMemo(() => recommend(inp), [inp]);
  const set = (k: keyof AdvisorInput, v: number | string) => {
    setInp((p) => ({ ...p, [k]: v }));
  };

  return (
    <div className="space-y-4">
      <ModuleHeader icon={Sprout} title="নতুন মাছ চাষ শুরু" subtitle="কোন মাছ চাষ করবেন, কত লাগবে, কোথায় পুকুর লিজ পাবেন" tone="bg-teal-800 text-white" />

      <PillTabs<Tab>
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "advisor", label: "কোন মাছ চাষ করব? (AI)" },
          { key: "lease", label: "লিজের পুকুর" },
        ]}
      />

      {tab === "advisor" && (
        <div className="space-y-3">
          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { k: "areaDecimal" as const, label: "পুকুরের আয়তন (শতক)", icon: Ruler },
                { k: "budgetBdt" as const, label: "বাজেট (৳)", icon: Sparkles },
                { k: "depthFt" as const, label: "পানির গভীরতা (ফুট)", icon: Droplets },
                { k: "months" as const, label: "কত মাসে টাকা দরকার", icon: CalendarDays },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <label key={f.k} className="block">
                    <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                      <Icon className="w-3.5 h-3.5" /> {f.label}
                    </span>
                    <input
                      type="number"
                      inputMode="numeric"
                      value={inp[f.k]}
                      onChange={(e) => set(f.k, Number(e.target.value) || 0)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </label>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="text-[11px] font-bold text-slate-700">পানি</span>
                <select value={inp.salinity} onChange={(e) => set("salinity", e.target.value as Salinity)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
                  <option value="fresh">মিঠা পানি</option>
                  <option value="brackish">লবণাক্ত (উপকূল)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] font-bold text-slate-700">পানির উৎস</span>
                <select value={inp.source} onChange={(e) => set("source", e.target.value as WaterSource)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
                  <option value="tubewell">নলকূপ</option>
                  <option value="river_canal">নদী / খাল</option>
                  <option value="rain">শুধু বৃষ্টি</option>
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { v: "new" as const, l: "আমি একদম নতুন" },
                { v: "some" as const, l: "কিছু অভিজ্ঞতা আছে" },
              ].map((x) => (
                <button
                  key={x.v}
                  type="button"
                  onClick={() => set("experience", x.v)}
                  className={`rounded-xl border py-2 text-xs font-bold ${inp.experience === x.v ? "border-teal-900 bg-teal-50 text-teal-950" : "border-slate-200 text-slate-600"}`}
                >
                  {x.l}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setRun(true)} className="w-full py-3.5 rounded-2xl bg-amber-400 text-teal-950 text-sm font-extrabold inline-flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" /> আমার জন্য সেরা মাছ বের করুন
            </button>
          </div>

          {run &&
            recs.slice(0, 4).map((r, i) => (
              <div key={r.s.key} className={`rounded-3xl border p-4 space-y-2 ${i === 0 ? "bg-teal-900 text-white border-teal-900" : "bg-white border-slate-200"}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-extrabold">
                    {i === 0 && "⭐ "}
                    {r.s.name_bn}
                  </p>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${i === 0 ? "bg-amber-400 text-teal-950" : "bg-slate-100 text-slate-700"}`}>
                    মিল {bn(r.score)}%
                  </span>
                </div>
                <p className={`text-[11px] ${i === 0 ? "text-teal-100" : "text-slate-600"}`}>{r.s.note_bn}</p>
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  {[
                    { k: "খরচ", v: `৳${bn(r.cost)}` },
                    { k: "সম্ভাব্য বিক্রি", v: `৳${bn(r.revenue)}` },
                    { k: "সম্ভাব্য লাভ", v: `৳${bn(r.profit)}` },
                  ].map((x) => (
                    <div key={x.k} className={`rounded-xl py-1.5 ${i === 0 ? "bg-white/10" : "bg-slate-50"}`}>
                      <div className={`text-[9px] ${i === 0 ? "text-teal-100" : "text-slate-500"}`}>{x.k}</div>
                      <div className="text-xs font-extrabold">{x.v}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  {r.fits.map((f) => (
                    <span key={f} className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${i === 0 ? "bg-emerald-400/20 text-emerald-200" : "bg-emerald-50 text-emerald-800"}`}>
                      <CheckCircle2 className="w-3 h-3" /> {f}
                    </span>
                  ))}
                  {r.issues.map((f) => (
                    <span key={f} className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${i === 0 ? "bg-red-400/20 text-red-200" : "bg-red-50 text-red-700"}`}>
                      <AlertTriangle className="w-3 h-3" /> {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          {run && (
            <p className="text-[10px] text-slate-400 text-center px-2">
              খরচ, উৎপাদন ও দাম এলাকাভেদে বদলায় — এগুলো আনুমানিক গড়, যাচাই বাকি। শুরু করার আগে উপজেলা মৎস্য অফিসের পরামর্শ নিন।
            </p>
          )}
        </div>
      )}

      {tab === "lease" && (
        <div className="space-y-3">
          <MockMap
            className="h-56"
            center={[23.6, 90.1]}
            zoom={7}
            points={LEASES.map((l) => ({ lat: l.lat, lon: l.lon, color: "#c98f00", radius: 9, label: `${l.name_bn} · ${l.area} শতক` }))}
          />
          {LEASES.map((l) => (
            <div key={l.id} className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{l.name_bn}</p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {l.place_bn}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold">উপযুক্ততা {bn(l.score)}%</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {[
                  { k: "আয়তন", v: `${bn(l.area)} শতক` },
                  { k: "গভীরতা", v: `${bn(l.depth)} ফুট` },
                  { k: "লিজ/বছর", v: `৳${bn(l.lease * l.area)}` },
                  { k: "পাওয়া যাবে", v: l.from_bn },
                ].map((x) => (
                  <div key={x.k} className="bg-slate-50 rounded-xl py-1.5">
                    <div className="text-[9px] text-slate-500">{x.k}</div>
                    <div className="text-[11px] font-extrabold text-slate-900">{x.v}</div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-600">পানির উৎস: {l.source_bn} · শতকপ্রতি ৳{bn(l.lease)}/বছর</p>
              <button
                type="button"
                onClick={() => setContacted((c) => ({ ...c, [l.id]: true }))}
                disabled={contacted[l.id]}
                className={`w-full py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 ${
                  contacted[l.id] ? "bg-emerald-100 text-emerald-800" : "bg-teal-900 text-amber-300"
                }`}
              >
                <Phone className="w-4 h-4" /> {contacted[l.id] ? "মালিককে আগ্রহ জানানো হয়েছে" : "মিতালির মাধ্যমে যোগাযোগ করুন"}
              </button>
            </div>
          ))}
          <p className="text-[10px] text-slate-400 text-center">লিজের পুকুর, দাম ও উপযুক্ততা নমুনা তথ্য। মালিকের নম্বর গোপন থাকে।</p>
        </div>
      )}
    </div>
  );
}
