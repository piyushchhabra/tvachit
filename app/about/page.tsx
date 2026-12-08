import type { Metadata } from "next";

import { AboutSection } from "@/components/about-section";
import { siteConfig } from "@/lib/site";

const description = `Tvachit is a dermatology and neurology clinic in ${siteConfig.address.locality}, ${siteConfig.address.city}. Dr. Anisha Arora offers in-clinic and remote skin consultations. Dr. Pankaj Sharma practices neurology at the same clinic.`;

export const metadata: Metadata = {
  title: "About the Clinic",
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Tvachit Skin & Neurology Clinic, Vadodara",
    description,
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutSection heading="h1" />
    </main>
  );
}
