"use client";

import { useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { CTA } from "@/components/sections/CTA";
import { vehicles, type VehicleCategory } from "@/lib/data/vehicles";
import { cn } from "@/lib/utils";

const filters: { label: string; value: VehicleCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Restored", value: "restored" },
  { label: "Modified", value: "modified" },
  { label: "Showcase", value: "showcase" },
];

export default function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState<VehicleCategory | "all">(
    "all"
  );

  const filteredVehicles =
    activeFilter === "all"
      ? vehicles
      : vehicles.filter((v) => v.category === activeFilter);

  return (
    <>
      <section className="relative flex min-h-[50vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.catalog}
            alt="Vehicle catalog showcase"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-950 via-surface-950/90 to-surface-950/50" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 pb-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-400">
              Catalog
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Our <span className="text-gradient">Collection</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-surface-300">
              Browse restored classics, modified performance machines, and
              showcase vehicles from our fleet.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  activeFilter === filter.value
                    ? "bg-brand-500 text-white shadow-lg shadow-brand-500/25"
                    : "bg-surface-800 text-surface-400 hover:bg-surface-700 hover:text-white"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>

          {filteredVehicles.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-surface-400">
                No vehicles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTA
        title="Don't See What You're Looking For?"
        description="We take on custom commissions. Tell us your vision and we'll build it from the ground up."
        primaryLabel="Commission a Build"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
