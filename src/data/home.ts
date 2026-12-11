import type { ServiceCardProps } from "@/components/service-card";
import { siteLinks } from "./site-links/site-links";

const { sell, shop, content } = siteLinks;

export const serviceCards: ServiceCardProps[] = [
  {
    title: "Turn your cards into cash!",
    detail:
      "Need help with all your bulk taking up space? Well we buy all types of trading cards and would love to help!",
    button: "Sell Your Cards",
    href: sell.href,
  },
  {
    title: "Find your next treasure!",
    detail:
      "Browse our latest trading card listings and discover something to add to your collection! We pack our cards safely and quickly!",
    button: "Shop Our Cards",
    href: shop.href,
  },
  {
    title: "Peek inside the junkyard!",
    detail:
      "Check out our latest videos! We post card openings, cool finds, and our adventures in the trading card hobby!",
    button: "Watch Our Videos",
    href: content.href,
  },
];
