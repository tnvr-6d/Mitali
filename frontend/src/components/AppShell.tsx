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
  ArrowLeft,
  LayoutDashboard,
  Wind,
  Sparkles,
  Newspaper,
} from "lucide-react";
import { useApp } from "@/lib/i18n";
import { VoiceModal } from "@/components/VoiceModal";
import farmerMock from "@/mock/farmer.json";
import { toBanglaDigits } from "@/lib/format";

const HIDE_CHROME_ROUTES = ["/app/login", "/app/onboarding"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, selectedPondId, setSelectedPondId, setVoiceOpen, useBanglaDigits } = useApp();
  const hideChrome = HIDE_CHROME_ROUTES.some((r) => pathname?.startsWith(r));

  const navItems = [
    { href: "/app", label: t("nav.home"), icon: Home },
    { href: "/app/feed", label: t("nav.feed"), icon: Utensils },
    { href: "/app/water", label: t("nav.water"), icon: Droplets },
    { href: "/app/disease", label: t("nav.disease"), icon: Stethoscope },
    { href: "/app/assistant", label: t("nav.assistant"), icon: MessageCircle },
  ];

  const activePond =
    farmerMock.ponds.find((p) => p.id === selectedPondId) ?? farmerMock.ponds[0];

  return (
    <div className="min-h-screen bg-teal-950 net-pattern lg:py-8 lg:px-6 flex items-center justify-center">
      <div className="w-full max-w-[1220px] flex items-center justify-center gap-8">
        {/* Left Callouts (Desktop >= 1024px) */}
        <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0 text-white">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-teal-200 hover:text-white mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> মূল পাতায় ফিরে যান (Landing Page)
          </Link>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-teal-200 text-xs font-bold">
              <Utensils className="w-4 h-4" /> স্মার্ট খাবার হিসাব
            </div>
            <p className="text-sm font-bold">নির্ভুল বায়োমাস ও FCR</p>
            <p className="text-xs text-teal-100/90 leading-relaxed">
              মাছের গড় ওজন, তাপমাত্রা, ক্ষুধা ও রাতের অক্সিজেন ঝুঁকি মিলিয়ে প্রতিটি গুণিতকসহ দৈনিক খাবারের হিসাব।
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold">
              <Mic className="w-4 h-4" /> বাংলা ভয়েস লগিং
            </div>
            <p className="text-sm font-bold">&ldquo;আজ ৩ বস্তা খাবার দিলাম&rdquo;</p>
            <p className="text-xs text-teal-100/90 leading-relaxed">
              কম অক্ষরজ্ঞানসম্পন্ন চাষির জন্য বড় বোতাম ও মুখে বলে হিসাব লেখার সুবিধা (সেভের আগে নিশ্চিতকরণ কার্ড)।
            </p>
          </div>
        </aside>

        {/* Center Phone Frame on lg+, Fullscreen on Mobile */}
        <div className="w-full lg:w-[396px] lg:h-[812px] lg:rounded-[48px] lg:border-[12px] lg:border-slate-900 lg:shadow-[0_25px_70px_rgba(0,0,0,0.55)] bg-[#FFF8EC] flex flex-col relative overflow-hidden min-h-screen lg:min-h-0">
          {/* Phone Notch (Desktop only) */}
          <div className="hidden lg:flex justify-center pt-2 pb-1 bg-teal-800 shrink-0">
            <div className="w-24 h-4 rounded-full bg-slate-950/90" />
          </div>

          {!hideChrome && (
            <header className="sticky top-0 z-30 bg-teal-800 net-pattern text-white px-3.5 py-2.5 shadow-sm shrink-0">
              <div className="flex items-center justify-between gap-2">
                <Link href="/app" className="flex items-center gap-2 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-amber-400 text-teal-950 flex items-center justify-center shrink-0">
                    <Fish className="w-5 h-5 text-teal-950" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-base leading-tight truncate">
                      {t("appName")}
                    </div>
                    <div className="text-[11px] text-teal-100 truncate">
                      {farmerMock.farmer.name} · {farmerMock.farmer.upazila}
                    </div>
                  </div>
                </Link>

                <div className="flex items-center gap-1.5 shrink-0">
                  <select
                    aria-label="পুকুর নির্বাচন"
                    value={activePond.id}
                    onChange={(e) => setSelectedPondId(e.target.value)}
                    className="bg-teal-700/90 text-white text-xs font-medium rounded-lg px-2 py-2 border border-teal-600 max-w-[125px] truncate"
                  >
                    {farmerMock.ponds.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>

                  <Link
                    href="/app/news"
                    aria-label="খবর"
                    className="w-10 h-10 rounded-xl bg-teal-700/70 hover:bg-teal-700 flex items-center justify-center"
                  >
                    <Newspaper className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/app/alerts"
                    aria-label={t("home.alertsLink")}
                    className="relative w-10 h-10 rounded-xl bg-teal-700/70 hover:bg-teal-700 flex items-center justify-center"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
                      {useBanglaDigits ? toBanglaDigits(2) : "2"}
                    </span>
                  </Link>

                  <Link
                    href="/app/settings"
                    aria-label={t("settings.title")}
                    className="w-10 h-10 rounded-xl bg-teal-700/70 hover:bg-teal-700 flex items-center justify-center"
                  >
                    <Settings className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </header>
          )}

          {/* Scrollable Content Area with generous bottom padding so FAB never overlaps cards */}
          <main
            className={`flex-1 overflow-y-auto ${
              hideChrome ? "" : "pb-36 px-3.5 pt-3.5"
            }`}
          >
            {children}
          </main>

          {!hideChrome && (
            <>
              {/* Floating Voice Action Button positioned safely inside the frame */}
              <button
                type="button"
                onClick={() => setVoiceOpen(true)}
                className="absolute bottom-[74px] right-4 z-40 flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-teal-950 font-extrabold px-4 py-3 rounded-full shadow-lg shadow-teal-950/30 ring-4 ring-white active:scale-95 transition-transform tap-target"
              >
                <Mic className="w-5 h-5" />
                <span className="text-sm">{t("common.voiceButton")}</span>
              </button>

              {/* Bottom Navigation */}
              <nav
                aria-label="মূল নেভিগেশন"
                className="sticky bottom-0 z-30 w-full bg-white border-t border-teal-100 shadow-[0_-4px_16px_rgba(15,118,110,0.08)] shrink-0"
              >
                <div className="grid grid-cols-5">
                  {navItems.map((item) => {
                    const active =
                      item.href === "/app"
                        ? pathname === "/app"
                        : pathname?.startsWith(item.href);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex flex-col items-center justify-center py-2 min-h-[58px] text-[11px] font-semibold transition-colors ${
                          active
                            ? "text-teal-900 bg-amber-50 border-t-[3px] border-amber-400"
                            : "text-slate-500 hover:text-teal-700"
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-0.5 ${active ? "stroke-[2.5]" : ""}`} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </>
          )}

          <VoiceModal />
        </div>

        {/* Right Callouts (Desktop >= 1024px) */}
        <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0 text-white">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-orange-300 text-xs font-bold">
              <Wind className="w-4 h-4" /> রাতের অক্সিজেন ঝুঁকি
            </div>
            <p className="text-sm font-bold">ব্যাখ্যাযোগ্য (Explainable) স্কোর</p>
            <p className="text-xs text-teal-100/90 leading-relaxed">
              দিনের মেঘ, রাতের তাপমাত্রা, বাতাস, পানির রঙ ও মাছের ঘনত্ব বিশ্লেষণ করে পুকুরের ঝুঁকি ও করণীয়।
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
              <Sparkles className="w-4 h-4" /> বিচারকদের জন্য B2B ভিউ
            </div>
            <p className="text-sm font-bold">ডিলার, MFI ও মৎস্য কর্মকর্তা</p>
            <p className="text-xs text-teal-100/90 leading-relaxed">
              সকল পুকুরের অক্সিজেন ম্যাপ, FCR ও ক্রেডিট স্কোর দেখতে B2B ড্যাশবোর্ড খুলুন।
            </p>
            <Link
              href="/dashboard"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
            >
              <LayoutDashboard className="w-4 h-4" /> B2B ড্যাশবোর্ড দেখুন
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
