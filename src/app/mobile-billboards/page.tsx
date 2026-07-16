import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/lib/images";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";
import {
  billboardStats,
  billboardProcess,
} from "@/lib/data/services";
import {
  MapPin,
  BarChart3,
  Car,
  Palette,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Mobile Billboards",
  description:
    "Turn premium vehicles into moving brand experiences. GPS-tracked mobile billboard campaigns with real-time analytics.",
};

const features = [
  {
    icon: Car,
    title: "Premium Fleet",
    description:
      "Luxury and exotic vehicles that turn heads and elevate your brand perception.",
  },
  {
    icon: Palette,
    title: "Custom Branding",
    description:
      "Full vinyl wraps, partial graphics, and LED accents designed to your brand guidelines.",
  },
  {
    icon: MapPin,
    title: "Strategic Routes",
    description:
      "Data-driven route planning targeting high-traffic areas where your audience lives and works.",
  },
  {
    icon: BarChart3,
    title: "Live Analytics",
    description:
      "Real-time GPS tracking, impression estimates, and campaign performance dashboards.",
  },
];

export default function MobileBillboardsPage() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.mobileBillboard}
            alt="Mobile billboard vehicle on city street"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-950 via-surface-950/90 to-surface-950/50" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-400">
              Mobile Billboards
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Brand,{" "}
              <span className="text-gradient">On Every Street</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-surface-300">
              Stop competing for attention on screens. Put your brand on premium
              vehicles that command eyes on the road — where your audience
              actually looks.
            </p>
            <div className="mt-8">
              <Button href="/contact" size="lg">
                Start Your Campaign
                <ArrowRight size={20} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {billboardStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-[family-name:var(--font-outfit)] text-4xl font-bold text-brand-400 lg:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-surface-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Why Mobile Billboards"
            title="Advertising That Moves"
            description="Unlike static billboards or digital ads that get blocked, mobile billboards are impossible to ignore and impossible to skip."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass rounded-2xl p-6 transition-colors hover:border-brand-500/30"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-900/50">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="How It Works"
            title="From Concept to Campaign"
            description="A streamlined process that gets your brand on the road fast."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {billboardProcess.map((step) => (
              <div key={step.step} className="relative">
                <span className="font-[family-name:var(--font-outfit)] text-5xl font-bold text-brand-500/20">
                  {step.step}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-surface-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.brandedVehicle}
                alt="Branded luxury vehicle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionTitle
                eyebrow="Our Fleet"
                title="Vehicles That Make Statements"
                description="Every vehicle in our fleet is selected for maximum visual impact."
                align="left"
              />
              <ul className="mt-8 space-y-3">
                {[
                  "Mercedes-Benz G-Wagon",
                  "Lamborghini Huracán",
                  "BMW M Series",
                  "Porsche 911",
                  "Range Rover",
                  "Tesla Model S",
                  "Custom builds available",
                ].map((vehicle) => (
                  <li key={vehicle} className="flex items-center gap-3">
                    <CheckCircle
                      size={18}
                      className="shrink-0 text-brand-400"
                    />
                    <span className="text-surface-300">{vehicle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Launch Your Mobile Billboard Campaign"
        description="Get a custom quote and campaign strategy tailored to your brand and target market."
        primaryLabel="Get a Quote"
      />
    </>
  );
}
