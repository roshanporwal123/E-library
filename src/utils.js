// Backend response shapes alag ho sakte hain, isliye tolerant helpers
export const toList = (d, ...keys) => {
  if (Array.isArray(d)) return d;
  for (const k of [...keys, "data", "items", "results"]) if (Array.isArray(d?.[k])) return d[k];
  return [];
};
export const nameOf = (v) => (typeof v === "object" && v ? v.name : v) || "—";
export const coverOf = (b) => b?.coverImage?.url || b?.coverImage || b?.cover?.url || b?.cover || b?.image || "";
export const copiesOf = (b) => b?.availableCopies ?? b?.available ?? b?.copies ?? 0;
export const isAvailable = (b) => (b?.status ? b.status.toLowerCase() === "available" : copiesOf(b) > 0);
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—");