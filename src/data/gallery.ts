type Photo = {
  id: string;
  alt: string;
  width: number;
  height: number;
  captured?: string;
  batch: string;
  // Heights in hundredths of grid width, for mobile and desktop.
  rows: [number, number];
  focus?: string;
};

const batch = "2026-12-22";
const photos: Photo[] = [
  {
    id: "wave", batch, captured: "2026-12-13T09:39:17+07:00",
    width: 1080, height: 1920, rows: [69, 41], focus: "50% 65%",
    alt: "Surfer balancing on a blue board against a misty green headland",
  },
  {
    id: "balance", batch, captured: "2026-12-11T16:58:57+07:00",
    width: 1600, height: 1600, rows: [50, 37],
    alt: "Friends striking tree poses together on a terrace overlooking the sea",
  },
  {
    id: "courtyard", batch, captured: "2026-11-14T15:30:46+07:00",
    width: 1080, height: 1920, rows: [69, 41], focus: "50% 63%",
    alt: "Friends laughing around a courtyard table with towels drying on the chairs",
  },
  {
    id: "cabin", batch, captured: "2026-09-27T12:10:47+07:00",
    width: 1920, height: 1440, rows: [38, 28],
    alt: "Five friends posing on the wooden porch outside their cabin",
  },
  {
    id: "beach", batch, captured: "2026-09-27T08:56:01+07:00",
    width: 1920, height: 1920, rows: [45, 24], focus: "50% 56%",
    alt: "Four surfers carrying a red and white board together on the beach",
  },
  {
    id: "trail", batch, captured: "2026-09-26T14:49:15+07:00",
    width: 1600, height: 900, rows: [33, 24], focus: "61% 50%",
    alt: "Hikers picking their way across sunlit boulders in the woods",
  },
  {
    id: "ride", batch, captured: "2026-09-06T07:39:14+07:00",
    width: 1080, height: 1920, rows: [80, 47], focus: "50% 65%",
    alt: "Smiling surfer riding a turquoise board close to the camera",
  },
  {
    id: "boulders", batch, captured: "2026-09-05T14:01:55+07:00",
    width: 1600, height: 1600, rows: [50, 33],
    alt: "Group resting on large rounded rocks beneath a cliff",
  },
  {
    id: "whitewater", batch, captured: "2026-09-05T08:09:06+07:00",
    width: 1156, height: 1920, rows: [78, 47],
    alt: "Surfer in a bucket hat riding whitewater toward shore",
  },
  {
    id: "fisheye", batch, captured: "2026-08-30T08:55:24+07:00",
    width: 1280, height: 1920, rows: [70, 47],
    alt: "Fisheye view of a surfer flashing a peace sign beside an orange board",
  },
  {
    id: "boards", batch, captured: "2026-07-12T10:05:14+07:00",
    width: 1619, height: 1920, rows: [58, 40],
    alt: "Two surfers with their boards under a clear blue sky",
  },
  {
    id: "sunset", batch, captured: "2026-07-11T17:48:36+07:00",
    width: 1920, height: 1080, rows: [33, 19], focus: "80% 50%",
    alt: "Friends in a blue boat as the sun sets over the hills",
  },
  {
    id: "fishing", batch, captured: "2026-07-11T15:14:45+07:00",
    width: 1080, height: 1920, rows: [87, 50],
    alt: "Group with fishing rods leaning out from under a boat canopy",
  },
  {
    id: "fire", batch, captured: "2026-05-16T21:56:07+07:00",
    width: 1596, height: 1920, rows: [44, 36], focus: "50% 26%",
    alt: "Friends gathered around a small fire on the sand at night",
  },
  {
    id: "catch", batch, captured: "2026-04-28T17:14:56+07:00",
    width: 1920, height: 1920, rows: [40, 29],
    alt: "Angler holding up a bright red fish beside her rod",
  },
];

// Stable sort preserves editorial array order for ties within an undated batch.
export const gallery = photos.sort((a, b) =>
  Date.parse(b.captured ?? b.batch) - Date.parse(a.captured ?? a.batch)
);
