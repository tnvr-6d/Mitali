"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Fish, LayoutDashboard, ShoppingBasket, ShieldCheck, Bike } from "lucide-react";

const TABS = [
  { href: "/dashboard", label: "খামার · ডিলার ও MFI", icon: Fish },
  { href: "/dashboard/bazar", label: "বাজার · ক্রেতা", icon: ShoppingBasket },
  { href: "/dashboard/delivery", label: "ডেলিভারি · রাইডার", icon: Bike },
  { href: "/dashboard/rokkha", label: "রক্ষা · কর্তৃপক্ষ (লগইন)", icon: ShieldCheck },
];

export function DashboardNav() {
  const pathname = usePathname();
  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto">
      {TABS.map((t) => {
        const active = pathname === t.href || pathname === `${t.href}/`;
        const Icon = t.icon;
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold border-b-[3px] ${
              active ? "border-amber-400 text-teal-950" : "border-transparent text-slate-500 hover:text-teal-800"
            }`}
          >
            <Icon className="w-4 h-4" /> {t.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Header + module tabs shared by the new dashboard pages. */
export function DashboardFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-teal-800 hover:text-teal-900" aria-label="মূল পাতা">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-teal-950" />
            </span>
            <div>
              <h1 className="text-base font-extrabold text-slate-900">{title}</h1>
              <p className="text-[11px] text-slate-500">{subtitle}</p>
            </div>
            <span className="ml-2 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">পাইলট</span>
          </div>
          <Link
            href="/app"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-teal-800 border border-teal-200 hover:bg-teal-50"
          >
            <Fish className="w-4 h-4" /> অ্যাপ দেখুন
          </Link>
        </div>
        <DashboardNav />
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">{children}</main>
    </div>
  );
}
