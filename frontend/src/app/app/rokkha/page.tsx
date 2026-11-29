"use client";

import React, { useState } from "react";
import { ShieldCheck, Camera, MapPin, EyeOff, Send, CheckCircle2, CloudLightning, Clock } from "lucide-react";
import { ModuleHeader, PillTabs } from "@/components/ModuleHeader";
import { MockMap } from "@/components/MockMap";
import { useApp } from "@/lib/i18n";
import { formatNum } from "@/lib/format";
import data from "@/mock/rokkha.json";
import { STATUS_STYLE, SEVERITY_COLOR } from "@/lib/rokkha";

type Tab = "report" | "map" | "sand" | "spawn";

export default function RokkhaPage() {
  const { useBanglaDigits } = useApp();
  const n = (v: number, d = 0) => formatNum(v, { decimals: d, useBanglaDigits });
  const [tab, setTab] = useState<Tab>("report");
  const [riverKey, setRiverKey] = useState("halda");
  const [type, setType] = useState<string>("brood");
  const [photo, setPhoto] = useState(false);
  const [anon, setAnon] = useState(true);
  const [sent, setSent] = useState(false);
  const s = data.spawning;
  const peak = Math.max(...s.days.map((d) => d.p));
  const river = data.rivers.find((r) => r.key === riverKey) ?? data.rivers[0];
  const incidents = data.incidents.filter((i) => i.river === riverKey);

  return (
    <div className="space-y-4">
      <ModuleHeader
        icon={ShieldCheck}
        title="মিতালি রক্ষা"
        subtitle={`${river.name_bn} নদী, ${river.district_bn} · ${river.tag_bn}`}
        tone="bg-rose-900 text-white"
      />

      <div>
        <p className="text-[11px] font-bold text-slate-600 mb-1.5 px-1">নদী বেছে নিন</p>
        <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
          {data.rivers.map((r) => {
            const count = data.incidents.filter((i) => i.river === r.key && i.status !== "resolved").length;
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => setRiverKey(r.key)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  riverKey === r.key ? "bg-rose-900 text-white border-rose-900" : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {r.name_bn}
                {count > 0 && <span className="ml-1 text-[10px] text-amber-500">●{n(count)}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <PillTabs<Tab>
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "report", label: "রিপোর্ট করুন" },
          { key: "map", label: "ঘটনার ম্যাপ" },
          { key: "sand", label: "বালু নজরদারি" },
          { key: "spawn", label: "ডিম ছাড়ার পূর্বাভাস (হালদা)" },
        ]}
      />

      {tab === "report" && !sent && (
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-4">
          <div>
            <p className="text-xs font-extrabold text-slate-900 mb-2">কী দেখেছেন?</p>
            <div className="flex flex-wrap gap-2">
              {data.report_types.map((rt) => (
                <button
                  key={rt.key}
                  type="button"
                  onClick={() => setType(rt.key)}
                  className={`px-3 py-2 rounded-full text-xs font-bold border ${
                    type === rt.key ? "bg-rose-900 text-white border-rose-900" : "bg-white text-slate-700 border-slate-200"
                  }`}
                >
                  {rt.label_bn}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPhoto(true)}
            className={`w-full rounded-2xl border-2 border-dashed p-4 flex items-center justify-center gap-2 text-sm font-bold tap-target ${
              photo ? "border-emerald-400 bg-emerald-50 text-emerald-800" : "border-slate-300 text-slate-600"
            }`}
          >
            {photo ? <CheckCircle2 className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
            {photo ? "ছবি যোগ হয়েছে (নমুনা)" : "ছবি / ভিডিও তুলুন"}
          </button>

          <div className="flex items-center gap-2 bg-slate-50 rounded-2xl p-3 text-xs text-slate-700">
            <MapPin className="w-4 h-4 text-rose-700 shrink-0" />
            অবস্থান স্বয়ংক্রিয়: {river.name_bn} নদী, {river.district_bn} (নমুনা GPS)
          </div>

          <label className="flex items-center justify-between gap-3 bg-slate-50 rounded-2xl p-3 cursor-pointer">
            <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <EyeOff className="w-4 h-4" /> নাম গোপন রাখুন
            </span>
            <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} className="w-5 h-5 accent-rose-800" />
          </label>

          <button
            type="button"
            onClick={() => setSent(true)}
            className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-teal-950 text-sm font-extrabold inline-flex items-center justify-center gap-2 tap-target"
          >
            <Send className="w-4 h-4" /> রিপোর্ট পাঠান
          </button>
          <p className="text-[10px] text-slate-500 text-center">
            আপনার পরিচয় কর্তৃপক্ষের কাছেও যাবে না যদি &ldquo;নাম গোপন&rdquo; চালু থাকে।
          </p>
        </div>
      )}

      {tab === "report" && sent && (
        <div className="bg-white rounded-3xl border border-emerald-200 p-5 space-y-3 text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <p className="text-base font-extrabold text-slate-900">রিপোর্ট জমা হয়েছে</p>
          <p className="text-xs text-slate-600">
            টিকেট নম্বর <span className="font-extrabold text-teal-950">R-1043</span> · {anon ? "নাম গোপন" : "নামসহ"}
          </p>
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-xs text-sky-900 text-left">
            AI ছবি ও অবস্থান দেখে রিপোর্টটি <b>উচ্চ অগ্রাধিকার</b> দিয়েছে এবং উপজেলা মৎস্য অফিস ও নৌ পুলিশের ড্যাশবোর্ডে পাঠানোর জন্য সাজিয়েছে (পাইলট)।
          </div>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setPhoto(false);
            }}
            className="text-xs font-bold text-rose-800"
          >
            আরেকটি রিপোর্ট করুন
          </button>
        </div>
      )}

      {tab === "map" && (
        <div className="space-y-3">
          <MockMap
            key={riverKey}
            className="h-72"
            center={river.center as [number, number]}
            zoom={river.zoom}
            lines={riverKey === "halda" ? [{ coords: data.halda_line as [number, number][], color: "#226d8c", weight: 5 }] : []}
            points={incidents.map((i) => ({
              lat: i.lat,
              lon: i.lon,
              color: SEVERITY_COLOR[i.severity],
              radius: 9,
              popupHtml: `<b>${i.type_bn}</b><br/>${i.place_bn} · ${i.time_bn}<br/>${STATUS_STYLE[i.status].label}`,
            }))}
          />
          {incidents.length === 0 && (
            <p className="text-xs text-slate-500 text-center py-4">এই নদীতে এই সপ্তাহে কোনো রিপোর্ট নেই।</p>
          )}
          {incidents.map((i) => (
            <div key={i.id} className="bg-white rounded-2xl border border-slate-200 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{i.type_bn}</p>
                  <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {i.place_bn} · {i.time_bn}
                  </p>
                </div>
                <span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${STATUS_STYLE[i.status].cls}`}>
                  {STATUS_STYLE[i.status].label}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1.5">প্রাপক: {i.sent_to_bn}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "sand" && (
        <div className="space-y-3">
          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2">
            <p className="text-sm font-extrabold text-slate-900">{data.sand.title_bn}</p>
            <p className="text-[11px] text-slate-600">{data.sand.how_bn}</p>
          </div>
          {data.sand.alerts.map((a) => {
            const r = data.rivers.find((x) => x.key === a.river);
            return (
              <div key={a.place_bn} className="bg-white rounded-2xl border border-amber-200 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900">
                    {r?.name_bn} · {a.place_bn}
                  </p>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                    {a.confidence === "medium" ? "মোটামুটি নিশ্চিত" : "যাচাই দরকার"}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">{a.change_bn}</p>
                <button
                  type="button"
                  onClick={() => {
                    setRiverKey(a.river);
                    setTab("report");
                    setType("sand");
                  }}
                  className="mt-2 text-[11px] font-extrabold text-rose-800"
                >
                  স্থানীয়ভাবে নিশ্চিত করে রিপোর্ট করুন →
                </button>
              </div>
            );
          })}
        </div>
      )}

      {tab === "spawn" && (
        <div className="space-y-3">
          <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
            <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <CloudLightning className="w-5 h-5 text-amber-600" /> মা মাছ ডিম ছাড়ার সম্ভাবনা (৭ দিন)
            </p>
            <div className="flex items-end justify-between gap-1.5 h-36 pt-2">
              {s.days.map((d) => (
                <div key={d.day_bn} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-600">{n(d.p)}%</span>
                  <div
                    className={`w-full rounded-t-lg ${d.p === peak ? "bg-amber-400" : d.p >= 40 ? "bg-teal-700" : "bg-teal-200"}`}
                    style={{ height: `${Math.max(d.p, 4)}%` }}
                  />
                  <span className="text-[10px] font-bold text-slate-700">{d.day_bn}</span>
                </div>
              ))}
            </div>
            <ul className="space-y-1.5">
              {s.factors_bn.map((f) => (
                <li key={f} className="text-xs text-slate-700 flex gap-2">
                  <span className="text-amber-600">•</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs font-bold text-amber-900">{s.action_bn}</div>
          </div>
          <p className="text-[11px] text-slate-500 px-1">{s.season_bn}</p>
        </div>
      )}

      <p className="text-[10px] text-slate-400 text-center px-4">{data.note_bn}</p>
    </div>
  );
}
