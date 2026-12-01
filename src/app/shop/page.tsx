import type { Metadata } from "next";
import { Store, ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import ShopCard from "@/components/shop-card";

import type { LucideIcon } from "lucide-react";

type ShopCardProps = {
  title: string;
  detail: string;
  icon: LucideIcon;
};

export const metadata: Metadata = {
  title: "Shop Trading Cards",
};

export default function Shop() {
  const cardDetails: ShopCardProps[] = [
    {
      title: "Fair & competitive prices",
      detail:
        "Discover great cards at prices that make sense. Collecting should be fun, not expensive!",
      icon: ShoppingBag,
    },
    {
      title: "Carefully conditioned",
      detail:
        "Every card is accurately conditioned with clear photos. You will always know what you're paying for!",
      icon: ShieldCheck,
    },
    {
      title: "Fast & protected shipping",
      detail:
        "Cards ship promptly in proper protective packaging. We take pride in providing reliable service!",
      icon: Truck,
    },
  ];

  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <h2 className="text-primary font-bold text-base">
            TRADING CARDS FOR SALE
          </h2>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            The Card Shop
          </h1>
          <h3 className="text-pretty max-w-2xl">
            Browse our latest trading card listings! We have everything from
            vintage to modern singles and everything in between. Shop directly
            through our eBay store and find something to add to your collection
            today.
          </h3>

          <a
            href="https://www.ebay.com/usr/jeffys_junkyard"
            className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
          >
            <Store /> eBay Store
          </a>
        </div>
      </section>
      <section className="py-15 px-5">
        <div className="container-content flex flex-col mx-auto gap-5">
          <h3 className="text-center text-secondary font-heading font-bold text-xl">
            Why Shop With Jeffy's Junkyard?
          </h3>
          <div className="flex flex-col md:flex-row gap-5">
            {cardDetails.map((card, index) => (
              <ShopCard key={index} {...card} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
