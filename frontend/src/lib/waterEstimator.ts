/**
 * Mitali Water Estimator — fills a WaterInput WITHOUT the farmer typing anything.
 *
 * Sources (demo uses mock values; real sources come in Phase 2–3):
 *  - Weather forecast (Open-Meteo): air temperature, cloud, wind → water temperature, oxygen pressure
 *  - Satellite (Sentinel-2, 10 m, ~5-day revisit): chlorophyll / turbidity index → plankton, color, transparency
 *  - Farm logs: biomass, yesterday's feed, feed protein → ammonia load, oxygen demand
 *  - Past water tests: pH, alkalinity, hardness, nitrite carried forward (aging → lower confidence)
 *
 * Satellites cannot measure DO, pH or ammonia directly; those are model ESTIMATES with ranges.
 * All coefficients are simplified and `reviewed: false`.
 */
import type { WaterInput, WaterColor } from "./waterAdvisor";

export type Confidence = "high" | "medium" | "low";
export type Source = "satellite" | "weather" | "farm_log" | "past_test" | "model";

export interface Estimate {
  key: keyof WaterInput;
  label: string;
  value: number;
  low: number;
  high: number;
  unit: string;
  confidence: Confidence;
  sources: Source[];
  how: string; // plain-Bangla explanation
}

export interface SatelliteReading {
  passDate: string; // e.g. "২৮ নভেম্বর"
  daysAgo: number;
  cloudFreePct: number;
  chlorophyllIndex: number; // 0–1 (NDCI-like, scaled)
  turbidityIndex: number; // 0–1
}

export interface PastTest {
  daysAgo: number;
  ph?: number;
  ammoniaMgL?: number;
  nitriteMgL?: number;
  alkalinityMgL?: number;
  hardnessMgL?: number;
}

export interface FarmLog {
  biomassKg: number;
  feedKgYesterday: number;
  feedProteinPct: number; // e.g. 28
}

export interface EstimatorInput {
  weather: { dayMaxC: number; nightMinC: number; cloudPct: number; windMs: number };
  pond: { areaDecimal: number; depthFt: number };
  satellite: SatelliteReading;
  past: PastTest;
  farm: FarmLog;
}

const r1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const agedConfidence = (daysAgo: number): Confidence => (daysAgo <= 3 ? "medium" : "low");

export function pondVolumeM3(areaDecimal: number, depthFt: number) {
  return areaDecimal * 40.47 * depthFt * 0.3048;
}

export function satelliteColor(s: SatelliteReading): WaterColor {
  if (s.turbidityIndex > 0.6) return "muddy";
  if (s.chlorophyllIndex > 0.65) return "dark_green";
  if (s.chlorophyllIndex > 0.35) return "light_green";
  if (s.chlorophyllIndex < 0.15) return "clear";
  return "brown";
}

export function estimateWater(inp: EstimatorInput): { input: WaterInput; estimates: Estimate[]; measureFirst: string[] } {
  const { weather: wx, pond, satellite: sat, past, farm } = inp;
  const est: Estimate[] = [];

  // 1) Water temperature ≈ weighted air temperature (ponds lag and smooth air temperature)
  const temp = r1(0.55 * wx.dayMaxC + 0.45 * wx.nightMinC + 0.5);
  est.push({
    key: "tempC", label: "পানির তাপমাত্রা", value: temp, low: r1(temp - 1.5), high: r1(temp + 1.5), unit: "°সে",
    confidence: "medium", sources: ["weather", "model"],
    how: `দিনের সর্বোচ্চ ${wx.dayMaxC}° ও রাতের ${wx.nightMinC}° বাতাসের তাপমাত্রা থেকে পুকুরের পানির তাপমাত্রা অনুমান`,
  });

  // 2) Transparency (Secchi) from satellite chlorophyll + turbidity
  const secchi = Math.round(clamp(55 - 50 * sat.chlorophyllIndex - 25 * sat.turbidityIndex, 8, 70));
  const satConf: Confidence = sat.daysAgo <= 5 && sat.cloudFreePct >= 70 ? "medium" : "low";
  est.push({
    key: "secchiCm", label: "স্বচ্ছতা", value: secchi, low: secchi - 5, high: secchi + 5, unit: "সেমি",
    confidence: satConf, sources: ["satellite"],
    how: `স্যাটেলাইট ছবিতে (${sat.passDate}) শ্যাওলার সূচক ${sat.chlorophyllIndex} — পানি ${secchi < 25 ? "ঘন সবুজ" : "স্বাভাবিক"}`,
  });

  // 3) Dawn DO — simple oxygen budget model
  const density = farm.biomassKg / pond.areaDecimal; // kg per decimal
  let dawnDo = 7.5;
  dawnDo -= 0.025 * density; // fish respiration
  dawnDo -= 0.1 * Math.max(0, temp - 26); // warm water holds less, respiration faster
  dawnDo -= wx.cloudPct > 70 ? 1.2 : wx.cloudPct > 50 ? 0.6 : 0; // less photosynthesis by day
  dawnDo -= sat.chlorophyllIndex > 0.65 ? 0.9 : 0; // dense bloom consumes O2 at night
  dawnDo -= wx.windMs < 2 ? 0.4 : 0; // calm night, little re-aeration
  dawnDo = r1(clamp(dawnDo, 0.5, 9));
  est.push({
    key: "doMgL", label: "ভোরের অক্সিজেন (DO)", value: dawnDo, low: r1(dawnDo - 0.8), high: r1(dawnDo + 0.8), unit: "mg/L",
    confidence: "low", sources: ["weather", "satellite", "farm_log", "model"],
    how: `মাছের ঘনত্ব ${Math.round(density)} কেজি/শতক, মেঘ ${wx.cloudPct}%, শ্যাওলা বেশি ও বাতাস কম — রাতে অক্সিজেন খরচের হিসাব`,
  });

  // 4) Ammonia — feed nitrogen load blended with last measured value
  const vol = pondVolumeM3(pond.areaDecimal, pond.depthFt);
  const tanKgPerDay = farm.feedKgYesterday * (farm.feedProteinPct / 100) * 0.092; // common aquaculture rule of thumb
  const addMgL = (tanKgPerDay * 1e6) / (vol * 1000); // kg → mg, m3 → L
  const ammonia = r1(past.ammoniaMgL !== undefined ? 0.5 * past.ammoniaMgL + 0.6 * addMgL : addMgL);
  est.push({
    key: "ammoniaMgL", label: "অ্যামোনিয়া", value: ammonia, low: r1(Math.max(0, ammonia - 0.3)), high: r1(ammonia + 0.3), unit: "mg/L",
    confidence: "low", sources: ["farm_log", "past_test", "model"],
    how: `গতকাল ${farm.feedKgYesterday} কেজি খাবার (${farm.feedProteinPct}% প্রোটিন) থেকে দৈনিক ~${r1(addMgL)} mg/L যোগ; ${past.daysAgo} দিন আগের পরীক্ষা ${past.ammoniaMgL ?? "নেই"}`,
  });

  // 5) pH — last test, nudged by bloom (dawn pH drops with dense bloom)
  if (past.ph !== undefined) {
    const ph = r1(past.ph + (sat.chlorophyllIndex > 0.65 ? -0.1 : 0));
    est.push({
      key: "ph", label: "পিএইচ (ভোরে)", value: ph, low: r1(ph - 0.4), high: r1(ph + 0.4), unit: "",
      confidence: agedConfidence(past.daysAgo), sources: ["past_test", "satellite"],
      how: `${past.daysAgo} দিন আগের পরীক্ষা ${past.ph}; ঘন শ্যাওলায় ভোরে pH একটু কমে`,
    });
  }

  // 6) Slow-changing values carried forward from the last test
  const carry: [keyof WaterInput, string, number | undefined, string][] = [
    ["alkalinityMgL", "ক্ষারত্ব", past.alkalinityMgL, "mg/L"],
    ["hardnessMgL", "খরতা", past.hardnessMgL, "mg/L"],
    ["nitriteMgL", "নাইট্রাইট", past.nitriteMgL, "mg/L"],
  ];
  for (const [key, label, v, unit] of carry) {
    if (v === undefined) continue;
    est.push({
      key, label, value: v, low: v, high: v, unit,
      confidence: agedConfidence(past.daysAgo), sources: ["past_test"],
      how: `${past.daysAgo} দিন আগের পরীক্ষা থেকে (ধীরে বদলায়)`,
    });
  }

  const input: WaterInput = { color: satelliteColor(sat) };
  for (const e of est) (input as Record<string, unknown>)[e.key] = e.value;

  // Which 1–2 measurements would most improve the plan? Low confidence + near a threshold.
  const measureFirst: string[] = [];
  if (dawnDo < 5.5) measureFirst.push("ভোরে অক্সিজেন (DO) — কিট বা মিটারে");
  if (ammonia > 0.3) measureFirst.push("অ্যামোনিয়া — টেস্ট স্ট্রিপে ছবি তুলুন");
  if (measureFirst.length === 0) measureFirst.push("সপ্তাহে একবার pH ও অ্যামোনিয়া");

  return { input, estimates: est, measureFirst: measureFirst.slice(0, 2) };
}
