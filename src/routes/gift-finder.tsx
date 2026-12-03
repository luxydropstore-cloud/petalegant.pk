import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { productsQueryOptions } from "@/lib/shopify";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { SectionHeading } from "@/components/site/SectionHeading";
import { GiftFinder } from "@/components/site/GiftFinder";

export const Route = createFileRoute("/gift-finder")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions()),
  head: () =>
    pageHead({
      title: "Gift Finder | Flowers, Cakes & Snack Bouquets in Karachi | Petalegant",
      description:
        "Tell us the occasion, favourite flowers or snacks and your budget, and get gift suggestions from Petalegant's bouquets, cakes and combos in Karachi.",
      path: "/gift-finder",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gift Finder", path: "/gift-finder" },
        ]),
      ],
    }),
  component: GiftFinderPage,
});

function GiftFinderPage() {
  const { data: products } = useSuspenseQuery(productsQueryOptions());
  return (
    <section className="bg-secondary">
      <div className="container-page py-14 md:py-20">
        <SectionHeading
          as="h1"
          eyebrow="Gift finder"
          title="Find the perfect gift"
          intro="Describe the occasion, the flowers or snacks they love and your budget, and we'll suggest designs from our collection."
        />
        <div className="mt-12">
          <GiftFinder products={products} />
        </div>
      </div>
    </section>
  );
}
