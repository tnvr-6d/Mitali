"use client";

import React, { useMemo } from "react";
import { Bike, Route as RouteIcon, Package, TrendingDown } from "lucide-react";
import { DashboardFrame } from "@/components/DashboardNav";
import { MockMap } from "@/components/MockMap";
import { planRoutes, separateTripsKm, type DOrder } from "@/lib/delivery";
import data from "@/mock/shop.json";

const bn = (v: number) => v.toLocaleString("bn-BD");

export default function DeliveryDashboardPage() {
  const d = data.delivery;
  const hub = d.hub as [number, number];
  const orders = d.orders as DOrder[];
  const routes = useMemo(() => planRoutes(orders, d.riders, hub), [orders, d.riders, hub]);
  const batchedKm = routes.reduce((s, r) => s + r.km, 0);
  const separateKm = separateTripsKm(orders, hub);
  const saving = Math.round((1 - batchedKm / separateKm) * 100);
  const areaName = (k: string) => data.areas.find((a) => a.key === k)?.name_bn ?? k;

  return (
    <DashboardFrame title="মিতালি ডেলিভারি — রুট ও রাইডার" subtitle={`${d.hub_bn} · আজ বিকাল ৪–৬টা স্লট`}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "আজকের অর্ডার", value: bn(orders.length), icon: Package },
          { label: "রাইডার লাগছে", value: `${bn(routes.length)} জন`, icon: Bike },
          { label: "মোট পথ (একসাথে)", value: `${bn(Math.round(batchedKm))} কিমি`, icon: RouteIcon },
          { label: "আলাদা পাঠানোর চেয়ে কম পথ", value: `${bn(saving)}%`, icon: TrendingDown, hi: true },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className={`rounded-2xl p-4 border border-slate-200 ${k.hi ? "bg-amber-400" : "bg-white"}`}>
              <Icon className="w-5 h-5 text-teal-900 mb-2" />
              <div className="text-2xl font-extrabold text-teal-950 font-display">{k.value}</div>
              <div className="text-xs font-semibold text-slate-700">{k.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900">রুট ম্যাপ (রঙ = রাইডার)</h2>
          <MockMap
            className="h-[440px]"
            center={[23.78, 90.4]}
            zoom={12}
            lines={routes.map((r) => ({ coords: [hub, ...r.stops.map((s) => [s.lat, s.lon] as [number, number])], color: r.rider.color, weight: 3 }))}
            points={[
              { lat: hub[0], lon: hub[1], color: "#ffc41f", radius: 12, label: "হাব" },
              ...routes.flatMap((r) =>
                r.stops.map((s) => ({ lat: s.lat, lon: s.lon, color: r.rider.color, radius: 8, popupHtml: `<b>${s.id}</b><br/>${s.addr_bn} · ${s.kg} কেজি<br/>${r.rider.name_bn}` }))
              ),
            ]}
          />
        </div>
        <div className="lg:col-span-2 space-y-3">
          {routes.map((r) => (
            <div key={r.rider.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: r.rider.color }} />
                  {r.rider.name_bn}
                </p>
                <span className="text-[11px] text-slate-500">
                  {bn(r.kg)} কেজি · {bn(r.km)} কিমি
                </span>
              </div>
              <p className="text-[11px] font-bold text-teal-800">এলাকা: {r.areas.map(areaName).join(" + ")}</p>
              <ol className="text-[11px] text-slate-600 space-y-0.5 list-decimal pl-4">
                {r.stops.map((s) => (
                  <li key={s.id}>
                    {s.addr_bn} — {s.id} ({bn(s.kg)} কেজি)
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-slate-400 text-center">
        একই বা কাছাকাছি এলাকার অর্ডার একজন রাইডারকে দেওয়া হয় (ক্ষমতা ২০ কেজি), স্টপের ক্রম কাছের-থেকে-কাছে। {data.note_bn}
      </p>
    </DashboardFrame>
  );
}
