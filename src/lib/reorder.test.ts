import { describe, expect, test } from "bun:test";

import { packsToOrder, type Shortfall } from "@/lib/reorder";

const shortfallOf = (shortfall: number, packSize: number): Shortfall => ({
  ingredientId: "ing_test",
  ingredientName: "Test ingredient",
  onHand: 0,
  packLabel: "test pack",
  packSize,
  parLevel: shortfall,
  pricePencePerPack: 100,
  productId: "prod_test",
  shortfall,
  supplierId: "sup_test",
  supplierName: "Test supplier",
  unit: "g",
});

describe("packsToOrder", () => {
  test("rounds a shortfall that is not an exact multiple of pack size up to the next whole pack", () => {
    // House espresso on the seeded data: 3800g short, 1000g packs — 4 bags, not 3.8.
    expect(packsToOrder(shortfallOf(3800, 1000))).toBe(4);
  });

  test("an exact multiple of pack size needs no rounding", () => {
    expect(packsToOrder(shortfallOf(24, 12))).toBe(2);
  });

  test("a pack size of 1 leaves the shortfall unchanged", () => {
    expect(packsToOrder(shortfallOf(15, 1))).toBe(15);
  });
});
