export type EbayListing = {
  itemId: string;
  title: string;
  imageUrl: string;
  value: string;
  itemWebUrl: string;
};

export type EbaySearchResponse = {
  itemSummaries: {
    itemId: string;
    title: string;
    thumbnailImages?: {
      imageUrl: string;
    }[];
    price: {
      value: string;
    };
    itemWebUrl: string;
  }[];
};
