import type { Metadata } from "next";
import ShopCard from "@/components/shop-card";
import { shopBenefits } from "@/data/page/shop";
import { platforms } from "@/data/shared/platforms";

export const metadata: Metadata = {
  title: "Shop Trading Cards",
};

export default function Shop() {
  const { ebay } = platforms;

  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <p className="text-primary text-base">
            <strong className="font-bold">TRADING CARDS FOR SALE</strong>
          </p>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            The Card Shop
          </h1>
          <p className="max-w-2xl">
            Browse our latest trading card listings! We have everything from
            vintage to modern singles and everything in between. Shop directly
            through our eBay store and find something to add to your collection
            today.
          </p>

          <a
            href={ebay.href}
            className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
          >
            <ebay.icon /> {ebay.name} Store
          </a>
        </div>
      </section>
      <section className="py-15 px-5">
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
    </div>
  );
}
