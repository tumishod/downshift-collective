export const siteConfig = {
  name: "Downshift Collective",
  tagline: "Drive Attention. Build Legends.",
  description:
    "Where premium automotive craftsmanship meets bold mobile marketing. We brand luxury vehicles for maximum impact and restore, modify, and showcase the finest machines on the road.",
  email: "hello@downshiftcollective.com",
  phone: "+1 (555) 234-5678",
  address: "1247 Motorway Blvd, Los Angeles, CA 90015",
  social: {
    instagram: "https://instagram.com/downshiftcollective",
    youtube: "https://youtube.com/downshiftcollective",
    linkedin: "https://linkedin.com/company/downshiftcollective",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Mobile Billboards", href: "/mobile-billboards" },
  { label: "Automotive", href: "/automotive" },
  { label: "Catalog", href: "/catalog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
