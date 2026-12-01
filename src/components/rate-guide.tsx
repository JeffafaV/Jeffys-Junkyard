"use client";

import { useState } from "react";

export type CardSeries = "pokemon" | "yugioh" | "mtg";

export type CardRate = {
  rarity: string;
  price: string;
};

export const rateData: Record<CardSeries, CardRate[]> = {
  pokemon: [
    { rarity: "Common / Uncommon", price: "$0.01" },
    { rarity: "Non Holo Rare", price: "$0.02" },
    { rarity: "Holo / Reverse Holo", price: "$0.03" },
    { rarity: "V / ex", price: "$0.25" },
    { rarity: "VSTAR", price: "$0.40" },
    { rarity: "VMAX / GX", price: "$0.80" },
    { rarity: "Illustration Rare", price: "$1.00" },
  ],

  yugioh: [
    { rarity: "Common / Rare", price: "$0.0025" },
    { rarity: "Super Rare / Ultra Rare", price: "$0.02" },
    { rarity: "Secret Rare", price: "$0.04" },
    { rarity: "Quarter Century Secret Rare", price: "$1.00" },
  ],

  mtg: [
    { rarity: "Common / Uncommon", price: "$0.005" },
    { rarity: "Rare", price: "$0.04" },
    { rarity: "Mythic", price: "$0.10" },
    { rarity: "Foil Common / Uncommon", price: "$0.015" },
    { rarity: "Foil Rare", price: "$0.08" },
    { rarity: "Foil Mythic", price: "$0.15" },
  ],
};

export default function RateGuide() {
  const [selectedSeries, setSelectedSeries] = useState<CardSeries>("pokemon");

  const series = [
    { id: "pokemon", name: "Pokémon" },
    { id: "yugioh", name: "Yu-Gi-Oh!" },
    { id: "mtg", name: "Magic: The Gathering" },
  ] as const;

  const rates = rateData[selectedSeries];

  return (
    <div className="w-full flex flex-col gap-3 border border-foreground p-3 bg-background-alternative rounded-2xl">
      <div className="flex flex-row items-center gap-2 overflow-x-auto pb-3 border-b border-b-foreground">
        {series.map((s) => (
          <button
            key={s.id}
            className={`text-lg font-heading font-semibold text-nowrap border rounded-2xl px-3 py-1 cursor-pointer ${selectedSeries === s.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-foreground"}`}
            onClick={() => setSelectedSeries(s.id)}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col justify-center">
        <span className="text-xl font-heading font-semibold text-secondary">
          {series.find((s) => s.id === selectedSeries)?.name} Bulk Rates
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
            {rates.map((rate) => (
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
          *Rates are per card. Cards should be LP to NM. MP cards will be
          considered for older cards. Card condition, language, and authenticity
          can affect the final offer. We do not buy code cards or basic energy
          cards.
        </p>
      </div>
    </div>
  );
}
