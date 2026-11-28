export type LayoutId = "grid" | "diagonal" | "oval";
export type LayoutMode = LayoutId | "auto";

export const LAYOUT_LABELS: Record<LayoutMode, string> = {
  auto: "Auto",
  grid: "Grid",
  diagonal: "Diagonal",
  oval: "Oval",
};

/** Number of people shown before the "And many more" button in the oval layout. */
export const OVAL_VISIBLE = 8;

/** <=7 → diagonal, 8–12 → grid with center banner, >12 → oval grid. */
export function pickLayout(count: number): LayoutId {
  if (count <= 7) return "diagonal";
  if (count <= 12) return "grid";
  return "oval";
}

export function parseLayoutMode(value: string | undefined): LayoutMode {
  return value === "grid" || value === "diagonal" || value === "oval" ? value : "auto";
}

/**
 * Plan for the 3‑column grid so the banner always tiles perfectly (no holes):
 *  n % 3 === 1 → banner 2×1   (n=7 gives the classic 3×3 poster)
 *  n % 3 === 2 → banner 2×2
 *  n % 3 === 0 → banner 3×1 (full-width band)
 * `before` = how many people render before the banner (puts it mid-grid).
 */
export function gridPlan(n: number) {
  const rem = n % 3;
  const cols = rem === 0 ? 3 : 2;
  const rows = rem === 2 ? 2 : 1;
  const totalRows = (n + cols * rows) / 3;
  const startRow = Math.floor((totalRows - rows) / 2);
  return { cols, rows, before: Math.min(startRow * 3, n) };
}
