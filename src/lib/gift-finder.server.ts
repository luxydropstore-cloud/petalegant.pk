import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { fetchProducts } from "./shopify";
import { keepKnownRecommendations, type GiftFinderInput, type GiftFinderResult } from "./gift-finder";

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "recommendations"],
  properties: {
    summary: { type: "string" },
    recommendations: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["handle", "reason"],
        properties: { handle: { type: "string" }, reason: { type: "string" } },
      },
    },
  },
} as const;

export async function recommendGifts(input: GiftFinderInput): Promise<GiftFinderResult> {
  const products = await fetchProducts(undefined, 100);
  const catalog = products.map((p) => ({
    handle: p.node.handle,
    title: p.node.title,
    type: p.node.productType,
    tags: p.node.tags,
    description: p.node.description,
  }));

  const instructions = `You are the gift adviser for Petalegant, a flower, cake and gift bouquet shop delivering in Karachi only.
Recommend 2 to 4 products from the catalogue that best suit the shopper. Use only handles from the catalogue.
Prices are never published: never state, estimate or invent any price or amount. If the shopper gives a budget, say that we will match the design to their budget when they message us on WhatsApp.
Mention that any design can be customised. Do not invent reviews, delivery times or claims.
Write a warm summary of at most 2 sentences and one short reason (max 25 words) per product. Reply in English.`;

  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions,
      input: [
        {
          role: "user",
          content: `Catalogue (JSON): ${JSON.stringify(catalog)}

Shopper request:
Occasion: ${input.occasion}
Preferred flowers, snacks or style: ${input.preferences || "not specified"}
Budget: ${input.budget || "not specified"}

Return JSON.`,
        },
      ],
      text: { format: { type: "json_schema", name: "gift_recommendations", schema: SCHEMA, strict: true } },
    });

    let text = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
    }
    const parsed = JSON.parse(text) as GiftFinderResult;
    const recommendations = keepKnownRecommendations(parsed.recommendations ?? [], catalog.map((c) => c.handle));
    return { summary: parsed.summary ?? "", recommendations };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("Gift finder gateway error", error.code, error.httpStatus, error.ids);
    } else {
      console.error("Gift finder failed", error);
    }
    return {
      summary: "",
      recommendations: [],
      error: "We couldn't prepare suggestions right now. Please try again, or message us on WhatsApp.",
    };
  }
}
