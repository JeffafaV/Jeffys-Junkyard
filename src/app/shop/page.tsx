import type { Metadata } from "next";
import ShopCard from "@/components/shop-card";
import PageIntro from "@/components/page-intro";
import { shopBenefits } from "@/data/page/shop";
import { platforms } from "@/data/shared/platforms";
import { introData } from "@/data/page/shop";
import { getEbayListings } from "@/lib/ebay/listings";
import { EbayListingCard } from "@/components/ebay-listing-card";

export const metadata: Metadata = {
  title: "Shop Trading Cards",
};

export default async function Shop() {
  const { ebay } = platforms;
  const listings = await getEbayListings();

  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <PageIntro {...introData} />

          <a
            href={ebay.href}
            className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
          >
            <ebay.icon /> {ebay.name} Store
          </a>
        </div>
      </section>
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5">
          <h2 className="text-center text-secondary font-heading font-bold text-xl">
            Why Shop With Jeffy's Junkyard?
          </h2>
          <div className="flex flex-col md:flex-row gap-5">
            {shopBenefits.map((card) => (
              <ShopCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-15 px-5">
        <div className="container-content flex flex-col mx-auto gap-5">
          <h2 className="text-center text-secondary font-heading font-bold text-xl">
            Our Featured Cards!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {listings.map((listing) => (
              <EbayListingCard key={listing.itemId} listing={listing} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
