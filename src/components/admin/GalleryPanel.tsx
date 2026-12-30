import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { GALLERY_CATEGORIES, uid, type GalleryItem } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SmartImage } from "@/components/site/SmartImage";
import { ConfirmDelete, EditorDialog, ImageField, PanelHeader, TextField } from "./fields";

export function GalleryPanel() {
  const { state, update } = useSite();
  const [draft, setDraft] = useState<GalleryItem | null>(null);
  const isNew = draft ? !state.gallery.some((g) => g.id === draft.id) : false;
  const set = <K extends keyof GalleryItem>(key: K, value: GalleryItem[K]) =>
    setDraft((p) => (p ? { ...p, [key]: value } : p));

  function save() {
    if (!draft) return;
    if (!draft.title.trim() || !draft.image.trim()) {
      toast.error("Image title and an image are required.");
      return;
    }
    const item = { ...draft, title: draft.title.trim() };
    update((prev) => ({
      ...prev,
      gallery: prev.gallery.some((g) => g.id === item.id)
        ? prev.gallery.map((g) => (g.id === item.id ? item : g))
        : [item, ...prev.gallery],
    }));
    toast.success(isNew ? "Image added to gallery." : "Gallery image updated.");
    setDraft(null);
  }

  return (
    <div>
      <PanelHeader
        title="Gallery"
        text="Add photos, change titles, descriptions and categories."
        action={
          <Button onClick={() => setDraft({ id: uid(), title: "", description: "", category: GALLERY_CATEGORIES[0], image: "" })}>
            <Plus /> Add Image
          </Button>
        }
      />
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {state.gallery.map((item) => (
          <li key={item.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div className="aspect-[4/3] bg-secondary">
              <SmartImage src={item.image} alt={item.title} className="size-full object-cover" />
            </div>
            <div className="p-3">
              <p className="truncate text-sm font-bold text-primary">{item.title}</p>
              <p className="truncate text-xs text-muted-foreground">{item.category}</p>
              <div className="mt-1 flex justify-end gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${item.title}`} onClick={() => setDraft(item)}>
                  <Pencil />
                </Button>
                <ConfirmDelete
                  what={item.title}
                  onConfirm={() => {
                    update((prev) => ({ ...prev, gallery: prev.gallery.filter((g) => g.id !== item.id) }));
                    toast.success("Gallery image deleted.");
                  }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
      {state.gallery.length === 0 ? <p className="mt-6 text-sm text-muted-foreground">No gallery images yet.</p> : null}

      <EditorDialog
        open={draft !== null}
        onClose={() => setDraft(null)}
        title={isNew ? "Add Gallery Image" : "Edit Gallery Image"}
        description="Gallery images appear on the Gallery page and the Home page preview."
        onSave={save}
        saveLabel={isNew ? "Add Image" : "Save Image"}
      >
        {draft ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Image title" value={draft.title} onChange={(v) => set("title", v)} />
              <div className="grid gap-1.5">
                <Label htmlFor="gallery-category">Category</Label>
                <Select value={draft.category} onValueChange={(v) => set("category", v)}>
                  <SelectTrigger id="gallery-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {GALLERY_CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <TextField label="Image description" value={draft.description} onChange={(v) => set("description", v)} />
            <ImageField label="Gallery image" value={draft.image} onChange={(v) => set("image", v)} />
          </>
        ) : null}
      </EditorDialog>
    </div>
  );
}
