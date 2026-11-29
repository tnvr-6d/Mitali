import React from "react";
import Link from "next/link";
import { Fish } from "lucide-react";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FFF8EC]">
      <header className="sticky top-0 z-30 bg-teal-900 net-pattern text-white">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/shop" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-amber-400 text-teal-950 flex items-center justify-center">
              <Fish className="w-5 h-5" />
            </span>
            <span>
              <span className="block font-extrabold leading-tight font-display">মিতালি বাজার</span>
              <span className="block text-[10px] text-teal-100">চাষি ও জেলের কাছ থেকে সরাসরি</span>
            </span>
          </Link>
          <Link href="/" className="text-[11px] font-bold text-amber-300">
            মিতালি সম্পর্কে
          </Link>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-4 pb-40">{children}</main>
    </div>
  );
}
