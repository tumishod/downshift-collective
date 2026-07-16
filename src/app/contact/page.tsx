"use client";

import { useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/lib/site-config";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const inquiryTypes = [
  "Mobile Billboard Campaign",
  "Vehicle Restoration",
  "Custom Modification",
  "Purchase Inquiry",
  "Partnership",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      <section className="relative flex min-h-[50vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.contact}
            alt="Contact Downshift Collective"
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
              Contact
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s <span className="text-gradient">Connect</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-surface-300">
              Ready to start a campaign, commission a build, or just have
              questions? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionTitle
                eyebrow="Get in Touch"
                title="We're Here to Help"
                description="Reach out through any channel and our team will respond within 24 hours."
                align="left"
              />

              <div className="mt-8 space-y-6">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="glass flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-brand-500/30"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-surface-400">Email</p>
                    <p className="font-medium text-white">{siteConfig.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${siteConfig.phone}`}
                  className="glass flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-brand-500/30"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-surface-400">Phone</p>
                    <p className="font-medium text-white">{siteConfig.phone}</p>
                  </div>
                </a>

                <div className="glass flex items-center gap-4 rounded-xl p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-surface-400">Location</p>
                    <p className="font-medium text-white">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              {submitted ? (
                <div className="glass flex flex-col items-center justify-center rounded-2xl p-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-surface-400">
                    Thank you for reaching out. Our team will get back to you
                    within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="glass rounded-2xl p-8"
                >
                  <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-white">
                    Send Us a Message
                  </h3>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-surface-300"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-surface-900 px-4 py-3 text-white placeholder:text-surface-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-surface-300"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-surface-900 px-4 py-3 text-white placeholder:text-surface-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-surface-300"
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-surface-900 px-4 py-3 text-white placeholder:text-surface-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="type"
                        className="mb-2 block text-sm font-medium text-surface-300"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="type"
                        name="type"
                        required
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-surface-900 px-4 py-3 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      >
                        <option value="" disabled>
                          Select a type
                        </option>
                        {inquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-surface-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full resize-none rounded-xl border border-white/10 bg-surface-900 px-4 py-3 text-white placeholder:text-surface-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className={cn(
                      "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-brand-400 sm:w-auto",
                      "shadow-lg shadow-brand-500/25"
                    )}
                  >
                    Send Message
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
