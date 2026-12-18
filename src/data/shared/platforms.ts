import { MonitorPlay, Camera, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type PlatformProps = {
  name: string;
  href: string;
  icon: LucideIcon;
};

export const platforms = {
  youtube: {
    name: "YouTube",
    href: "https://www.youtube.com/@JeffysJunkyard",
    icon: MonitorPlay,
  },
  instagram: {
    name: "Instagram",
    href: "https://www.instagram.com/jeffys_junkyard/",
    icon: Camera,
  },
  ebay: {
    name: "eBay",
    href: "https://www.ebay.com/usr/jeffys_junkyard",
    icon: Store,
  },
} satisfies Record<string, PlatformProps>;
