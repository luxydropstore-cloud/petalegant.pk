import { createFileRoute } from "@tanstack/react-router";
import { productsQueryOptions } from "@/lib/shopify";
import { breadcrumbJsonLd, collectionJsonLd, pageHead } from "@/lib/seo";
import { CollectionPage, SeoCopy } from "@/components/site/CollectionPage";

const QUERY = "tag:combo";

export const Route = createFileRoute("/combos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions(QUERY)),
  head: ({ loaderData }) =>
    pageHead({
      title: "Flower & Cake Combo Deals in Karachi | Petalegant",
      description:
        "Affordable flower + cake combos in Karachi — a fresh bouquet paired with a delicious cake. Order on WhatsApp. DM for price.",
      path: "/combos",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Combos", path: "/combos" },
        ]),
        collectionJsonLd("Combos", "/combos", loaderData ?? []),
      ],
    }),
  component: CombosPage,
});

function CombosPage() {
  return (
    <CollectionPage
      eyebrow="Flower + cake combos"
      title="Combos"
      intro="A beautiful bouquet and a delicious cake, paired together in one thoughtful, affordable gift."
      query={QUERY}
    >
      <SeoCopy heading="Flower and cake delivery in Karachi">
        <p>
          Our combos are the easiest way to send flowers and cake together in Karachi. Each combo pairs a
          hand-wrapped bouquet with a celebration cake — perfect for birthdays, anniversaries and
          surprise deliveries.
        </p>
        <p>
          Have a budget in mind? We can create a customised combo around it. Share your preferred flowers or
          snacks, cake and occasion with us on WhatsApp.
        </p>
      </SeoCopy>
    </CollectionPage>
  );
}
