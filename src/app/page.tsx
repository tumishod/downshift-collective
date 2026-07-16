import { Hero, ServiceCard } from "@/components/sections/Hero";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { CTA } from "@/components/sections/CTA";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { services } from "@/lib/data/services";
import { vehicles } from "@/lib/data/vehicles";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function HomePage() {
  const featuredVehicles = vehicles.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="What We Do"
            title="Two Worlds. One Collective."
            description="We merge premium automotive craftsmanship with bold mobile marketing to create experiences that demand attention."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                href={service.href}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionTitle
                eyebrow="Mobile Billboards"
                title="Your Brand, In Motion"
                description="Static ads get ignored. Our fleet of premium branded vehicles puts your message directly in front of your audience — on the streets they travel every day."
                align="left"
              />

              <ul className="mt-8 space-y-4">
                {[
                  "Premium luxury vehicle fleet",
                  "Custom-designed vinyl wraps",
                  "GPS-tracked route analytics",
                  "Multi-city campaign coverage",
                  "Real-time impression reporting",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle
                      size={20}
                      className="shrink-0 text-brand-400"
                    />
                    <span className="text-surface-300">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href="/mobile-billboards">
                  Learn More
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "340%", label: "Higher recall vs static" },
                { value: "47K", label: "Avg. daily views per vehicle" },
                { value: "3.2x", label: "ROI vs traditional OOH" },
                { value: "24/7", label: "Brand visibility" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <p className="font-[family-name:var(--font-outfit)] text-3xl font-bold text-brand-400">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-surface-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Featured Builds"
              title="From Our Garage"
              description="Explore our latest restorations, modifications, and showcase vehicles."
              align="left"
              className="max-w-xl"
            />
            <Button href="/catalog" variant="outline">
              View All
              <ArrowRight size={18} />
            </Button>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
