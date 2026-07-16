import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { vehicles } from "@/lib/data/vehicles";
import { categoryLabels } from "@/lib/data/vehicles";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { ArrowLeft, CheckCircle } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return vehicles.map((vehicle) => ({ id: vehicle.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const vehicle = vehicles.find((v) => v.id === id);
  if (!vehicle) return { title: "Vehicle Not Found" };

  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    description: vehicle.description,
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) notFound();

  return (
    <>
      <section className="relative">
        <div className="relative h-[50vh] min-h-[400px] overflow-hidden lg:h-[60vh]">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/30 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-32 pb-12">
            <Link
              href="/catalog"
              className="mb-6 inline-flex items-center gap-2 text-sm text-surface-400 transition-colors hover:text-brand-400"
            >
              <ArrowLeft size={16} />
              Back to Catalog
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-medium text-brand-400">
                {categoryLabels[vehicle.category]}
              </span>
              <span className="rounded-full bg-surface-800 px-3 py-1 text-xs font-medium text-surface-300">
                {vehicle.status === "available"
                  ? "Available"
                  : vehicle.status === "in-build"
                    ? "In Build"
                    : vehicle.status === "showcase"
                      ? "Showcase"
                      : "Sold"}
              </span>
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-outfit)] text-4xl font-bold text-white sm:text-5xl">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>

            {vehicle.price && (
              <p className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-bold text-brand-400">
                {vehicle.price}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                Overview
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-surface-300">
                {vehicle.description}
              </p>

              <h3 className="mt-10 font-[family-name:var(--font-outfit)] text-xl font-bold text-white">
                Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {vehicle.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3">
                    <CheckCircle
                      size={18}
                      className="shrink-0 text-brand-400"
                    />
                    <span className="text-surface-300">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="glass sticky top-28 rounded-2xl p-6">
                <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  Specifications
                </h3>
                <dl className="mt-4 space-y-4">
                  {Object.entries(vehicle.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between border-b border-white/10 pb-3"
                    >
                      <dt className="text-sm capitalize text-surface-400">
                        {key}
                      </dt>
                      <dd className="text-sm font-medium text-white">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 space-y-3">
                  {vehicle.status === "available" && (
                    <Button href="/contact" className="w-full text-center">
                      Inquire About This Vehicle
                    </Button>
                  )}
                  {vehicle.status === "showcase" && (
                    <Button href="/contact" className="w-full text-center">
                      Book for Campaign
                    </Button>
                  )}
                  {vehicle.status === "in-build" && (
                    <Button
                      href="/contact"
                      variant="outline"
                      className="w-full text-center"
                    >
                      Follow Build Progress
                    </Button>
                  )}
                  <Button
                    href="/contact"
                    variant="ghost"
                    className="w-full text-center"
                  >
                    Ask a Question
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
