import Link from "next/link";
import Image from "next/image";
import { MonitorPlay, Camera, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SocialsCardProps = {
  icon: LucideIcon;
  label: string;
  href: string;
};

export function Footer() {
  const navLinks = [
    { label: "Sell Cards", href: "/sell" },
    { label: "Shop Cards", href: "/shop" },
    { label: "Content", href: "/content" },
    { label: "Contact", href: "/contact" },
  ];

  const socials: SocialsCardProps[] = [
    {
      icon: MonitorPlay,
      label: "YouTube",
      href: "https://www.youtube.com/@JeffysJunkyard",
    },
    {
      icon: Camera,
      label: "Instagram",
      href: "https://www.instagram.com/jeffys_junkyard/",
    },
    {
      icon: Store,
      label: "eBay",
      href: "https://www.ebay.com/usr/jeffys_junkyard",
    },
  ];

  return (
    <footer className="border-t-1 border-foreground bg-background p-5">
      <div className="container-content mx-auto flex md:flex-row flex-col justify-between md:items-center items-start gap-5 md:gap-0">
        <Link href="/" className="flex flex-row items-center gap-2">
          <Image
            src="/images/jj-image-4x5.png"
            alt=""
            width={32}
            height={40}
            className="w-8 h-10"
          />
          <div>
            <span className="font-heading flex flex-row text-xl font-bold">
              <span className="text-primary">Jeffy's</span>&nbsp;
              <span className="">Junkyard</span>
            </span>
            <p>Packed full of cards!</p>
          </div>
        </Link>
        <nav className="flex flex-row">
          <ul className="flex flex-wrap gap-4 text-base">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link className="h-9" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-row gap-4">
          {socials.map((social) => (
            <li className="border rounded-lg" key={social.label}>
              <a
                className="p-1 flex items-center justify-center"
                href={social.href}
              >
                <social.icon></social.icon>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
