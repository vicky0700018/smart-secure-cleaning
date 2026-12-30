import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref, waHref } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/sections";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { WhatsAppIcon } from "@/components/site/icons";
import { btn } from "@/components/site/btn";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" && service ? { service: service.slice(0, 80) } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact Us | SMART & SECURE House Keeping Services" },
      {
        name: "description",
        content:
          "Contact SMART & SECURE House Keeping Services. Call 8796509631 or 8857940595, message us on WhatsApp or send a cleaning enquiry.",
      },
      { property: "og:title", content: "Contact SMART & SECURE House Keeping Services" },
      {
        property: "og:description",
        content: "Call, WhatsApp or send an enquiry to book a cleaning service.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  const { state } = useSite();
  const { settings } = state;

  return (
    <SiteLayout>
      <PageHero
        crumb="Contact Us"
        title="Contact Us"
        text="Call, WhatsApp or send an enquiry. We will help you choose the right cleaning service."
        image="/images/home-cleaning.webp"
      >
        <a href={telHref(settings.phone1)} className={btn({ variant: "sky", size: "lg" })}>
          <Phone /> Call Now
        </a>
        <a
          href={waHref(settings.phone1)}
          target="_blank"
          rel="noreferrer"
          className={btn({ variant: "whatsapp", size: "lg" })}
        >
          <WhatsAppIcon /> WhatsApp Now
        </a>
      </PageHero>

      <section className="bg-secondary py-14 sm:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-start gap-5">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card">
              <h2 className="text-2xl font-extrabold text-primary">{settings.businessName}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {settings.description}
              </p>

              <ul className="mt-6 grid gap-4">
                {[settings.phone1, settings.phone2].filter(Boolean).map((phone) => (
                  <li key={phone}>
                    <a
                      href={telHref(phone)}
                      className="flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-brand hover:bg-accent"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Phone className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold text-muted-foreground">
                          Call us
                        </span>
                        <span className="block text-lg font-extrabold text-primary">{phone}</span>
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={waHref(settings.phone1)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-success hover:bg-success/10"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
                      <WhatsAppIcon className="size-6" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-muted-foreground">
                        WhatsApp
                      </span>
                      <span className="block text-lg font-extrabold text-primary">
                        Chat on {settings.phone1}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4 rounded-2xl border border-border p-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                    <Mail className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-muted-foreground">Email</span>
                    {settings.email ? (
                      <a
                        href={`mailto:${settings.email}`}
                        className="block font-bold break-all text-primary hover:text-brand"
                      >
                        {settings.email}
                      </a>
                    ) : (
                      <span className="block text-sm text-muted-foreground">
                        Available on request by phone
                      </span>
                    )}
                  </span>
                </li>
                <li className="flex items-center gap-4 rounded-2xl border border-border p-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                    <MapPin className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-muted-foreground">
                      Business address
                    </span>
                    <span
                      className={
                        settings.address
                          ? "block font-bold text-primary"
                          : "block text-sm text-muted-foreground"
                      }
                    >
                      {settings.address || "Please call us for our office address"}
                    </span>
                    {settings.serviceArea ? (
                      <span className="mt-1 block text-xs text-muted-foreground">
                        Service area: {settings.serviceArea}
                      </span>
                    ) : null}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-gradient flex items-center gap-4 rounded-3xl p-6 text-primary-foreground shadow-card">
              <Clock className="size-9 shrink-0 text-sky" />
              <div>
                <p className="font-bold">One-Day Cleaning Available!</p>
                <p className="text-sm text-primary-foreground/80">
                  Call us to check the earliest available slot for your home.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
            <h2 className="text-2xl font-extrabold text-primary">Send an Enquiry</h2>
            <p className="mt-2 mb-7 text-sm text-muted-foreground">
              Share your details and the service you need. We will get back to you.
            </p>
            <EnquiryForm
              key={service ?? "none"}
              {...(service ? { defaultService: service } : {})}
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
