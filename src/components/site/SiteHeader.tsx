import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/site-data";
import { Logo } from "./Logo";
import { btn } from "./btn";

export const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/packages", label: "Service Packages" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const { state } = useSite();
  const { settings } = state;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 shadow-soft backdrop-blur-md">
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <span className="font-deva text-sm text-sky">{settings.heroHeadline}</span>
          <span className="flex items-center gap-5">
            {settings.phone1 ? (
              <a
                href={telHref(settings.phone1)}
                className="flex items-center gap-1.5 hover:text-sky"
              >
                <Phone className="size-3.5" /> {settings.phone1}
              </a>
            ) : null}
            {settings.phone2 ? (
              <a
                href={telHref(settings.phone2)}
                className="flex items-center gap-1.5 hover:text-sky"
              >
                <Phone className="size-3.5" /> {settings.phone2}
              </a>
            ) : null}
          </span>
        </div>
      </div>

      <div className="container-x flex h-16 items-center justify-between gap-3 sm:h-[4.5rem] sm:gap-4">
        <Link to="/" className="min-w-0" aria-label={`${settings.businessName} home`}>
          <Logo name={settings.shortName} />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap text-foreground/75 transition-colors hover:bg-accent hover:text-primary xl:px-3.5 xl:text-sm"
              activeProps={{ className: "bg-accent text-brand", "aria-current": "page" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={telHref(settings.phone1)}
            className={btn({
              variant: "outline",
              size: "sm",
              className: "hidden sm:inline-flex xl:h-11 xl:px-5 xl:text-sm",
            })}
          >
            <Phone /> {settings.phone1}
          </a>
          <Link
            to="/contact"
            className={btn({
              size: "sm",
              className: "hidden md:inline-flex xl:h-11 xl:px-5 xl:text-sm",
            })}
          >
            Enquiry
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-accent sm:size-11 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-foreground/80 hover:bg-accent"
                activeProps={{ className: "bg-accent text-brand", "aria-current": "page" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
              <a href={telHref(settings.phone1)} className={btn({ variant: "outline" })}>
                <Phone /> Call {settings.phone1}
              </a>
              <Link to="/contact" onClick={() => setOpen(false)} className={btn()}>
                Enquiry Now
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
