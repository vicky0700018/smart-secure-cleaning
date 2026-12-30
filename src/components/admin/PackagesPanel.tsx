import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { uid, type CleaningPackage } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SmartImage } from "@/components/site/SmartImage";
import { AreaField, cleanLines, ConfirmDelete, EditorDialog, ImageField, LinesField, PanelHeader, TextField } from "./fields";

export function PackagesPanel() {
  const { state, update } = useSite();
  const [draft, setDraft] = useState<CleaningPackage | null>(null);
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
              setDraft({ id: uid(), name: "", image: "/images/2bhk-cleaning.webp", details: "", includes: [], price: "", enabled: true })
            }
          >
            <Plus /> Add Package
          </Button>
        }
      />
      <ul className="grid gap-3">
        {state.packages.map((pkg) => (
          <li key={pkg.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-3 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)_auto]">
            <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-16 sm:w-24">
              <SmartImage src={pkg.image} alt="" className="size-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-bold text-primary">{pkg.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {pkg.price} · {pkg.includes.length} included services
              </p>
            </div>
            <div className="col-span-2 flex items-center justify-end gap-1 sm:col-span-1">
              <label className="mr-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                {pkg.enabled ? "Shown" : "Hidden"}
                <Switch
                  checked={pkg.enabled}
                  aria-label={`Show ${pkg.name} on website`}
                  onCheckedChange={(checked) =>
                    update((prev) => ({
                      ...prev,
                      packages: prev.packages.map((p) => (p.id === pkg.id ? { ...p, enabled: checked } : p)),
                    }))
                  }
                />
              </label>
              <Button variant="ghost" size="icon" aria-label={`Edit ${pkg.name}`} onClick={() => setDraft(pkg)}>
                <Pencil />
              </Button>
              <ConfirmDelete
                what={pkg.name}
                onConfirm={() => {
                  update((prev) => ({ ...prev, packages: prev.packages.filter((p) => p.id !== pkg.id) }));
                  toast.success("Package deleted.");
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      {state.packages.length === 0 ? <p className="mt-6 text-sm text-muted-foreground">No packages yet.</p> : null}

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
              <TextField label="Price" value={draft.price} onChange={(v) => set("price", v)} placeholder="₹1,499 onwards" />
            </div>
            <AreaField label="Cleaning details" value={draft.details} onChange={(v) => set("details", v)} />
            <LinesField label="Included services" value={draft.includes} onChange={(v) => set("includes", v)} />
            <ImageField label="Package image" value={draft.image} onChange={(v) => set("image", v)} />
            <label className="flex items-center gap-3 text-sm font-semibold text-primary">
              <Switch checked={draft.enabled} onCheckedChange={(checked) => set("enabled", checked)} />
              Show this package on the website
            </label>
          </>
        ) : null}
      </EditorDialog>
    </div>
  );
}
