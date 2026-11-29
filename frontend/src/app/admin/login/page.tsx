"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Building2, KeyRound, ArrowLeft, Info } from "lucide-react";
import { ADMIN_ROLES, setAdminSession } from "@/lib/adminAuth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [roleKey, setRoleKey] = useState(ADMIN_ROLES[0].key);
  const [officeId, setOfficeId] = useState("");
  const [code, setCode] = useState("");
  const [jurisdiction, setJurisdiction] = useState("সকল নদী (জাতীয়)");
  const [err, setErr] = useState("");

  const login = (demo = false) => {
    const id = demo ? "UFO-HATHAZARI-01" : officeId.trim();
    const c = demo ? "123456" : code.trim();
    if (!id || c.length < 4) {
      setErr("অফিস আইডি ও কোড দিন");
      return;
    }
    const role = ADMIN_ROLES.find((r) => r.key === roleKey)!;
    setAdminSession({ officeId: id, role: role.label, roleKey: role.key, jurisdiction });
    router.push("/dashboard/rokkha");
  };

  return (
    <div className="min-h-screen bg-teal-950 net-pattern flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <Link href="/" className="inline-flex items-center gap-1 text-xs font-bold text-teal-200">
          <ArrowLeft className="w-4 h-4" /> মূল পাতা
        </Link>
        <div className="bg-white rounded-3xl p-6 space-y-5 shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-amber-400 text-teal-950 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold text-teal-950">প্রশাসন লগইন</h1>
              <p className="text-xs text-slate-500">মিতালি রক্ষা — কর্তৃপক্ষের জন্য আলাদা প্রবেশ</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-700 mb-1.5">আপনার দপ্তর</p>
            <div className="grid grid-cols-2 gap-2">
              {ADMIN_ROLES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRoleKey(r.key)}
                  className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold text-left ${
                    roleKey === r.key ? "border-teal-900 bg-teal-50 text-teal-950" : "border-slate-200 text-slate-600"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" /> অফিস আইডি
            </span>
            <input
              value={officeId}
              onChange={(e) => setOfficeId(e.target.value)}
              placeholder="যেমন UFO-HATHAZARI-01"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5" /> এককালীন কোড (OTP)
            </span>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              inputMode="numeric"
              placeholder="অফিসের মোবাইলে পাঠানো কোড"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">এখতিয়ার</span>
            <select
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            >
              <option>সকল নদী (জাতীয়)</option>
              <option>চট্টগ্রাম বিভাগ</option>
              <option>ঢাকা বিভাগ</option>
              <option>রাজশাহী–রংপুর বিভাগ</option>
              <option>সিলেট বিভাগ</option>
            </select>
          </label>

          {err && <p className="text-xs font-bold text-red-600">{err}</p>}

          <button
            type="button"
            onClick={() => login(false)}
            className="w-full py-3 rounded-2xl bg-teal-900 text-amber-300 text-sm font-extrabold"
          >
            লগইন
          </button>
          <button
            type="button"
            onClick={() => login(true)}
            className="w-full py-3 rounded-2xl bg-amber-400 text-teal-950 text-sm font-extrabold"
          >
            ডেমো লগইন (বিচারকদের জন্য)
          </button>
          <p className="text-[10px] text-slate-500 flex gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0" />
            এটি ডেমো। আসল সংস্করণে শুধু যাচাইকৃত সরকারি অফিস অ্যাকাউন্ট, OTP ও ভূমিকা-ভিত্তিক অনুমতি থাকবে। নাগরিকের পরিচয় গোপন থাকে।
          </p>
        </div>
      </div>
    </div>
  );
}
