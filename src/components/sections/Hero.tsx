"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={images.hero}
          alt="Premium automotive vehicle"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-950 via-surface-950/90 to-surface-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-transparent to-surface-950/60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
            <span className="text-sm font-medium text-brand-300">
              Automotive & Marketing Excellence
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-outfit)] text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Drive Attention.{" "}
            <span className="text-gradient">Build Legends.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-surface-300 sm:text-xl">
            Premium mobile billboards on luxury vehicles. Expert automotive
            restoration and modification. One collective, endless impact.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/mobile-billboards" size="lg">
              Explore Billboards
              <ArrowRight size={20} />
            </Button>
            <Button href="/catalog" variant="outline" size="lg">
              View Catalog
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { value: "150+", label: "Branded Vehicles" },
            { value: "2.4M+", label: "Daily Impressions" },
            { value: "50+", label: "Builds Completed" },
            { value: "12", label: "Cities" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-4 text-center sm:p-6"
            >
              <p className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-surface-400 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-brand-400"
          />
        </div>
      </motion.div>
    </section>
  );
}

export function ServiceCard({
  title,
  description,
  image,
  href,
  index,
}: {
  title: string;
  description: string;
  image: string;
  href: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <Link href={href} className="group block">
        <div className="relative overflow-hidden rounded-2xl">
          <div className="aspect-[4/3] overflow-hidden">
            <Image
              src={image}
              alt={title}
              width={800}
              height={600}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/40 to-transparent" />
          <div className="absolute right-0 bottom-0 left-0 p-6">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-surface-300">
                  {description}
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white transition-transform group-hover:scale-110">
                <ArrowUpRight size={20} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
