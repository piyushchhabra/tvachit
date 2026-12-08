import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { blogPosts } from "@/lib/blog";
import { clinicFaqs, clinicTreatments, getHomeFaqJsonLd, siteConfig } from "@/lib/site";

const homeTitle = "Dr. Anisha Arora | Dermatologist at Tvachit Clinic, Vadodara";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description:
    "Tvachit Clinic is a dermatologist for acne treatment, hair fall treatment, pigmentation, laser hair removal, and skin care. In-clinic and remote consultations with Dr. Anisha Arora.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description:
      "Acne, hair fall, pigmentation, and skin treatments. In-clinic and remote consultations with Dr. Anisha Arora at Tvachit Clinic.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description:
      "Acne, hair fall, pigmentation, and skin treatments. In-clinic and remote consultations with Dr. Anisha Arora at Tvachit Clinic.",
  },
};

export default function Home() {
  return (
    <main className="flex-1">
      <JsonLd data={getHomeFaqJsonLd()} />
      <section
        id="home"
        className="bg-gradient-to-b from-teal-50 to-white py-12 md:py-20"
      >
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Dr. Anisha Arora – Dermatologist at{" "}
                  <span className="text-teal-600">Tvachit</span> Skin &
                  Neurology Clinic, Vadodara
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Specialized skin treatments with personalized care — in clinic
                  or through a remote consultation with Dr. Anisha Arora.
                  Neurology consultations with Dr. Pankaj Sharma.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild>
                  <a href={`tel:${siteConfig.phoneTel}`}>Book a Consultation</a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/#treatments">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/hero2.png"
                width={400}
                height={400}
                alt="Tvachit Clinic"
                className="rounded-lg object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="treatments" className="py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Treatments
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Comprehensive dermatological services for all skin conditions
              </p>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {clinicTreatments.map((treatment) => (
              <div
                key={treatment.title}
                className="group relative overflow-hidden rounded-lg border bg-white shadow-sm transition-all hover:shadow-md"
              >
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={treatment.image}
                    alt={treatment.title}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className="bg-white py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Doctors
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Dr. Anisha Arora, dermatologist, and Dr. Pankaj Sharma,
                neurologist
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col items-center space-y-4 rounded-lg border bg-white p-6 text-center shadow-sm">
              <div className="relative h-40 w-40 overflow-hidden rounded-full">
                <Image
                  src={siteConfig.doctors.dermatologist.image}
                  width={160}
                  height={160}
                  alt={siteConfig.doctors.dermatologist.name}
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">
                  <Link
                    href={siteConfig.doctors.dermatologist.profilePath}
                    className="hover:text-teal-600"
                  >
                    {siteConfig.doctors.dermatologist.name}
                  </Link>
                </h3>
                <p className="text-sm font-medium text-teal-600">
                  {siteConfig.doctors.dermatologist.role}
                </p>
                <p className="text-sm text-muted-foreground">
                  {siteConfig.doctors.dermatologist.bio}
                </p>
                <Link
                  href={siteConfig.doctors.dermatologist.profilePath}
                  className="inline-block text-sm font-medium text-teal-600 hover:underline"
                >
                  View profile
                </Link>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-4 rounded-lg border bg-white p-6 text-center shadow-sm">
              <div className="relative h-40 w-40 overflow-hidden rounded-full">
                <Image
                  src="/pankaj.png"
                  width={160}
                  height={160}
                  alt="Dr. Pankaj Sharma"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">
                  {siteConfig.doctors.neurologist.name}
                </h3>
                <p className="text-sm font-medium text-teal-600">
                  {siteConfig.doctors.neurologist.role}
                </p>
                <p className="text-sm text-muted-foreground">
                  Dr. Sharma is a neurologist based in Vadodara with six years
                  of experience. He completed MBBS from S.S.G. Hospital &
                  Medical College Baroda in 2018, MD in General Medicine from LG
                  Hospital, Ahmedabad in 2021, and DM in Neurology from Sawai
                  Mansingh Medical College, Jaipur in 2023.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-teal-50 py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Skin Care Guides from Our Clinic
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Dermatologist-written articles on acne, hair fall, and
                pigmentation
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="overflow-hidden rounded-lg border bg-white shadow-sm transition-all hover:shadow-md"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      width={640}
                      height={400}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-2 p-4 text-left">
                    <p className="text-xs font-medium uppercase tracking-wide text-teal-600">
                      {post.category}
                    </p>
                    <h3 className="text-lg font-semibold leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <span className="inline-block text-sm font-medium text-teal-600">
                      Read article
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/blog">View all articles</Link>
            </Button>
          </div>
        </div>
      </section>

      <AboutSection />

      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <div className="mb-8 space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Common questions about Tvachit Clinic
            </p>
          </div>
          <FaqList faqs={clinicFaqs} />
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
