import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Check, Eye, HeartHandshake, Phone, Target, Users } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { FinalCta, PageHero, SectionHeading } from "@/components/site/sections";
import { btn } from "@/components/site/btn";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | SMART & SECURE House Keeping Services" },
      {
        name: "description",
        content:
          "Learn about SMART & SECURE House Keeping Services: our mission, vision, cleaning philosophy, professional team and quality commitment.",
      },
      { property: "og:title", content: "About SMART & SECURE House Keeping Services" },
      {
        property: "og:description",
        content: "Our mission, vision, professional team and commitment to quality cleaning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { state } = useSite();
  const { settings, about } = state;

  const pillars = [
    { icon: Target, title: "Our Mission", text: about.mission },
    { icon: Eye, title: "Our Vision", text: about.vision },
    { icon: HeartHandshake, title: "Our Cleaning Philosophy", text: about.philosophy },
  ];

  return (
    <SiteLayout>
      <PageHero
        crumb="About Us"
        title="About SMART & SECURE"
        text="A professional housekeeping team for homes, offices and commercial spaces."
        image={about.image}
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Company Introduction"
              title={settings.businessName}
            />
            <p className="mt-5 leading-relaxed text-muted-foreground">{about.intro}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{settings.description}</p>
            {settings.serviceArea ? (
              <p className="mt-4 text-sm font-semibold text-primary">
                Service area:{" "}
                <span className="font-medium text-muted-foreground">{settings.serviceArea}</span>
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/services" className={btn()}>
                Explore Our Services
              </Link>
              <a href={telHref(settings.phone1)} className={btn({ variant: "outline" })}>
                <Phone /> Call Now
              </a>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
            <SmartImage
              src={about.image}
              alt="SMART & SECURE housekeeping team"
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="What Drives Us" title="Mission, Vision & Philosophy" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-card p-7 shadow-card"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <pillar.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-primary">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-lift lg:order-1">
            <SmartImage
              src={about.teamImage}
              alt="Housekeeping supervisor with cleaning staff"
              className="size-full object-cover"
            />
          </div>
          <div className="grid gap-8">
            <div className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-brand">
                <Users className="size-6" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-primary">Our Professional Team</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{about.team}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-brand">
                <BadgeCheck className="size-6" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-primary">Quality Commitment</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{about.quality}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-gradient py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            onDark
            eyebrow="Why Customers Choose Us"
            title="Why Choose SMART & SECURE"
            text="Dependable people, proper equipment and a clear focus on your satisfaction."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.whyChoose.map((reason) => (
              <li
                key={reason}
                className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-5 text-sm font-semibold text-primary-foreground"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sky text-sky-foreground">
                  <Check className="size-4" />
                </span>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </SiteLayout>
  );
}
