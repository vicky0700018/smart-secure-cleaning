import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSite } from "@/lib/site-store";
import { GALLERY_CATEGORIES } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { FinalCta, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | SMART & SECURE House Keeping Services" },
      {
        name: "description",
        content:
          "Photos of home, office, kitchen, bathroom and living room cleaning, our professional team, equipment and before-and-after results.",
      },
      { property: "og:title", content: "Our Work Gallery | SMART & SECURE" },
      { property: "og:description", content: "See our cleaning work, team and equipment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { state } = useSite();
  const [category, setCategory] = useState("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const items =
    category === "All" ? state.gallery : state.gallery.filter((g) => g.category === category);
  const activeIndex = items.findIndex((g) => g.id === activeId);
  const active = activeIndex >= 0 ? items[activeIndex] : undefined;

  const step = (delta: number) => {
    if (items.length === 0 || activeIndex < 0) return;
    const next = items[(activeIndex + delta + items.length) % items.length];
    if (next) setActiveId(next.id);
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  return (
    <SiteLayout>
      <PageHero
        crumb="Gallery"
        title="Our Work Gallery"
        text="A look at our cleaning work across homes and offices, our team and the equipment we use."
        image="/images/kitchen-cleaning.webp"
      />
      <section className="bg-secondary py-14 sm:py-20">
        <div className="container-x">
          <div
            className="flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Gallery category"
          >
            {["All", ...GALLERY_CATEGORIES].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  category === c
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-card text-foreground/75 hover:border-brand hover:text-brand",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div
            className="mt-10 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            data-testid="gallery-grid"
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-label={`Open image: ${item.title}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-card text-left shadow-soft transition-shadow hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-primary/90 via-primary/10 to-transparent p-3 opacity-100 transition-opacity sm:p-4">
                  <span className="text-[11px] font-bold tracking-wider text-sky uppercase">
                    {item.category}
                  </span>
                  <span className="line-clamp-2 text-sm font-semibold text-primary-foreground">
                    {item.title}
                  </span>
                </span>
                <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="size-4" />
                </span>
              </button>
            ))}
          </div>
          {items.length === 0 ? (
            <p className="mt-10 text-center text-muted-foreground">
              No images in this category yet.
            </p>
          ) : null}
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Images are representative photographs used for this demonstration website.
          </p>
        </div>
      </section>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-primary/95 p-4"
          onClick={() => setActiveId(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setActiveId(null)}
            className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 flex size-11 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 sm:left-6"
          >
            <ChevronLeft className="size-6" />
          </button>
          <figure className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <SmartImage
              src={active.image}
              alt={active.title}
              priority
              className="max-h-[75vh] w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="text-lg font-bold text-primary-foreground">{active.title}</p>
              <p className="mt-1 text-sm text-primary-foreground/75">
                {active.category}
                {active.description ? ` · ${active.description}` : ""}
              </p>
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 flex size-11 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 sm:right-6"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      ) : null}

      <FinalCta />
    </SiteLayout>
  );
}
