"use client";

import { useState } from "react";
import { cardCategories } from "@/data/component/rate-guide";
import type { CardStringId } from "@/data/component/rate-guide";

export default function RateGuide() {
  const [selectedCategory, setSelectedCategory] =
    useState<CardStringId>("pokemon");

  const cardCategory = cardCategories.find(
    (c) => c.stringId === selectedCategory,
  );

  return (
    <div className="w-full flex flex-col gap-3 border border-foreground p-3 bg-background-alternative rounded-2xl">
      <div className="flex flex-row items-center gap-2 overflow-x-auto pb-3 border-b border-b-foreground">
        {cardCategories.map((c) => (
          <button
            key={c.stringId}
            className={`text-lg font-heading font-semibold text-nowrap border rounded-2xl px-3 py-1 cursor-pointer ${selectedCategory === c.stringId ? "bg-primary text-primary-foreground border-primary" : "bg-background border-foreground"}`}
            onClick={() => setSelectedCategory(c.stringId)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col justify-center">
        <span className="text-xl font-heading font-semibold text-secondary">
          {cardCategory?.name} Bulk Rates
        </span>
      </div>

      <div className="border border-foreground/30 rounded-2xl overflow-hidden">
        <table className="w-full divide-y divide-foreground/30 text-base md:text-lg">
          <thead className="bg-background">
            <tr>
              <th className="p-2 text-left">Rarity</th>
              <th className="p-2 text-right">Rate*</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-foreground/30">
            {cardCategory?.rates.map((rate) => (
              <tr key={rate.rarity}>
                <td className="p-2 text-left">{rate.rarity}</td>
                <td className="p-2 text-right">{rate.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <p className="text-xs">
          *Rates are per card. Cards should be LP to NM condition. MP cards will
          be considered for older cards. We do not accept fake cards, damaged
          cards, code cards, basic energy cards, and non-English cards.
        </p>
      </div>
    </div>
  );
}
