import type { packages } from "../data/packages";

// Keep the catalog's icon keys out of the rendered text. Paths share a 24px viewBox.
type Icon = (typeof packages)[number]["features"][number]["icon"];
export const packageIcons = {
  "🚐": ["van", "M2 17V6h13l6 6v5h-2m-4 0H9m-4 0H2m10-11v6h9M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0m10 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0"],
  "🏄‍♂️": ["wave", "M2 17C9 17 7 5 16 5q5 0 6 5-7-4-8 2t8 5M2 20q5 2 10-1 5 3 10 1"],
  "🛏️": ["bed", "M3 5v14m18 0v-7a3 3 0 0 0-3-3h-6v6M3 15h18M6 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0"],
  "📸": ["camera", "M2 7h5l2-3h6l2 3h5v13H2zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0"],
  "🍽️": ["meal", "M4 3v6q0 3 3 3t3-3V3M7 3v18m12 0V3q-5 3-5 11h5"],
  "🎁": ["gift", "M3 8h18v4H3zM5 12v9h14v-9M12 21V8c0-7-9-7-6-2q1 2 6 2c0-7 9-7 6-2q-1 2-6 2"],
  "🎣": ["fish", "M2 12Q10 1 18 12 10 23 2 12Zm16 0 4-5v10zM7 8q3 4 0 8"],
  "🚁": ["drone", "M3 4h6m6 0h6M6 4v4m12-4v4M2 8h20M8 8l2 4h4l2-4m-4 4v3m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0"],
  "🏨": ["stay", "M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7"],
  "🧭": ["compass", "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 16l2-6 6-2-2 6z"],
  "🧘": ["yoga", "M10 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 14l6-5h6l6 5m-9-5v7m-1 4-7-3q0-4 8-1 8-3 8 1l-7 3"],
  "✨": ["spark", "m10 4 2 7 6 2-6 2-2 7-2-7-6-2 6-2zM19 2v6m-3-3h6"],
  "📅": ["calendar", "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 5h2m3 0h2"],
  "💬": ["chat", "M4 4h16v13H9l-5 4zM8 9h8m-8 4h5"],
  "🌊": ["board", "M3 21C1 13 12 2 21 3c1 9-10 20-18 18ZM3 21 17 7"],
  "👨‍🏫": ["coach", "M6 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M3 21q0-7 7-7t7 7m-1-10 2 2 4-5"],
  "🚿": ["shower", "M3 21V6q2-5 7 0l1 1m-3 4 7-7 3 7zM11 15v1m4-1v1m4-1v1m-6 3v1m4-1v1"],
  "🏖️": ["beach", "M2 9q6-13 19-3L2 9ZM11 8l2 12M3 21q9-4 18 0"],
  "🏕️": ["tent", "m10 3 11 17H3L14 3M8 20l4-7 4 7"],
} satisfies Record<Icon, [string, string]>;
