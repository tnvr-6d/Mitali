"use client";

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceArea,
  Legend,
} from "recharts";

interface GrowthPoint {
  day: string;
  actual: number | null;
  projected: number;
}

export function GrowthChart({ data }: { data: GrowthPoint[] }) {
  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#475569" }} />
          <YAxis tick={{ fontSize: 11, fill: "#475569" }} unit="g" />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="projected"
            name="অনুমানিত বৃদ্ধি"
            stroke="#94a3b8"
            strokeDasharray="5 5"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="actual"
            name="বাস্তব নমুনা"
            stroke="#0d3c52"
            strokeWidth={3}
            dot={{ r: 4, fill: "#0d3c52" }}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

interface FcrPoint {
  week: string;
  fcr: number;
  targetMin: number;
  targetMax: number;
}

export function FcrChart({ data }: { data: FcrPoint[] }) {
  const minTarget = data[0]?.targetMin ?? 1.5;
  const maxTarget = data[0]?.targetMax ?? 1.8;

  return (
    <div className="w-full h-52">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#475569" }} />
          <YAxis domain={[1.2, 2.1]} tick={{ fontSize: 11, fill: "#475569" }} />
          <Tooltip />
          <ReferenceArea
            y1={minTarget}
            y2={maxTarget}
            fill="#10b981"
            fillOpacity={0.14}
            label={{ value: "লক্ষ্যমাত্রা (১.৫–১.৮)", position: "insideTopRight", fontSize: 10, fill: "#114a63" }}
          />
          <Line
            type="monotone"
            dataKey="fcr"
            name="FCR"
            stroke="#0d3c52"
            strokeWidth={3}
            dot={{ r: 4, fill: "#0d3c52" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
