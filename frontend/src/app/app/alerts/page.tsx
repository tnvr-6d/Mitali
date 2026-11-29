"use client";

import React, { useEffect, useState } from "react";
import { Bell, Check } from "lucide-react";
import { api, OxygenData } from "@/lib/api";
import { useApp } from "@/lib/i18n";

export default function AlertsPage() {
  const { t } = useApp();
  const [alerts, setAlerts] = useState<OxygenData["alerts"]>([]);

  useEffect(() => {
    api.getOxygenData("pond-1").then((d) => setAlerts(d.alerts));
  }, []);

  const markRead = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: true } : a))
    );
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
        <Bell className="w-5 h-5 text-teal-700" />
        {t("alerts.title")}
      </h1>

      <div className="space-y-3">
        {alerts.map((al) => (
          <div
            key={al.id}
            className={`rounded-3xl p-4 border shadow-xs space-y-2 ${
              al.read
                ? "bg-white border-slate-200"
                : "bg-orange-50/70 border-orange-300"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">{al.title_bn}</h2>
              <span className="text-[11px] text-slate-500 shrink-0">{al.time_bn}</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{al.body_bn}</p>
            {!al.read && (
              <button
                type="button"
                onClick={() => markRead(al.id)}
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 bg-white border border-teal-200 px-3 py-1.5 rounded-xl"
              >
                <Check className="w-3.5 h-3.5" />
                {t("alerts.markRead")}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
