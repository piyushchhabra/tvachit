import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site";

type ContactSectionProps = {
  heading?: "h1" | "h2";
};

export function ContactSection({ heading = "h2" }: ContactSectionProps) {
  const Heading = heading;

  return (
    <section id="contact" className="bg-slate-50 py-12 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Heading className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Contact Us
            </Heading>
            <p className="max-w-[600px] text-muted-foreground">
              Have questions or want to schedule an in-clinic or remote
              appointment? Reach out to us.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-md space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="flex flex-col items-center space-y-2 text-center">
                <Phone className="h-6 w-6 text-teal-600" />
                <h3 className="text-lg font-medium">Phone</h3>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="text-sm text-muted-foreground hover:text-teal-600"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="flex flex-col items-center space-y-2 text-center">
                <Mail className="h-6 w-6 text-teal-600" />
                <h3 className="text-lg font-medium">Email</h3>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-muted-foreground hover:text-teal-600"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
          <div className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="flex flex-col items-center space-y-2 text-center">
              <MapPin className="h-6 w-6 text-teal-600" />
              <h3 className="text-lg font-medium">Address</h3>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-teal-600"
              >
                {siteConfig.address.full}
              </a>
            </div>
          </div>
          <div className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="flex flex-col items-center space-y-2 text-center">
              <Clock className="h-6 w-6 text-teal-600" />
              <h3 className="text-lg font-medium">Hours</h3>
              <p className="text-sm text-muted-foreground">
                {siteConfig.hoursDisplay}
              </p>
              <p className="text-sm text-muted-foreground">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
