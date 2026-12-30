import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Clock,
  IndianRupee,
  ListChecks,
  Phone,
  PhoneCall,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { FinalCta, SectionHeading, ServiceCard, Testimonials } from "@/components/site/sections";
import { btn } from "@/components/site/btn";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMART & SECURE House Keeping Services | Home & Commercial Cleaning" },
      {
        name: "description",
        content:
          "स्वच्छ घर.. सुंदर घर! Professional home cleaning, deep cleaning, one-day cleaning for 1BHK, 2BHK and 3BHK homes, and commercial housekeeping. Call 8796509631.",
      },
      { property: "og:title", content: "SMART & SECURE House Keeping Services" },
      {
        property: "og:description",
        content: "Professional Cleaning Services for a Cleaner, Healthier and Happier Living.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const ABOUT_POINTS = [
  "Experienced housekeeping team",
  "Professional cleaning standards",
  "Quality-focused services",
  "Residential and commercial cleaning",
  "Affordable cleaning packages",
  "Customer satisfaction",
];

const WHY = [
  {
    icon: Users,
    title: "Experienced Cleaning Team",
    text: "Trained, uniformed staff who know the right method for every surface.",
  },
  {
    icon: Wrench,
    title: "Professional Equipment",
    text: "Vacuum machines, scrubbers and safe cleaning solutions on every job.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Cleaning",
    text: "Room-wise checklists and a final review before we leave.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Packages",
    text: "Clear packages for 1BHK, 2BHK, 3BHK homes and offices.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Service",
    text: "On-time arrival and dependable, disciplined staff.",
  },
  {
    icon: Smile,
    title: "Customer Satisfaction",
    text: "We listen to your needs and attend to anything that is missed.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Expertise",
    text: "Homes, offices, shops, showrooms and common areas.",
  },
  {
    icon: CalendarCheck,
    title: "Convenient Booking",
    text: "Book by phone call, WhatsApp or a simple online enquiry.",
  },
];

const STEPS = [
  {
    icon: PhoneCall,
    title: "Contact Us",
    text: "Call, WhatsApp or send an enquiry with your requirement.",
  },
  {
    icon: ListChecks,
    title: "Select Your Cleaning Service",
    text: "Choose the service or package that suits your space.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Booking",
    text: "We confirm the date, time and scope of work with you.",
  },
  {
    icon: Sparkles,
    title: "Enjoy a Clean and Fresh Space",
    text: "Our team completes the work and you relax in a fresh space.",
  },
];

const ONE_DAY = [
  { name: "1BHK Cleaning", text: "Hall, bedroom, kitchen and bathroom in one visit." },
  { name: "2BHK Cleaning", text: "Two bedrooms, hall, kitchen and bathrooms the same day." },
  { name: "3BHK Cleaning", text: "A larger team for spacious homes, finished in a day." },
];

function HomePage() {
  const { state } = useSite();
  const { settings, about, services, gallery } = state;

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary">
        <SmartImage
          src={settings.heroImage}
          alt="Housekeeping professionals cleaning a modern living room"
          priority
          className="absolute inset-0 -z-20 size-full object-cover object-center sm:object-right"
        />
        <div className="absolute inset-0 -z-10 bg-primary/55 sm:bg-transparent" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="container-x py-10 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-primary-foreground uppercase sm:px-4 sm:text-xs">
              <Sparkles className="size-3.5 text-sky" /> Home &amp; Commercial Cleaning
            </p>
            <p className="mt-4 font-deva text-3xl leading-tight font-bold text-sky sm:mt-6 sm:text-5xl">
              {settings.heroHeadline}
            </p>
            <h1 className="mt-2.5 text-3xl leading-[1.12] font-extrabold text-primary-foreground sm:mt-3 sm:text-5xl lg:text-6xl">
              {settings.heroHeading}
            </h1>
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:mt-5 sm:text-lg">
              {settings.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-col items-start gap-2.5 pr-12 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:pr-0">
              <Link
                to="/services"
                className={btn({
                  variant: "sky",
                  size: "md",
                  className: "sm:h-12 sm:px-7 sm:text-base",
                })}
              >
                Explore Our Services <ArrowRight />
              </Link>
              <Link
                to="/contact"
                className={btn({
                  variant: "white",
                  size: "md",
                  className: "sm:h-12 sm:px-7 sm:text-base",
                })}
              >
                Book a Cleaning Service
              </Link>
              <a
                href={telHref(settings.phone1)}
                className={btn({
                  variant: "light",
                  size: "md",
                  className: "sm:h-12 sm:px-7 sm:text-base",
                })}
              >
                <Phone /> Call Now
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 pr-12 text-xs font-medium text-primary-foreground/85 sm:mt-10 sm:gap-x-6 sm:pr-0 sm:text-sm">
              {["Trained staff", "One-day cleaning", "Homes & offices"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-sky" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-background py-16 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
              <SmartImage
                src={about.image}
                alt="SMART & SECURE housekeeping team"
                className="size-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 hidden rounded-2xl bg-card p-5 shadow-card sm:block">
              <p className="font-deva text-xl font-bold text-brand">{settings.heroHeadline}</p>
              <p className="text-xs font-medium text-muted-foreground">
                A clean home is a beautiful home
              </p>
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="About the Company"
              title="Professional Housekeeping You Can Rely On"
              text={about.intro}
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ABOUT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-semibold text-primary"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                    <Check className="size-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/about" className={btn({ className: "mt-8" })}>
              View More <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-secondary py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Main Services"
            text="Cleaning and housekeeping services for every home size and every kind of workplace."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.slice(0, 10).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className={btn({ variant: "navy" })}>
              View All Services <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* One-day special */}
      <section className="bg-background py-16 sm:py-20">
        <div className="container-x">
          <div className="bg-navy-gradient grid overflow-hidden rounded-3xl shadow-lift lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 sm:p-10 lg:p-12">
              <p className="inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 text-xs font-bold tracking-wider text-sky-foreground uppercase">
                <Clock className="size-3.5" /> Special Service
              </p>
              <h2 className="mt-5 text-3xl font-extrabold text-primary-foreground sm:text-4xl">
                One-Day Cleaning Available!
              </h2>
              <p className="mt-4 max-w-lg text-primary-foreground/80">
                Professional and convenient cleaning services to make your home fresh, clean and
                beautiful.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {ONE_DAY.map((option) => (
                  <div
                    key={option.name}
                    className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4"
                  >
                    <p className="text-lg font-extrabold text-primary-foreground">{option.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-primary-foreground/75">
                      {option.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={telHref(settings.phone1)} className={btn({ variant: "sky", size: "lg" })}>
                  <Phone /> Call Now
                </a>
                <Link
                  to="/contact"
                  search={{ service: "One-Day Cleaning" }}
                  className={btn({ variant: "white", size: "lg" })}
                >
                  Enquiry Now
                </Link>
              </div>
            </div>
            <div className="relative min-h-64">
              <SmartImage
                src="/images/one-day-cleaning.webp"
                alt="Housekeeping team completing a one-day home cleaning"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-secondary py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Choose Us?"
            title="Cleaning Done the Professional Way"
            text="Eight reasons customers trust SMART & SECURE with their homes and workplaces."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                  <item.icon className="size-6" />
                </span>
                <h3 className="mt-4 text-base font-bold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-background py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Work"
            title="Our Work Gallery"
            text="Home interiors, kitchens, bathrooms, living rooms, offices and our team at work."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.slice(0, 8).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-secondary shadow-soft"
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/90 to-transparent p-3 pt-10 text-xs font-semibold text-primary-foreground sm:text-sm">
                  {item.category}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/gallery" className={btn({ variant: "navy" })}>
              View Full Gallery <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Simple Process"
            title="How Our Service Works"
            text="Four easy steps from your first call to a clean and fresh space."
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <span className="absolute top-5 right-5 text-4xl font-extrabold text-accent">
                  0{index + 1}
                </span>
                <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <step.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />
      <FinalCta />
    </SiteLayout>
  );
}
