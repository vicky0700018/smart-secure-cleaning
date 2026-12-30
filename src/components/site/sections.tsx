import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, Phone, Quote, Star } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useSite } from "@/lib/site-store";
import { telHref, waHref, type CleaningPackage, type Service } from "@/lib/site-data";
import { SmartImage } from "./SmartImage";
import { WhatsAppIcon } from "./icons";
import { btn } from "./btn";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  onDark?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-bold tracking-[0.2em] uppercase",
            onDark ? "text-sky" : "text-brand",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-3 text-3xl font-extrabold sm:text-4xl",
          onDark ? "text-primary-foreground" : "text-primary",
        )}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            onDark ? "text-primary-foreground/80" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  title,
  text,
  image,
  crumb,
  children,
}: {
  title: string;
  text: string;
  image: string;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <SmartImage
        src={image}
        alt=""
        priority
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-primary/50 sm:bg-transparent" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="container-x py-14 sm:py-20 lg:py-24">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm text-primary-foreground/75"
        >
          <Link to="/" className="hover:text-sky">
            Home
          </Link>
          <ChevronRight className="size-4" />
          <span className="font-semibold text-sky">{crumb}</span>
        </nav>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-primary-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          {text}
        </p>
        {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

export function ServiceCard({
  service,
  detailed = false,
}: {
  service: Service;
  detailed?: boolean;
}) {
  const { state } = useSite();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <SmartImage
          src={service.image}
          alt={service.title}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-bold text-brand shadow-soft">
          {service.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-primary">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {detailed ? service.description : service.short}
        </p>
        {detailed ? (
          <ul className="mt-4 space-y-2">
            {[...service.features.slice(0, 3), ...service.benefits.slice(0, 1)].map((item) => (
              <li key={item} className="flex gap-2 text-sm text-foreground/85">
                <Check className="mt-0.5 size-4 shrink-0 text-success" /> {item}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link
            to="/services/$slug"
            params={{ slug: service.slug }}
            className={btn({ variant: "outline", size: "sm" })}
          >
            View Details <ArrowRight />
          </Link>
          <Link to="/contact" search={{ service: service.title }} className={btn({ size: "sm" })}>
            Enquiry Now
          </Link>
          {detailed ? (
            <a
              href={telHref(state.settings.phone1)}
              className={btn({ variant: "sky", size: "sm" })}
            >
              <Phone /> Call Now
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function PackageCard({ pkg }: { pkg: CleaningPackage }) {
  const { state } = useSite();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <SmartImage
          src={pkg.image}
          alt={pkg.name}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-primary">{pkg.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pkg.details}</p>
        <div className="mt-4 rounded-xl bg-secondary px-4 py-3">
          <p className="text-2xl font-extrabold text-brand">{pkg.price}</p>
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            Indicative demo price. Final quote is confirmed after enquiry.
          </p>
        </div>
        <p className="mt-5 text-xs font-bold tracking-wider text-primary uppercase">
          Included services
        </p>
        <ul className="mt-3 space-y-2">
          {pkg.includes.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-foreground/85">
              <Check className="mt-0.5 size-4 shrink-0 text-success" /> {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Link
            to="/contact"
            search={{ service: pkg.name }}
            className={btn({ className: "flex-1" })}
          >
            Enquiry Now
          </Link>
          <a
            href={telHref(state.settings.phone1)}
            className={btn({ variant: "outline", className: "flex-1" })}
          >
            <Phone /> Call Now
          </a>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  const { state } = useSite();
  const items = state.testimonials.filter((t) => t.enabled);
  if (items.length === 0) return null;
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Customer Feedback"
          title="What Customers Say"
          text="Sample testimonials shown for demonstration. They are illustrative and not verified customer reviews."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((t) => (
            <figure
              key={t.id}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <Quote className="size-7 text-sky" />
                <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand uppercase">
                  Sample review
                </span>
              </div>
              <div className="mt-4 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={cn(
                      "size-4",
                      n <= t.rating ? "fill-warning text-warning" : "text-border",
                    )}
                  />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-bold text-primary">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { state } = useSite();
  const { settings } = state;
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="container-x">
        <div className="bg-navy-gradient overflow-hidden rounded-3xl px-6 py-12 text-center shadow-lift sm:px-12 sm:py-16">
          <p className="font-deva text-2xl text-sky">{settings.heroHeadline}</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold text-primary-foreground sm:text-4xl">
            Ready for a Cleaner and Healthier Space?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Call us, message us on WhatsApp or send an enquiry. Our team will help you choose the
            right cleaning service.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={telHref(settings.phone1)} className={btn({ variant: "sky", size: "lg" })}>
              <Phone /> Call Now
            </a>
            <a
              href={waHref(settings.phone1)}
              target="_blank"
              rel="noreferrer"
              className={btn({ variant: "whatsapp", size: "lg" })}
            >
              <WhatsAppIcon /> WhatsApp Us
            </a>
            <Link to="/contact" className={btn({ variant: "white", size: "lg" })}>
              Send Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
