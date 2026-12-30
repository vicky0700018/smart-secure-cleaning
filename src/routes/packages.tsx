import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { SiteLayout } from "@/components/site/SiteLayout";
import { FinalCta, PackageCard, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Cleaning Packages | SMART & SECURE House Keeping Services" },
      {
        name: "description",
        content:
          "Cleaning packages for 1BHK, 2BHK and 3BHK homes, full home deep cleaning, office cleaning and one-day cleaning with indicative prices.",
      },
      { property: "og:title", content: "Cleaning Packages | SMART & SECURE" },
      {
        property: "og:description",
        content: "Compare home and office cleaning packages and send an enquiry for a quote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const { state } = useSite();
  const packages = state.packages.filter((p) => p.enabled);

  return (
    <SiteLayout>
      <PageHero
        crumb="Service Packages"
        title="Cleaning Service Packages"
        text="Clear packages for every home size and for offices. Choose one and send an enquiry for your quote."
        image="/images/3bhk-cleaning.webp"
      />
      <section className="bg-secondary py-14 sm:py-20">
        <div className="container-x">
          <div className="mx-auto flex max-w-3xl gap-3 rounded-2xl border border-sky/40 bg-accent p-4 text-sm text-accent-foreground">
            <Info className="mt-0.5 size-5 shrink-0 text-brand" />
            <p>
              Prices shown are indicative demo prices and are not confirmed quotations. The final
              price depends on the size and condition of the space and is confirmed after enquiry.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
          {packages.length === 0 ? (
            <p className="mt-10 text-center text-muted-foreground">
              Packages will be available soon.
            </p>
          ) : null}
        </div>
      </section>
      <FinalCta />
    </SiteLayout>
  );
}
