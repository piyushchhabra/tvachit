import Image from "next/image";
import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site";

type AboutSectionProps = {
  heading?: "h1" | "h2";
};

export function AboutSection({ heading = "h2" }: AboutSectionProps) {
  const Heading = heading;

  return (
    <section id="about" className="bg-slate-50 py-12 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className="flex items-center justify-center">
            <Image
              src="/doctors.webp"
              width={400}
              height={400}
              alt="About Tvachit"
              className="rounded-lg object-cover"
            />
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <Heading className="text-3xl font-bold tracking-tighter sm:text-4xl">
                About Tvachit
              </Heading>
              <p className="text-muted-foreground">
                Tvachit is a premier dermatology and neurology clinic
                dedicated to providing exceptional skin care and neurology
                services. Our team of experienced doctors are committed to
                helping you achieve healthy, beautiful skin and a healthy
                mind.{" "}
                <Link
                  href={siteConfig.doctors.dermatologist.path}
                  className="font-medium text-teal-600 hover:underline"
                >
                  {siteConfig.doctors.dermatologist.name}
                </Link>{" "}
                also offers remote consultations for patients who cannot visit
                in person.
              </p>
            </div>
            <ul className="grid gap-2">
              <li className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                  <Clock className="h-4 w-4 text-teal-600" />
                </div>
                <span>{siteConfig.hoursDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                  <MapPin className="h-4 w-4 text-teal-600" />
                </div>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:text-teal-600 hover:underline"
                >
                  {siteConfig.address.full} — view on Google Maps
                </a>
              </li>
              <li className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                  <Phone className="h-4 w-4 text-teal-600" />
                </div>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="text-black hover:text-teal-600 hover:underline"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                  <Instagram className="h-4 w-4 text-teal-600" />
                </div>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-600 hover:underline"
                >
                  tvachit_clinic
                </a>
              </li>
              <li className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                  <Mail className="h-4 w-4 text-teal-600" />
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-teal-600 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
