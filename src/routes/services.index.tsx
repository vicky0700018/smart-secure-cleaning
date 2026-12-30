import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/SiteLayout";
import { FinalCta, PageHero, ServiceCard } from "@/components/site/sections";
import { btn } from "@/components/site/btn";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Our Services | SMART & SECURE House Keeping Services" },
      {
        name: "description",
        content:
          "Home cleaning, office cleaning, deep cleaning, one-day cleaning, 1BHK, 2BHK and 3BHK cleaning, commercial and regular housekeeping services.",
      },
      { property: "og:title", content: "Cleaning & Housekeeping Services | SMART & SECURE" },
      {
        property: "og:description",
        content: "Explore every residential and commercial cleaning service we offer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { state } = useSite();
  const { settings, services, serviceCategories } = state;
  const [category, setCategory] = useState("All");
  const categories = [
    "All",
    ...serviceCategories.filter((c) => services.some((s) => s.category === c)),
  ];
  const visible = category === "All" ? services : services.filter((s) => s.category === category);

  return (
    <SiteLayout>
      <PageHero
        crumb="Our Services"
        title="Our Cleaning & Housekeeping Services"
        text="Detailed, dependable cleaning for homes of every size and for offices, shops and commercial premises."
        image="/images/living-room-cleaning.webp"
      >
        <Link to="/contact" className={btn({ variant: "sky", size: "lg" })}>
          Enquiry Now
        </Link>
        <a href={telHref(settings.phone1)} className={btn({ variant: "light", size: "lg" })}>
          <Phone /> Call Now
        </a>
      </PageHero>

      <section className="bg-secondary py-14 sm:py-20">
        <div className="container-x">
          <div
            className="flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Service category"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  category === c
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-card text-foreground/75 hover:border-brand hover:text-brand",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((service) => (
              <ServiceCard key={service.id} service={service} detailed />
            ))}
          </div>
          {visible.length === 0 ? (
            <p className="mt-10 text-center text-muted-foreground">
              No services in this category yet.
            </p>
          ) : null}
        </div>
      </section>

      <FinalCta />
    </SiteLayout>
  );
}
