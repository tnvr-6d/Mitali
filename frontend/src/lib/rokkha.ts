export const STATUS_STYLE: Record<string, { cls: string; label: string }> = {
  new: { cls: "bg-amber-100 text-amber-800", label: "নতুন" },
  dispatched: { cls: "bg-sky-100 text-sky-800", label: "কর্তৃপক্ষের কাছে পাঠানো" },
  resolved: { cls: "bg-emerald-100 text-emerald-800", label: "ব্যবস্থা নেওয়া হয়েছে" },
};

export const SEVERITY_COLOR: Record<string, string> = { high: "#dc2626", medium: "#f2ae00", low: "#16a34a" };
