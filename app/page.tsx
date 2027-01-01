import type { Metadata } from "next";

import { HeroSection } from "@/app/components/home/HeroSection";
import { TrustIndicators } from "@/app/components/home/TrustIndicators";
import { FeaturedServices } from "@/app/components/home/FeaturedServices";
import { RecoveryProcess } from "@/app/components/home/RecoveryProcess";
import { WhyChooseUs } from "@/app/components/home/WhyChooseUs";
import { HomeCTA } from "@/app/components/home/HomeCTA";

const siteTitle = "Vehicle Recovery Services | Wrenlow Recovery";

const siteDescription =
  "Explore roadside breakdown recovery, accident recovery and vehicle transport. Compare supported vehicles, availability and starting prices.";

const heroImage = "/images/home/recovery-truck.webp";

export const metadata: Metadata = {
  metadataBase: new URL("https://wrenlow-recovery.wrenlow.workers.dev"),

  title: siteTitle,

  description: siteDescription,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Wrenlow Recovery",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: heroImage,
        alt: "Vehicle recovery truck transporting a car",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [heroImage],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <FeaturedServices />
      <RecoveryProcess />
      <WhyChooseUs />
      <HomeCTA />
    </>
  );
}
