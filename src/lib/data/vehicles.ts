import { images } from "@/lib/images";

export type VehicleCategory = "restored" | "modified" | "showcase" | "available";

export interface Vehicle {
  id: string;
  name: string;
  year: number;
  make: string;
  model: string;
  category: VehicleCategory;
  description: string;
  specs: {
    engine: string;
    power: string;
    transmission: string;
    drivetrain: string;
  };
  highlights: string[];
  image: string;
  price?: string;
  status: "available" | "sold" | "in-build" | "showcase";
}

export const vehicles: Vehicle[] = [
  {
    id: "porsche-911-restomod",
    name: "911 Carrera Restomod",
    year: 1973,
    make: "Porsche",
    model: "911 Carrera",
    category: "restored",
    description:
      "A meticulously restored 1973 911 with modern performance upgrades while preserving its iconic silhouette and character.",
    specs: {
      engine: "3.6L Flat-Six",
      power: "320 HP",
      transmission: "5-Speed Manual",
      drivetrain: "RWD",
    },
    highlights: [
      "Numbers-matching restoration",
      "Custom Fuchs-style wheels",
      "Leather interior retrim",
      "Upgraded braking system",
    ],
    image: images.vehiclePorsche,
    price: "$185,000",
    status: "available",
  },
  {
    id: "bmw-m3-widebody",
    name: "M3 Widebody Build",
    year: 2022,
    make: "BMW",
    model: "M3 Competition",
    category: "modified",
    description:
      "An aggressive widebody M3 with carbon aero, custom exhaust, and a tuned S58 pushing serious power.",
    specs: {
      engine: "3.0L Twin-Turbo I6",
      power: "650 HP",
      transmission: "8-Speed Automatic",
      drivetrain: "AWD",
    },
    highlights: [
      "Custom widebody kit",
      "Akrapovič exhaust",
      "Coilover suspension",
      "Forged wheels",
    ],
    image: images.vehicleBmw,
    price: "$142,000",
    status: "available",
  },
  {
    id: "mercedes-gwagon",
    name: "G-Wagon Urban Edition",
    year: 2021,
    make: "Mercedes-Benz",
    model: "G63 AMG",
    category: "showcase",
    description:
      "A head-turning G-Wagon built for mobile billboard campaigns and luxury brand activations.",
    specs: {
      engine: "4.0L Twin-Turbo V8",
      power: "577 HP",
      transmission: "9-Speed Automatic",
      drivetrain: "AWD",
    },
    highlights: [
      "Matte wrap finish",
      "LED accent lighting",
      "Premium sound system",
      "Campaign-ready",
    ],
    image: images.vehicleGwagon,
    status: "showcase",
  },
  {
    id: "ford-mustang-fastback",
    name: "Mustang Fastback",
    year: 1967,
    make: "Ford",
    model: "Mustang Fastback",
    category: "restored",
    description:
      "Classic American muscle restored to concours quality with a modern Coyote V8 swap for reliable performance.",
    specs: {
      engine: "5.0L Coyote V8",
      power: "460 HP",
      transmission: "6-Speed Manual",
      drivetrain: "RWD",
    },
    highlights: [
      "Rotisserie restoration",
      "Coyote engine swap",
      "Vintage Air HVAC",
      "Wilwood brakes",
    ],
    image: images.vehicleMustang,
    price: "$125,000",
    status: "available",
  },
  {
    id: "lamborghini-huracan",
    name: "Huracán EVO",
    year: 2023,
    make: "Lamborghini",
    model: "Huracán EVO",
    category: "showcase",
    description:
      "A stunning supercar in our premium fleet, perfect for high-impact brand campaigns and event appearances.",
    specs: {
      engine: "5.2L V10",
      power: "631 HP",
      transmission: "7-Speed DCT",
      drivetrain: "AWD",
    },
    highlights: [
      "Full vinyl wrap capability",
      "Event appearance ready",
      "Professional driver included",
      "Photo & video content",
    ],
    image: images.vehicleLamborghini,
    status: "showcase",
  },
  {
    id: "toyota-supra-build",
    name: "Supra MK5 Track Build",
    year: 2023,
    make: "Toyota",
    model: "GR Supra",
    category: "modified",
    description:
      "A track-focused Supra with extensive aero, cooling upgrades, and a built B58 engine pushing over 700 horsepower.",
    specs: {
      engine: "3.0L Turbo I6",
      power: "720 HP",
      transmission: "8-Speed Automatic",
      drivetrain: "RWD",
    },
    highlights: [
      "Built B58 engine",
      "APR aero package",
      "Brembo big brake kit",
      "Roll cage",
    ],
    image: images.vehicleSupra,
    status: "in-build",
  },
];

export const categoryLabels: Record<VehicleCategory, string> = {
  restored: "Restored",
  modified: "Modified",
  showcase: "Showcase",
  available: "Available",
};
