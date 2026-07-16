import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/lib/images";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CTA } from "@/components/sections/CTA";
import { Target, Users, Award, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Downshift Collective — where premium automotive craftsmanship meets bold mobile marketing.",
};

const values = [
  {
    icon: Target,
    title: "Precision",
    description:
      "Every wrap, every weld, every detail is executed with meticulous care and industry-leading standards.",
  },
  {
    icon: Zap,
    title: "Impact",
    description:
      "We don't do subtle. Our work is designed to stop people in their tracks and create lasting impressions.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We work alongside our clients as true partners, transparent from first conversation to final delivery.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "From the vehicles we select to the builds we deliver, we hold ourselves to the highest bar in the industry.",
  },
];

const team = [
  {
    name: "Marcus Chen",
    role: "Founder & CEO",
    image: images.teamMarcus,
  },
  {
    name: "Sarah Mitchell",
    role: "Head of Marketing",
    image: images.teamSarah,
  },
  {
    name: "James Rodriguez",
    role: "Lead Automotive Engineer",
    image: images.teamJames,
  },
  {
    name: "Elena Vasquez",
    role: "Creative Director",
    image: images.teamElena,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[60vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.workshop}
            alt="Downshift Collective workshop"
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
              About Us
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Where Roads Meet{" "}
              <span className="text-gradient">Brand Stories</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-surface-300">
              Downshift Collective was born from a simple idea: the most
              powerful advertising isn&apos;t on a screen — it&apos;s on the
              street. And the most impressive vehicles aren&apos;t just seen,
              they&apos;re experienced.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionTitle
                eyebrow="Our Story"
                title="Built on Passion, Driven by Results"
                align="left"
              />
              <div className="mt-6 space-y-4 text-surface-300">
                <p>
                  Founded in 2018, Downshift Collective started as a small team
                  of automotive enthusiasts who saw an opportunity to merge two
                  worlds they loved — premium cars and bold marketing.
                </p>
                <p>
                  What began with a single wrapped Porsche campaigning for a
                  local brand has grown into a full-service collective operating
                  across 12 cities, with a fleet of 150+ branded vehicles and a
                  workshop that&apos;s completed over 50 custom builds.
                </p>
                <p>
                  Today, we serve brands ranging from Fortune 500 companies to
                  ambitious startups, delivering mobile billboard campaigns that
                  generate real results — and automotive builds that become
                  legends.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.aboutTeam}
                alt="Team working on vehicle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-900/50">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Our Values"
            title="What Drives Us"
            description="The principles that guide every campaign, every build, and every client relationship."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                  <value.icon size={28} />
                </div>
                <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-surface-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="The Team"
            title="Meet the Collective"
            description="The passionate people behind every campaign and every build."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="200px"
                  />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-brand-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
