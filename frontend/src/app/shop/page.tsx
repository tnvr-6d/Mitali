"use client";

import React, { useMemo, useState } from "react";
import { BadgeCheck, Gavel, MapPin, Minus, Plus, ShoppingCart, Truck, CheckCircle2, Clock, X } from "lucide-react";
import data from "@/mock/shop.json";

type Kind = "all" | "pond" | "river" | "sea";
const KIND_LABEL: Record<string, string> = { pond: "পুকুরের মাছ", river: "নদীর মাছ", sea: "সাগরের মাছ" };
const bn = (v: number) => v.toLocaleString("bn-BD");

export default function ShopPage() {
  const [kind, setKind] = useState<Kind>("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bids, setBids] = useState<Record<string, number>>({});
  const [bidInput, setBidInput] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState<Record<string, boolean>>({});
  const [checkout, setCheckout] = useState(false);
  const [area, setArea] = useState(data.areas[0].key);
  const [slot, setSlot] = useState(data.slots_bn[0]);
  const [done, setDone] = useState(false);

  const list = data.listings.filter((l) => kind === "all" || l.seller_type === kind);
  const items = useMemo(
    () => Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ l: data.listings.find((x) => x.id === id)!, q })),
    [cart]
  );
  const subtotal = items.reduce((s, it) => s + it.l.price_per_kg * it.q, 0);
  const sameArea = data.delivery.orders.filter((o) => o.area === area).length;
  const deliveryFee = sameArea >= 2 ? 30 : 60; // batched with neighbours → cheaper
  const areaName = data.areas.find((a) => a.key === area)?.name_bn;

  const add = (id: string, d: number) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + d) }));

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-amber-400 p-4 text-teal-950">
        <p className="text-lg font-extrabold font-display">মধ্যস্বত্বভোগী ছাড়া, টাটকা মাছ</p>
        <p className="text-xs mt-0.5">চাষি ও জেলে বেশি দাম পান, আপনি পান ট্রেসেবল মাছ। একই এলাকার অর্ডার একসাথে ডেলিভারি হয়, তাই চার্জ কম।</p>
      </div>

      <div className="flex gap-1.5 overflow-x-auto">
        {(["all", "pond", "river", "sea"] as Kind[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-bold border ${
              kind === k ? "bg-teal-900 text-amber-300 border-teal-900" : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            {k === "all" ? "সব মাছ" : KIND_LABEL[k]}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {list.map((l) => {
          const myBid = bids[l.id];
          const top = Math.max(l.top_bid ?? 0, myBid ?? 0);
          return (
            <div key={l.id} className="bg-white rounded-3xl border border-slate-200 p-4 flex flex-col gap-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-11 h-11 rounded-2xl bg-teal-50 flex items-center justify-center text-2xl">{l.img}</span>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">{l.species_bn}</p>
                    <p className="text-[11px] text-slate-500">{l.size_bn}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 text-[10px] font-bold">{KIND_LABEL[l.seller_type]}</span>
              </div>
              <p className="text-[11px] text-slate-600 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {l.seller_bn} · {l.place_bn}
              </p>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="inline-flex items-center gap-0.5 font-bold text-teal-800">
                  <BadgeCheck className="w-3.5 h-3.5" /> ট্রেস {bn(l.trace)}/১০০
                </span>
                <span className="text-slate-500">· {l.fresh_bn}</span>
              </div>

              {l.mode === "fixed" ? (
                <div className="flex items-center justify-between mt-auto pt-1">
                  <p className="text-lg font-extrabold text-teal-950">
                    ৳{bn(l.price_per_kg)}
                    <span className="text-[11px] font-semibold text-slate-500">/কেজি</span>
                  </p>
                  {cart[l.id] ? (
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label="কম" onClick={() => add(l.id, -1)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-extrabold w-10 text-center">{bn(cart[l.id])} কেজি</span>
                      <button type="button" aria-label="বেশি" onClick={() => add(l.id, 1)} className="w-8 h-8 rounded-lg bg-teal-900 text-amber-300 flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => add(l.id, 1)} className="px-4 py-2 rounded-xl bg-teal-900 text-amber-300 text-xs font-extrabold">
                      কিনুন
                    </button>
                  )}
                </div>
              ) : (
                <div className="mt-auto pt-1 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                      <Gavel className="w-3.5 h-3.5" /> নিলাম · {l.ends_bn}
                    </span>
                    <span className="text-slate-500">{bn((l.bids ?? 0) + (myBid ? 1 : 0))}টি বিড</span>
                  </div>
                  <p className="text-sm text-slate-700">
                    সর্বোচ্চ বিড: <b className="text-teal-950">৳{bn(top)}/কেজি</b>{" "}
                    <span className="text-[10px] text-slate-500">(সর্বনিম্ন ৳{bn(l.bid_floor ?? 0)})</span>
                  </p>
                  {placed[l.id] ? (
                    <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> আপনার বিড ৳{bn(myBid)}/কেজি — জিতলে জানানো হবে
                    </p>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder={`৳${(top + 10).toString()}+`}
                        value={bidInput[l.id] ?? ""}
                        onChange={(e) => setBidInput((b) => ({ ...b, [l.id]: e.target.value }))}
                        className="flex-1 min-w-0 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const v = Number(bidInput[l.id]);
                          if (!v || v <= top) return;
                          setBids((b) => ({ ...b, [l.id]: v }));
                          setPlaced((p) => ({ ...p, [l.id]: true }));
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-400 text-teal-950 text-xs font-extrabold"
                      >
                        দাম হাঁকুন
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-[10px] text-slate-400 text-center">{data.note_bn}</p>

      {/* Cart bar */}
      {items.length > 0 && !checkout && !done && (
        <div className="fixed bottom-0 inset-x-0 z-40 p-3">
          <button
            type="button"
            onClick={() => setCheckout(true)}
            className="max-w-5xl mx-auto w-full flex items-center justify-between rounded-2xl bg-teal-900 text-white px-5 py-4 shadow-2xl"
          >
            <span className="inline-flex items-center gap-2 text-sm font-bold">
              <ShoppingCart className="w-5 h-5 text-amber-300" /> {bn(items.length)}টি মাছ
            </span>
            <span className="text-sm font-extrabold text-amber-300">৳{bn(subtotal)} · অর্ডার করুন →</span>
          </button>
        </div>
      )}

      {/* Checkout sheet */}
      {(checkout || done) && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-3">
          <div className="bg-white rounded-3xl w-full max-w-md p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <p className="text-base font-extrabold text-teal-950">{done ? "অর্ডার নিশ্চিত" : "অর্ডার ও ডেলিভারি"}</p>
              <button
                type="button"
                aria-label="বন্ধ"
                onClick={() => {
                  setCheckout(false);
                  if (done) {
                    setDone(false);
                    setCart({});
                  }
                }}
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {!done ? (
              <>
                <div className="space-y-1.5">
                  {items.map(({ l, q }) => (
                    <div key={l.id} className="flex justify-between text-xs">
                      <span>
                        {l.species_bn} × {bn(q)} কেজি <span className="text-slate-400">({l.seller_bn})</span>
                      </span>
                      <b>৳{bn(l.price_per_kg * q)}</b>
                    </div>
                  ))}
                </div>
                <label className="block">
                  <span className="text-[11px] font-bold text-slate-700">আপনার এলাকা</span>
                  <select value={area} onChange={(e) => setArea(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
                    {data.areas.map((a) => (
                      <option key={a.key} value={a.key}>
                        {a.name_bn}
                      </option>
                    ))}
                  </select>
                </label>
                <div>
                  <span className="text-[11px] font-bold text-slate-700">ডেলিভারির সময়</span>
                  <div className="grid grid-cols-3 gap-1.5 mt-1">
                    {data.slots_bn.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`rounded-xl border px-1.5 py-2 text-[10px] font-bold ${slot === s ? "border-teal-900 bg-teal-50" : "border-slate-200"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-[11px] text-sky-900 flex gap-2">
                  <Truck className="w-4 h-4 shrink-0" />
                  <span>
                    {areaName}-তে এই স্লটে আরও {bn(sameArea)}টি অর্ডার আছে — একই রাইডার একসাথে নিয়ে যাবে, তাই ডেলিভারি চার্জ <b>৳{bn(deliveryFee)}</b>
                    {sameArea >= 2 ? " (একা পাঠালে ৳৬০)" : ""}।
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold border-t border-slate-100 pt-3">
                  <span>মোট</span>
                  <span>৳{bn(subtotal + deliveryFee)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDone(true)}
                  className="w-full py-3.5 rounded-2xl bg-amber-400 text-teal-950 text-sm font-extrabold"
                >
                  অর্ডার নিশ্চিত করুন (ক্যাশ অন ডেলিভারি)
                </button>
              </>
            ) : (
              <div className="text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold text-slate-900">অর্ডার নম্বর O-513 (ডেমো)</p>
                <p className="text-xs text-slate-600 flex items-center justify-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {slot} · {areaName}
                </p>
                <p className="text-[11px] text-slate-500">চাষি/জেলেকে অর্ডার পাঠানো হয়েছে। রাইডার নির্ধারণ হলে SMS যাবে।</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
