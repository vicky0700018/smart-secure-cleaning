import { Link } from "@tanstack/react-router";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { FOOTER_CREDIT, telHref, waHref } from "@/lib/site-data";
import { Logo } from "./Logo";
import { NAV_ITEMS } from "./SiteHeader";
import { WhatsAppIcon } from "./icons";

export function SiteFooter() {
  const { state } = useSite();
  const { settings, services } = state;
  const linkClass = "text-sm text-primary-foreground/75 transition-colors hover:text-sky";

  return (
    <footer className="bg-navy-gradient text-primary-foreground">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
        <div>
          <Logo name={settings.shortName} onDark />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            {settings.description}
          </p>
          <p className="mt-4 font-deva text-xl text-sky">{settings.heroHeadline}</p>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wider uppercase">Quick Links</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wider uppercase">Our Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 7).map((service) => (
              <li key={service.id}>
                <Link to="/services/$slug" params={{ slug: service.slug }} className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wider uppercase">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            {settings.phone1 ? (
              <li>
                <a
                  href={telHref(settings.phone1)}
                  className="flex items-center gap-2.5 hover:text-sky"
                >
                  <Phone className="size-4 shrink-0 text-sky" /> {settings.phone1}
                </a>
              </li>
            ) : null}
            {settings.phone2 ? (
              <li>
                <a
                  href={telHref(settings.phone2)}
                  className="flex items-center gap-2.5 hover:text-sky"
                >
                  <Phone className="size-4 shrink-0 text-sky" /> {settings.phone2}
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={waHref(settings.phone1)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-sky"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-sky" /> WhatsApp us
              </a>
            </li>
            {settings.email ? (
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2.5 hover:text-sky"
                >
                  <Mail className="size-4 shrink-0 text-sky" />
                  <span className="min-w-0 break-all">{settings.email}</span>
                </a>
              </li>
            ) : null}
            {settings.address ? (
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sky" /> {settings.address}
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-x flex flex-col items-center justify-between gap-3 pt-5 pb-20 text-center text-xs text-primary-foreground/70 md:flex-row md:py-6 md:pr-24 md:text-left">
          <p>
            © {new Date().getFullYear()} {settings.businessName}. All rights reserved.
          </p>
          <p className="font-medium text-primary-foreground/85">{FOOTER_CREDIT}</p>
          <Link to="/admin/login" className="inline-flex items-center gap-1.5 hover:text-sky">
            <Lock className="size-3.5" /> Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
