import fs from "node:fs";
import path from "node:path";
import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  rootRouteId,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { defaultState, FOOTER_CREDIT } from "@/lib/site-data";
import { SiteProvider } from "@/lib/site-store";
import { ServicesPanel } from "@/components/admin/ServicesPanel";
import { PackagesPanel } from "@/components/admin/PackagesPanel";
import { GalleryPanel } from "@/components/admin/GalleryPanel";
import { TestimonialsPanel } from "@/components/admin/TestimonialsPanel";
import { EnquiriesPanel } from "@/components/admin/EnquiriesPanel";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { FloatingButtons } from "@/components/site/FloatingButtons";
import { btn } from "@/components/site/btn";

describe("All application routes", () => {
  const routes = [
    "/",
    "/about",
    "/services",
    "/services/home-cleaning",
    "/services/office-cleaning",
    "/services/deep-cleaning",
    "/services/one-day-cleaning",
    "/packages",
    "/gallery",
    "/contact",
    "/admin/login",
    "/admin/dashboard",
  ];

  it.each(routes)("matches %s without falling back to root notFound", (pathname) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(pathname);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("Static image assets", () => {
  it("bundles every image referenced in default site data", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const paths = new Set<string>([
      defaultState.settings.heroImage,
      defaultState.about.image,
      defaultState.about.teamImage,
      ...defaultState.services.map((s) => s.image),
      ...defaultState.packages.map((p) => p.image),
      ...defaultState.gallery.map((g) => g.image),
    ]);

    for (const imgPath of paths) {
      expect(imgPath.startsWith("/images/")).toBe(true);
      const diskPath = path.join(publicDir, imgPath.replace(/^\//, ""));
      expect(fs.existsSync(diskPath), `Missing image on disk: ${imgPath}`).toBe(true);
    }
  });
});

describe("Admin module View buttons and modals", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("opens the Service View modal in ServicesPanel", async () => {
    render(
      <SiteProvider>
        <ServicesPanel />
      </SiteProvider>,
    );

    const viewBtn = await screen.findByRole("button", { name: "View Home Cleaning" });
    fireEvent.click(viewBtn);

    expect(await screen.findByText("/services/home-cleaning")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Edit Service/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open Live Page/i })).toHaveAttribute(
      "href",
      "/services/home-cleaning",
    );
  });

  it("opens the Package View modal in PackagesPanel", async () => {
    render(
      <SiteProvider>
        <PackagesPanel />
      </SiteProvider>,
    );

    const viewBtn = await screen.findByRole("button", { name: "View 1BHK Cleaning" });
    fireEvent.click(viewBtn);

    expect(await screen.findByText("Indicative Price")).toBeInTheDocument();
    expect(screen.getByText("₹1,499 onwards")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Edit Package/i })).toBeInTheDocument();
  });

  it("opens the Gallery View modal in GalleryPanel", async () => {
    render(
      <SiteProvider>
        <GalleryPanel />
      </SiteProvider>,
    );

    const viewBtn = await screen.findByRole("button", { name: "View Bedroom dusting" });
    fireEvent.click(viewBtn);

    expect(
      await screen.findByText("Full preview and details of this gallery image."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Edit Image/i })).toBeInTheDocument();
  });

  it("opens the Testimonial View modal in TestimonialsPanel", async () => {
    render(
      <SiteProvider>
        <TestimonialsPanel />
      </SiteProvider>,
    );

    const viewBtn = await screen.findByRole("button", {
      name: "View testimonial from Sneha Kulkarni",
    });
    fireEvent.click(viewBtn);

    expect(
      await screen.findByText("Sample testimonial preview as shown on the Home page."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Edit Testimonial/i })).toBeInTheDocument();
  });

  it("shows submitted enquiry and opens Enquiry View modal in EnquiriesPanel", async () => {
    window.localStorage.setItem(
      "smartsecure:site:v1",
      JSON.stringify({
        ...defaultState,
        enquiries: [
          {
            id: "e1",
            name: "Asha Sharma",
            mobile: "9876543210",
            service: "Home Cleaning",
            message: "Need cleaning this Sunday morning.",
            status: "New",
            createdAt: "2026-12-30T10:00:00.000Z",
          },
        ],
      }),
    );

    render(
      <SiteProvider>
        <EnquiriesPanel />
      </SiteProvider>,
    );

    const viewBtn = await screen.findByRole("button", { name: "View enquiry from Asha Sharma" });
    fireEvent.click(viewBtn);

    expect(await screen.findByText("Need cleaning this Sunday morning.")).toBeInTheDocument();
  });
});

describe("Public contact, floating buttons, and footer credit", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders floating WhatsApp, Call, and Instagram buttons with exact links", () => {
    render(
      <SiteProvider>
        <FloatingButtons />
      </SiteProvider>,
    );

    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/918796509631",
    );
    expect(screen.getByRole("link", { name: "Call Now" })).toHaveAttribute(
      "href",
      "tel:8796509631",
    );
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/",
    );
  });

  it("stores contact enquiry submissions in localStorage", async () => {
    render(
      <SiteProvider>
        <EnquiryForm defaultService="Home Cleaning" />
      </SiteProvider>,
    );

    fireEvent.change(screen.getByLabelText("Customer name"), { target: { value: "Rohan Mehta" } });
    fireEvent.change(screen.getByLabelText("Mobile number"), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "2BHK deep clean" } });
    fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));

    expect(await screen.findByText("Enquiry submitted successfully")).toBeInTheDocument();

    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem("smartsecure:site:v1") ?? "{}");
      expect(saved.enquiries).toHaveLength(1);
      expect(saved.enquiries[0].name).toBe("Rohan Mehta");
    });
  });

  it("renders Home page with navigation links and exact footer credit", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await router.load();

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", { name: "SMART & SECURE House Keeping Services" }),
    ).toBeInTheDocument();
    expect(screen.getByText(FOOTER_CREDIT)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Admin Login/i })).toHaveAttribute(
      "href",
      "/admin/login",
    );
  });

  it("merges responsive display classes in btn() so mobile hidden buttons stay hidden", () => {
    const classes = btn({
      variant: "outline",
      size: "sm",
      className: "hidden sm:inline-flex",
    }).split(/\s+/);
    expect(classes).toContain("hidden");
    expect(classes).toContain("sm:inline-flex");
    expect(classes).not.toContain("inline-flex");
  });
});
