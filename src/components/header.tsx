"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export function Header() {
  const navLinks = [
    { label: "Sell Cards", href: "/sell" },
    { label: "Shop Cards", href: "/shop" },
    { label: "Content", href: "/content" },
    { label: "Contact", href: "/contact" },
  ];

  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-1 border-b-1 border-foreground bg-background/90 p-5">
      <div className="flex flex-col container-content mx-auto">
        {/* header with no mobile menu */}
        <div className="flex flex-row justify-between items-center">
          <Link href="/" className="flex flex-row items-center gap-2">
            <Image
              src="/images/jj-image-4x5.png"
              alt=""
              width={32}
              height={40}
              className="w-8 h-10"
            />
            <span className="font-heading flex flex-row text-xl font-bold">
              <span className="text-primary">Jeffy's</span>&nbsp;
              <span className="">Junkyard</span>
            </span>
          </Link>

          <nav className="hidden md:flex flex-row">
            <ul className="flex flex-row gap-5 text-base">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link className="h-9" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {open ? (
            <X
              className="md:hidden"
              onClick={() => {
                setOpen((prev) => !prev);
              }}
              size={24}
            />
          ) : (
            <Menu
              className="md:hidden"
              onClick={() => {
                setOpen((prev) => !prev);
              }}
              size={24}
            />
          )}
        </div>
        {/* Mobile menu */}
        {open && (
          <nav className="md:hidden flex flex-row justify-start pt-5">
            <ul className="flex flex-col gap-2 text-sm">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link className="h-9" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
