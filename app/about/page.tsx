import type { Metadata } from "next";

import { AboutSection } from "@/components/about-section";
import { siteConfig } from "@/lib/site";

const title = "About Tvachit Skin & Neurology Clinic, Vadodara";
const description = `Tvachit is a dermatology and neurology clinic in Tarsali, Vadodara. Dr. Anisha Arora offers in-clinic and remote skin consultations, alongside neurologist ${siteConfig.doctors.neurologist.name}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title,
    description,
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutSection headingLevel="h1" />
    </main>
  );
}
