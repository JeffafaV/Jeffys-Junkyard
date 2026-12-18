import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/service-card";
import { serviceCards } from "@/data/page/home";
import { siteLinks } from "@/data/shared/site-links";

// use divide-y and divide-foreground/30 instead of border-b?
export default function Home() {
  const { sell, shop, content } = siteLinks;

  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="bg-background py-15 px-5 border-b border-foreground/30">
        <div className="grid md:grid-cols-2 items-center gap-10 container-content mx-auto">
          <div className="flex flex-col items-start gap-5">
            <p className="inline-flex items-center border border-foreground rounded-2xl bg-primary-foreground py-1 px-2 gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <strong className="font-bold">Now buying trading cards!</strong>
            </p>

            <h1 className="font-heading font-bold text-3xl">
              <span className="text-secondary block">
                Welcome to Jeffy's Junkyard!
              </span>
              <span className="text-primary block">Packed full of cards!</span>
            </h1>

            <p className="text-max-w-xl">
              Do you love cards? So do we! Jeffy's Junkyard is a place for
              trading card enthusiasts to discover great cards, sell their bulk,
              and enjoy the hobby!
            </p>
            <div className="flex flex-wrap gap-x-2 gap-y-5">
              <Link
                href={sell.href}
                className="px-6 py-1 text-primary-foreground border border-primary bg-primary rounded-2xl text-center"
              >
                Sell Your Cards
              </Link>
              <Link
                href={shop.href}
                className="px-3 py-1 border border-foreground rounded-2xl text-center"
              >
                Shop Cards
              </Link>
              <Link
                href={content.href}
                className="px-3 py-1 border border-foreground rounded-2xl text-center"
              >
                Watch Us
              </Link>
            </div>
          </div>
          <Image
            src="/images/jj-image-4x5.png"
            alt="Jeffy's Junkyard trash panda in a trash can logo"
            width={160}
            height={200}
            className="w-40 h-50 justify-self-center"
          ></Image>
        </div>
      </section>
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="flex flex-col container-content mx-auto items-center gap-5">
          <h2 className="text-secondary text-center font-bold font-heading text-xl">
            Jeffy's Junkyard Services!
          </h2>
          <div className="flex flex-col md:flex-row gap-5 md:justify-center">
            {serviceCards.map((card) => (
              <ServiceCard key={card.href} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content max-w-4xl mx-auto flex flex-col items-center gap-5">
          <span className="text-primary text-center font-bold font-heading">
            Jeffy's Junkyard:
          </span>
          <h2 className="text-secondary text-center font-bold font-heading text-xl">
            A Collector With a Passion for Cardboard
          </h2>
          <p className="text-foreground text-center">
            <strong className="font-normal">
              We're a collector first trading card store with a passion for
              cardboard.
            </strong>{" "}
            We don't just care about a card's monetary value. We care about the
            story and artwork behind a card. Join us as we document our journey
            and share our finds!
          </p>
          <Link
            href={content.href}
            className="text-center px-3 py-1 text-primary-foreground border border-primary bg-primary rounded-2xl flex flex-row gap-1 items-center"
          >
            Watch Us
            <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="py-15 px-5">
        <div className="container-content mx-auto flex flex-col items-center gap-5 max-w-4xl border rounded-2xl border-foreground/30 bg-primary-accent/30 py-15 px-5">
          <h2 className="text-center font-heading text-3xl font-bold text-secondary">
            A Simple Way to Sell Your Trading Cards
          </h2>
          <p className="text-center">
            <strong className="font-normal">
              Have any trading card bulk to sell?
            </strong>{" "}
            Click the link below to see our rates and process. Don't see your
            TCG in our list? That's okay! We accept and buy cards from most
            TCGs.
          </p>
          <Link
            href={sell.href}
            className="text-center px-3 py-1 text-primary-foreground border border-primary bg-primary rounded-2xl flex flex-row gap-1 items-center"
          >
            Sell Your Cards
          </Link>
        </div>
      </section>
    </div>
  );
}
