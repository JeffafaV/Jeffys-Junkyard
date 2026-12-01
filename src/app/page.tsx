import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/service-card";

type ServiceCardProps = {
  title: string;
  detail: string;
  button: string;
  href: string;
};

// use divide-y and divide-foreground/30 instead of border-b?
export default function Home() {
  // service card
  const cardDetails: ServiceCardProps[] = [
    {
      title: "Turn your cards into cash!",
      detail:
        "Need help with all your bulk taking up space? Well we buy all types of trading cards and would love to help!",
      button: "Sell Your Cards",
      href: "/sell",
    },
    {
      title: "Find your next treasure!",
      detail:
        "Browse our latest trading card listings and discover something to add to your collection! We pack our cards safely and quickly!",
      button: "Shop Our Cards",
      href: "/shop",
    },
    {
      title: "Peak inside the junkyard!",
      detail:
        "Check out our latest videos! We post card openings, cool finds, and our adventures in the trading card hobby!",
      button: "Watch Our Videos",
      href: "/content",
    },
  ];

  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="bg-background py-15 px-5 border-b border-foreground/30">
        <div className="grid md:grid-cols-2 items-center gap-10 container-content mx-auto">
          <div className="flex flex-col items-start gap-5">
            <h2 className="inline-flex items-center border border-foreground rounded-2xl bg-primary-foreground font-semibold py-1 px-2 gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Now buying trading cards!
            </h2>

            <h1 className="font-heading font-bold text-3xl">
              <span className="text-secondary block">
                Welcome to Jeffy's Junkyard!
              </span>
              <span className="text-primary block">Packed full of cards!</span>
            </h1>

            <h3 className="text-pretty max-w-xl">
              Do you love cards? So do we! Jeffy's Junkyard is a place for
              trading card enthusiasts to discover great cards, sell their bulk,
              and enjoy the hobby!
            </h3>
            <div className="flex flex-wrap gap-x-2 gap-y-5">
              <Link
                href="/sell"
                className="px-6 py-1 text-primary-foreground border border-primary bg-primary rounded-2xl text-center"
              >
                Sell Cards
              </Link>
              <Link
                href="/shop"
                className="px-3 py-1 border border-foreground rounded-2xl text-center"
              >
                Shop Cards
              </Link>
              <Link
                href="/content"
                className="px-3 py-1 border border-foreground rounded-2xl text-center"
              >
                Watch Us
              </Link>
            </div>
          </div>
          <Image
            src="/images/jj-image-4x5.png"
            alt=""
            width={160}
            height={200}
            className="w-40 h-50 justify-self-center"
          ></Image>
        </div>
      </section>
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="flex flex-col md:flex-row gap-5 md:justify-center container-content mx-auto">
          {cardDetails.map((card, index) => (
            <ServiceCard key={index} {...card} />
          ))}
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content max-w-4xl mx-auto flex flex-col items-center gap-5">
          <span className="text-primary text-center font-bold font-heading">
            Jeffy's Junkyard
          </span>
          <h3 className="text-secondary text-center font-bold font-heading text-xl">
            A collector with a passion for cardboard
          </h3>
          <h4 className="text-pretty text-foreground text-center">
            We're a collector first trading card store with a passion for
            cardboard. We don't just care about a card's monetary value. We care
            about the story and artwork behind a card. Join us as we document
            our journey and share our finds!
          </h4>
          <Link
            href="/content"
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
          <h3 className="text-pretty text-center">
            Have any bulk to sell? Click the link below to see our rates and
            process. Don't see your TCG in our list? That's okay! We accept and
            buy cards from most TCGs.
          </h3>
          <Link
            href="/sell"
            className="text-center px-3 py-1 text-primary-foreground border border-primary bg-primary rounded-2xl flex flex-row gap-1 items-center"
          >
            Sell Your Cards
          </Link>
        </div>
      </section>
    </div>
  );
}
