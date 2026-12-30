import { useState } from "react";
import { Check, ExternalLink, Eye, Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { uid, type CleaningPackage } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SmartImage } from "@/components/site/SmartImage";
import {
  AreaField,
  cleanLines,
  ConfirmDelete,
  EditorDialog,
  ImageField,
  LinesField,
  PanelHeader,
  TextField,
} from "./fields";

export function PackagesPanel() {
  const { state, update } = useSite();
  const [draft, setDraft] = useState<CleaningPackage | null>(null);
  const [viewing, setViewing] = useState<CleaningPackage | null>(null);
  const isNew = draft ? !state.packages.some((p) => p.id === draft.id) : false;
  const set = <K extends keyof CleaningPackage>(key: K, value: CleaningPackage[K]) =>
    setDraft((p) => (p ? { ...p, [key]: value } : p));

  function save() {
    if (!draft) return;
    if (!draft.name.trim() || !draft.price.trim()) {
      toast.error("Package name and price are required.");
      return;
    }
    const item = { ...draft, name: draft.name.trim(), includes: cleanLines(draft.includes) };
    update((prev) => ({
      ...prev,
      packages: prev.packages.some((p) => p.id === item.id)
        ? prev.packages.map((p) => (p.id === item.id ? item : p))
        : [...prev.packages, item],
    }));
    toast.success(isNew ? "Package added." : "Package updated.");
    setDraft(null);
  }

  return (
    <div>
      <PanelHeader
        title="Packages"
        text="Manage cleaning packages, indicative prices and included services."
        action={
          <Button
            onClick={() =>
              setDraft({
                id: uid(),
                name: "",
                image: "/images/2bhk-cleaning.webp",
                details: "",
                includes: [],
                price: "",
                enabled: true,
              })
            }
          >
            <Plus /> Add Package
          </Button>
        }
      />
      <ul className="grid gap-3">
        {state.packages.map((pkg) => (
          <li
            key={pkg.id}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-3 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)_auto]"
          >
            <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-16 sm:w-24">
              <SmartImage src={pkg.image} alt="" className="size-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-bold text-primary">{pkg.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {pkg.price} · {pkg.includes.length} included services
              </p>
            </div>
            <div className="col-span-2 flex flex-wrap items-center justify-end gap-1.5 sm:col-span-1">
              <label className="mr-1 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                {pkg.enabled ? "Shown" : "Hidden"}
                <Switch
                  checked={pkg.enabled}
                  aria-label={`Show ${pkg.name} on website`}
                  onCheckedChange={(checked) =>
                    update((prev) => ({
                      ...prev,
                      packages: prev.packages.map((p) =>
                        p.id === pkg.id ? { ...p, enabled: checked } : p,
                      ),
                    }))
                  }
                />
              </label>
              <Button
                variant="outline"
                size="sm"
                aria-label={`View ${pkg.name}`}
                onClick={() => setViewing(pkg)}
              >
                <Eye /> View
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Edit ${pkg.name}`}
                onClick={() => setDraft(pkg)}
              >
                <Pencil />
              </Button>
              <ConfirmDelete
                what={pkg.name}
                onConfirm={() => {
                  update((prev) => ({
                    ...prev,
                    packages: prev.packages.filter((p) => p.id !== pkg.id),
                  }));
                  toast.success("Package deleted.");
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      {state.packages.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No packages yet.</p>
      ) : null}

      <EditorDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : "Package Details"}
        description="Package details and included services."
        footerActions={
          viewing ? (
            <>
              <Button asChild variant="outline">
                <a href="/packages" target="_blank" rel="noreferrer">
                  <ExternalLink /> Open Packages Page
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
                <Pencil /> Edit Package
              </Button>
            </>
          ) : undefined
        }
      >
        {viewing ? (
          <div className="grid gap-4 text-sm">
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border bg-secondary">
              <SmartImage
                src={viewing.image}
                alt={viewing.name}
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-secondary p-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">Indicative Price</p>
                <p className="text-2xl font-extrabold text-brand">{viewing.price}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  viewing.enabled ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                }`}
              >
                {viewing.enabled ? "Shown on website" : "Hidden"}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Cleaning details</p>
              <p className="mt-1 leading-relaxed text-foreground/85">
                {viewing.details || "No details provided."}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                Included services ({viewing.includes.length})
              </p>
              {viewing.includes.length > 0 ? (
                <ul className="mt-2 space-y-1.5">
                  {viewing.includes.map((item) => (
                    <li key={item} className="flex gap-2 text-foreground/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" /> {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">No included services listed.</p>
              )}
            </div>
          </div>
        ) : null}
      </EditorDialog>

      <EditorDialog
        open={draft !== null}
        onClose={() => setDraft(null)}
        title={isNew ? "Add Package" : "Edit Package"}
        description="Prices are shown on the website as indicative demo prices."
        onSave={save}
        saveLabel={isNew ? "Add Package" : "Save Package"}
      >
        {draft ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Package name" value={draft.name} onChange={(v) => set("name", v)} />
              <TextField
                label="Price"
                value={draft.price}
                onChange={(v) => set("price", v)}
                placeholder="₹1,499 onwards"
              />
            </div>
            <AreaField
              label="Cleaning details"
              value={draft.details}
              onChange={(v) => set("details", v)}
            />
            <LinesField
              label="Included services"
              value={draft.includes}
              onChange={(v) => set("includes", v)}
            />
            <ImageField
              label="Package image"
              value={draft.image}
              onChange={(v) => set("image", v)}
            />
            <label className="flex items-center gap-3 text-sm font-semibold text-primary">
              <Switch
                checked={draft.enabled}
                onCheckedChange={(checked) => set("enabled", checked)}
              />
              Show this package on the website
            </label>
          </>
        ) : null}
      </EditorDialog>
    </div>
  );
}
