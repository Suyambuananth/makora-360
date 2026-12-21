import type { BrandProfile, EquipmentItem } from "@/types";

export const EQUIPMENT_BRANDS: BrandProfile[] = [
  {
    name: "CREALITY",
    origin: "CoreXY High-Speed FDM Fabrication",
    specialty: "Structural Decor, Flexi Toys & Large-Format Builds",
    description:
      "Our Creality enclosed CoreXY fleet powers rapid, vibration-compensated FDM printing for architectural vases, articulated flexi toys, desk organizers, and oversized custom commissions with crisp matte finishes.",
    highlightStat: "600 mm/s",
    highlightLabel: "Peak Travel Speed",
  },
  {
    name: "ELEGOO",
    origin: "High-Resolution MSLA Resin & Open-Frame FDM",
    specialty: "Anime Collectibles, Miniatures & Fine-Detail Prototypes",
    description:
      "Trusted globally for micron-accurate resin printing, our Elegoo lineup reproduces razor-sharp anime busts, tabletop dioramas, and intricate miniature jewelry masters alongside reliable Neptune series builds.",
    highlightStat: "19 × 24 µm",
    highlightLabel: "XY Pixel Precision",
  },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: "eq-creality-k1-max",
    brand: "CREALITY",
    model: "K1 Max",
    category: "Enclosed CoreXY FDM",
    role: "Flagship Large-Format Production",
    description:
      "Our primary workhorse for architectural home decor, fluted sculptural vases, and multi-part custom 3D models requiring thermal stability and wide build capacity.",
    image: "/images/creality-k1-max.png",
    featuredSpec: "300 × 300 × 300 mm",
    specs: [
      { label: "Build Volume", value: "300 × 300 × 300 mm" },
      { label: "Max Speed", value: "600 mm/s" },
      { label: "Layer Height", value: "0.1 – 0.35 mm" },
      { label: "Materials", value: "Matte PLA+, PETG, TPU, ABS" },
    ],
    applications: ["Sculptural vases", "Large dioramas", "Functional enclosures"],
    status: "Active Production",
  },
  {
    id: "eq-creality-k1c",
    brand: "CREALITY",
    model: "K1C",
    category: "Carbon-Ready CoreXY FDM",
    role: "Precision Props & Keychain Runs",
    description:
      "Engineered with a hardened tri-metal nozzle and refined input shaping for crisp overhangs, smooth articulated flexi toys, and carbon-filled custom prototypes.",
    image: "/images/creality-k1c.png",
    featuredSpec: "220 × 220 × 250 mm",
    specs: [
      { label: "Build Volume", value: "220 × 220 × 250 mm" },
      { label: "Nozzle Temp", value: "Up to 300 °C" },
      { label: "Chamber", value: "Enclosed + Air Filtration" },
      { label: "Materials", value: "PLA-CF, PLA+, PETG, ASA" },
    ],
    applications: ["Flexi dragons", "Custom keychains", "Durable desk hardware"],
    status: "Active Production",
  },
  {
    id: "eq-elegoo-saturn-4",
    brand: "ELEGOO",
    model: "Saturn 4",
    category: "12K MSLA Resin",
    role: "Ultra-Fine Collectible & Miniature Studio",
    description:
      "Equipped with a 10-inch 12K monochrome LCD and precision COB light source, delivering virtually invisible layer lines for anime busts, miniatures, and heirloom figurines.",
    image: "/images/elegoo-saturn-4.jpg",
    featuredSpec: "12K Mono LCD",
    specs: [
      { label: "Build Volume", value: "218.88 × 122.88 × 220 mm" },
      { label: "XY Resolution", value: "19 × 24 µm (11520 × 5120)" },
      { label: "Leveling", value: "Smart Auto-Leveling" },
      { label: "Resins", value: "ABS-Like, Matte Grey, Ceramic" },
    ],
    applications: ["Anime figures", "Scale architectural models", "Fine busts"],
    status: "Active Production",
  },
  {
    id: "eq-elegoo-neptune-4",
    brand: "ELEGOO",
    model: "Neptune 4",
    category: "High-Speed Klipper FDM",
    role: "Batch Toys & Rapid Prototyping",
    description:
      "High-airflow dual-gear Klipper printer dedicated to fast batch runs of colourful mini toys, custom event keychains, and iterative prototype checks.",
    image: "/images/elegoo-neptune-4.jpg",
    featuredSpec: "500 mm/s Klipper",
    specs: [
      { label: "Build Volume", value: "225 × 225 × 265 mm" },
      { label: "Max Speed", value: "500 mm/s" },
      { label: "Bed Surface", value: "PEI Magnetic Spring Steel" },
      { label: "Firmware", value: "Klipper High-Speed" },
    ],
    applications: ["Mini toys", "Multi-piece prototypes", "Event favours"],
    status: "Active Production",
  },
];
