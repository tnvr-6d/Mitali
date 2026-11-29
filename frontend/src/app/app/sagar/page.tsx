"use client";

import React, { useState } from "react";
import { Anchor, Volume2, Wind, Waves, CalendarX2, Siren, CheckCircle2, AlertTriangle, Fish } from "lucide-react";
import { ModuleHeader, PillTabs } from "@/components/ModuleHeader";
import { MockMap } from "@/components/MockMap";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";
import data from "@/mock/sagar.json";

type Tab = "safety" | "zones" | "bans" | "market";

const ZONE_COLOR: Record<string, string> = { high: "#16a34a", medium: "#f2ae00", low: "#94a3b8" };
const BAN_STYLE: Record<string, { cls: string; label: string }> = {
  active: { cls: "bg-red-100 text-red-700", label: "চলছে" },
  upcoming: { cls: "bg-amber-100 text-amber-800", label: "আসছে" },
  off: { cls: "bg-slate-100 text-slate-600", label: "এখন নেই" },
};

export default function SagarPage() {
  const { useBanglaDigits } = useApp();
  const n = (v: number, d = 0) => formatNum(v, { decimals: d, useBanglaDigits });
  const [tab, setTab] = useState<Tab>("safety");
  const [speaking, setSpeaking] = useState(false);
  const [sos, setSos] = useState<"idle" | "confirm" | "sent">("idle");

  return (
    <div className="space-y-4">
      <ModuleHeader
        icon={Anchor}
        title="মিতালি সাগর"
        subtitle={`${data.boat.name_bn} · ${n(data.boat.crew)} জন · ${data.boat.home_port_bn}`}
        tone="bg-sky-900 text-white"
      />

      {/* Signal banner */}
      <div className="rounded-3xl border-2 border-amber-400 bg-amber-50 p-4 space-y-2">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-amber-400 text-teal-950 flex items-center justify-center text-2xl font-extrabold font-display">
            {n(data.signal.number)}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-teal-950">{data.signal.label_bn}</p>
            <p className="text-xs text-slate-700">{data.signal.advice_bn}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSpeaking(true);
            setTimeout(() => setSpeaking(false), 2500);
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-900 text-amber-300 text-xs font-extrabold tap-target"
        >
          <Volume2 className={`w-4 h-4 ${speaking ? "animate-pulse" : ""}`} />
          {speaking ? "বাংলায় শোনানো হচ্ছে..." : "বাংলায় শুনুন (নেটওয়ার্ক না থাকলে SMS)"}
        </button>
      </div>

      <PillTabs<Tab>
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "safety", label: "আবহাওয়া ও SOS" },
          { key: "zones", label: "মাছের এলাকা" },
          { key: "bans", label: "নিষেধাজ্ঞা" },
          { key: "market", label: "ঘাটের দর" },
        ]}
      />

      {tab === "safety" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            {data.forecast.map((f) => (
              <div
                key={f.slot_bn}
                className={`rounded-2xl p-3 border ${f.safe ? "bg-white border-emerald-200" : "bg-red-50 border-red-200"}`}
              >
                <p className="text-xs font-extrabold text-slate-900">{f.slot_bn}</p>
                <p className="text-[11px] text-slate-600 mt-1 inline-flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5" /> {n(f.wind_kmh)} কিমি/ঘণ্টা
                </p>
                <p className="text-[11px] text-slate-600 inline-flex items-center gap-1">
                  <Waves className="w-3.5 h-3.5" /> ঢেউ {n(f.wave_m, 1)} মি · {f.rain_bn}
                </p>
                <p className={`text-[11px] font-extrabold mt-1 ${f.safe ? "text-emerald-700" : "text-red-700"}`}>
                  {f.safe ? "যাওয়া যায়" : "যাবেন না"}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
            <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Siren className="w-5 h-5 text-red-600" /> জরুরি সাহায্য (SOS)
            </p>
            {sos === "idle" && (
              <button
                type="button"
                onClick={() => setSos("confirm")}
                className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-base font-extrabold tap-target"
              >
                SOS চাপুন
              </button>
            )}
            {sos === "confirm" && (
              <div className="space-y-2">
                <p className="text-xs text-slate-700">নৌকার অবস্থান পরিবার, ঘাট সমিতি ও উদ্ধারকারী কর্তৃপক্ষের কাছে পাঠানো হবে। নিশ্চিত?</p>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setSos("sent")} className="py-3 rounded-xl bg-red-600 text-white text-sm font-extrabold">
                    হ্যাঁ, পাঠান
                  </button>
                  <button type="button" onClick={() => setSos("idle")} className="py-3 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold">
                    বাতিল
                  </button>
                </div>
              </div>
            )}
            {sos === "sent" && (
              <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <p className="text-xs text-emerald-900">
                  ডেমো: অবস্থান ({n(data.boat.lat, 2)}°N, {n(data.boat.lon, 2)}°E) পাঠানো হয়েছে বলে দেখানো হচ্ছে। পাইলটে কর্তৃপক্ষের সাথে চুক্তির পর এটি আসল হবে।
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "zones" && (
        <div className="space-y-3">
          <MockMap
            className="h-72"
            center={[21.15, 90.5]}
            zoom={8}
            points={[
              { lat: data.boat.lat, lon: data.boat.lon, color: "#0d3c52", radius: 8, label: "আপনার নৌকা" },
            ]}
            zones={data.zones.map((z) => ({
              lat: z.lat,
              lon: z.lon,
              radiusMeters: z.r_km * 1000,
              color: ZONE_COLOR[z.confidence],
              popupHtml: `<b>${z.label_bn}</b><br/>${z.reason_bn}`,
            }))}
          />
          {data.zones.map((z) => (
            <div key={z.id} className="bg-white rounded-2xl border border-slate-200 p-3.5 flex items-start gap-3">
              <span className="w-3 h-3 rounded-full mt-1 shrink-0" style={{ background: ZONE_COLOR[z.confidence] }} />
              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  {z.label_bn} · {n(z.dist_km)} কিমি দূরে
                </p>
                <p className="text-[11px] text-slate-600">{z.reason_bn}</p>
              </div>
            </div>
          ))}
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-[11px] text-sky-900">
            কিভাবে: স্যাটেলাইটের সাগর-পৃষ্ঠের তাপমাত্রা (SST) ও ক্লোরোফিল ডেটা (বিনামূল্যের NASA/Copernicus) থেকে যেখানে মাছ জমার সম্ভাবনা বেশি, সেটা দেখানো হয়।
          </div>
        </div>
      )}

      {tab === "bans" && (
        <div className="space-y-3">
          {data.bans.map((b) => (
            <div key={b.name_bn} className="bg-white rounded-2xl border border-slate-200 p-3.5 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <CalendarX2 className="w-5 h-5 text-teal-800 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{b.name_bn}</p>
                  <p className="text-[11px] text-slate-600">{b.period_bn}</p>
                </div>
              </div>
              <span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${BAN_STYLE[b.status].cls}`}>
                {BAN_STYLE[b.status].label}
              </span>
            </div>
          ))}
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-2xl p-3">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-900">
              নৌকা সংরক্ষিত এলাকায় ঢুকলে বা নিষেধাজ্ঞা শুরুর আগে ভয়েস সতর্কতা যাবে। তারিখ প্রতি বছর মৎস্য অধিদপ্তরের নোটিশ থেকে হালনাগাদ হবে।
            </p>
          </div>
        </div>
      )}

      {tab === "market" && (
        <div className="space-y-3">
          {data.landing_prices.map((p) => (
            <div key={p.species_bn} className="bg-white rounded-2xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Fish className="w-5 h-5 text-sky-700" />
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{p.species_bn}</p>
                  <p className="text-[11px] text-slate-500">{p.center_bn}</p>
                </div>
              </div>
              <p className="text-sm font-extrabold text-teal-950">{p.price_bn}</p>
            </div>
          ))}
        </div>
      )}

      <p className="text-[10px] text-slate-400 text-center px-4">{data.note_bn}</p>
    </div>
  );
}
