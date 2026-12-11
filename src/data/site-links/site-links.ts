type SiteLinkProps = {
  label: string;
  href: string;
};

export const siteLinks = {
  sell: { label: "Sell Cards", href: "/sell" },
  shop: { label: "Shop Cards", href: "/shop" },
  content: { label: "Content", href: "/content" },
  contact: { label: "Contact", href: "/contact" },
} satisfies Record<string, SiteLinkProps>;
