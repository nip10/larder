import { describe, expect, test } from "bun:test";

import { packsToOrder, type Shortfall } from "@/lib/reorder";

const row = (overrides: Partial<Shortfall>): Shortfall => ({
  ingredientId: "ing_test",
  ingredientName: "Test ingredient",
  onHand: 0,
  packLabel: "pack",
  packSize: 1,
  parLevel: 0,
  pricePencePerPack: 0,
  productId: "prd_test",
  shortfall: 0,
  supplierId: "sup_test",
  supplierName: "Test supplier",
  unit: "each",
  ...overrides,
});

describe("packsToOrder", () => {
  test("rounds a shortfall that is an exact multiple of pack size", () => {
    expect(packsToOrder(row({ packSize: 1000, shortfall: 3800 }))).toBe(4);
  });

  test("rounds a shortfall that is not an exact multiple of pack size up to a whole pack", () => {
    // 3200ml short against a 2000ml pack is 1.6 packs — must round up to 2,
    // not truncate to 1 or return the base-unit figure untouched.
    expect(packsToOrder(row({ packSize: 2000, shortfall: 3200 }))).toBe(2);
  });

  test("leaves a pack size of 1 unchanged", () => {
    expect(packsToOrder(row({ packSize: 1, shortfall: 15 }))).toBe(15);
  });
});
