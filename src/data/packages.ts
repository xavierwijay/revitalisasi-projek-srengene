type TripDetails = {
  id: number;
  name: string;
  duration: string;
  features: readonly { icon: string; text: string }[];
};

export type TripPackage = TripDetails & (
  | { status: "fixed"; price: number }
  | { status: "custom"; description: string; inquiry: string; price?: never }
  | { status: "unavailable"; price: number }
);

// Display order is intentional. Prices are whole IDR per passenger.
export const packages = [
  {
    id: 5,
    name: "surfin pacitan 2D1N",
    status: "fixed",
    duration: "2D1N",
    price: 950_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Pacitan" },
      { icon: "🏄‍♂️", text: "Surfing lesson (1 jam)" },
      { icon: "🛏️", text: "Bungalow AC" },
      { icon: "📸", text: "Dokumentasi foto + video by phone" },
      { icon: "🍽️", text: "Makan berat selama trip" },
      { icon: "🎁", text: "Souvenir dari Srengenge" },
    ],
  },
  {
    id: 8,
    name: "mengarungi laut lepas 3D2N",
    status: "fixed",
    duration: "3D2N",
    price: 2_700_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Pacitan" },
      { icon: "🎣", text: "Mancing di laut 1 kali dan surfing 2 kali" },
      { icon: "🚁", text: "Drone footage" },
      { icon: "🏨", text: "Bungalow AC + hot shower" },
      { icon: "🍽️", text: "Makan berat & snacks selama trip" },
      { icon: "🎁", text: "Souvenir + merchandise by Srengenge" },
    ],
  },
  {
    id: 9,
    name: "Mystery Trip 3D2N",
    status: "fixed",
    duration: "3D2N",
    price: 2_700_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Pacitan" },
      { icon: "🧭", text: "2 mystery side quests across the trip dan surfing 2 kali" },
      { icon: "🚁", text: "Drone footage" },
      { icon: "🏨", text: "Bungalow AC + hot shower" },
      { icon: "🍽️", text: "Makan berat & snacks selama trip" },
      { icon: "🎁", text: "Souvenir + merchandise by Srengenge" },
    ],
  },
  {
    id: 10,
    name: "Yoga and Surf 3D2N",
    status: "fixed",
    duration: "3D2N",
    price: 2_600_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Pacitan" },
      { icon: "🧘", text: "Yoga sesh 2 kali dan surfing 2 kali" },
      { icon: "🚁", text: "Drone footage" },
      { icon: "🏨", text: "Bungalow AC + hot shower" },
      { icon: "🍽️", text: "Makan berat & snacks selama trip" },
      { icon: "🎁", text: "Souvenir + merchandise by Srengenge" },
    ],
  },
  {
    id: 4,
    name: "INTENSIVE TRIP",
    status: "custom",
    duration: "Flexible",
    description: "Tailored specifically for you and your group needs.",
    inquiry: "Hi! I'm interested in the INTENSIVE SURFING TRIP custom package.",
    features: [
      { icon: "✨", text: "Fully customized trip" },
      { icon: "📅", text: "Flexible duration" },
      { icon: "🏄‍♂️", text: "Intensive coaching" },
      { icon: "🏨", text: "Premium accommodation" },
      { icon: "💬", text: "Price negotiable" },
    ],
  },
  {
    id: 2,
    name: "surfin pacitan 3D2N",
    status: "unavailable",
    duration: "3D2N",
    price: 2_400_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Pacitan" },
      { icon: "🏄‍♂️", text: "Surf lessons 3x (1 jam/sesi)" },
      { icon: "🚁", text: "Drone footage" },
      { icon: "🏨", text: "Bungalow AC + hot shower" },
      { icon: "🍽️", text: "Makan berat & snacks selama trip" },
      { icon: "🎁", text: "Souvenir + merchandise by Srengenge" },
    ],
  },
  {
    id: 7,
    name: "mengarungi laut lepas 2D1N",
    status: "unavailable",
    duration: "2D1N",
    price: 1_800_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Pacitan" },
      { icon: "🎣", text: "Mancing di laut 1 kali dan surfing 1 kali" },
      { icon: "🛏️", text: "Basic room" },
      { icon: "📸", text: "Dokumentasi foto + video by phone" },
      { icon: "🍽️", text: "Makan berat selama trip" },
      { icon: "🎁", text: "Souvenir dari Srengenge" },
    ],
  },
  {
    id: 3,
    name: "Surf Only",
    status: "unavailable",
    duration: "Session",
    price: 250_000,
    features: [
      { icon: "🏄‍♂️", text: "1 Hour Lesson" },
      { icon: "🌊", text: "Surfboard rental" },
      { icon: "👨‍🏫", text: "Professional Instructor" },
      { icon: "📸", text: "Photo documentation" },
      { icon: "🚿", text: "Shower facilities" },
    ],
  },
  {
    id: 6,
    name: "One Day Surf",
    status: "unavailable",
    duration: "1 Day",
    price: 550_000,
    features: [
      { icon: "🚐", text: "Transport included" },
      { icon: "🏄‍♂️", text: "Basic surfing lessons" },
      { icon: "🏖️", text: "Beach exploring" },
      { icon: "📸", text: "Photo documentation" },
      { icon: "✨", text: "Fun & Friendly Guide" },
    ],
  },
  {
    id: 1,
    name: "Wediombo Surf & Camp",
    status: "unavailable",
    duration: "2D1N",
    price: 750_000,
    features: [
      { icon: "🚐", text: "Transportasi PP Solo–Wediombo" },
      { icon: "🏄‍♂️", text: "Surfing lesson (1 jam)" },
      { icon: "🏕️", text: "Experience berkemah di pinggir pantai" },
      { icon: "📸", text: "Dokumentasi foto + video by phone" },
      { icon: "🍽️", text: "Makan berat selama trip" },
      { icon: "🎁", text: "Souvenir dari Srengenge" },
    ],
  },
] as const satisfies readonly TripPackage[];
