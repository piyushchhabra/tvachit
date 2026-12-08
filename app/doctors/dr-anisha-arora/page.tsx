import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import {
  getDermatologistJsonLd,
  siteConfig,
  treatments,
} from "@/lib/site";

const description =
  "Dr. Anisha Arora is the dermatologist and cosmetologist at Tvachit Skin & Neurology Clinic, Vadodara. Acne, hair fall, pigmentation, laser hair removal, and remote consultations.";

export const metadata: Metadata = {
  title: "Dr. Anisha Arora, Dermatologist in Vadodara",
  description,
  alternates: {
    canonical: siteConfig.doctors.dermatologist.path,
  },
  openGraph: {
    title: "Dr. Anisha Arora | Dermatologist at Tvachit Clinic, Vadodara",
    description,
    url: siteConfig.doctors.dermatologist.path,
    type: "website",
    images: [
      {
        url: siteConfig.doctors.dermatologist.image,
        alt: siteConfig.doctors.dermatologist.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Anisha Arora | Dermatologist at Tvachit Clinic, Vadodara",
    description,
    images: [siteConfig.doctors.dermatologist.image],
  },
};

export default function DrAnishaAroraPage() {
  return (
    <main className="flex-1">
      <JsonLd data={getDermatologistJsonLd()} />
      <section className="bg-gradient-to-b from-teal-50 to-white py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <nav
            className="mb-8 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-teal-600">
                  Tvachit Clinic
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">
                {siteConfig.doctors.dermatologist.name}
              </li>
            </ol>
          </nav>
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
            <div className="mx-auto h-56 w-56 overflow-hidden rounded-full border bg-white shadow-sm">
              <Image
                src={siteConfig.doctors.dermatologist.image}
                alt={siteConfig.doctors.dermatologist.name}
                width={224}
                height={224}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <p className="text-sm font-medium uppercase tracking-wide text-teal-600">
                {siteConfig.doctors.dermatologist.role}
              </p>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {siteConfig.doctors.dermatologist.name}
              </h1>
              <p className="max-w-2xl text-muted-foreground md:text-lg">
                {siteConfig.doctors.dermatologist.name} is the dermatologist at{" "}
                <Link href="/" className="font-medium text-teal-600 hover:underline">
                  Tvachit Skin & Neurology Clinic
                </Link>{" "}
                in {siteConfig.address.locality}, {siteConfig.address.city}. She
                treats acne, hair fall, pigmentation, and other skin concerns
                in clinic, and offers remote consultations when a visit is not
                possible. Dr. Pankaj Sharma, neurologist, consults at the same
                clinic.
              </p>
              {/*
                TODO: Confirm credentials with the clinic.
                Taken from the public Lybrate listing: MBBS (2014), MD Dermatology (2020).
                Please confirm before treating these years and degrees as verified.
              */}
              <p className="text-sm text-muted-foreground">
                Qualifications: MBBS (2014), MD Dermatology (2020).
              </p>
              <div className="flex flex-col justify-center gap-2 min-[400px]:flex-row md:justify-start">
                <Button asChild>
                  <a href={`tel:${siteConfig.phoneTel}`}>
                    Call {siteConfig.phoneDisplay}
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contact">Clinic contact</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Treatments
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Care is prescribed after a consultation. These are the skin and
              hair services offered at the clinic.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment) => (
              <li
                key={treatment.title}
                className="rounded-lg border bg-white p-4 shadow-sm"
              >
                <h3 className="text-lg font-semibold">{treatment.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {treatment.description}
                </p>
                {treatment.href ? (
                  <Link
                    href={treatment.href}
                    className="mt-3 inline-block text-sm font-medium text-teal-600 hover:underline"
                  >
                    Read treatment guide
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
