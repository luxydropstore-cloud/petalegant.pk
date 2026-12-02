import { describe, expect, it } from "vitest";
import { filterLocalProducts, findLocalProduct, LOCAL_PRODUCTS } from "@/lib/catalog";

describe("owner's own catalog", () => {
  it("has the 15 designs from the owner's photos", () => {
    expect(LOCAL_PRODUCTS).toHaveLength(15);
  });
  it("shows 3 combos, 6 bouquets and 6 cakes on their pages", () => {
    expect(filterLocalProducts("tag:combo")).toHaveLength(3);
    expect(filterLocalProducts("product_type:Bouquet")).toHaveLength(6);
    expect(filterLocalProducts("product_type:Cake")).toHaveLength(6);
  });
  it("orders through WhatsApp only, so no product has an online-cart option", () => {
    expect(LOCAL_PRODUCTS.every((p) => p.node.variants.edges.length === 0)).toBe(true);
  });
  it("opens a product page by its link", () => {
    expect(findLocalProduct("bride-to-be-cake")?.node.title).toBe("Bride To Be Cake");
  });
  it("includes all three custom snack designs in the bouquet catalogue", () => {
    const snackBouquets = filterLocalProducts("tag:snacks");
    expect(snackBouquets.map((p) => p.node.handle)).toEqual([
      "customised-chocolate-bouquet",
      "customised-snack-bouquet",
      "customised-snack-drink-bouquet",
    ]);
    expect(snackBouquets.every((p) => p.node.productType === "Bouquet")).toBe(true);
  });
});
