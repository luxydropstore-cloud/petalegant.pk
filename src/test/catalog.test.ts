import { describe, expect, it } from "vitest";
import { filterLocalProducts, findLocalProduct, LOCAL_PRODUCTS } from "@/lib/catalog";

describe("owner's own catalog", () => {
  it("has the 15 designs from the owner's photos", () => {
    expect(LOCAL_PRODUCTS).toHaveLength(15);
  });
  it("shows 3 combos, 3 flower bouquets and 6 cakes on their pages", () => {
    expect(filterLocalProducts("tag:combo")).toHaveLength(3);
    expect(filterLocalProducts("product_type:Bouquet")).toHaveLength(3);
    expect(filterLocalProducts("product_type:Cake")).toHaveLength(6);
  });
  it("orders through WhatsApp only, so no product has an online-cart option", () => {
    expect(LOCAL_PRODUCTS.every((p) => p.node.variants.edges.length === 0)).toBe(true);
  });
  it("opens a product page by its link", () => {
    expect(findLocalProduct("bride-to-be-cake")?.node.title).toBe("Bride To Be Cake");
  });
  it("includes all three custom snack designs in their separate customised catalogue", () => {
    const snackBouquets = filterLocalProducts("product_type:Customised Bouquet");
    expect(snackBouquets.map((p) => p.node.handle)).toEqual([
      "customised-chocolate-bouquet",
      "customised-snack-bouquet",
      "customised-snack-drink-bouquet",
    ]);
    expect(snackBouquets.every((p) => p.node.productType === "Customised Bouquet")).toBe(true);
  });
  it("excludes snack bouquets from the flower bouquet page", () => {
    expect(filterLocalProducts("product_type:Bouquet").map((p) => p.node.handle)).toEqual([
      "classic-red-roses-bouquet",
      "sunshine-sunflower-bouquet",
      "blush-pink-roses-bouquet",
    ]);
  });
});
