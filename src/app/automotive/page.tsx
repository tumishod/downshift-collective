import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/lib/images";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";
import { automotiveCapabilities } from "@/lib/data/services";
import { Wrench, Gauge, Hammer, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Automotive Restoration & Modification",
  description:
    "Expert automotive restoration, performance modifications, and custom fabrication. From classics to modern builds.",
};

const iconMap = {
  wrench: Wrench,
  gauge: Gauge,
  hammer: Hammer,
  sparkles: Sparkles,
};

export default function AutomotivePage() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.automotive}
            alt="Custom automotive build in workshop"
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
              Automotive
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Built With{" "}
              <span className="text-gradient">Precision & Passion</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-surface-300">
              From ground-up restorations to performance builds that push
              limits — every project in our shop is treated as a work of art.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact" size="lg">
                Commission a Build
                <ArrowRight size={20} />
              </Button>
              <Button href="/catalog" variant="outline" size="lg">
                View Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Our Capabilities"
            title="Full-Spectrum Automotive"
            description="Whether it's a numbers-matching restoration or a 700hp track monster, we have the expertise and facilities to deliver."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {automotiveCapabilities.map((cap) => {
              const Icon = iconMap[cap.icon];
              return (
                <div
                  key={cap.title}
                  className="glass group rounded-2xl p-8 transition-colors hover:border-brand-500/30"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 transition-colors group-hover:bg-brand-500/20">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-surface-400">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionTitle
                eyebrow="The Shop"
                title="State-of-the-Art Facility"
                description="Our 15,000 sq ft workshop is equipped with everything needed for world-class automotive work."
                align="left"
              />
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { value: "15K", label: "Sq Ft Workshop" },
                  { value: "50+", label: "Builds Completed" },
                  { value: "12", label: "Expert Technicians" },
                  { value: "100%", label: "In-House Fabrication" },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-xl p-4">
                    <p className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-brand-400">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-surface-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={images.workshop}
                  alt="Automotive workshop"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={images.engine}
                  alt="Engine work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="The Process"
            title="How We Build"
            description="Every project follows a rigorous process to ensure exceptional results."
          />

          <div className="mt-16 space-y-8">
            {[
              {
                step: "01",
                title: "Consultation & Vision",
                description:
                  "We sit down to understand your vision, budget, and timeline. Whether it's a factory-correct restoration or a wild custom build, we map out every detail.",
              },
              {
                step: "02",
                title: "Design & Engineering",
                description:
                  "Our team creates detailed plans, 3D renders, and engineering specs. You approve every decision before a single wrench turns.",
              },
              {
                step: "03",
                title: "Build & Craft",
                description:
                  "Skilled technicians bring the vision to life with meticulous attention to detail. Regular photo updates keep you in the loop.",
              },
              {
                step: "04",
                title: "Delivery & Beyond",
                description:
                  "Final inspection, detailing, and delivery. Plus ongoing support and maintenance to keep your build in peak condition.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="glass flex flex-col gap-6 rounded-2xl p-8 sm:flex-row sm:items-center"
              >
                <span className="font-[family-name:var(--font-outfit)] text-4xl font-bold text-brand-500/30 sm:w-20">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-surface-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Build Something Legendary?"
        description="Tell us about your dream project. From restorations to full custom builds, we're ready when you are."
        primaryLabel="Start Your Build"
      />
    </>
  );
}
