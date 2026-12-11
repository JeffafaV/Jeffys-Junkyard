import Link from "next/link";
import Image from "next/image";
import { siteLinks } from "@/data/site-links/site-links";
import { platforms } from "@/data/platforms/platforms";

export function Footer() {
  return (
    <footer className="border-t-1 border-foreground bg-background p-5">
      <div className="container-content mx-auto flex md:flex-row flex-col justify-between md:items-center items-start gap-5 md:gap-0">
        <Link href="/" className="flex flex-row items-center gap-2">
          <Image
            src="/images/jj-image-4x5.png"
            alt="Jeffy's Junkyard trash panda in a trash can logo"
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
            {Object.values(siteLinks).map((link) => (
              <li key={link.href}>
                <Link className="h-9" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-row gap-4">
          {Object.values(platforms).map((platform) => (
            <li className="border rounded-lg" key={platform.name}>
              <a
                className="p-1 flex items-center justify-center"
                href={platform.href}
              >
                <platform.icon></platform.icon>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
