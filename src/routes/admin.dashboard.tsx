import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Package,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { isAdminLoggedIn, setAdminLoggedIn } from "@/lib/admin-auth";
import { useSite } from "@/lib/site-store";
import { Logo } from "@/components/site/Logo";
import { OverviewPanel } from "@/components/admin/OverviewPanel";
import { ContentPanel } from "@/components/admin/ContentPanel";
import { ServicesPanel } from "@/components/admin/ServicesPanel";
import { PackagesPanel } from "@/components/admin/PackagesPanel";
import { GalleryPanel } from "@/components/admin/GalleryPanel";
import { EnquiriesPanel } from "@/components/admin/EnquiriesPanel";
import { TestimonialsPanel } from "@/components/admin/TestimonialsPanel";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "content", label: "Website Content", icon: FileText },
  { id: "services", label: "Services", icon: Sparkles },
  { id: "packages", label: "Packages", icon: Package },
  { id: "gallery", label: "Gallery", icon: Images },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
] as const;

export const Route = createFileRoute("/admin/dashboard")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return typeof tab === "string" && tab ? { tab } : {};
  },
  head: () => ({
    meta: [
      { title: "Admin Dashboard | SMART & SECURE House Keeping Services" },
      { name: "description", content: "Demo admin dashboard for the SMART & SECURE website." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Dashboard | SMART & SECURE" },
      {
        property: "og:description",
        content: "Demo admin dashboard for the SMART & SECURE website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const { tab } = Route.useSearch();
  const navigate = useNavigate();
  const { state, hydrated } = useSite();
  const [allowed, setAllowed] = useState(false);
  const active = TABS.find((t) => t.id === tab)?.id ?? "overview";
  const newCount = state.enquiries.filter((e) => e.status === "New").length;

  useEffect(() => {
    if (isAdminLoggedIn()) setAllowed(true);
    else void navigate({ to: "/admin/login", replace: true });
  }, [navigate]);

  function logout() {
    setAdminLoggedIn(false);
    void navigate({ to: "/admin/login" });
  }

  if (!allowed || !hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-secondary text-sm text-muted-foreground">
        Checking admin access…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-4 lg:px-5 lg:py-6">
          <Logo name={state.settings.shortName} onDark />
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sidebar-border px-3 py-1.5 text-xs font-semibold hover:bg-sidebar-accent"
            >
              <ExternalLink className="size-3.5" /> View site
            </a>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-sidebar-border px-3 py-1.5 text-xs font-semibold hover:bg-sidebar-accent"
            >
              <LogOut className="size-3.5" /> Logout
            </button>
          </div>
        </div>
        <nav
          aria-label="Admin sections"
          className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {TABS.map((t) => (
            <Link
              key={t.id}
              to="/admin/dashboard"
              search={{ tab: t.id }}
              aria-current={active === t.id ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                active === t.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <t.icon className="size-4 shrink-0" />
              {t.label}
              {t.id === "enquiries" && newCount > 0 ? (
                <span className="ml-auto rounded-full bg-success px-2 py-0.5 text-[11px] font-bold text-success-foreground">
                  {newCount}
                </span>
              ) : null}
            </Link>
          ))}
        </nav>
        <div className="hidden gap-2 border-t border-sidebar-border p-3 lg:grid">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-sidebar-foreground/80 hover:bg-sidebar-accent"
          >
            <ExternalLink className="size-4" /> View website
          </a>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-sidebar-foreground/80 hover:bg-sidebar-accent"
          >
            <LogOut className="size-4" /> Logout
          </button>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <p className="mb-6 rounded-xl border border-sky/40 bg-accent px-4 py-2.5 text-xs font-medium text-accent-foreground">
          Demo admin panel: changes are saved in this browser only and appear on the website
          immediately.
        </p>
        {active === "overview" ? <OverviewPanel /> : null}
        {active === "content" ? <ContentPanel /> : null}
        {active === "services" ? <ServicesPanel /> : null}
        {active === "packages" ? <PackagesPanel /> : null}
        {active === "gallery" ? <GalleryPanel /> : null}
        {active === "enquiries" ? <EnquiriesPanel /> : null}
        {active === "testimonials" ? <TestimonialsPanel /> : null}
      </main>
    </div>
  );
}
