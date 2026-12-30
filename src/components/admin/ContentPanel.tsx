import { useState } from "react";
import { ExternalLink, Save } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import type { About, Settings } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import {
  AreaField,
  Card,
  cleanLines,
  ImageField,
  LinesField,
  PanelHeader,
  TextField,
} from "./fields";

export function ContentPanel() {
  const { state, update } = useSite();
  const [settings, setSettings] = useState<Settings>(state.settings);
  const [about, setAbout] = useState<About>(state.about);
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setSettings((p) => ({ ...p, [key]: value }));
  const setA = <K extends keyof About>(key: K, value: About[K]) =>
    setAbout((p) => ({ ...p, [key]: value }));

  function save() {
    if (!settings.businessName.trim() || !settings.phone1.trim()) {
      toast.error("Business name and Phone 1 are required.");
      return;
    }
    update((prev) => ({
      ...prev,
      settings,
      about: { ...about, whyChoose: cleanLines(about.whyChoose) },
    }));
    toast.success("Website content saved.");
  }

  const saveButton = (
    <Button onClick={save}>
      <Save /> Save changes
    </Button>
  );

  return (
    <div>
      <PanelHeader
        title="Website Content"
        text="Edit business details, hero banner, About Us and contact information."
        action={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <a href="/" target="_blank" rel="noreferrer">
                <ExternalLink /> View Website
              </a>
            </Button>
            {saveButton}
          </div>
        }
      />
      <div className="grid gap-6">
        <Card title="Business Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Business name"
              value={settings.businessName}
              onChange={(v) => set("businessName", v)}
            />
            <TextField
              label="Short name (logo)"
              value={settings.shortName}
              onChange={(v) => set("shortName", v)}
            />
            <div className="sm:col-span-2">
              <AreaField
                label="Business description"
                value={settings.description}
                onChange={(v) => set("description", v)}
              />
            </div>
          </div>
        </Card>

        <Card title="Contact Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Phone 1 (calls and WhatsApp)"
              value={settings.phone1}
              onChange={(v) => set("phone1", v)}
            />
            <TextField label="Phone 2" value={settings.phone2} onChange={(v) => set("phone2", v)} />
            <TextField
              label="Email"
              value={settings.email}
              onChange={(v) => set("email", v)}
              placeholder="Not provided yet"
            />
            <TextField
              label="Service area"
              value={settings.serviceArea}
              onChange={(v) => set("serviceArea", v)}
              placeholder="Not provided yet"
            />
            <div className="sm:col-span-2">
              <AreaField
                label="Business address"
                rows={2}
                value={settings.address}
                onChange={(v) => set("address", v)}
              />
            </div>
          </div>
        </Card>

        <Card title="Social Media Links">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Instagram URL"
              value={settings.instagram}
              onChange={(v) => set("instagram", v)}
              placeholder="https://www.instagram.com/your-page"
              hint="Used by the floating Instagram button."
            />
            <TextField
              label="Facebook URL"
              value={settings.facebook}
              onChange={(v) => set("facebook", v)}
              placeholder="https://www.facebook.com/your-page"
            />
          </div>
        </Card>

        <Card title="Home Page Hero Banner">
          <div className="grid gap-4">
            <TextField
              label="Hero heading"
              value={settings.heroHeading}
              onChange={(v) => set("heroHeading", v)}
            />
            <TextField
              label="Headline (Marathi)"
              value={settings.heroHeadline}
              onChange={(v) => set("heroHeadline", v)}
            />
            <AreaField
              label="Hero subtitle"
              rows={2}
              value={settings.heroSubtitle}
              onChange={(v) => set("heroSubtitle", v)}
            />
            <ImageField
              label="Hero banner image"
              value={settings.heroImage}
              onChange={(v) => set("heroImage", v)}
            />
          </div>
        </Card>

        <Card title="About Us">
          <div className="grid gap-4">
            <AreaField
              label="Company introduction"
              rows={4}
              value={about.intro}
              onChange={(v) => setA("intro", v)}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <AreaField
                label="Our mission"
                value={about.mission}
                onChange={(v) => setA("mission", v)}
              />
              <AreaField
                label="Our vision"
                value={about.vision}
                onChange={(v) => setA("vision", v)}
              />
              <AreaField
                label="Our cleaning philosophy"
                value={about.philosophy}
                onChange={(v) => setA("philosophy", v)}
              />
              <AreaField
                label="Our professional team"
                value={about.team}
                onChange={(v) => setA("team", v)}
              />
              <AreaField
                label="Quality commitment"
                value={about.quality}
                onChange={(v) => setA("quality", v)}
              />
              <LinesField
                label="Why customers choose us"
                value={about.whyChoose}
                onChange={(v) => setA("whyChoose", v)}
              />
            </div>
            <ImageField
              label="About image"
              value={about.image}
              onChange={(v) => setA("image", v)}
            />
            <ImageField
              label="Team image"
              value={about.teamImage}
              onChange={(v) => setA("teamImage", v)}
            />
          </div>
        </Card>

        <div className="flex justify-end">{saveButton}</div>
      </div>
    </div>
  );
}
