"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Utensils,
  Droplets,
  Stethoscope,
  MessageCircle,
  Bell,
  Settings,
  Mic,
  Fish,
  LayoutDashboard,
  Wind,
  Newspaper,
  TrendingUp,
  FlaskConical,
  Calculator,
  ShoppingBasket,
  Anchor,
  ShieldCheck,
  Sprout,
  Plane,
  Globe,
  ShoppingCart,
} from "lucide-react";
import { useApp } from "@/lib/i18n";
import { VoiceModal } from "@/components/VoiceModal";
import farmerMock from "@/mock/farmer.json";
import { toBanglaDigits } from "@/lib/format";

const HIDE_CHROME_ROUTES = ["/app/login", "/app/onboarding"];

const SIDEBAR = [
  {
    title: "খামার",
    items: [
      { href: "/app", label: "হোম · আজকের কাজ", icon: Home },
      { href: "/app/feed", label: "খাবার ও FCR", icon: Utensils },
      { href: "/app/growth", label: "মাছের বৃদ্ধি", icon: TrendingUp },
      { href: "/app/oxygen", label: "রাতের অক্সিজেন", icon: Wind },
      { href: "/app/water", label: "পানির মান", icon: Droplets },
      { href: "/app/water/plan", label: "পানি পরীক্ষা ও করণীয়", icon: FlaskConical },
      { href: "/app/disease", label: "রোগ শনাক্ত", icon: Stethoscope },
      { href: "/app/farm", label: "আমার হিসাব", icon: Calculator },
      { href: "/app/assistant", label: "AI সহকারী", icon: MessageCircle },
    ],
  },
  {
    title: "প্ল্যাটফর্ম",
    items: [
      { href: "/app/bazar", label: "বাজার", icon: ShoppingBasket },
      { href: "/app/sagar", label: "সাগর", icon: Anchor },
      { href: "/app/rokkha", label: "নদী রক্ষা", icon: ShieldCheck },
      { href: "/app/start", label: "নতুন চাষ শুরু", icon: Sprout },
      { href: "/app/export", label: "রপ্তানি", icon: Plane },
      { href: "/app/news", label: "খবর", icon: Newspaper },
    ],
  },
  {
    title: "অন্যান্য",
    items: [
      { href: "/", label: "মূল পাতা", icon: Globe },
      { href: "/shop", label: "ক্রেতার বাজার", icon: ShoppingCart },
      { href: "/dashboard", label: "B2B ড্যাশবোর্ড", icon: LayoutDashboard },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, selectedPondId, setSelectedPondId, setVoiceOpen, useBanglaDigits } = useApp();
  const hideChrome = HIDE_CHROME_ROUTES.some((r) => pathname?.startsWith(r));
  const path = (pathname ?? "").replace(/\/$/, "") || "/";

  const isActive = (href: string) => (href === "/app" || href === "/" ? path === href : path === href || path.startsWith(`${href}/`) && !(href === "/app/water" && path.startsWith("/app/water/plan")));

  const mobileNav = [
    { href: "/app", label: t("nav.home"), icon: Home },
    { href: "/app/feed", label: t("nav.feed"), icon: Utensils },
    { href: "/app/water", label: t("nav.water"), icon: Droplets },
    { href: "/app/disease", label: t("nav.disease"), icon: Stethoscope },
    { href: "/app/assistant", label: t("nav.assistant"), icon: MessageCircle },
  ];

  const activePond = farmerMock.ponds.find((p) => p.id === selectedPondId) ?? farmerMock.ponds[0];

  if (hideChrome) {
    return (
      <div className="min-h-screen bg-[#FFF8EC]">
        {children}
        <VoiceModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8EC]">
      {/* Top header */}
      <header className="sticky top-0 z-40 bg-teal-900 net-pattern text-white shadow-sm">
        <div className="px-4 lg:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/app" className="flex items-center gap-2.5 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-amber-400 text-teal-950 flex items-center justify-center shrink-0">
              <Fish className="w-6 h-6" />
            </span>
            <span className="min-w-0">
              <span className="block font-extrabold text-lg leading-tight font-display">{t("appName")}</span>
              <span className="block text-[11px] text-teal-100 truncate">
                {farmerMock.farmer.name} · {farmerMock.farmer.upazila}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            <select
              aria-label="পুকুর নির্বাচন"
              value={activePond.id}
              onChange={(e) => setSelectedPondId(e.target.value)}
              className="bg-teal-800 text-white text-xs font-medium rounded-lg px-2 py-2 border border-teal-700 max-w-[140px] sm:max-w-none"
            >
              {farmerMock.ponds.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setVoiceOpen(true)}
              className="hidden lg:inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-teal-950 text-sm font-extrabold"
            >
              <Mic className="w-4 h-4" /> {t("common.voiceButton")}
            </button>
            <Link href="/app/news" aria-label="খবর" className="w-10 h-10 rounded-xl bg-teal-800 hover:bg-teal-700 flex items-center justify-center">
              <Newspaper className="w-5 h-5" />
            </Link>
            <Link
              href="/app/alerts"
              aria-label={t("home.alertsLink")}
              className="relative w-10 h-10 rounded-xl bg-teal-800 hover:bg-teal-700 flex items-center justify-center"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
                {useBanglaDigits ? toBanglaDigits(2) : "2"}
              </span>
            </Link>
            <Link
              href="/app/settings"
              aria-label={t("settings.title")}
              className="w-10 h-10 rounded-xl bg-teal-800 hover:bg-teal-700 flex items-center justify-center"
            >
              <Settings className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-slate-200 bg-white/70 px-3 py-5">
          {SIDEBAR.map((g) => (
            <div key={g.title} className="mb-5">
              <p className="px-3 mb-1.5 text-[11px] font-extrabold tracking-wider text-amber-700 uppercase">{g.title}</p>
              {g.items.map((it) => {
                const Icon = it.icon;
                const active = isActive(it.href);
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-bold ${
                      active ? "bg-teal-900 text-amber-300" : "text-slate-700 hover:bg-amber-50"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" /> {it.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </aside>

        {/* Page content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-5xl mx-auto px-4 lg:px-8 pt-4 lg:pt-8 pb-36 lg:pb-16">{children}</div>
        </main>
      </div>

      {/* Mobile: floating voice button + bottom navigation */}
      <button
        type="button"
        onClick={() => setVoiceOpen(true)}
        className="lg:hidden fixed bottom-[78px] right-4 z-40 flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-teal-950 font-extrabold px-4 py-3 rounded-full shadow-lg shadow-teal-950/30 ring-4 ring-white active:scale-95 transition-transform tap-target"
      >
        <Mic className="w-5 h-5" />
        <span className="text-sm">{t("common.voiceButton")}</span>
      </button>
      <nav
        aria-label="মূল নেভিগেশন"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-teal-100 shadow-[0_-4px_16px_rgba(13,60,82,0.08)]"
      >
        <div className="grid grid-cols-5">
          {mobileNav.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-2 min-h-[58px] text-[11px] font-semibold ${
                  active ? "text-teal-900 bg-amber-50 border-t-[3px] border-amber-400" : "text-slate-500 hover:text-teal-700"
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <VoiceModal />
    </div>
  );
}
