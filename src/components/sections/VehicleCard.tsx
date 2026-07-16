"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Vehicle } from "@/lib/data/vehicles";
import { categoryLabels } from "@/lib/data/vehicles";

const statusStyles = {
  available: "bg-emerald-500/20 text-emerald-400",
  sold: "bg-surface-700 text-surface-400",
  "in-build": "bg-brand-500/20 text-brand-400",
  showcase: "bg-blue-500/20 text-blue-400",
};

const statusLabels = {
  available: "Available",
  sold: "Sold",
  "in-build": "In Build",
  showcase: "Showcase",
};

export function VehicleCard({ vehicle, index }: { vehicle: Vehicle; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/catalog/${vehicle.id}`}>
        <div className="glass overflow-hidden rounded-2xl transition-all duration-300 hover:border-brand-500/30">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={vehicle.image}
              alt={vehicle.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="rounded-full bg-surface-950/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                {categoryLabels[vehicle.category]}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${statusStyles[vehicle.status]}`}
              >
                {statusLabels[vehicle.status]}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-surface-400">
                  {vehicle.year} {vehicle.make}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-outfit)] text-xl font-bold text-white">
                  {vehicle.model}
                </h3>
              </div>
              {vehicle.price && (
                <p className="font-[family-name:var(--font-outfit)] text-lg font-bold text-brand-400">
                  {vehicle.price}
                </p>
              )}
            </div>

            <p className="mt-3 line-clamp-2 text-sm text-surface-400">
              {vehicle.description}
            </p>

            <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-surface-500">
              <span>{vehicle.specs.engine}</span>
              <span>{vehicle.specs.power}</span>
              <span>{vehicle.specs.drivetrain}</span>
            </div>

            <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
              View Details
              <ArrowUpRight size={16} />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
