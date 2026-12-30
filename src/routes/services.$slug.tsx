import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Phone, Sparkles } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref, waHref } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { FinalCta, PageHero, ServiceCard } from "@/components/site/sections";
import { WhatsAppIcon } from "@/components/site/icons";
import { btn } from "@/components/site/btn";

export const Route = createFileRoute("/services/$slug")({
  head: () => ({
    meta: [
      { title: "Service Details | SMART & SECURE House Keeping Services" },
      {
        name: "description",
        content: "Details, features and benefits of this SMART & SECURE cleaning service.",
      },
      { property: "og:title", content: "Service Details | SMART & SECURE House Keeping Services" },
      {
        property: "og:description",
        content: "Details, features and benefits of this SMART & SECURE cleaning service.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const { state, hydrated } = useSite();
  const { settings, services } = state;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <SiteLayout>
        <section className="container-x py-24 text-center">
          {hydrated ? (
            <>
              <h1 className="text-3xl font-extrabold text-primary">Service not found</h1>
              <p className="mt-3 text-muted-foreground">
                This service is not available. Please see our full list of services.
              </p>
              <Link to="/services" className={btn({ className: "mt-6" })}>
                View All Services
              </Link>
            </>
          ) : (
            <p className="text-muted-foreground">Loading service…</p>
          )}
        </section>
      </SiteLayout>
    );
  }

  const related = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <SiteLayout>
      <PageHero
        crumb={service.title}
        title={service.title}
        text={service.short}
        image={service.image}
      >
        <Link
          to="/contact"
          search={{ service: service.title }}
          className={btn({ variant: "sky", size: "lg" })}
        >
          Enquiry Now
        </Link>
        <a href={telHref(settings.phone1)} className={btn({ variant: "light", size: "lg" })}>
          <Phone /> Call Now
        </a>
      </PageHero>

      <section className="bg-background py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <ArrowLeft className="size-4" /> All services
            </Link>
            <div className="mt-5 aspect-[16/10] overflow-hidden rounded-3xl bg-secondary shadow-lift">
              <SmartImage
                src={service.image}
                alt={service.title}
                priority
                className="size-full object-cover"
              />
            </div>
            <span className="mt-8 inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand">
              {service.category}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-primary">About {service.title}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{service.description}</p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold text-primary">What is included</h3>
                <ul className="mt-4 space-y-3">
                  {service.features.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-foreground/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">Benefits for you</h3>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-foreground/85">
                      <Sparkles className="mt-0.5 size-4 shrink-0 text-sky" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="bg-navy-gradient rounded-3xl p-7 shadow-lift">
              <h2 className="text-2xl font-extrabold text-primary-foreground">
                Book {service.title}
              </h2>
              <p className="mt-2 text-sm text-primary-foreground/80">
                Tell us about your space and we will suggest the right plan and timing.
              </p>
              <div className="mt-6 grid gap-3">
                <Link
                  to="/contact"
                  search={{ service: service.title }}
                  className={btn({ variant: "sky", size: "lg" })}
                >
                  Enquiry Now
                </Link>
                <a
                  href={telHref(settings.phone1)}
                  className={btn({ variant: "white", size: "lg" })}
                >
                  <Phone /> {settings.phone1}
                </a>
                <a
                  href={telHref(settings.phone2)}
                  className={btn({ variant: "light", size: "lg" })}
                >
                  <Phone /> {settings.phone2}
                </a>
                <a
                  href={waHref(
                    settings.phone1,
                    `Hello, I would like to enquire about ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className={btn({ variant: "whatsapp", size: "lg" })}
                >
                  <WhatsAppIcon /> WhatsApp Us
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-secondary py-14 sm:py-20">
          <div className="container-x">
            <h2 className="text-2xl font-extrabold text-primary sm:text-3xl">
              Other services you may need
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.id} service={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FinalCta />
    </SiteLayout>
  );
}
