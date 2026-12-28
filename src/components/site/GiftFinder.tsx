import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { findGifts } from "@/lib/gift-finder.functions";
import type { GiftFinderInput } from "@/lib/gift-finder";
import type { ShopifyProduct } from "@/lib/shopify";
import { whatsappUrl } from "@/lib/whatsapp";
import { SITE } from "@/config/site";
import { ProductCard } from "./ProductCard";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function GiftFinder({ products }: { products: ShopifyProduct[] }) {
  const [occasion, setOccasion] = useState("");
  const [preferences, setPreferences] = useState("");
  const [budget, setBudget] = useState("");
  const find = useServerFn(findGifts);
  const mutation = useMutation({ mutationFn: (variables: { data: GiftFinderInput }) => find(variables), retry: false });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate({ data: { occasion, preferences, budget } });
  };

  const result = mutation.data;
  const byHandle = new Map(products.map((p) => [p.node.handle, p]));
  const picks = (result?.recommendations ?? []).flatMap((r) => {
    const product = byHandle.get(r.handle);
    return product ? [{ product, reason: r.reason }] : [];
  });

  const submitted = mutation.variables?.data;
  const message = [
    `Hello ${SITE.name}! I used your gift finder.`,
    `Occasion: ${submitted?.occasion ?? occasion}`,
    submitted?.preferences && `Preferences: ${submitted.preferences}`,
    submitted?.budget && `Budget: ${submitted.budget}`,
    picks.length > 0 && `I liked: ${picks.map((p) => p.product.node.title).join(", ")}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="mx-auto max-w-5xl">
      <form onSubmit={onSubmit} className="grid gap-5 rounded-xl border border-border bg-background p-6 md:grid-cols-2 md:p-8">
        <div className="md:col-span-2">
          <Label htmlFor="gf-occasion">Occasion</Label>
          <Input
            id="gf-occasion"
            required
            minLength={2}
            maxLength={300}
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            placeholder="e.g. my sister's birthday, a surprise for our anniversary"
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="gf-preferences">Preferred flowers or snacks</Label>
          <Textarea
            id="gf-preferences"
            maxLength={500}
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="e.g. red roses, chocolates, crisps"
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="gf-budget">Budget</Label>
          <Input
            id="gf-budget"
            maxLength={100}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Your budget"
            className="mt-2"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Exact prices and whether a design fits your budget must be confirmed on WhatsApp.
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
            AI uses these details to suggest gifts. Please don't include private information. Suggestions are not price or availability guarantees.
          </p>
          <Button type="submit" variant="hero" size="xl" disabled={mutation.isPending}>
            {mutation.isPending ? (
              <>
                <Loader2 className="animate-spin" /> Finding gifts…
              </>
            ) : (
              <>
                <Sparkles /> Find my gift
              </>
            )}
          </Button>
        </div>
      </form>

      {mutation.isPending && <p role="status" className="mt-6 text-center text-sm text-muted-foreground">Matching your preferences to our collection. This may take a moment.</p>}

      {mutation.isError && (
        <p role="alert" className="mt-6 text-center text-sm text-destructive">
          Something went wrong. Please try again.
        </p>
      )}
      {result?.error && (
        <p role="alert" className="mt-6 text-center text-sm text-destructive">
          {result.error}
        </p>
      )}
      {(mutation.isError || result?.error) && (
        <div className="mt-6 text-center">
          <Button variant="whatsapp" asChild>
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Ask us on WhatsApp
            </a>
          </Button>
        </div>
      )}

      {result && !result.error && !mutation.isPending && (
        <section aria-label="Gift suggestions" className="mt-12">
          {result.summary && <p className="mx-auto max-w-2xl text-center text-muted-foreground">{result.summary}</p>}
          {picks.length === 0 ? (
            <p className="mt-6 text-center text-sm">No close match found. Message us and we'll create one for you.</p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {picks.map(({ product, reason }) => (
                <div key={product.node.handle}>
                  <ProductCard product={product} />
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason}</p>
                </div>
              ))}
            </div>
          )}
          <div className="mt-10 text-center">
            <Button variant="whatsapp" size="xl" asChild>
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" /> Ask about these on WhatsApp
              </a>
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
