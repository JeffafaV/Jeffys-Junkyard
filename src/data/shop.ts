import { ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import type { ShopCardProps } from "@/components/shop-card";

export const shopBenefits: ShopCardProps[] = [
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
