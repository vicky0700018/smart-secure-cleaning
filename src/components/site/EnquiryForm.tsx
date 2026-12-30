import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { uid } from "@/lib/site-data";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { btn } from "./btn";

const OTHER = "Other / Not sure";

export function EnquiryForm({ defaultService }: { defaultService?: string }) {
  const { state, update } = useSite();
  const options = Array.from(
    new Set([
      ...state.services.map((s) => s.title),
      ...state.packages.filter((p) => p.enabled).map((p) => p.name),
      OTHER,
    ]),
  );
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState(defaultService ?? "");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const serviceOptions = service && !options.includes(service) ? [service, ...options] : options;

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next["name"] = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(mobile.replace(/\D/g, "")))
      next["mobile"] = "Please enter a valid 10-digit mobile number.";
    if (!service) next["service"] = "Please select a service.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    update((prev) => ({
      ...prev,
      enquiries: [
        {
          id: uid(),
          name: name.trim().slice(0, 80),
          mobile: mobile.replace(/\D/g, ""),
          service,
          message: message.trim().slice(0, 1000),
          status: "New",
          createdAt: new Date().toISOString(),
        },
        ...prev.enquiries,
      ],
    }));
    setSent(true);
    setName("");
    setMobile("");
    setMessage("");
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-success/30 bg-success/10 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto size-12 text-success" />
        <h3 className="mt-4 text-xl font-bold text-primary">Enquiry submitted successfully</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thank you. This is a demo submission: your enquiry is saved in this browser and appears in
          the admin panel. For a quick response, please call or WhatsApp us.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className={btn({ variant: "outline", className: "mt-6" })}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="enq-name">Customer name</Label>
          <Input
            id="enq-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors["name"])}
          />
          {errors["name"] ? (
            <p className="text-xs font-medium text-destructive">{errors["name"]}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="enq-mobile">Mobile number</Label>
          <Input
            id="enq-mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            inputMode="numeric"
            maxLength={14}
            autoComplete="tel"
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors["mobile"])}
          />
          {errors["mobile"] ? (
            <p className="text-xs font-medium text-destructive">{errors["mobile"]}</p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="enq-service">Preferred service</Label>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger id="enq-service" aria-invalid={Boolean(errors["service"])}>
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {serviceOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors["service"] ? (
          <p className="text-xs font-medium text-destructive">{errors["service"]}</p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="enq-message">Message</Label>
        <Textarea
          id="enq-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Tell us about your home or office and preferred date"
        />
      </div>
      <button
        type="submit"
        className={btn({ size: "lg", className: "w-full sm:w-auto sm:justify-self-start" })}
      >
        <Send /> Send Enquiry
      </button>
    </form>
  );
}
