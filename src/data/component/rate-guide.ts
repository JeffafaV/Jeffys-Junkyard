type CardRateProps = {
  rarity: string;
  price: string;
};

export type CardStringId = "pokemon" | "yugioh" | "mtg";

export type CardCategory = {
  stringId: CardStringId;
  name: string;
  rates: CardRateProps[];
};

export const cardCategories: CardCategory[] = [
  {
    stringId: "pokemon",
    name: "Pokémon",
    rates: [
      { rarity: "Common / Uncommon", price: "$0.015" },
      { rarity: "Non Holo Rare", price: "$0.02" },
      { rarity: "Holo / Reverse Holo", price: "$0.03" },
      { rarity: "V / ex", price: "$0.30" },
      { rarity: "VMAX / VSTAR", price: "$1.00" },
      { rarity: "GX", price: "$0.50" },
      { rarity: "Illustration Rare", price: "$1.00" },
    ],
  },
  {
    stringId: "yugioh",
    name: "Yu-Gi-Oh!",
    rates: [
      { rarity: "Common / Rare", price: "$0.001" },
      { rarity: "Super Rare / Ultra Rare", price: "$0.01" },
      { rarity: "Secret Rare", price: "$0.02" },
      { rarity: "Quarter Century Secret Rare", price: "$0.50" },
    ],
  },
  {
    stringId: "mtg",
    name: "Magic: The Gathering",
    rates: [
      { rarity: "Common / Uncommon", price: "$0.0025" },
      { rarity: "Rare", price: "$0.05" },
      { rarity: "Mythic", price: "$0.075" },
      { rarity: "Foil Common / Uncommon", price: "$0.01" },
      { rarity: "Foil Rare", price: "$0.075" },
      { rarity: "Foil Mythic", price: "$0.10" },
    ],
  },
];
