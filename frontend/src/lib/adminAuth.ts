"use client";

/**
 * DEMO-ONLY authority session for the static mockup.
 * Stored in localStorage; there is no real authentication until the Phase 1 backend
 * (JWT + role-based access for authority accounts).
 */
export interface AdminSession {
  officeId: string;
  role: string;
  roleKey: string;
  jurisdiction: string;
}

const KEY = "mitali.admin.session";

export const ADMIN_ROLES = [
  { key: "fisheries", label: "উপজেলা মৎস্য কর্মকর্তা" },
  { key: "river_police", label: "নৌ পুলিশ" },
  { key: "doe", label: "পরিবেশ অধিদপ্তর" },
  { key: "dc", label: "জেলা প্রশাসন" },
  { key: "river_commission", label: "নদী রক্ষা কর্তৃপক্ষ" },
];

export function getAdminSession(): AdminSession | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AdminSession) : null;
  } catch {
    return null;
  }
}

export function setAdminSession(s: AdminSession) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: session lasts for this page only */
  }
}

export function clearAdminSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
