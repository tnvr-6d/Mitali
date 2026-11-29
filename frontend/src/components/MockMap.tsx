"use client";

import React, { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

export interface MapPoint {
  lat: number;
  lon: number;
  color: string;
  radius?: number;
  popupHtml?: string;
  label?: string;
}

export interface MapZone {
  lat: number;
  lon: number;
  radiusMeters: number;
  color: string;
  popupHtml?: string;
}

export interface MapLine {
  coords: [number, number][];
  color: string;
  weight?: number;
}

interface Props {
  center: [number, number];
  zoom: number;
  points?: MapPoint[];
  zones?: MapZone[];
  lines?: MapLine[];
  className?: string;
  /** "satellite" uses Esri World Imagery tiles instead of OpenStreetMap. */
  basemap?: "street" | "satellite";
}

/** Leaflet map that only loads in the browser (Leaflet needs `window`). */
export function MockMap({ center, zoom, points = [], zones = [], lines = [], className = "h-64", basemap = "street" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current || mapRef.current) return;

      map = L.map(ref.current, { center, zoom, scrollWheelZoom: false, attributionControl: true });
      if (basemap === "satellite") {
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
          attribution: "Imagery &copy; Esri",
          maxZoom: 19,
        }).addTo(map);
      } else {
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
          maxZoom: 18,
        }).addTo(map);
      }

      for (const ln of lines) {
        L.polyline(ln.coords, { color: ln.color, weight: ln.weight ?? 4, opacity: 0.8 }).addTo(map);
      }
      for (const z of zones) {
        const c = L.circle([z.lat, z.lon], {
          radius: z.radiusMeters,
          color: z.color,
          fillColor: z.color,
          fillOpacity: 0.25,
          weight: 2,
        }).addTo(map);
        if (z.popupHtml) c.bindPopup(z.popupHtml);
      }
      for (const p of points) {
        const m = L.circleMarker([p.lat, p.lon], {
          radius: p.radius ?? 9,
          fillColor: p.color,
          color: "#fff",
          weight: 2,
          fillOpacity: 0.95,
        }).addTo(map);
        if (p.popupHtml) m.bindPopup(p.popupHtml);
        if (p.label) m.bindTooltip(p.label, { direction: "top", offset: [0, -6] });
      }
      mapRef.current = map;
    })();

    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={ref} className={`isolate w-full rounded-2xl overflow-hidden border border-slate-200 ${className}`} />;
}
