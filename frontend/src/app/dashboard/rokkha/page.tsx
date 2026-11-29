"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Clock, Inbox, CloudLightning, LogOut, Lock, Satellite } from "lucide-react";
import { DashboardFrame } from "@/components/DashboardNav";
import { MockMap } from "@/components/MockMap";
import { STATUS_STYLE, SEVERITY_COLOR } from "@/lib/rokkha";
import { getAdminSession, clearAdminSession, type AdminSession } from "@/lib/adminAuth";
import data from "@/mock/rokkha.json";

const bn = (v: number | string) => v.toLocaleString("bn-BD");

export default function RokkhaDashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<AdminSession | null | undefined>(undefined);
  const [river, setRiver] = useState<string>("all");
  const [statuses, setStatuses] = useState<Record<string, string>>(
    Object.fromEntries(data.incidents.map((i) => [i.id, i.status]))
  );

  useEffect(() => {
    setSession(getAdminSession());
  }, []);

  const incidents = useMemo(
    () => data.incidents.filter((i) => river === "all" || i.river === river),
    [river]
  );

  if (session === undefined) return null;

  if (!session) {
    return (
      <div className="min-h-screen bg-teal-950 net-pattern flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-3">
          <Lock className="w-10 h-10 text-teal-900 mx-auto" />
          <h1 className="text-lg font-extrabold text-teal-950">শুধু কর্তৃপক্ষের জন্য</h1>
          <p className="text-xs text-slate-600">নদী রক্ষার রিপোর্ট দেখতে প্রশাসন অ্যাকাউন্ট দিয়ে লগইন করুন।</p>
          <Link href="/admin/login" className="block w-full py-3 rounded-2xl bg-amber-400 text-teal-950 text-sm font-extrabold">
            প্রশাসন লগইন
          </Link>
        </div>
      </div>
    );
  }

  const open = incidents.filter((i) => statuses[i.id] !== "resolved").length;
  const resolved = incidents.length - open;
  const sandCount = incidents.filter((i) => i.type_bn.includes("বালু")).length;
  const peak = data.spawning.days.reduce((a, b) => (b.p > a.p ? b : a));
  const sel = data.rivers.find((r) => r.key === river);

  const kpis = [
    { label: "এই সপ্তাহের রিপোর্ট", value: bn(incidents.length), icon: Inbox, cls: "bg-white" },
    { label: "খোলা কেস", value: bn(open), icon: AlertTriangle, cls: "bg-white" },
    { label: "ব্যবস্থা নেওয়া হয়েছে", value: bn(resolved), icon: CheckCircle2, cls: "bg-white" },
    { label: "বালু উত্তোলনের রিপোর্ট", value: bn(sandCount), icon: Satellite, cls: "bg-white" },
    { label: `হালদায় ডিম ছাড়ার সম্ভাবনা (${peak.day_bn})`, value: `${bn(peak.p)}%`, icon: CloudLightning, cls: "bg-amber-400" },
  ];

  return (
    <DashboardFrame title="মিতালি রক্ষা — কর্তৃপক্ষ ড্যাশবোর্ড" subtitle={`${session.role} · ${session.officeId} · ${session.jurisdiction}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5 overflow-x-auto">
          {[{ key: "all", name_bn: "সব নদী" }, ...data.rivers].map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRiver(r.key)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                river === r.key ? "bg-teal-900 text-amber-300 border-teal-900" : "bg-white text-slate-700 border-slate-200"
              }`}
            >
              {r.name_bn}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            clearAdminSession();
            router.push("/admin/login");
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 border border-slate-200 bg-white"
        >
          <LogOut className="w-3.5 h-3.5" /> লগআউট
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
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
          <h2 className="text-sm font-extrabold text-slate-900">{sel ? `${sel.name_bn} নদী, ${sel.district_bn}` : "বাংলাদেশের নদী"} — ঘটনার ম্যাপ</h2>
          <MockMap
            key={river}
            className="h-[440px]"
            center={(sel?.center as [number, number]) ?? [23.75, 90.6]}
            zoom={sel?.zoom ?? 7}
            lines={!sel || sel.key === "halda" ? [{ coords: data.halda_line as [number, number][], color: "#226d8c", weight: 4 }] : []}
            points={incidents.map((i) => ({
              lat: i.lat,
              lon: i.lon,
              color: SEVERITY_COLOR[i.severity],
              radius: 10,
              popupHtml: `<b>${i.id} · ${i.type_bn}</b><br/>${data.rivers.find((r) => r.key === i.river)?.name_bn} · ${i.place_bn}<br/>${i.time_bn}`,
            }))}
          />
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 space-y-3 max-h-[520px] overflow-y-auto">
          <h2 className="text-sm font-extrabold text-slate-900">রিপোর্টের তালিকা (AI অগ্রাধিকার অনুযায়ী)</h2>
          {[...incidents]
            .sort((a, b) => (a.severity === "high" ? -1 : 1) - (b.severity === "high" ? -1 : 1))
            .map((i) => (
              <div key={i.id} className="border border-slate-200 rounded-xl p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">
                      {i.id} · {i.type_bn}
                    </p>
                    <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {data.rivers.find((r) => r.key === i.river)?.name_bn} · {i.place_bn} · {i.time_bn}
                    </p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full mt-1 shrink-0" style={{ background: SEVERITY_COLOR[i.severity] }} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${STATUS_STYLE[statuses[i.id]].cls}`}>
                    {STATUS_STYLE[statuses[i.id]].label}
                  </span>
                  {statuses[i.id] !== "resolved" && (
                    <button
                      type="button"
                      onClick={() => setStatuses((s) => ({ ...s, [i.id]: s[i.id] === "new" ? "dispatched" : "resolved" }))}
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

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
          <h2 className="text-sm font-extrabold text-slate-900">{data.sand.title_bn}</h2>
          <p className="text-[11px] text-slate-500">{data.sand.how_bn}</p>
          {data.sand.alerts.map((a) => (
            <p key={a.place_bn} className="text-xs text-slate-700">
              • <b>{data.rivers.find((r) => r.key === a.river)?.name_bn}</b>, {a.place_bn}: {a.change_bn}
            </p>
          ))}
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
          <h2 className="text-sm font-extrabold text-slate-900">হালদা — পাহারার পরামর্শ</h2>
          <p className="text-sm text-slate-700">{data.spawning.action_bn}</p>
          <p className="text-[11px] text-slate-500">{data.spawning.season_bn}</p>
        </div>
      </div>
      <p className="text-[11px] text-slate-400 text-center">{data.note_bn}</p>
    </DashboardFrame>
  );
}
