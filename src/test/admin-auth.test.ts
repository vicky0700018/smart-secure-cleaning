import { describe, expect, it } from "vitest";
import { checkCredentials } from "@/lib/admin-auth";
import { telHref, waHref } from "@/lib/site-data";

describe("demo admin login", () => {
  it("accepts only the demo credentials", () => {
    expect(checkCredentials("admin", "Admin@$3252")).toBe(true);
    expect(checkCredentials("admin", "admin")).toBe(false);
    expect(checkCredentials("Admin", "Admin@$3252")).toBe(false);
    expect(checkCredentials("", "")).toBe(false);
  });
});

describe("contact links", () => {
  it("builds the WhatsApp and call links from the phone number", () => {
    expect(waHref("8796509631")).toBe("https://wa.me/918796509631");
    expect(telHref("8796509631")).toBe("tel:8796509631");
  });
});
