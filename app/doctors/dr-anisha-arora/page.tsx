import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import {
  clinicTreatments,
  getAnishaPhysicianJsonLd,
  siteConfig,
} from "@/lib/site";

const title = "Dr. Anisha Arora | Dermatologist at Tvachit, Vadodara";
const description =
  "Dr. Anisha Arora is the dermatologist and cosmetologist at Tvachit Skin & Neurology Clinic, Tarsali, Vadodara. Acne, hair fall, pigmentation, and remote consultations.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: siteConfig.doctors.dermatologist.profilePath,
  },
  openGraph: {
    title,
    description,
    url: siteConfig.doctors.dermatologist.profilePath,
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
    title,
    description,
    images: [siteConfig.doctors.dermatologist.image],
  },
};

export default function DrAnishaAroraPage() {
  const doctor = siteConfig.doctors.dermatologist;

  return (
    <main className="flex-1">
      <JsonLd data={getAnishaPhysicianJsonLd()} />
      <section className="bg-gradient-to-b from-teal-50 to-white py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <nav
            className="mb-6 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-teal-600">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">{doctor.name}</li>
            </ol>
          </nav>
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full">
              <Image
                src={doctor.image}
                width={192}
                height={192}
                alt={doctor.name}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  {doctor.name}
                </h1>
                <p className="text-sm font-medium text-teal-600 md:text-base">
                  {doctor.role}
                </p>
                <p className="max-w-2xl text-muted-foreground md:text-lg">
                  {doctor.bio}
                </p>
                {/* TODO: please confirm — MBBS (2014) and MD Dermatology (2020) are taken from Lybrate, not from records in this repo. */}
                <p className="text-sm text-muted-foreground">
                  MBBS (2014) · MD Dermatology (2020)
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row md:justify-start">
                <Button asChild>
                  <a href={`tel:${siteConfig.phoneTel}`}>Book a Consultation</a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/">Tvachit Clinic, Vadodara</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Practising at{" "}
                <Link href="/" className="font-medium text-teal-600 hover:underline">
                  {siteConfig.legalName}
                </Link>
                , {siteConfig.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Skin and hair treatments
            </h2>
            <p className="text-muted-foreground">
              Consultations are in clinic at Tarsali or remote. Treatment is
              prescribed after Dr. Arora reviews your skin or scalp.
            </p>
            <ul className="grid gap-4">
              {clinicTreatments.map((treatment) => (
                <li key={treatment.title} className="rounded-lg border bg-white p-4 shadow-sm">
                  <h3 className="text-lg font-semibold">{treatment.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {treatment.description}
                  </p>
                  {treatment.href ? (
                    <Link
                      href={treatment.href}
                      className="mt-2 inline-block text-sm font-medium text-teal-600 hover:underline"
                    >
                      Read treatment guide
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">
              Neurology at the same clinic
            </h2>
            <p className="text-muted-foreground">
              {siteConfig.doctors.neurologist.name},{" "}
              {siteConfig.doctors.neurologist.role.toLowerCase()}, consults at
              Tvachit alongside Dr. Arora.{" "}
              <Link href="/#doctors" className="font-medium text-teal-600 hover:underline">
                Meet both doctors
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
