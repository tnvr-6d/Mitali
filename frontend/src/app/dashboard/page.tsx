"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  LayoutDashboard,
  AlertTriangle,
  Users,
  MapPin,
  BarChart3,
  CreditCard,
  Fish,
  Wind,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import dashboardMock from "@/mock/dashboard.json";
import { DashboardNav } from "@/components/DashboardNav";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

const OXYGEN_COLORS: Record<string, string> = {
  low: "#10b981",
  medium: "#eab308",
  high: "#f97316",
  critical: "#ef4444",
};

const OXYGEN_LABELS: Record<string, string> = {
  low: "কম",
  medium: "মাঝারি",
  high: "বেশি",
  critical: "মারাত্মক",
};

const BAR_COLORS = ["#10b981", "#ffc41f", "#226d8c", "#f59e0b", "#ef4444"];

function PondMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;

    (async () => {
    const L = (await import("leaflet")).default;
    if (cancelled || !mapRef.current || mapInstanceRef.current) return;

    map = L.map(mapRef.current, {
      center: [24.58, 90.38],
      zoom: 12,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      maxZoom: 18,
    }).addTo(map!);

    for (const pm of dashboardMock.pond_markers) {
      const color = OXYGEN_COLORS[pm.oxygen_level] ?? "#94a3b8";
      const marker = L.circleMarker([pm.lat, pm.lon], {
        radius: 10,
        fillColor: color,
        color: "#fff",
        weight: 2,
        fillOpacity: 0.9,
      }).addTo(map!);

      marker.bindPopup(
        `<div style="font-family:sans-serif;min-width:160px">
          <div style="font-weight:800;font-size:13px;margin-bottom:2px">${pm.farmer_bn}</div>
          <div style="font-size:11px;color:#475569">${pm.pond_bn}</div>
          <div style="margin-top:6px;font-size:12px">
            <span style="font-weight:700">অক্সিজেন ঝুঁকি:</span>
            <span style="color:${color};font-weight:800"> ${OXYGEN_LABELS[pm.oxygen_level]} (${pm.oxygen_score}/১০০)</span>
          </div>
          <div style="font-size:11px;color:#64748b">${pm.species_bn} · ${pm.biomass_kg} কেজি</div>
        </div>`
      );
    }

    mapInstanceRef.current = map;
    })();

    return () => {
      cancelled = true;
      map?.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return <div ref={mapRef} className="w-full h-[400px] rounded-2xl z-0" />;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"map" | "farms" | "credit">("map");

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 text-teal-800 hover:text-teal-900">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-teal-950" />
              </span>
              <div>
                <h1 className="text-base font-extrabold text-slate-900">মিতালি B2B ড্যাশবোর্ড</h1>
                <p className="text-[11px] text-slate-500">ফিড ডিলার / MFI / উপজেলা মৎস্য কর্মকর্তা</p>
              </div>
            </div>
            <span className="ml-3 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
              পাইলট
            </span>
          </div>
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-teal-800 border border-teal-200 hover:bg-teal-50"
          >
            <Fish className="w-4 h-4" /> চাষির অ্যাপ দেখুন
          </Link>
        </div>
        <DashboardNav />
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3.5 h-3.5" /> মোট চাষি</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{dashboardMock.farms.length}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> মোট পুকুর</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{dashboardMock.pond_markers.length}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-orange-200 shadow-xs">
            <div className="text-xs text-orange-700 flex items-center gap-1"><Wind className="w-3.5 h-3.5" /> আজ রাতে ঝুঁকিতে</div>
            <div className="text-2xl font-extrabold text-orange-800 mt-1">
              {dashboardMock.pond_markers.filter((p) => p.oxygen_level === "high" || p.oxygen_level === "critical").length}টি পুকুর
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div className="text-xs text-slate-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> সক্রিয় সতর্কতা</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{dashboardMock.recent_alerts.length}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[
            { id: "map" as const, label: "অক্সিজেন ম্যাপ", icon: MapPin },
            { id: "farms" as const, label: "চাষি তালিকা", icon: Users },
            { id: "credit" as const, label: "ক্রেডিট স্কোর", icon: CreditCard },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold ${
                  activeTab === tab.id
                    ? "bg-teal-700 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Map Tab */}
        {activeTab === "map" && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-100">
                <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-teal-700" />
                  আজ রাতের অক্সিজেন ঝুঁকি ম্যাপ — ময়মনসিংহ এলাকা
                </h2>
                <div className="flex gap-3 mt-2">
                  {Object.entries(OXYGEN_LABELS).map(([key, label]) => (
                    <span key={key} className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: OXYGEN_COLORS[key] }} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
              <PondMap />
            </div>

            <div className="space-y-4">
              {/* Alert Feed */}
              <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
                <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-orange-600" />
                  সাম্প্রতিক সতর্কবার্তা
                </h2>
                {dashboardMock.recent_alerts.map((al) => (
                  <div
                    key={al.id}
                    className={`p-3 rounded-2xl border text-xs space-y-0.5 ${
                      al.level === "critical"
                        ? "bg-red-50 border-red-200"
                        : al.level === "high"
                        ? "bg-orange-50 border-orange-200"
                        : "bg-amber-50 border-amber-200"
                    }`}
                  >
                    <div className="font-bold text-slate-900">{al.title_bn}</div>
                    <div className="text-slate-600">
                      {al.farmer_bn} · {al.pond_bn} · {al.time_bn}
                    </div>
                  </div>
                ))}
              </div>

              {/* FCR Distribution */}
              <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
                <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-teal-700" />
                  FCR বিতরণ (সকল পুকুর)
                </h2>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dashboardMock.fcr_distribution} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#475569" }} />
                      <YAxis tick={{ fontSize: 11, fill: "#475569" }} allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]} name="পুকুর সংখ্যা">
                        {dashboardMock.fcr_distribution.map((_, index) => (
                          <Cell key={index} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Farms Table Tab */}
        {activeTab === "farms" && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h2 className="text-sm font-extrabold text-slate-900">নিবন্ধিত চাষিদের তালিকা</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-bold text-slate-600">চাষি</th>
                    <th className="text-left px-4 py-3 font-bold text-slate-600">উপজেলা</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">পুকুর</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">মোট শতক</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">ফোন</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">ক্রেডিট স্কোর</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardMock.farms.map((farm) => (
                    <tr key={farm.id} className="border-b border-slate-100 hover:bg-teal-50/50">
                      <td className="px-4 py-3 font-bold text-slate-900">{farm.farmer_bn}</td>
                      <td className="px-4 py-3 text-slate-600">{farm.upazila_bn}, {farm.district_bn}</td>
                      <td className="px-4 py-3 text-center font-bold">{farm.ponds}</td>
                      <td className="px-4 py-3 text-center">{farm.total_area_decimal}</td>
                      <td className="px-4 py-3 text-center text-slate-500">{farm.phone}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full font-bold ${
                          farm.credit_score >= 80
                            ? "bg-emerald-100 text-emerald-800"
                            : farm.credit_score >= 60
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                          {farm.credit_score} — {farm.credit_tier_bn}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Credit Tab */}
        {activeTab === "credit" && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-teal-700" />
                চাষি ক্রেডিট স্কোর ও ব্যাখ্যাযোগ্য ফ্যাক্টরসমূহ
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                MFI অংশীদারদের জন্য — ডেটা-চালিত ঋণ মূল্যায়ন
              </p>
            </div>
            <div className="p-4 space-y-4">
              {dashboardMock.farms.map((farm) => (
                <div key={farm.id} className="border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-extrabold text-slate-900">{farm.farmer_bn}</h3>
                    <p className="text-[11px] text-slate-500">{farm.upazila_bn} · {farm.ponds} পুকুর · {farm.total_area_decimal} শতক</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-center">
                      <div className="text-2xl font-extrabold text-teal-800">{farm.credit_score}</div>
                      <div className="text-[10px] text-slate-500">/ ১০০</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      farm.credit_score >= 80
                        ? "bg-emerald-100 text-emerald-800"
                        : farm.credit_score >= 60
                        ? "bg-amber-100 text-amber-800"
                        : "bg-red-100 text-red-800"
                    }`}>
                      {farm.credit_tier_bn}
                    </span>
                  </div>
                  <div className="w-full sm:w-48">
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          farm.credit_score >= 80 ? "bg-emerald-500" : farm.credit_score >= 60 ? "bg-amber-500" : "bg-red-500"
                        }`}
                        style={{ width: `${farm.credit_score}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                      <span>০</span>
                      <span>১০০</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
