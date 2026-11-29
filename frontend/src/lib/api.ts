import farmerMock from "@/mock/farmer.json";
import feedMock from "@/mock/feed.json";
import growthMock from "@/mock/growth.json";
import oxygenMock from "@/mock/oxygen.json";
import waterMock from "@/mock/water.json";
import diseaseMock from "@/mock/disease.json";
import assistantMock from "@/mock/assistant.json";
import roadmapMock from "@/mock/roadmap.json";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export interface ActiveBatch {
  id: string;
  species: string;
  species_bn: string;
  stocking_date: string;
  culture_days: number;
  stocked_count: number;
  alive_count: number;
  initial_avg_weight_g: number;
  current_avg_weight_g: number;
  biomass_kg: number;
  fcr: number;
  expected_survival: number;
}

export interface Pond {
  id: string;
  name: string;
  area_decimal: number;
  depth_ft: number;
  has_aerator: boolean;
  water_source: string;
  active_batch: ActiveBatch;
}

export interface FarmerProfile {
  farmer: {
    id: string;
    name: string;
    phone: string;
    district: string;
    upazila: string;
    lat: number;
    lon: number;
    language: string;
  };
  ponds: Pond[];
}

export type FeedData = typeof feedMock;
export type GrowthData = typeof growthMock;
export type OxygenData = typeof oxygenMock;
export type WaterData = typeof waterMock;
export type DiseaseData = typeof diseaseMock;
export type AssistantData = typeof assistantMock;
export type RoadmapData = typeof roadmapMock;

async function fetchOrMock<T>(path: string, mockData: T): Promise<T> {
  if (USE_MOCK) {
    return mockData;
  }
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getFarmerProfile: () => fetchOrMock<FarmerProfile>("/me", farmerMock),
  getFeedData: (batchId: string) =>
    fetchOrMock<FeedData>(`/batches/${batchId}/feed-plan`, feedMock),
  getGrowthData: (batchId: string) =>
    fetchOrMock<GrowthData>(`/batches/${batchId}/growth`, growthMock),
  getOxygenData: (pondId: string) =>
    fetchOrMock<OxygenData>(`/ponds/${pondId}/oxygen/latest`, oxygenMock),
  getWaterData: (pondId: string) =>
    fetchOrMock<WaterData>(`/ponds/${pondId}/water-tests`, waterMock),
  getDiseaseData: () => fetchOrMock<DiseaseData>("/disease/meta", diseaseMock),
  getAssistantData: () => fetchOrMock<AssistantData>("/assistant/meta", assistantMock),
  getRoadmapData: () => fetchOrMock<RoadmapData>("/roadmap", roadmapMock),
};
