import { describe, expect, it } from "vitest";
import { COMPARE, EXPECT, FAQ, FEATURES, IMAGE_SLOTS, type ImageSlot } from "./automation-page";

describe("automation page content", () => {
  it("has the reference section shape", () => {
    expect(FEATURES).toHaveLength(5);
    expect(EXPECT.cards).toHaveLength(4);
    expect(COMPARE.cytron.points.length).toBe(COMPARE.manual.points.length);
    expect(FAQ.items.length).toBeGreaterThanOrEqual(6);
  });

  it("points every feature at a real image slot", () => {
    for (const f of FEATURES) expect(IMAGE_SLOTS[f.slot]).toBeDefined();
  });

  it("keeps slot names unique and sizes sane", () => {
    const slots: ImageSlot[] = Object.values(IMAGE_SLOTS);
    expect(new Set(slots.map((s) => s.name)).size).toBe(slots.length);
    for (const s of slots) {
      expect(s.width).toBeGreaterThan(0);
      expect(s.height).toBeGreaterThan(0);
      if (s.src) expect(s.src.startsWith("/") && !s.src.startsWith("/marketing")).toBe(true);
    }
  });

  it("follows the copy rules", () => {
    const all = JSON.stringify({ FEATURES, EXPECT, COMPARE, FAQ });
    expect(all).not.toMatch(/whatsapp/i);
    expect(all).not.toMatch(/\d+\s?%/);
  });
});
