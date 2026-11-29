"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Inbox, CloudLightning } from "lucide-react";
import { DashboardFrame } from "@/components/DashboardNav";
import { MockMap } from "@/components/MockMap";
import { STATUS_STYLE, SEVERITY_COLOR } from "@/lib/rokkha";
import data from "@/mock/rokkha.json";

export default function RokkhaDashboardPage() {
  const [statuses, setStatuses] = useState<Record<string, string>>(
    Object.fromEntries(data.incidents.map((i) => [i.id, i.status]))
  );
  const counts = {
    total: data.incidents.length,
    open: Object.values(statuses).filter((s) => s !== "resolved").length,
    resolved: Object.values(statuses).filter((s) => s === "resolved").length,
  };
  const peak = data.spawning.days.reduce((a, b) => (b.p > a.p ? b : a));

  const kpis = [
    { label: "এই সপ্তাহের রিপোর্ট", value: counts.total.toLocaleString("bn-BD"), icon: Inbox, cls: "bg-white" },
    { label: "খোলা কেস", value: counts.open.toLocaleString("bn-BD"), icon: AlertTriangle, cls: "bg-white" },
    { label: "ব্যবস্থা নেওয়া হয়েছে", value: counts.resolved.toLocaleString("bn-BD"), icon: CheckCircle2, cls: "bg-white" },
    { label: `সর্বোচ্চ ডিম ছাড়ার সম্ভাবনা (${peak.day_bn})`, value: `${peak.p.toLocaleString("bn-BD")}%`, icon: CloudLightning, cls: "bg-amber-400" },
  ];

  return (
    <DashboardFrame title="মিতালি রক্ষা — কর্তৃপক্ষ ড্যাশবোর্ড" subtitle="উপজেলা মৎস্য অফিস · নৌ পুলিশ · নদী সংরক্ষণ কর্তৃপক্ষ">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className={`${k.cls} rounded-2xl p-4 border border-slate-200`}>
              <Icon className="w-5 h-5 text-teal-900 mb-2" />
              <div className="text-2xl font-extrabold text-teal-950 font-display">{k.value}</div>
              <div className="text-xs font-semibold text-slate-700">{k.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900">{data.river_bn} — ঘটনার ম্যাপ</h2>
          <MockMap
            className="h-[420px]"
            center={[22.59, 91.81]}
            zoom={11}
            lines={[{ coords: data.halda_line as [number, number][], color: "#226d8c", weight: 5 }]}
            points={data.incidents.map((i) => ({
              lat: i.lat,
              lon: i.lon,
              color: SEVERITY_COLOR[i.severity],
              radius: 11,
              popupHtml: `<b>${i.id} · ${i.type_bn}</b><br/>${i.place_bn} · ${i.time_bn}`,
            }))}
          />
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900">রিপোর্টের তালিকা (AI অগ্রাধিকার অনুযায়ী)</h2>
          {[...data.incidents]
            .sort((a, b) => (a.severity === "high" ? -1 : 1) - (b.severity === "high" ? -1 : 1))
            .map((i) => (
              <div key={i.id} className="border border-slate-200 rounded-xl p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">
                      {i.id} · {i.type_bn}
                    </p>
                    <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {i.place_bn} · {i.time_bn}
                    </p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full mt-1" style={{ background: SEVERITY_COLOR[i.severity] }} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${STATUS_STYLE[statuses[i.id]].cls}`}>
                    {STATUS_STYLE[statuses[i.id]].label}
                  </span>
                  {statuses[i.id] !== "resolved" && (
                    <button
                      type="button"
                      onClick={() =>
                        setStatuses((s) => ({ ...s, [i.id]: s[i.id] === "new" ? "dispatched" : "resolved" }))
                      }
                      className="px-3 py-1.5 rounded-lg bg-teal-900 text-amber-300 text-[11px] font-extrabold"
                    >
                      {statuses[i.id] === "new" ? "টিম পাঠান" : "সমাধান চিহ্নিত করুন"}
                    </button>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
        <h2 className="text-sm font-extrabold text-slate-900">পাহারার পরামর্শ</h2>
        <p className="text-sm text-slate-700">{data.spawning.action_bn}</p>
        <p className="text-[11px] text-slate-500">{data.spawning.season_bn}</p>
      </div>
      <p className="text-[11px] text-slate-400 text-center">{data.note_bn}</p>
    </DashboardFrame>
  );
}
