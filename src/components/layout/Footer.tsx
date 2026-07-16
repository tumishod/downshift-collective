import Link from "next/link";
import { Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-surface-950">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 font-bold text-white">
                DS
              </div>
              <span className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-surface-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-white/5 hover:text-brand-400"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-white/5 hover:text-brand-400"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-white/5 hover:text-brand-400"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/mobile-billboards"
                  className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                >
                  Mobile Billboards
                </Link>
              </li>
              <li>
                <Link
                  href="/automotive"
                  className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                >
                  Restoration & Mods
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog"
                  className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                >
                  Vehicle Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                >
                  Custom Commissions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-sm text-surface-400 transition-colors hover:text-brand-400"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <span className="text-sm text-surface-400">
                  {siteConfig.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-surface-500">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-surface-500 transition-colors hover:text-surface-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-surface-500 transition-colors hover:text-surface-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
