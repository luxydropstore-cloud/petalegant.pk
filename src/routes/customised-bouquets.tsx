import { createFileRoute } from "@tanstack/react-router";
import { productsQueryOptions } from "@/lib/shopify";
import { breadcrumbJsonLd, collectionJsonLd, pageHead } from "@/lib/seo";
import { CollectionPage, SeoCopy } from "@/components/site/CollectionPage";

const QUERY = "product_type:Customised Bouquet";

export const Route = createFileRoute("/customised-bouquets")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions(QUERY)),
  head: ({ loaderData }) =>
    pageHead({
      title: "Customised Snack & Chocolate Bouquets in Karachi | Petalegant",
      description:
        "Create a customised chocolate, snack or snack-and-drink bouquet in Karachi. Photos are inspiration only; contents and wrapping may differ. DM for price.",
      path: "/customised-bouquets",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Customised Bouquets", path: "/customised-bouquets" },
        ]),
        collectionJsonLd("Customised Bouquets", "/customised-bouquets", loaderData ?? []),
      ],
    }),
  component: CustomisedBouquetsPage,
});

function CustomisedBouquetsPage() {
  return (
    <CollectionPage
      eyebrow="Made for you"
      title="Customised bouquets"
      intro="Chocolate, snacks and treats, arranged around your favourites. Photos are for inspiration only; contents, brands, quantities and wrapping may differ."
      query={QUERY}
    >
      <SeoCopy heading="Customised snack and chocolate bouquets in Karachi">
        <p>
          Choose the chocolates, snacks or drinks you would like and share your occasion and wrapping
          preferences on WhatsApp. Each bouquet is customised rather than an exact copy of the photo.
        </p>
      </SeoCopy>
    </CollectionPage>
  );
}