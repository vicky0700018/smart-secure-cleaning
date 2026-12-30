import { useState } from "react";
import { Check, ExternalLink, Eye, Pencil, Plus, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { slugify, uid, type Service } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SmartImage } from "@/components/site/SmartImage";
import {
  AreaField,
  Card,
  cleanLines,
  ConfirmDelete,
  EditorDialog,
  ImageField,
  LinesField,
  PanelHeader,
  TextField,
} from "./fields";

export function ServicesPanel() {
  const { state, update } = useSite();
  const [draft, setDraft] = useState<Service | null>(null);
  const [viewing, setViewing] = useState<Service | null>(null);
  const [newCategory, setNewCategory] = useState("");
  const isNew = draft ? !state.services.some((s) => s.id === draft.id) : false;
  const set = <K extends keyof Service>(key: K, value: Service[K]) =>
    setDraft((p) => (p ? { ...p, [key]: value } : p));

  function startAdd() {
    setDraft({
      id: uid(),
      slug: "",
      title: "",
      category: state.serviceCategories[0] ?? "General",
      short: "",
      description: "",
      features: [],
      benefits: [],
      image: "/images/home-cleaning.webp",
    });
  }

  function save() {
    if (!draft) return;
    if (!draft.title.trim() || !draft.short.trim()) {
      toast.error("Service name and short description are required.");
      return;
    }
    const others = state.services.filter((s) => s.id !== draft.id);
    let slug = draft.slug || slugify(draft.title);
    let n = 2;
    while (others.some((s) => s.slug === slug)) slug = `${slugify(draft.title)}-${n++}`;
    const item: Service = {
      ...draft,
      slug,
      title: draft.title.trim(),
      description: draft.description.trim() || draft.short.trim(),
      features: cleanLines(draft.features),
      benefits: cleanLines(draft.benefits),
    };
    update((prev) => ({
      ...prev,
      services: prev.services.some((s) => s.id === item.id)
        ? prev.services.map((s) => (s.id === item.id ? item : s))
        : [...prev.services, item],
    }));
    toast.success(isNew ? "Service added." : "Service updated.");
    setDraft(null);
  }

  function addCategory() {
    const name = newCategory.trim();
    if (!name) return;
    if (state.serviceCategories.some((c) => c.toLowerCase() === name.toLowerCase())) {
      toast.error("This category already exists.");
      return;
    }
    update((prev) => ({ ...prev, serviceCategories: [...prev.serviceCategories, name] }));
    setNewCategory("");
    toast.success("Category added.");
  }

  function removeCategory(name: string) {
    if (state.services.some((s) => s.category === name)) {
      toast.error("Move its services to another category before removing it.");
      return;
    }
    update((prev) => ({
      ...prev,
      serviceCategories: prev.serviceCategories.filter((c) => c !== name),
    }));
    toast.success("Category removed.");
  }

  return (
    <div>
      <PanelHeader
        title="Services"
        text="Add, edit and remove the services shown on the website."
        action={
          <Button onClick={startAdd}>
            <Plus /> Add Service
          </Button>
        }
      />

      <Card title="Service Categories">
        <div className="flex flex-wrap gap-2">
          {state.serviceCategories.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent py-1 pr-1.5 pl-3 text-sm font-semibold text-brand"
            >
              {c}
              <button
                type="button"
                aria-label={`Remove category ${c}`}
                onClick={() => removeCategory(c)}
                className="flex size-5 items-center justify-center rounded-full hover:bg-brand/15"
              >
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
        <form
          className="mt-4 flex max-w-sm gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            addCategory();
          }}
        >
          <Input
            aria-label="New category name"
            placeholder="New category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <Button type="submit" variant="outline">
            Add
          </Button>
        </form>
      </Card>

      <ul className="mt-6 grid gap-3">
        {state.services.map((service) => (
          <li
            key={service.id}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-3 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)_auto]"
          >
            <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-16 sm:w-24">
              <SmartImage src={service.image} alt="" className="size-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-bold text-primary">{service.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {service.category} · {service.short}
              </p>
            </div>
            <div className="col-span-2 flex flex-wrap justify-end gap-1.5 sm:col-span-1">
              <Button
                variant="outline"
                size="sm"
                aria-label={`View ${service.title}`}
                onClick={() => setViewing(service)}
              >
                <Eye /> View
              </Button>
              <Button
                asChild
                variant="ghost"
                size="icon"
                aria-label={`Open ${service.title} on website`}
              >
                <a href={`/services/${service.slug}`} target="_blank" rel="noreferrer">
                  <ExternalLink />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Edit ${service.title}`}
                onClick={() => setDraft(service)}
              >
                <Pencil />
              </Button>
              <ConfirmDelete
                what={service.title}
                onConfirm={() => {
                  update((prev) => ({
                    ...prev,
                    services: prev.services.filter((s) => s.id !== service.id),
                  }));
                  toast.success("Service deleted.");
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      {state.services.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">
          No services yet. Add your first service.
        </p>
      ) : null}

      <EditorDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.title : "Service Details"}
        description="Preview of how this service is configured on the website."
        footerActions={
          viewing ? (
            <>
              <Button asChild variant="outline">
                <a href={`/services/${viewing.slug}`} target="_blank" rel="noreferrer">
                  <ExternalLink /> Open Live Page
                </a>
              </Button>
              <Button
                type="button"
                onClick={() => {
                  const current = viewing;
                  setViewing(null);
                  setDraft(current);
                }}
              >
                <Pencil /> Edit Service
              </Button>
            </>
          ) : undefined
        }
      >
        {viewing ? (
          <div className="grid gap-4 text-sm">
            <div className="aspect-[16/9] overflow-hidden rounded-xl border border-border bg-secondary">
              <SmartImage
                src={viewing.image}
                alt={viewing.title}
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand">
                {viewing.category}
              </span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                /services/{viewing.slug}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Short description</p>
              <p className="mt-1 font-medium text-primary">{viewing.short}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Detailed description</p>
              <p className="mt-1 leading-relaxed text-foreground/85">{viewing.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  Features ({viewing.features.length})
                </p>
                {viewing.features.length > 0 ? (
                  <ul className="mt-2 space-y-1.5">
                    {viewing.features.map((f) => (
                      <li key={f} className="flex gap-2 text-foreground/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-success" /> {f}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-xs text-muted-foreground">No features listed.</p>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  Benefits ({viewing.benefits.length})
                </p>
                {viewing.benefits.length > 0 ? (
                  <ul className="mt-2 space-y-1.5">
                    {viewing.benefits.map((b) => (
                      <li key={b} className="flex gap-2 text-foreground/85">
                        <Sparkles className="mt-0.5 size-4 shrink-0 text-sky" /> {b}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-xs text-muted-foreground">No benefits listed.</p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </EditorDialog>

      <EditorDialog
        open={draft !== null}
        onClose={() => setDraft(null)}
        title={isNew ? "Add Service" : "Edit Service"}
        description="These details appear on the Services page and the service's own page."
        onSave={save}
        saveLabel={isNew ? "Add Service" : "Save Service"}
      >
        {draft ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Service name"
                value={draft.title}
                onChange={(v) => set("title", v)}
              />
              <div className="grid gap-1.5">
                <Label htmlFor="service-category">Category</Label>
                <Select value={draft.category} onValueChange={(v) => set("category", v)}>
                  <SelectTrigger id="service-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from(new Set([...state.serviceCategories, draft.category])).map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <TextField
              label="Short description"
              value={draft.short}
              onChange={(v) => set("short", v)}
            />
            <AreaField
              label="Detailed description"
              rows={4}
              value={draft.description}
              onChange={(v) => set("description", v)}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <LinesField
                label="Features"
                value={draft.features}
                onChange={(v) => set("features", v)}
              />
              <LinesField
                label="Benefits"
                value={draft.benefits}
                onChange={(v) => set("benefits", v)}
              />
            </div>
            <ImageField
              label="Service image"
              value={draft.image}
              onChange={(v) => set("image", v)}
            />
          </>
        ) : null}
      </EditorDialog>
    </div>
  );
}
