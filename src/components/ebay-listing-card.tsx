import type { EbayListing } from "@/types/ebay";
import Image from "next/image";

type EbayListingProp = {
  listing: EbayListing;
};

export function EbayListingCard({ listing }: EbayListingProp) {
  return (
    <article className="w-full h-full border rounded-2xl border-foreground p-5 bg-background">
      <div className="h-full flex flex-col gap-5 items-start">
        <a href={listing.itemWebUrl} className="self-center w-full">
          <Image
            src={listing.imageUrl}
            alt={listing.title}
            width="1200"
            height="1600"
            unoptimized
            className="h-62.5 rounded-2xl object-cover"
          />
        </a>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-secondary">{listing.title}</p>
          <p className="text-primary font-bold">${listing.value}</p>
        </div>
      </div>
    </article>
  );
}
