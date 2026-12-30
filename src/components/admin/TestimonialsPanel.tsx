import { useState } from "react";
import { Eye, Pencil, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { uid, type Testimonial } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AreaField, ConfirmDelete, EditorDialog, PanelHeader, TextField } from "./fields";

export function TestimonialsPanel() {
  const { state, update } = useSite();
  const [draft, setDraft] = useState<Testimonial | null>(null);
  const [viewing, setViewing] = useState<Testimonial | null>(null);
  const isNew = draft ? !state.testimonials.some((t) => t.id === draft.id) : false;
  const set = <K extends keyof Testimonial>(key: K, value: Testimonial[K]) =>
    setDraft((p) => (p ? { ...p, [key]: value } : p));

  function save() {
    if (!draft) return;
    if (!draft.name.trim() || !draft.text.trim()) {
      toast.error("Name and testimonial text are required.");
      return;
    }
    const item = { ...draft, name: draft.name.trim(), text: draft.text.trim() };
    update((prev) => ({
      ...prev,
      testimonials: prev.testimonials.some((t) => t.id === item.id)
        ? prev.testimonials.map((t) => (t.id === item.id ? item : t))
        : [...prev.testimonials, item],
    }));
    toast.success(isNew ? "Testimonial added." : "Testimonial updated.");
    setDraft(null);
  }

  return (
    <div>
      <PanelHeader
        title="Testimonials"
        text="Sample testimonials shown on the Home page. They are labelled as sample reviews."
        action={
          <Button
            onClick={() =>
              setDraft({ id: uid(), name: "", role: "", rating: 5, text: "", enabled: true })
            }
          >
            <Plus /> Add Testimonial
          </Button>
        }
      />
      <ul className="grid gap-3">
        {state.testimonials.map((t) => (
          <li
            key={t.id}
            className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 font-bold text-primary">
                {t.name}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Star className="size-3.5 fill-warning text-warning" /> {t.rating}/5 · {t.role}
                </span>
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{t.text}</p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-1.5">
              <label className="mr-1 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                {t.enabled ? "Shown" : "Hidden"}
                <Switch
                  checked={t.enabled}
                  aria-label={`Show testimonial from ${t.name}`}
                  onCheckedChange={(checked) =>
                    update((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((x) =>
                        x.id === t.id ? { ...x, enabled: checked } : x,
                      ),
                    }))
                  }
                />
              </label>
              <Button
                variant="outline"
                size="sm"
                aria-label={`View testimonial from ${t.name}`}
                onClick={() => setViewing(t)}
              >
                <Eye /> View
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Edit testimonial from ${t.name}`}
                onClick={() => setDraft(t)}
              >
                <Pencil />
              </Button>
              <ConfirmDelete
                what={`testimonial from ${t.name}`}
                onConfirm={() => {
                  update((prev) => ({
                    ...prev,
                    testimonials: prev.testimonials.filter((x) => x.id !== t.id),
                  }));
                  toast.success("Testimonial deleted.");
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      {state.testimonials.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No testimonials yet.</p>
      ) : null}

      <EditorDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : "Testimonial Details"}
        description="Sample testimonial preview as shown on the Home page."
        footerActions={
          viewing ? (
            <Button
              type="button"
              onClick={() => {
                const current = viewing;
                setViewing(null);
                setDraft(current);
              }}
            >
              <Pencil /> Edit Testimonial
            </Button>
          ) : undefined
        }
      >
        {viewing ? (
          <div className="grid gap-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-base font-bold text-primary">{viewing.name}</p>
                <p className="text-xs text-muted-foreground">{viewing.role || "Customer"}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  viewing.enabled ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                }`}
              >
                {viewing.enabled ? "Shown on website" : "Hidden"}
              </span>
            </div>
            <div
              className="flex items-center gap-1"
              aria-label={`${viewing.rating} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`size-4 ${n <= viewing.rating ? "fill-warning text-warning" : "text-border"}`}
                />
              ))}
              <span className="ml-2 text-xs font-semibold text-muted-foreground">
                {viewing.rating}/5 · Sample review
              </span>
            </div>
            <blockquote className="rounded-xl bg-secondary p-4 leading-relaxed text-foreground">
              “{viewing.text}”
            </blockquote>
          </div>
        ) : null}
      </EditorDialog>

      <EditorDialog
        open={draft !== null}
        onClose={() => setDraft(null)}
        title={isNew ? "Add Testimonial" : "Edit Testimonial"}
        description="Shown on the website with a “Sample review” label."
        onSave={save}
        saveLabel={isNew ? "Add Testimonial" : "Save Testimonial"}
      >
        {draft ? (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField
                label="Customer name"
                value={draft.name}
                onChange={(v) => set("name", v)}
              />
              <TextField
                label="Customer type"
                value={draft.role}
                onChange={(v) => set("role", v)}
                placeholder="2BHK home owner"
              />
              <div className="grid gap-1.5">
                <Label htmlFor="testimonial-rating">Rating</Label>
                <Select
                  value={String(draft.rating)}
                  onValueChange={(v) => set("rating", Number(v))}
                >
                  <SelectTrigger id="testimonial-rating">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[5, 4, 3, 2, 1].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n} stars
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <AreaField
              label="Testimonial text"
              rows={4}
              value={draft.text}
              onChange={(v) => set("text", v)}
            />
            <label className="flex items-center gap-3 text-sm font-semibold text-primary">
              <Switch
                checked={draft.enabled}
                onCheckedChange={(checked) => set("enabled", checked)}
              />
              Show this testimonial on the website
            </label>
          </>
        ) : null}
      </EditorDialog>
    </div>
  );
}
