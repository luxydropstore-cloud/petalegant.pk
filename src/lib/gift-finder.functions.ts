import { createServerFn } from "@tanstack/react-start";
import { giftFinderInput, type GiftFinderResult } from "./gift-finder";
import { recommendGifts } from "./gift-finder.server";

export const findGifts = createServerFn({ method: "POST" })
  .inputValidator((d) => giftFinderInput.parse(d))
  .handler(async ({ data }): Promise<GiftFinderResult> => recommendGifts(data));
