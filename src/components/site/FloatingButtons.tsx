import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useSite } from "@/lib/site-store";
import { telHref, waHref } from "@/lib/site-data";
import { InstagramIcon, WhatsAppIcon } from "./icons";

function FloatingLink({
  href,
  label,
  className,
  external,
  children,
}: {
  href: string;
  label: string;
  className: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`group relative flex size-10 items-center justify-center rounded-full shadow-lift ring-2 ring-background transition-transform duration-200 hover:scale-110 sm:size-13 ${className}`}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full mr-3 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-primary-foreground opacity-0 shadow-soft transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </a>
  );
}

export function FloatingButtons() {
  const { state } = useSite();
  const { settings } = state;
  // No Instagram profile is invented: until the admin saves one, the button opens Instagram itself.
  const instagramUrl = settings.instagram.trim() || "https://www.instagram.com/";

  return (
    <div className="fixed right-2.5 bottom-3 z-50 flex flex-col gap-2 sm:right-6 sm:bottom-6 sm:gap-3">
      <FloatingLink
        href={instagramUrl}
        label="Instagram"
        external
        className="bg-primary text-primary-foreground"
      >
        <InstagramIcon className="size-5 sm:size-6" />
      </FloatingLink>
      <FloatingLink
        href={waHref(settings.phone1)}
        label="WhatsApp"
        external
        className="bg-success text-success-foreground"
      >
        <WhatsAppIcon className="size-5 sm:size-7" />
      </FloatingLink>
      <FloatingLink
        href={telHref(settings.phone1)}
        label="Call Now"
        className="bg-sky text-sky-foreground"
      >
        <Phone className="size-5 sm:size-6" />
      </FloatingLink>
    </div>
  );
}
