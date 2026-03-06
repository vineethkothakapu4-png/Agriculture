export interface MarketPrice {
  id: string;
  crop: string;
  market: string;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  lastUpdatedDate: string;
  lastUpdatedTime: string;
  trend: "up" | "down" | "stable";
}

export const marketData: MarketPrice[] = [
  {
    id: "1",
    crop: "Wheat",
    market: "Nizamabad Mandi",
    minPrice: 2100,
    maxPrice: 2450,
    avgPrice: 2275,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:30 PM",
    trend: "up"
  },
  {
    id: "2",
    crop: "Rice",
    market: "Warangal Market",
    minPrice: 1850,
    maxPrice: 2100,
    avgPrice: 1975,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:15 PM",
    trend: "stable"
  },
  {
    id: "3",
    crop: "Tomato",
    market: "Bowenpally Market",
    minPrice: 1200,
    maxPrice: 1600,
    avgPrice: 1400,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:45 PM",
    trend: "down"
  },
  {
    id: "4",
    crop: "Cotton",
    market: "Adilabad Mandi",
    minPrice: 6500,
    maxPrice: 7200,
    avgPrice: 6850,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:00 PM",
    trend: "up"
  },
  {
    id: "5",
    crop: "Maize",
    market: "Karimnagar Market",
    minPrice: 1900,
    maxPrice: 2200,
    avgPrice: 2050,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:10 PM",
    trend: "stable"
  },
  {
    id: "6",
    crop: "Sugarcane",
    market: "Sangareddy Mandi",
    minPrice: 2800,
    maxPrice: 3100,
    avgPrice: 2950,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "04:45 PM",
    trend: "up"
  },
  {
    id: "7",
    crop: "Turmeric",
    market: "Nizamabad Mandi",
    minPrice: 7500,
    maxPrice: 8200,
    avgPrice: 7850,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:20 PM",
    trend: "down"
  },
  {
    id: "8",
    crop: "Onion",
    market: "Malakpet Market",
    minPrice: 1500,
    maxPrice: 1900,
    avgPrice: 1700,
    lastUpdatedDate: "06 March 2026",
    lastUpdatedTime: "05:50 PM",
    trend: "up"
  }
];
