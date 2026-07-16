import { images } from "@/lib/images";

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  href: string;
}

export const services: Service[] = [
  {
    id: "mobile-billboards",
    title: "Mobile Billboards",
    description:
      "Turn premium vehicles into moving brand experiences. Your message travels where your audience lives, works, and plays.",
    features: [
      "Luxury vehicle fleet",
      "Custom vinyl wraps & branding",
      "GPS-tracked campaigns",
      "Real-time analytics dashboard",
      "Multi-city route planning",
    ],
    image: images.serviceBillboard,
    href: "/mobile-billboards",
  },
  {
    id: "restoration",
    title: "Restoration & Modification",
    description:
      "From ground-up restorations to performance modifications — we bring automotive visions to life with precision craftsmanship.",
    features: [
      "Full restorations",
      "Performance upgrades",
      "Custom paint & bodywork",
      "Interior refinishing",
      "Engine & drivetrain builds",
    ],
    image: images.serviceAutomotive,
    href: "/automotive",
  },
  {
    id: "catalog",
    title: "Vehicle Catalog",
    description:
      "Browse our curated collection of restored and modified vehicles available for purchase, lease, or showcase partnerships.",
    features: [
      "Verified build documentation",
      "Detailed spec sheets",
      "Financing options",
      "Showcase partnerships",
      "Custom commission builds",
    ],
    image: images.serviceCatalog,
    href: "/catalog",
  },
];

export const billboardStats = [
  { value: "2.4M+", label: "Daily Impressions" },
  { value: "150+", label: "Branded Vehicles" },
  { value: "98%", label: "Client Retention" },
  { value: "12", label: "Cities Covered" },
] as const;

export const billboardProcess = [
  {
    step: "01",
    title: "Strategy & Design",
    description:
      "We analyze your target audience, design eye-catching wraps, and plan optimal routes for maximum exposure.",
  },
  {
    step: "02",
    title: "Vehicle Selection",
    description:
      "Choose from our fleet of premium vehicles that align with your brand identity and campaign goals.",
  },
  {
    step: "03",
    title: "Launch & Track",
    description:
      "Campaigns go live with real-time GPS tracking, impression analytics, and performance reporting.",
  },
  {
    step: "04",
    title: "Optimize & Scale",
    description:
      "Data-driven insights help refine routes, timing, and creative for continuously improving ROI.",
  },
] as const;

export const automotiveCapabilities = [
  {
    title: "Full Restorations",
    description:
      "Breathing new life into classic and vintage vehicles with period-correct or modern interpretations.",
    icon: "wrench",
  },
  {
    title: "Performance Mods",
    description:
      "Engine swaps, suspension upgrades, forced induction, and track-ready builds engineered for power.",
    icon: "gauge",
  },
  {
    title: "Custom Fabrication",
    description:
      "One-off body panels, roll cages, exhaust systems, and bespoke components built in-house.",
    icon: "hammer",
  },
  {
    title: "Paint & Finish",
    description:
      "Show-quality paint jobs, custom liveries, ceramic coatings, and detailing that turns heads.",
    icon: "sparkles",
  },
] as const;
