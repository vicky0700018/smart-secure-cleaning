import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Images, Inbox, Package, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { ENQUIRY_STATUSES, telHref, waHref, type Enquiry } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Card, EditorDialog, PanelHeader } from "./fields";
import { StatusBadge, STATUS_BAR } from "./status";

export function OverviewPanel() {
  const { state, reset } = useSite();
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const stats = [
    { label: "Total Services", value: state.services.length, icon: Sparkles, tab: "services" },
    { label: "Total Packages", value: state.packages.length, icon: Package, tab: "packages" },
    { label: "Total Gallery Images", value: state.gallery.length, icon: Images, tab: "gallery" },
    { label: "Total Enquiries", value: state.enquiries.length, icon: Inbox, tab: "enquiries" },
  ];
  const counts = ENQUIRY_STATUSES.map((status) => ({
    status,
    count: state.enquiries.filter((e) => e.status === status).length,
  }));
  const max = Math.max(1, ...counts.map((c) => c.count));
  const recent = state.enquiries.slice(0, 5);

  return (
    <div>
      <PanelHeader
        title="Dashboard Overview"
        text="A quick summary of your website content and enquiries."
        action={
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">
                <RotateCcw /> Reset demo data
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all demo data?</AlertDialogTitle>
                <AlertDialogDescription>
                  This restores the original website content and removes all enquiries and changes
                  saved in this browser.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    reset();
                    toast.success("Demo data restored.");
                  }}
                >
                  Reset
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to="/admin/dashboard"
            search={{ tab: stat.tab }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">{stat.label}</p>
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-brand">
                <stat.icon className="size-5" />
              </span>
            </div>
            <p
              className="mt-3 text-4xl font-extrabold text-primary"
              data-testid={`stat-${stat.tab}`}
            >
              {stat.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Card title="Enquiries by Status">
          <div className="flex h-48 items-end gap-4">
            {counts.map((c) => (
              <div
                key={c.status}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-sm font-bold text-primary">{c.count}</span>
                <div
                  className={`w-full max-w-14 rounded-t-lg ${STATUS_BAR[c.status]}`}
                  style={{ height: `${Math.max(4, (c.count / max) * 75)}%` }}
                />
                <span className="text-center text-xs font-medium text-muted-foreground">
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Enquiries">
          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No enquiries yet. Submit the form on the Contact page to see one here.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recent.map((e) => (
                <li
                  key={e.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-primary">{e.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {e.service} · {e.mobile} · {new Date(e.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={e.status} />
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label={`View enquiry from ${e.name}`}
                      onClick={() => setViewing(e)}
                    >
                      <Eye /> View
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <Link
            to="/admin/dashboard"
            search={{ tab: "enquiries" }}
            className="mt-4 inline-block text-sm font-semibold text-brand hover:underline"
          >
            View all enquiries
          </Link>
        </Card>
      </div>

      <EditorDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title="Enquiry Details"
        description="Complete details of this recent enquiry."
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
              <dt className="text-xs font-semibold text-muted-foreground">Status</dt>
              <dd className="mt-1">
                <StatusBadge status={viewing.status} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-muted-foreground">Message</dt>
              <dd className="mt-1 rounded-xl bg-secondary p-3 whitespace-pre-wrap text-foreground">
                {viewing.message || "No message provided."}
              </dd>
            </div>
          </dl>
        ) : null}
      </EditorDialog>
    </div>
  );
}
