import type { Metadata } from "next";

import { ContactSection } from "@/components/contact-section";
import { siteConfig } from "@/lib/site";

const description = `Call ${siteConfig.phoneDisplay}, email ${siteConfig.email}, or visit Tvachit Clinic at ${siteConfig.address.full}. ${siteConfig.hoursDisplay}. Sunday: closed.`;

export const metadata: Metadata = {
  title: "Contact and Clinic Hours",
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Tvachit Clinic, Vadodara",
    description,
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ContactSection heading="h1" />
    </main>
  );
}
