import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10 shrink-0", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M32 11l17 6.5v13c0 11.5-7.4 19.6-17 23.5-9.6-3.9-17-12-17-23.5v-13z"
        className="fill-brand"
      />
      <path
        d="M32 20l2.6 7.4L42 30l-7.4 2.6L32 40l-2.6-7.4L22 30l7.4-2.6z"
        className="fill-primary-foreground"
      />
      <circle cx="42.5" cy="21.5" r="2.2" className="fill-sky" />
    </svg>
  );
}

export function Logo({ name, onDark = false }: { name: string; onDark?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <LogoMark className={onDark ? "rounded-xl ring-1 ring-primary-foreground/25" : ""} />
      <span className="min-w-0 leading-tight">
        <span
          className={cn(
            "block truncate text-base font-extrabold tracking-tight sm:text-lg",
            onDark ? "text-primary-foreground" : "text-primary",
          )}
        >
          {name}
        </span>
        <span
          className={cn(
            "block truncate text-[11px] font-semibold tracking-[0.14em] uppercase",
            onDark ? "text-sky" : "text-brand",
          )}
        >
          House Keeping Services
        </span>
      </span>
    </span>
  );
}
