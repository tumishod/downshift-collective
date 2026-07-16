import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Downshift Collective | Mobile Billboards & Custom Automotive",
    template: "%s | Downshift Collective",
  },
  description:
    "Premium mobile billboard advertising and custom automotive restoration. Turn heads on the road and in the showroom with Downshift Collective.",
  keywords: [
    "mobile billboards",
    "car advertising",
    "automotive marketing",
    "car restoration",
    "modified cars",
    "custom cars",
    "vehicle branding",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Downshift Collective",
    title: "Downshift Collective | Mobile Billboards & Custom Automotive",
    description:
      "Premium mobile billboard advertising and custom automotive restoration.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
