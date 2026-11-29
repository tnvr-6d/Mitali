/**
 * Mitali Water Advisor — deterministic rules engine (no LLM).
 *
 * Combines a full water test + tonight's weather + pond info into an ordered action plan.
 * ALL thresholds and per-decimal rates below are common pond-aquaculture guidance and are
 * marked `reviewed: false`. The team must verify them against Department of Fisheries (DoF)
 * guidelines before any real use. Medicines/antibiotics are intentionally NOT recommended here.
 */

export const ADVISOR_REVIEWED = false;

export type WaterColor = "light_green" | "dark_green" | "brown" | "clear" | "muddy" | "black";
export type Status = "good" | "warn" | "danger" | "unknown";

export interface WaterInput {
  tempC?: number;
  doMgL?: number; // dissolved oxygen
  ph?: number;
  ammoniaMgL?: number; // total ammonia
  nitriteMgL?: number;
  alkalinityMgL?: number;
  hardnessMgL?: number;
  secchiCm?: number; // transparency (Secchi disk / hand test)
  bodMgL?: number; // lab only, optional
  codMgL?: number; // lab only, optional
  color?: WaterColor;
  badSmellOrBlackMud?: boolean; // H2S sign
  fishGasping?: boolean;
}

export interface WeatherInput {
  cloudPct: number; // daytime cloud cover
  nightTempC: number;
  windMs: number;
  rainNext24hMm: number;
}

export interface PondInput {
  areaDecimal: number;
  depthFt: number;
  hasAerator: boolean;
}

export interface ParamResult {
  key: keyof WaterInput;
  label: string;
  value?: number;
  unit: string;
  ideal: string;
  status: Status;
}

export type When = "now" | "tonight" | "next3days";

export interface ProductNeed {
  name: string; // generic product name (no brands)
  ratePerDecimal: string; // human-readable rate
  totalQty: string; // computed for this pond
  approxCostBdt?: number;
  whereToBuy: string;
  supplierHref?: string;
}

export interface Action {
  id: string;
  when: When;
  priority: number; // lower = more urgent
  title: string;
  why: string;
  steps: string[];
  product?: ProductNeed;
}

// ---- thresholds (reviewed: false) ----
const T = {
  temp: { good: [25, 32], warn: [20, 34] },
  do: { good: 5, warn: 3 },
  ph: { good: [7.0, 8.5], warn: [6.5, 9.0] },
  ammonia: { good: 0.5, warn: 1.0 },
  nitrite: { good: 0.3, warn: 0.5 },
  alkalinity: { good: [75, 200], warn: [50, 250] },
  hardness: { good: [75, 150], warn: [40, 250] },
  secchi: { good: [25, 40], warn: [15, 60] },
  bod: { good: 10, warn: 20 },
  cod: { good: 50, warn: 80 },
};

// ---- product rates per decimal (reviewed: false) + sample prices ----
const RATES = {
  limeG: 250, // agricultural lime / dolomite during culture
  zeoliteG: 225, // midpoint of 200–250 g
  ureaG: 125, // midpoint of 100–150 g
  tspG: 60, // midpoint of 50–75 g
  priceLimePerKg: 25,
  priceZeolitePerKg: 60,
  priceUreaPerKg: 27,
  priceTspPerKg: 27,
};

const range = (v: number, [lo, hi]: number[]) => v >= lo && v <= hi;

function rangeStatus(v: number | undefined, good: number[], warn: number[]): Status {
  if (v === undefined || Number.isNaN(v)) return "unknown";
  if (range(v, good)) return "good";
  if (range(v, warn)) return "warn";
  return "danger";
}
function maxStatus(v: number | undefined, good: number, warn: number): Status {
  if (v === undefined || Number.isNaN(v)) return "unknown";
  if (v <= good) return "good";
  if (v <= warn) return "warn";
  return "danger";
}
function minStatus(v: number | undefined, good: number, warn: number): Status {
  if (v === undefined || Number.isNaN(v)) return "unknown";
  if (v >= good) return "good";
  if (v >= warn) return "warn";
  return "danger";
}

export function evaluateParams(w: WaterInput): ParamResult[] {
  return [
    { key: "tempC", label: "পানির তাপমাত্রা", value: w.tempC, unit: "°সে", ideal: "২৫–৩২", status: rangeStatus(w.tempC, T.temp.good, T.temp.warn) },
    { key: "doMgL", label: "দ্রবীভূত অক্সিজেন (DO)", value: w.doMgL, unit: "mg/L", ideal: "৫+", status: minStatus(w.doMgL, T.do.good, T.do.warn) },
    { key: "ph", label: "পিএইচ (pH)", value: w.ph, unit: "", ideal: "৭.০–৮.৫", status: rangeStatus(w.ph, T.ph.good, T.ph.warn) },
    { key: "ammoniaMgL", label: "অ্যামোনিয়া", value: w.ammoniaMgL, unit: "mg/L", ideal: "< ০.৫", status: maxStatus(w.ammoniaMgL, T.ammonia.good, T.ammonia.warn) },
    { key: "nitriteMgL", label: "নাইট্রাইট", value: w.nitriteMgL, unit: "mg/L", ideal: "< ০.৩", status: maxStatus(w.nitriteMgL, T.nitrite.good, T.nitrite.warn) },
    { key: "alkalinityMgL", label: "ক্ষারত্ব (Alkalinity)", value: w.alkalinityMgL, unit: "mg/L", ideal: "৭৫–২০০", status: rangeStatus(w.alkalinityMgL, T.alkalinity.good, T.alkalinity.warn) },
    { key: "hardnessMgL", label: "খরতা (Hardness)", value: w.hardnessMgL, unit: "mg/L", ideal: "৭৫–১৫০", status: rangeStatus(w.hardnessMgL, T.hardness.good, T.hardness.warn) },
    { key: "secchiCm", label: "স্বচ্ছতা (সেকি ডিস্ক)", value: w.secchiCm, unit: "সেমি", ideal: "২৫–৪০", status: rangeStatus(w.secchiCm, T.secchi.good, T.secchi.warn) },
    { key: "bodMgL", label: "BOD (ল্যাব)", value: w.bodMgL, unit: "mg/L", ideal: "< ১০", status: maxStatus(w.bodMgL, T.bod.good, T.bod.warn) },
    { key: "codMgL", label: "COD (ল্যাব)", value: w.codMgL, unit: "mg/L", ideal: "< ৫০", status: maxStatus(w.codMgL, T.cod.good, T.cod.warn) },
  ];
}

function qty(gPerDecimal: number, area: number) {
  const kg = (gPerDecimal * area) / 1000;
  return { kg, label: `${kg.toFixed(kg < 10 ? 1 : 0)} কেজি` };
}

/** Oxygen-crash weather pressure 0–3 (simple, mirrors the oxygen predictor factors). */
export function weatherPressure(wx: WeatherInput) {
  let p = 0;
  const reasons: string[] = [];
  if (wx.cloudPct > 70) { p++; reasons.push(`দিনে মেঘলা (${wx.cloudPct}%) — শ্যাওলা কম অক্সিজেন বানাবে`); }
  if (wx.nightTempC > 28) { p++; reasons.push(`রাতে গরম (${wx.nightTempC}°সে) — পানিতে অক্সিজেন কম ধরে`); }
  if (wx.windMs < 2) { p++; reasons.push(`বাতাস কম (${wx.windMs} মি/সে) — প্রাকৃতিকভাবে অক্সিজেন মেশে কম`); }
  return { p, reasons };
}

export function buildPlan(w: WaterInput, wx: WeatherInput, pond: PondInput): Action[] {
  const A = pond.areaDecimal;
  const actions: Action[] = [];
  const wp = weatherPressure(wx);
  const shopHref = "/app/bazar";
  const medShop = "নিকটস্থ মৎস্য ওষুধ ও চুনের দোকান (বাজার → সাপ্লায়ার)";

  // 1) Oxygen
  const doLow = w.doMgL !== undefined && w.doMgL < T.do.warn;
  const doWarn = w.doMgL !== undefined && w.doMgL < T.do.good;
  if (doLow || w.fishGasping) {
    actions.push({
      id: "do-critical",
      when: "now",
      priority: 0,
      title: "অক্সিজেন খুব কম — এখনই ব্যবস্থা নিন",
      why: `DO ${w.doMgL ?? "?"} mg/L${w.fishGasping ? ", মাছ পানির উপরে খাবি খাচ্ছে" : ""}। দেরি হলে মাছ মারা যেতে পারে।`,
      steps: [
        pond.hasAerator ? "এখনই এয়ারেটর চালু করুন, সূর্য ওঠা পর্যন্ত চলবে" : "এয়ারেটর ভাড়া নিন; না পেলে পাম্প দিয়ে পানি ছিটিয়ে দিন বা নতুন পানি দিন",
        "আজ সব খাবার বন্ধ রাখুন",
        "অক্সিজেন বাড়ানোর পাউডার/ট্যাবলেট প্যাকেটের নির্দেশনা অনুযায়ী দিন",
      ],
      product: {
        name: "অক্সিজেন পাউডার / ট্যাবলেট",
        ratePerDecimal: "প্যাকেটের নির্দেশনা অনুযায়ী",
        totalQty: `${A} শতকের জন্য`,
        whereToBuy: medShop,
        supplierHref: shopHref,
      },
    });
  } else if (doWarn || wp.p >= 2) {
    actions.push({
      id: "do-tonight",
      when: "tonight",
      priority: 1,
      title: "আজ রাতে অক্সিজেন কমার ঝুঁকি",
      why: [w.doMgL !== undefined && doWarn ? `DO ${w.doMgL} mg/L (৫-এর নিচে)` : "", ...wp.reasons].filter(Boolean).join("; "),
      steps: [
        "সন্ধ্যার খাবার বন্ধ, দিনের খাবার ৩০% কমান",
        pond.hasAerator ? "রাত ১২টা থেকে ভোর ৬টা এয়ারেটর চালান" : "রাত ২টা–ভোর ৬টা পুকুর পাড়ে নজর রাখুন; এয়ারেটর ভাড়ার ব্যবস্থা রাখুন",
        "অক্সিজেন পাউডার হাতের কাছে রাখুন",
      ],
      product: pond.hasAerator
        ? undefined
        : { name: "প্যাডেল হুইল এয়ারেটর (ভাড়া)", ratePerDecimal: "প্রতি ৩০–৪০ শতকে ১টি (১ HP)", totalQty: "১টি, এক রাত", approxCostBdt: 300, whereToBuy: "অ্যাকুয়া যন্ত্রপাতি (বাজার → সাপ্লায়ার)", supplierHref: shopHref },
    });
  }

  // 2) Ammonia / H2S → zeolite
  const ammoniaHigh = w.ammoniaMgL !== undefined && w.ammoniaMgL > T.ammonia.good;
  if (ammoniaHigh || w.badSmellOrBlackMud) {
    const q = qty(RATES.zeoliteG, A);
    const highPhAmmonia = ammoniaHigh && w.ph !== undefined && w.ph > 8.5;
    actions.push({
      id: "ammonia",
      when: "now",
      priority: ammoniaHigh && w.ammoniaMgL! > T.ammonia.warn ? 0 : 2,
      title: w.badSmellOrBlackMud && !ammoniaHigh ? "তলায় ক্ষতিকর গ্যাস (পচা গন্ধ/কালো কাদা)" : "অ্যামোনিয়া বেশি",
      why: [
        ammoniaHigh ? `অ্যামোনিয়া ${w.ammoniaMgL} mg/L (আদর্শ < ০.৫)` : "",
        highPhAmmonia ? "pH বেশি থাকায় অ্যামোনিয়া আরও বিষাক্ত" : "",
        w.badSmellOrBlackMud ? "পচা ডিমের গন্ধ/কালো কাদা = হাইড্রোজেন সালফাইড" : "",
      ].filter(Boolean).join("; "),
      steps: [
        "খাবার ২–৩ দিন ৩০–৫০% কমান",
        "১৫–২০% পানি বদলান (নিচের পানি বের করে নতুন পানি)",
        `জিওলাইট ছিটিয়ে দিন — শতকে প্রায় ${RATES.zeoliteG} গ্রাম`,
        "হররা টেনে তলার গ্যাস বের করুন (রোদ থাকলে দুপুরে)",
      ],
      product: {
        name: "জিওলাইট (দানাদার)",
        ratePerDecimal: "শতকে ২০০–২৫০ গ্রাম",
        totalQty: q.label,
        approxCostBdt: Math.round(q.kg * RATES.priceZeolitePerKg),
        whereToBuy: medShop,
        supplierHref: shopHref,
      },
    });
  }

  // 3) Nitrite
  if (w.nitriteMgL !== undefined && w.nitriteMgL > T.nitrite.good) {
    actions.push({
      id: "nitrite",
      when: "next3days",
      priority: 3,
      title: "নাইট্রাইট বেশি",
      why: `নাইট্রাইট ${w.nitriteMgL} mg/L (আদর্শ < ০.৩) — মাছের রক্তে অক্সিজেন বহন কমায়`,
      steps: ["খাবার কমান ও ২০% পানি বদলান", "লবণ ব্যবহারের মাত্রা নিয়ে উপজেলা মৎস্য কর্মকর্তার পরামর্শ নিন"],
    });
  }

  // 4) pH / alkalinity → lime (deduplicated)
  const phLow = w.ph !== undefined && w.ph < T.ph.good[0];
  const alkLow = w.alkalinityMgL !== undefined && w.alkalinityMgL < T.alkalinity.good[0];
  const phHigh = w.ph !== undefined && w.ph > T.ph.good[1];
  if ((phLow || alkLow) && !phHigh) {
    const q = qty(RATES.limeG, A);
    actions.push({
      id: "lime",
      when: wx.rainNext24hMm > 10 ? "next3days" : "now",
      priority: 2,
      title: "চুন দিন (pH/ক্ষারত্ব কম)",
      why: [phLow ? `pH ${w.ph} (আদর্শ ৭.০–৮.৫)` : "", alkLow ? `ক্ষারত্ব ${w.alkalinityMgL} mg/L (আদর্শ ৭৫+)` : "", wx.rainNext24hMm > 10 ? "ভারী বৃষ্টির পূর্বাভাস, বৃষ্টির পরে দিন" : ""].filter(Boolean).join("; "),
      steps: [
        `শতকে প্রায় ${RATES.limeG} গ্রাম কৃষি চুন/ডলোমাইট বালতিতে গুলে নিন`,
        "সকালে রোদ উঠলে পুরো পুকুরে ছিটিয়ে দিন",
        "একই দিনে সার দেবেন না (চুনের ৫–৭ দিন পর সার)",
        "৭ দিন পর আবার pH মাপুন",
      ],
      product: {
        name: "কৃষি চুন / ডলোমাইট",
        ratePerDecimal: "শতকে ২৫০ গ্রাম (চাষকালীন)",
        totalQty: q.label,
        approxCostBdt: Math.round(q.kg * RATES.priceLimePerKg),
        whereToBuy: medShop,
        supplierHref: shopHref,
      },
    });
  }
  if (phHigh) {
    actions.push({
      id: "ph-high",
      when: "next3days",
      priority: 3,
      title: "pH বেশি — চুন ও সার বন্ধ রাখুন",
      why: `pH ${w.ph} (আদর্শ ৭.০–৮.৫); সাধারণত অতিরিক্ত শ্যাওলার কারণে বিকালে বাড়ে`,
      steps: ["চুন ও সার দেওয়া বন্ধ রাখুন", "২০–৩০% পানি বদলান", "ভোরে ও বিকালে দুবার pH মাপুন"],
    });
  }

  // 5) Plankton / transparency → fertilizer or stop
  const dense = (w.secchiCm !== undefined && w.secchiCm < T.secchi.good[0]) || w.color === "dark_green" || w.color === "black";
  const thin = (w.secchiCm !== undefined && w.secchiCm > T.secchi.good[1]) || w.color === "clear";
  if (dense) {
    actions.push({
      id: "plankton-dense",
      when: "next3days",
      priority: 2,
      title: "শ্যাওলা (প্ল্যাংকটন) বেশি",
      why: [w.secchiCm !== undefined ? `স্বচ্ছতা ${w.secchiCm} সেমি (আদর্শ ২৫–৪০)` : "", w.color === "dark_green" ? "পানি গাঢ় সবুজ" : ""].filter(Boolean).join("; ") + " — রাতে অক্সিজেন টেনে নেয়",
      steps: ["সব সার দেওয়া বন্ধ রাখুন", "খাবার ২০% কমান", "২০–২৫% পানি বদলান", "রাতে এয়ারেটর/নজরদারি রাখুন"],
    });
  } else if (thin && !doLow) {
    const u = qty(RATES.ureaG, A);
    const t = qty(RATES.tspG, A);
    actions.push({
      id: "fertilizer",
      when: wx.cloudPct > 70 ? "next3days" : "now",
      priority: 4,
      title: "প্রাকৃতিক খাবার কম — সার দিন",
      why: `${w.secchiCm !== undefined ? `স্বচ্ছতা ${w.secchiCm} সেমি (৪০-এর বেশি)` : "পানি খুব পরিষ্কার"} — মাছের প্রাকৃতিক খাবার (প্ল্যাংকটন) কম`,
      steps: [
        `শতকে ইউরিয়া প্রায় ${RATES.ureaG} গ্রাম + টিএসপি প্রায় ${RATES.tspG} গ্রাম`,
        "টিএসপি আগের রাতে পানিতে ভিজিয়ে রাখুন, সকালে ইউরিয়ার সাথে মিশিয়ে ছিটান",
        "শুধু রোদেলা দিনে দিন; মেঘলা দিনে নয়",
        "চুন দিলে ৫–৭ দিন পর সার দিন; সাপ্তাহিক একবার",
      ],
      product: {
        name: "ইউরিয়া + টিএসপি সার",
        ratePerDecimal: "শতকে ইউরিয়া ১০০–১৫০ গ্রাম + টিএসপি ৫০–৭৫ গ্রাম",
        totalQty: `ইউরিয়া ${u.label} + টিএসপি ${t.label}`,
        approxCostBdt: Math.round(u.kg * RATES.priceUreaPerKg + t.kg * RATES.priceTspPerKg),
        whereToBuy: "নিকটস্থ অনুমোদিত সার ডিলার",
      },
    });
  }

  // 6) Temperature → feeding
  if (w.tempC !== undefined && (w.tempC > T.temp.good[1] || w.tempC < T.temp.good[0])) {
    const hot = w.tempC > T.temp.good[1];
    actions.push({
      id: "temp",
      when: "next3days",
      priority: 3,
      title: hot ? "পানি বেশি গরম" : "পানি ঠান্ডা",
      why: `পানির তাপমাত্রা ${w.tempC}°সে (আদর্শ ২৫–৩২)`,
      steps: hot
        ? ["খাবার ৩০% কমান, সকাল ও বিকালে দিন — দুপুরে নয়", "পুকুরের গভীরতা কম হলে পানি বাড়ান"]
        : ["খাবার অর্ধেক করুন", "রোদ উঠলে দুপুরে খাবার দিন"],
    });
  }

  // 7) Organic load (lab)
  if ((w.bodMgL !== undefined && w.bodMgL > T.bod.good) || (w.codMgL !== undefined && w.codMgL > T.cod.good)) {
    actions.push({
      id: "organic",
      when: "next3days",
      priority: 3,
      title: "জৈব বর্জ্য বেশি (BOD/COD)",
      why: [w.bodMgL !== undefined ? `BOD ${w.bodMgL}` : "", w.codMgL !== undefined ? `COD ${w.codMgL}` : ""].filter(Boolean).join(", ") + " mg/L — অতিরিক্ত খাবার ও পচনশীল বর্জ্য",
      steps: ["খাবার কমান ও না খাওয়া খাবার জমতে দেবেন না", "২০% পানি বদলান", "পুকুরের তলার প্রোবায়োটিক (লেবেলের মাত্রায়) নিয়ে কর্মকর্তার পরামর্শ নিন"],
    });
  }

  if (actions.length === 0) {
    actions.push({
      id: "all-good",
      when: "next3days",
      priority: 9,
      title: "পানির মান ভালো আছে",
      why: "সব মাপা মান আদর্শ সীমায়",
      steps: ["নিয়মিত খাবার চালিয়ে যান", "সপ্তাহে একবার পানি পরীক্ষা করুন"],
    });
  }

  const WHEN_ORDER: Record<When, number> = { now: 0, tonight: 1, next3days: 2 };
  return actions.sort((a, b) => WHEN_ORDER[a.when] - WHEN_ORDER[b.when] || a.priority - b.priority);
}
