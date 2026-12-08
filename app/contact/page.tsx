import type { Metadata } from "next";

import { ContactSection } from "@/components/contact-section";

const title = "Contact Tvachit Clinic, Vadodara";
const description =
  "Call, email, or visit Tvachit Skin & Neurology Clinic in Tarsali, Vadodara to book an in-clinic or remote consultation with Dr. Anisha Arora.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title,
    description,
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ContactSection headingLevel="h1" />
    </main>
  );
}
