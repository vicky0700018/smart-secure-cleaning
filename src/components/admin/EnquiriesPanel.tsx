import { useState } from "react";
import { Eye, Search } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { ENQUIRY_STATUSES, telHref, waHref, type EnquiryStatus } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConfirmDelete, EditorDialog, PanelHeader } from "./fields";
import { StatusBadge } from "./status";

const isStatus = (value: string): value is EnquiryStatus =>
  (ENQUIRY_STATUSES as readonly string[]).includes(value);

export function EnquiriesPanel() {
  const { state, update } = useSite();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [viewId, setViewId] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const items = state.enquiries.filter(
    (e) =>
      (filter === "All" || e.status === filter) &&
      (!q ||
        [e.name, e.mobile, e.service, e.message].some((field) => field.toLowerCase().includes(q))),
  );
  const viewing = state.enquiries.find((e) => e.id === viewId);

  const setStatus = (id: string, status: string) => {
    if (!isStatus(status)) return;
    update((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
    toast.success(`Status changed to ${status}.`);
  };

  const StatusSelect = ({
    id,
    status,
    name,
  }: {
    id: string;
    status: EnquiryStatus;
    name: string;
  }) => (
    <Select value={status} onValueChange={(v) => setStatus(id, v)}>
      <SelectTrigger className="h-9 w-36" aria-label={`Status for ${name}`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ENQUIRY_STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {s}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  return (
    <div>
      <PanelHeader
        title="Enquiries"
        text="Enquiries submitted from the Contact page in this browser."
      />
      <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search enquiries"
            placeholder="Search by name, mobile, service or message"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["All", ...ENQUIRY_STATUSES].map((s) => (
              <SelectItem key={s} value={s}>
                {s === "All" ? "All statuses" : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
          {state.enquiries.length === 0
            ? "No enquiries yet. Submit the form on the Contact page to see one here."
            : "No enquiries match your search or filter."}
        </p>
      ) : (
        <ul className="grid gap-3" data-testid="enquiry-list">
          {items.map((e) => (
            <li
              key={e.id}
              className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
            >
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-bold text-primary">
                  {e.name} <StatusBadge status={e.status} />
                </p>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {e.service} · {e.mobile} ·{" "}
                  {new Date(e.createdAt).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-1.5">
                <StatusSelect id={e.id} status={e.status} name={e.name} />
                <Button
                  variant="outline"
                  size="sm"
                  aria-label={`View enquiry from ${e.name}`}
                  onClick={() => setViewId(e.id)}
                >
                  <Eye /> View
                </Button>
                <ConfirmDelete
                  what={`enquiry from ${e.name}`}
                  onConfirm={() => {
                    update((prev) => ({
                      ...prev,
                      enquiries: prev.enquiries.filter((x) => x.id !== e.id),
                    }));
                    toast.success("Enquiry deleted.");
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <EditorDialog
        open={viewing !== undefined}
        onClose={() => setViewId(null)}
        title="Enquiry Details"
        description="Complete details of this enquiry."
      >
        {viewing ? (
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-muted-foreground">Customer name</dt>
              <dd className="font-bold text-primary">{viewing.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted-foreground">Mobile number</dt>
              <dd className="flex flex-wrap gap-3 font-bold text-primary">
                <a href={telHref(viewing.mobile)} className="hover:text-brand">
                  {viewing.mobile}
                </a>
                <a
                  href={waHref(viewing.mobile)}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-success hover:underline"
                >
                  WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted-foreground">Preferred service</dt>
              <dd className="font-bold text-primary">{viewing.service}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted-foreground">Received</dt>
              <dd className="font-bold text-primary">
                {new Date(viewing.createdAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-muted-foreground">Message</dt>
              <dd className="mt-1 rounded-xl bg-secondary p-3 whitespace-pre-wrap text-foreground">
                {viewing.message || "No message provided."}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="mb-1 text-xs font-semibold text-muted-foreground">Status</dt>
              <dd>
                <StatusSelect id={viewing.id} status={viewing.status} name={viewing.name} />
              </dd>
            </div>
          </dl>
        ) : null}
      </EditorDialog>
    </div>
  );
}
