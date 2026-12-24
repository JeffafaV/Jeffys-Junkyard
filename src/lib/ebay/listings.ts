import "server-only";

import { unstable_cache } from "next/cache";
import { getEbayAccessToken } from "./auth";
import type { EbayListing, EbaySearchResponse } from "@/types/ebay";

// 24 hours = 86400 seconds
const CACHE_DURATION = 86400;

export async function fetchEbayListings(): Promise<EbayListing[]> {
  const token = await getEbayAccessToken();

  const response = await fetch(
    "https://api.ebay.com/buy/browse/v1/item_summary/search?category_ids=183454&filter=sellers:{jeffys_junkyard}&limit=6&sort=-price",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to retrieve eBay listings, ${response.status}`);
  }

  const data: EbaySearchResponse = await response.json();
  const ebayListings: EbayListing[] = data.itemSummaries.map((listing) => ({
    itemId: listing.itemId,
    title: listing.title,
    imageUrl: listing.thumbnailImages?.[0]?.imageUrl ?? "",
    value: listing.price.value,
    itemWebUrl: listing.itemWebUrl,
  }));

  console.log("Fetching fresh eBay listings:", new Date().toISOString());

  return ebayListings;
}

export const getEbayListings = unstable_cache(
  fetchEbayListings,
  ["ebay-listings"],
  { revalidate: CACHE_DURATION, tags: ["ebay-listings"] },
);
