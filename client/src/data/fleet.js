// src/data/fleet.js
// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for the "OUR FLEETS" menu + every /fleet/:slug page.
//
// ➜ New photo aayi? Image ko  client/public/fleet/  me daalo aur us car ke
//   `gallery` array me "/fleet/<file>.jpg" add kar do. Bas.
// ➜ Prices abhi "On Request" hain — real rate yahin `pk(...)` me daal do.
// ─────────────────────────────────────────────────────────────────────────────

// Generic stand-in photos (same ones the site already used) for cars
// jinki real photo abhi nahi aayi. Real photo aate hi `heroImage` hata do
// aur `gallery` bhar do.
const PLACEHOLDER = {
  sedan: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=600&fit=crop",
  suv: "https://images.unsplash.com/photo-1606664515524-ed8f3c0590e5?w=1200&h=600&fit=crop",
  coach: "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&h=600&fit=crop",
};

// Package builder (outstation, full-day city, half-day city)
const pk = (outstation = "On Request", full = "On Request", half = "On Request") => ({
  outstation: { price: outstation, duration: "12 HRS / 250 KMS" },
  city: {
    full: { price: full, duration: "8 HRS / 80 KMS" },
    half: { price: half, duration: "4 HRS / 40 KMS" },
  },
});

const f = (type, seats, doors, transmission, largeBags) => ({
  type, seats, doors, transmission, ac: "Yes", largeBags,
});

export const fleetCars = [
  // ───────────── Cars with real photos ─────────────
  {
    slug: "mercedes-benz-s-class",
    name: "Mercedes Benz S Class",
    type: "Luxury Cars",
    gallery: [
      "/fleet/mercedes-s-class-4.jpg",
      "/fleet/mercedes-s-class-5.jpg",
      "/fleet/mercedes-s-class-6.jpg",
      "/fleet/mercedes-s-class-1.jpg",
      "/fleet/mercedes-s-class-2.jpg",
      "/fleet/mercedes-s-class-3.jpg",
    ],
    heroPosition: "50% 50%",
    description:
      "The Mercedes Benz S Class (Maybach badged) is the flagship of luxury travel. Cream leather interiors, rear entertainment screens, a rear armrest console and a whisper-quiet ride make it perfect for weddings, VIP transfers and corporate travel.",
    features: f("Luxury Sedan", "4", "4", "Automatic", "2"),
    packages: pk(),
  },
  {
    slug: "range-rover-sport",
    name: "Range Rover Sport",
    type: "Luxury SUV",
    gallery: [
      "/fleet/range-rover-sport-1.jpg",
      "/fleet/range-rover-sport-2.jpg",
      "/fleet/range-rover-sport-3.jpg",
      "/fleet/range-rover-sport-4.jpg",
      "/fleet/range-rover-sport-5.jpg",
    ],
    heroPosition: "50% 50%",
    description:
      "The Range Rover Sport pairs commanding road presence with a tan leather and wood-trim cabin and a smooth automatic drive. A favourite for weddings, VIP pick-ups and premium sightseeing across Punjab and the hills.",
    features: f("Luxury SUV", "5", "4", "Automatic", "3"),
    packages: pk(),
  },
  {
    slug: "jaguar-xj",
    name: "Jaguar XJ",
    type: "Luxury Cars",
    gallery: [
      "/fleet/jaguar-xj-1.jpg",
      "/fleet/jaguar-xj-4.jpg",
      "/fleet/jaguar-xj-2.jpg",
      "/fleet/jaguar-xj-3.jpg",
    ],
    heroPosition: "50% 72%",
    description:
      "The Jaguar XJ is a graceful luxury saloon with quilted beige leather seats, wood veneer trim and a refined automatic drive. Ideal for weddings, airport transfers and executive travel.",
    features: f("Luxury Sedan", "4", "4", "Automatic", "2"),
    packages: pk(),
  },
  {
    slug: "jaguar-xf",
    name: "Jaguar XF",
    type: "Luxury Cars",
    gallery: ["/fleet/jaguar-xf-1.jpg"],
    heroPosition: "50% 55%",
    description:
      "The Jaguar XF is a sleek, sporty executive sedan with a comfortable beige interior and a smooth automatic drive. A stylish choice for weddings, business travel and city tours.",
    features: f("Luxury Sedan", "4", "4", "Automatic", "2"),
    packages: pk(),
  },
  {
    slug: "bmw-7-series",
    name: "BMW 7 Series",
    type: "Luxury Cars",
    gallery: ["/fleet/bmw-7-series-1.jpg", "/fleet/bmw-7-series-2.jpg"],
    heroPosition: "50% 55%",
    description:
      "The BMW 7 Series is a flagship luxury sedan with a spacious cream leather cabin, rear-seat entertainment screens, a rear armrest control panel and a smooth automatic drive. Comfort for long journeys and VIP travel.",
    features: f("Luxury Sedan", "4", "4", "Automatic", "2"),
    packages: pk(),
  },
  {
    slug: "land-rover-defender",
    name: "Land Rover Defender",
    type: "Luxury SUV",
    gallery: ["/fleet/land-rover-defender-1.jpg", "/fleet/land-rover-defender-2.jpg"],
    heroPosition: "50% 50%",
    description:
      "The Land Rover Defender is a rugged yet premium SUV with a bold stance, tan leather interior and go-anywhere capability. A showstopper for weddings, hill trips and VIP travel.",
    features: f("Luxury SUV", "5", "4", "Automatic", "4"),
    packages: pk(),
  },
  {
    slug: "mercedes-g-wagon",
    name: "Mercedes Benz G Wagon",
    type: "Luxury SUV",
    gallery: ["/fleet/mercedes-g-wagon-1.jpg"],
    heroPosition: "50% 60%",
    description:
      "The Mercedes Benz G Wagon is an iconic luxury SUV with a bold boxy stance, a signature vertical-slat grille and a plush cabin. A true head-turner for weddings, VIP travel and special occasions.",
    features: f("Luxury SUV", "5", "4", "Automatic", "3"),
    packages: pk(),
  },
  {
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    type: "Regular SUV",
    gallery: [
      "/fleet/toyota-innova-crysta-4.jpg",
      "/fleet/toyota-innova-crysta-1.jpg",
      "/fleet/toyota-innova-crysta-2.jpg",
      "/fleet/toyota-innova-crysta-3.jpg",
    ],
    heroPosition: "50% 62%",
    description:
      "The Toyota Innova Crysta is a spacious, reliable 7 seater MUV with comfortable beige leather seats, rear AC vents and generous luggage space. The most popular choice for family trips, Golden Temple tours and hill-station journeys.",
    features: f("SUV / MUV", "7", "4", "Manual", "4"),
    packages: pk(),
  },
  {
    slug: "toyota-fortuner",
    name: "Toyota Fortuner",
    type: "Regular SUV",
    gallery: ["/fleet/toyota-fortuner-3.jpg", "/fleet/toyota-fortuner-1.jpg", "/fleet/toyota-fortuner-2.jpg"],
    heroPosition: "50% 45%",
    description:
      "The Toyota Fortuner is a bold, powerful 7 seater SUV with a high seating position, a premium cabin and strong, comfortable highway performance. A great pick for family trips, weddings and long outstation journeys.",
    features: f("SUV", "7", "4", "Automatic", "4"),
    packages: pk(),
  },
  {
    slug: "cadillac-escalade",
    name: "Cadillac Escalade",
    type: "Luxury SUV",
    gallery: ["/fleet/cadillac-escalade-1.jpg"],
    heroPosition: "50% 53%",
    description:
      "The Cadillac Escalade is a full-size American luxury SUV with an imposing presence and a roomy cabin. A real statement ride for weddings, VIP arrivals and special occasions.",
    features: f("Luxury SUV", "7", "4", "Automatic", "4"),
    packages: pk(),
  },

  // ───────────── Pages ready, photo awaited (placeholder hero) ─────────────
  {
    slug: "honda-amaze",
    name: "Honda Amaze",
    type: "Sedan",
    gallery: ["/fleet/honda-amaze-1.jpg"],
    heroPosition: "50% 60%",
    description:
      "The Honda Amaze is a comfortable 4 seater compact sedan, ideal for city tours, airport transfers and short outstation trips. It offers a roomy cabin, good boot space and an air-conditioned ride at an economical price.",
    features: f("Sedan", "4", "4", "Manual", "2"),
    packages: pk(),
  },
  {
    slug: "honda-wrv",
    name: "Honda WRV",
    type: "Sedan",
    heroImage: PLACEHOLDER.sedan,
    gallery: [],
    description:
      "The Honda WRV is a stylish compact crossover with a high seating position, a comfortable cabin and good ground clearance. A great pick for small families, city tours and hill-road trips.",
    features: f("Compact SUV", "4", "4", "Manual", "2"),
    packages: pk(),
  },
  {
    slug: "toyota-innova-hycross",
    name: "Toyota Innova Hycross",
    type: "Regular SUV",
    gallery: ["/fleet/toyota-innova-hycross-1.jpg"],
    heroPosition: "50% 60%",
    description:
      "The Toyota Innova Hycross is the latest generation of the Innova: a modern, fuel-efficient 7 seater with plush seating, rear AC vents and generous legroom. Perfect for family holidays and comfortable long-distance travel.",
    features: f("SUV / MUV", "7", "4", "Automatic", "4"),
    packages: pk(),
  },
  {
    slug: "toyota-innova",
    name: "Toyota Innova",
    type: "Regular SUV",
    gallery: ["/fleet/toyota-innova-1.jpg"],
    heroPosition: "50% 60%",
    description:
      "The Toyota Innova is a tried-and-trusted 7 seater MUV known for its comfort, space and reliability. Ideal for family trips, pilgrimage tours and group travel at a pocket-friendly price.",
    features: f("SUV / MUV", "7", "4", "Manual", "3"),
    packages: pk(),
  },
  {
    slug: "sml-12std",
    name: "SML 12STD",
    type: "Coaches",
    heroImage: PLACEHOLDER.coach,
    gallery: [],
    description:
      "The SML 12 seater is a comfortable AC mini coach for small groups, family functions and pilgrimage tours, with push-back seats and room for luggage.",
    features: f("Mini Coach", "12", "2", "Manual", "6"),
    packages: pk(),
  },
  {
    slug: "tempo-traveller-12std",
    name: "Tempo Traveller 12STD",
    type: "Coaches",
    gallery: ["/fleet/tempo-traveller-1.jpg"],
    heroPosition: "50% 60%",
    description:
      "The Tempo Traveller 12 seater is the go-to vehicle for group trips, family reunions and corporate outings, with push-back seats, AC and plenty of luggage space.",
    features: f("Tempo Traveller", "12", "2", "Manual", "8"),
    packages: pk(),
  },
  {
    slug: "tempo-traveller-16std",
    name: "Tempo Traveller 16STD",
    type: "Coaches",
    gallery: ["/fleet/tempo-traveller-1.jpg"],
    heroPosition: "50% 60%",
    description:
      "The Tempo Traveller 16 seater is built for bigger groups, with comfortable push-back seats, AC and extra luggage room. Great for wedding parties, tours and pilgrimages.",
    features: f("Tempo Traveller", "16", "2", "Manual", "10"),
    packages: pk(),
  },
  {
    slug: "sml-20std",
    name: "SML 20STD",
    type: "Coaches",
    heroImage: PLACEHOLDER.coach,
    gallery: [],
    description:
      "The SML 20 seater is a spacious AC coach for larger groups, wedding functions and long tours, offering comfortable seating and ample luggage capacity.",
    features: f("Coach", "20", "2", "Manual", "12"),
    packages: pk(),
  },
  {
    slug: "coach-40std",
    name: "Coach 40STD",
    type: "Coaches",
    heroImage: PLACEHOLDER.coach,
    gallery: [],
    description:
      "The 40 seater Coach is the best option for large groups, school and corporate trips, baraat parties and pilgrimage tours, with comfortable seating, AC and a big luggage bay.",
    features: f("Coach", "40", "2", "Manual", "20"),
    packages: pk(),
  },
];

// slug -> car data (heroImage defaults to the first gallery photo)
export const fleetBySlug = Object.fromEntries(
  fleetCars.map((c) => [c.slug, { ...c, heroImage: c.heroImage || c.gallery[0] }])
);

// ─── "OUR FLEETS" dropdown (used by every page's navbar) ───
const L = (name, slug) => ({ name, link: `/fleet/${slug}` });
const C = (name, path) => ({ name, link: path }); // older hand-made pages
const N = (name) => ({ name }); // sirf menu option, page abhi nahi hai

export const fleetNav = {
  "SEDAN": {
    items: [C("Toyota Etios", "/car/toyota-etios"), L("Honda Amaze", "honda-amaze"), L("Honda WRV", "honda-wrv"), N("Hyundai Aura"), N("Maruti Suzuki Swift Dzire"), N("Maruti Suzuki Swift Dzire VXI")],
  },
  "REGULAR SUV": {
    items: [
      N("Maruti Suzuki Ertiga"),
      L("Toyota Innova Hycross", "toyota-innova-hycross"),
      L("Toyota Innova Crysta", "toyota-innova-crysta"),
      L("Toyota Innova", "toyota-innova"),
      L("Toyota Fortuner", "toyota-fortuner"),
      N("Kia Carens"),
      N("Kia Carens Clavis"),
      
    ],
  },
  "COACHES": {
    items: [
      C("Toyota Hiace", "/car/toyota-hiace"),
      L("SML 12STD", "sml-12std"),
      L("Tempo Traveller 12STD", "tempo-traveller-12std"),
      L("Tempo Traveller 16STD", "tempo-traveller-16std"),
      L("SML 20STD", "sml-20std"),
      L("Coach 40STD", "coach-40std"),
    ],
  },
  "LUXURY CARS": {
    items: [
      C("Mercedes Benz E Class", "/car/mercedes-e-class"),
      L("Mercedes Benz S Class", "mercedes-benz-s-class"),
      L("Jaguar XJ", "jaguar-xj"),
      L("Jaguar XF", "jaguar-xf"),
      L("BMW 7 Series", "bmw-7-series"),
    ],
  },
  "LUXURY SUV": {
    items: [
      L("Range Rover Sport", "range-rover-sport"),
      L("Land Rover Defender", "land-rover-defender"),
      L("Mercedes Benz G Wagon", "mercedes-g-wagon"),
      L("Cadillac Escalade", "cadillac-escalade"),
    ],
  },
};

// footer ke car names ke liye: jiska page nahi, woh "#" par rehta hai
const carPages = {
  "Mercedes Benz E Class": "/car/mercedes-e-class",
  "Mercedes Benz S Class": "/fleet/mercedes-benz-s-class",
  "Toyota Etios": "/car/toyota-etios",
  "Honda Amaze": "/fleet/honda-amaze",
  "Honda Wrx": "/fleet/honda-wrv",
  "Honda WRV": "/fleet/honda-wrv",
  "Toyota Innova Hycross": "/fleet/toyota-innova-hycross",
  "Toyota Innova Crysta": "/fleet/toyota-innova-crysta",
  "Toyota Innova": "/fleet/toyota-innova",
  "Toyota HiAcc": "/car/toyota-hiace",
  "Toyota HiAce": "/car/toyota-hiace",
  "SML 12STD": "/fleet/sml-12std",
  "Tempo Traveller 12STD": "/fleet/tempo-traveller-12std",
  "Tempo Traveller 16STD": "/fleet/tempo-traveller-16std",
  "SML 20STD": "/fleet/sml-20std",
  "Coach 40STD": "/fleet/coach-40std"
};
export const carLink = (name) => carPages[name] || "#";
