import type { EnquiryStatus } from "@/lib/site-data";

export const STATUS_BAR: Record<EnquiryStatus, string> = {
  New: "bg-sky",
  Contacted: "bg-brand",
  "In Progress": "bg-warning",
  Completed: "bg-success",
};

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: "bg-sky/20 text-primary",
  Contacted: "bg-brand/15 text-brand",
  "In Progress": "bg-warning/25 text-warning-foreground",
  Completed: "bg-success/15 text-success",
};

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${STATUS_BADGE[status]}`}
    >
      {status}
    </span>
  );
}
