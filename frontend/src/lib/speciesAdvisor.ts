/**
 * New-farmer species advisor (deterministic). Profiles are rough, region-agnostic
 * averages for illustration — `reviewed: false`. Verify with DoF / Upazila fisheries office.
 */
export type Salinity = "fresh" | "brackish";
export type WaterSource = "tubewell" | "river_canal" | "rain";

export interface AdvisorInput {
  areaDecimal: number;
  budgetBdt: number;
  depthFt: number;
  months: number; // how long the farmer can wait for harvest
  salinity: Salinity;
  source: WaterSource;
  experience: "new" | "some";
}

export interface SpeciesProfile {
  key: string;
  name_bn: string;
  cycleMonths: number;
  minDepthFt: number;
  costPerDecimal: number; // ৳ for one cycle (fingerlings + feed + inputs), approx
  yieldKgPerDecimal: number;
  pricePerKg: number;
  salinity: Salinity[];
  risk: "low" | "medium" | "high";
  beginnerFriendly: boolean;
  note_bn: string;
}

export const SPECIES: SpeciesProfile[] = [
  { key: "tilapia", name_bn: "মনোসেক্স তেলাপিয়া", cycleMonths: 4, minDepthFt: 3, costPerDecimal: 3300, yieldKgPerDecimal: 28, pricePerKg: 180, salinity: ["fresh", "brackish"], risk: "low", beginnerFriendly: true, note_bn: "দ্রুত বাড়ে, রোগ কম, অল্প সময়ে টাকা ফেরত" },
  { key: "pangas", name_bn: "পাঙ্গাস", cycleMonths: 6, minDepthFt: 5, costPerDecimal: 6500, yieldKgPerDecimal: 60, pricePerKg: 150, salinity: ["fresh"], risk: "medium", beginnerFriendly: true, note_bn: "উৎপাদন বেশি, কিন্তু খাবারের খরচ ও অক্সিজেন ঝুঁকি বেশি" },
  { key: "carp", name_bn: "রুই-কাতলা-মৃগেল (মিশ্র চাষ)", cycleMonths: 10, minDepthFt: 5, costPerDecimal: 1500, yieldKgPerDecimal: 12, pricePerKg: 250, salinity: ["fresh"], risk: "low", beginnerFriendly: true, note_bn: "খরচ কম, ঝুঁকি কম, সময় বেশি লাগে" },
  { key: "koi", name_bn: "থাই কৈ", cycleMonths: 4, minDepthFt: 3, costPerDecimal: 3550, yieldKgPerDecimal: 25, pricePerKg: 250, salinity: ["fresh"], risk: "medium", beginnerFriendly: false, note_bn: "বাজারে চাহিদা ভালো, পানির মান ঠিক রাখতে হয়" },
  { key: "shing", name_bn: "শিং-মাগুর", cycleMonths: 6, minDepthFt: 3, costPerDecimal: 4200, yieldKgPerDecimal: 20, pricePerKg: 450, salinity: ["fresh"], risk: "medium", beginnerFriendly: false, note_bn: "দাম বেশি, অল্প পানিতেও হয়; পোনার মান জরুরি" },
  { key: "golda", name_bn: "গলদা চিংড়ি (কার্পের সাথে)", cycleMonths: 7, minDepthFt: 4, costPerDecimal: 1800, yieldKgPerDecimal: 4, pricePerKg: 700, salinity: ["fresh", "brackish"], risk: "high", beginnerFriendly: false, note_bn: "রপ্তানিযোগ্য, অভিজ্ঞতা দরকার" },
  { key: "bagda", name_bn: "বাগদা চিংড়ি (ঘের)", cycleMonths: 4, minDepthFt: 3, costPerDecimal: 600, yieldKgPerDecimal: 1.5, pricePerKg: 800, salinity: ["brackish"], risk: "high", beginnerFriendly: false, note_bn: "লবণাক্ত এলাকার জন্য, ভাইরাস রোগের ঝুঁকি" },
];

export interface Recommendation {
  s: SpeciesProfile;
  score: number;
  cost: number;
  revenue: number;
  profit: number;
  roi: number; // profit / cost
  fits: string[];
  issues: string[];
}

export function recommend(inp: AdvisorInput): Recommendation[] {
  return SPECIES.map((s) => {
    const cost = s.costPerDecimal * inp.areaDecimal;
    const revenue = s.yieldKgPerDecimal * s.pricePerKg * inp.areaDecimal;
    const profit = revenue - cost;
    const roi = profit / cost;
    const fits: string[] = [];
    const issues: string[] = [];
    let score = 50 + Math.min(30, roi * 40);

    if (!s.salinity.includes(inp.salinity)) {
      score -= 100;
      issues.push(inp.salinity === "brackish" ? "লবণাক্ত পানিতে হয় না" : "মিঠা পানির জন্য নয়");
    } else fits.push(inp.salinity === "brackish" ? "লবণাক্ত পানিতে চলে" : "মিঠা পানিতে চলে");

    if (cost > inp.budgetBdt) {
      score -= 25 + Math.min(25, ((cost - inp.budgetBdt) / inp.budgetBdt) * 25);
      issues.push(`বাজেটের চেয়ে ৳${Math.round(cost - inp.budgetBdt).toLocaleString("bn-BD")} বেশি লাগবে`);
    } else fits.push("বাজেটের মধ্যে");

    if (inp.depthFt < s.minDepthFt) {
      score -= 20;
      issues.push(`কমপক্ষে ${s.minDepthFt.toLocaleString("bn-BD")} ফুট গভীরতা দরকার`);
    } else fits.push("গভীরতা ঠিক আছে");

    if (s.cycleMonths > inp.months) {
      score -= 15;
      issues.push(`ফসল পেতে ${s.cycleMonths.toLocaleString("bn-BD")} মাস লাগে`);
    } else fits.push(`${s.cycleMonths.toLocaleString("bn-BD")} মাসে বিক্রি`);

    if (inp.experience === "new") {
      if (s.beginnerFriendly) {
        score += 8;
        fits.push("নতুনদের জন্য সহজ");
      } else {
        score -= 10;
        issues.push("অভিজ্ঞতা দরকার");
      }
    }
    if (inp.source === "rain" && s.key === "pangas") {
      score -= 8;
      issues.push("শুকনো মৌসুমে পানি কমলে ঝুঁকি");
    }
    if (s.risk === "high") score -= 5;

    return { s, score: Math.round(Math.max(0, Math.min(100, score))), cost, revenue, profit, roi, fits, issues };
  }).sort((a, b) => b.score - a.score);
}
