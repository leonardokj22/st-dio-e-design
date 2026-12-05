import { describe, expect, it } from "vitest";
import { filterServices, isValidIntent, services } from "@/lib/studio-demo";
describe("Stage-one service rules", () => {
  it("keeps services organized in the three requested categories", () => {
    expect([...new Set(services.map((service) => service.category))]).toEqual(["Cabelo", "Unhas", "Beleza e estética"]);
    expect(filterServices("Unhas").map((service) => service.id)).toEqual(["manicure", "pedicure"]);
  });
  it("does not attach prices to the service catalog", () => {
    expect(services.some((service) => "price" in service || "preco" in service)).toBe(false);
  });
  it("requires name, WhatsApp, and a date and time from the local availability", () => {
    expect(isValidIntent("Ana Silva", "(11) 99999-9999", "2026-12-07", "09:00")).toBe(true);
    expect(isValidIntent("", "(11) 99999-9999", "2026-12-07", "09:00")).toBe(false);
    expect(isValidIntent("Ana Silva", "123", "2026-12-07", "09:00")).toBe(false);
    expect(isValidIntent("Ana Silva", "(11) 99999-9999", "2026-12-01", "09:00")).toBe(false);
    expect(isValidIntent("Ana Silva", "(11) 99999-9999", "2026-12-07", "23:00")).toBe(false);
  });
});