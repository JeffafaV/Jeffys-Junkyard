import type { Metadata } from "next";
import {
  Info,
  ArrowRight,
  PackageCheck,
  ClipboardList,
  CircleDollarSign,
} from "lucide-react";
import RateGuide from "@/components/rate-guide";
import WhySellCard from "@/components/why-sell-card";
import HowToSellCard from "@/components/how-to-sell-card";
import FaqCard from "@/components/faq-card";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Sell Your Cards",
};

export type WhyCardProps = {
  title: string;
  detail: string;
};

export type HowCardProps = {
  step: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

export type FaqCardProps = {
  question: string;
  answer: string;
};

const whyCardInfo: WhyCardProps[] = [
  {
    title: "We accept MP to NM condition",
    detail:
      "Most buyers will only accept NM cards. We accept LP to NM for modern cards and MP to NM for older cards!",
  },
  {
    title: "No penalty for unsorted cards",
    detail:
      "Most buyers charge less for unsorted cards. We don't. We just want the cards to arrive safely!",
  },
  {
    title: "We pay for shipping",
    detail:
      "Most buyers will force you to pay for shipping. We'll handle the shipping. We just ask that you send boxes full of cards!",
  },
  {
    title: "Quick processing and payment",
    detail:
      "Many buyers have delayed processes. We work on your shipments right away so that you can get paid!",
  },
];

const howCardInfo: HowCardProps[] = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Submit the form",
    detail:
      "Tell us all about your bulk trading cards. Include accurate details and any relevant information that will help us evaluate your cards.",
  },
  {
    step: "02",
    icon: PackageCheck,
    title: "Snap a pic & ship",
    detail:
      "We'll reach out and ask for a photo of your filled USPS Flat Rate box(es). Once everything looks good, we'll send you a prepaid shipping label.",
  },
  {
    step: "03",
    icon: CircleDollarSign,
    title: "Review your offer",
    detail:
      "Once your cards arrive and we've had a chance to review them, we'll send you an offer. If you accept, we'll arrange payment through PayPal!",
  },
];

const faqCardInfo: FaqCardProps[] = [
  {
    question: "Are the rates guaranteed offers?",
    answer:
      "No. The rates listed on our website are starting per-card rates, not guaranteed offers. The rates generally apply to modern cards in Lightly Played to Near Mint condition and older cards in Moderately Played to Near Mint condition. The final offer may vary depending on several factors, including TCG, card condition, authenticity, language, and current market demand. Fake cards, damaged cards, code cards, basic energy cards, and non-English cards are not eligible for purchase. We recommend providing as much information as possible about your bulk when filling out the submission form. This helps us evaluate your bulk and let you know which cards are eligible for an offer before you ship anything.",
  },
  {
    question: "Can I sell individual cards or collections?",
    answer:
      "At this time, we're only purchasing bulk trading cards rather than individual cards or complete collections for their individual market value. We're primarily looking for lower value cards in large quantities. If you have boxes of bulk cards collecting dust and are looking to clear out some space, we'd be happy to take a look!",
  },
  {
    question: "What cards are ineligible for an offer?",
    answer:
      "We don't accept fake cards, damaged cards, code cards, basic energy cards, and non-English cards. Modern cards must be in Lightly Played to Near Mint condition. Older cards must be in Moderately Played to Near Mint condition to be considered. Cards that fall below these condition requirements may be ineligible for purchase or excluded from your final offer.  To get a better understanding of condition, visit TCGplayer's condition guide.",
  },
  {
    question: 'What is considered an "older" card?',
    answer:
      "What qualifies as an older card depends on the trading card game and other factors. We consider Pokémon cards printed in 2013 (Black & White era) or earlier as older cards. We are generally more flexible with condition for older Pokémon cards and may accept cards in Moderately Played (MP) condition. Older Yu-Gi-Oh! and Magic: The Gathering cards may be accepted in MP condition. However, due to factors such as reprints, rarity, and market demand, offers are not guaranteed. For other TCGs we will only accept Lightly Played to Near Mint condition cards.",
  },
  {
    question:
      "I have cards from a TCG not listed in the rate guide. Are they eligible for an offer?",
    answer:
      "We don't purchase cards from every trading card game. If you have cards from a game that isn't listed in our rate guide, please mention it when filling out the submission form. We'll review the information and let you know whether we're currently accepting cards from that game before you ship anything.",
  },
  {
    question: "Do I need to know what type of cards I have?",
    answer:
      "It's helpful to have a general idea of what types of cards you have, since your bulk may contain a mix of eligible and ineligible cards. You don't need to identify every individual card, but we recommend providing as much information as possible about your bulk when filling out the submission form. This allows us to know which cards may be ineligible and we will ask you to remove these cards before shipping.",
  },
  {
    question: "Do I need to know how many cards I have?",
    answer:
      "You don't need an exact card count. A rough estimate is fine when completing the submission form. However, keep in mind that we only cover shipping costs for USPS Medium and Large Flat Rate Boxes that are at least 95% full of cards. Boxes that don't meet this requirement may not qualify for prepaid shipping. For reference, a USPS Medium Flat Rate Box holds approximately 4,000 trading cards, while a Large Flat Rate Box holds approximately 7,000 trading cards.",
  },
  {
    question: "Do I need a Paypal account to receive payment?",
    answer:
      "Yes. All payments are sent through PayPal using the email address you provide on the submission form. Please make sure the email address is correct and associated with your PayPal account before submitting your information. We are not responsible for payments sent to an incorrect email address, and we cannot issue a second payment if the original payment was successfully sent to the wrong account due to incorrect information provided.",
  },
  {
    question:
      "Do I need to sort my cards by TCG or rarity before sending them?",
    answer:
      "No! While sorting your cards by game or rarity can be helpful, it's not required. We accept unsorted bulk and won't reduce your offer just because your cards aren't organized. We just ask that everything is packaged securely and arrives safely. We'll take care of the sorting and identification.",
  },

  {
    question:
      "Do I have to use USPS Medium or Large Flat Rate Boxes to ship my bulk?",
    answer:
      "Yes. At this time, we only cover shipping costs for USPS Medium and Large Flat Rate Boxes. We ask that you mainly use Large Flat Rate Boxes whenever possible. If you have additional cards that won't fit in a Large Flat Rate Box, you may use a Medium Flat Rate Box for the remaining cards. Other box types and shipping methods are not eligible for prepaid shipping. When reviewing your submission photos, we'll check that you're using approved USPS Flat Rate Boxes. These boxes are available for free at your local USPS post office. Please make sure you have the correct boxes before preparing your shipment.",
  },
  {
    question:
      "Can I ship USPS Medium or Large Flat Rate Boxes that are not completely full of trading cards?",
    answer:
      "No. We require USPS Flat Rate Boxes to be at least 95% full of trading cards to qualify for prepaid shipping. When reviewing your submission photos, we'll check that the box contains enough cards to meet this requirement. Boxes that are less than 95% full will not qualify for a prepaid shipping label.",
  },

  {
    question: "What happens if I ship cards that are ineligible for purchase?",
    answer:
      "We'll let you know which cards are eligible for an offer and discuss your options for any ineligible cards before finalizing the transaction. Generally, there are two possible options. 1. Have the ineligible cards returned: If we cannot make an offer on certain cards, you can choose to have them shipped back to you at your own expense. 2. Accept a revised offer: We may be able to agree on an offer for some otherwise ineligible cards. Depending on the circumstances, this could range from a reduced offer to no offer at all. We recommend providing as much information as possible about your bulk when filling out the submission form. This helps us identify potentially ineligible cards and let you know what to expect before you ship anything.",
  },

  {
    question: "What if we can't agree on a final offer?",
    answer:
      "If we can't agree on a final offer, we're happy to discuss and negotiate to see if we can reach an agreement that works for both parties. However, if we're unable to reach an agreement, you can choose to have your cards shipped back to you at your own expense. There's no obligation to accept an offer you're not comfortable with.",
  },
  {
    question:
      "Is the final offer before or after PayPal's Goods & Services fee?",
    answer:
      "All final offers are quoted before PayPal Goods & Services fees. Any applicable PayPal transaction fees will be deducted from the payment amount, so the amount you receive may be slightly lower than the agreed-upon offer.",
  },
  {
    question: "I have a different question.",
    answer:
      "Visit our contact page to reach us by email or Instagram. We'll be happy to help!",
  },
];

export default function Sell() {
  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto flex flex-col gap-5 items-start">
          <h2 className="text-primary font-bold text-base">
            SELL TO JEFFY'S JUNKYARD
          </h2>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            Sell Your Trading Cards Quickly And Easily
          </h1>
          <h3 className="text-pretty max-w-2xl">
            Do you have cards collecting dust and taking up too much space? Are
            you looking for a way to downsize your collection without the
            hassle? Jeffy's Junkyard offers a convenient way to sell your
            unwanted trading cards in just three easy steps. When you're ready,
            click the link below to fill out the form!
          </h3>
          <div className="flex flex-col gap-2 font-semibold text-sm">
            <p className="flex flex-row gap-2 items-center">
              <Info
                size={20}
                className="shrink-0 text-primary"
                strokeWidth={2.5}
              />
              Read our process and FAQs before starting.
            </p>

            <p className="flex flex-row gap-2 items-center">
              <Info
                size={20}
                className="shrink-0 text-primary"
                strokeWidth={2.5}
              />
              Must ship using Medium / Large USPS Flat Rate boxes.
            </p>

            <p className="flex flex-row gap-2 items-center">
              <Info
                size={20}
                className="shrink-0 text-primary"
                strokeWidth={2.5}
              />
              Card rates may change with market conditions.
            </p>
            <p className="flex flex-row gap-2 items-center">
              <Info
                size={20}
                className="shrink-0 text-primary"
                strokeWidth={2.5}
              />
              Card condition may affect the final offer.
            </p>
            <p className="flex flex-row gap-2 items-center">
              <Info
                size={20}
                className="shrink-0 text-primary"
                strokeWidth={2.5}
              />
              PayPal Goods & Services fee applies.
            </p>
          </div>

          <a
            href="https://forms.gle/rdCXCpXeF4axprvw8"
            className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
          >
            Start Form <ArrowRight />
          </a>
        </div>
      </section>
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto max-w-4xl flex flex-col gap-5 items-center">
          <h2 className="font-heading text-xl text-secondary font-bold text-center">
            Jeffy's Junkyard Trading Card Rates
          </h2>
          <RateGuide />
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto flex flex-col gap-5">
          <p className="text-primary font-bold text-base text-center">
            A BETTER WAY TO SELL
          </p>
          <h2 className="font-heading text-xl text-secondary font-bold text-center">
            Why Sell to Jeffy's Junkyard
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {whyCardInfo.map((card, index) => (
              <WhySellCard key={index} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto flex flex-col gap-5">
          <p className="text-primary font-bold text-base text-center">
            THREE EASY STEPS
          </p>
          <h4 className="font-heading text-xl text-secondary font-bold text-center">
            How Selling Works
          </h4>
          <div className="flex flex-col md:flex-row gap-5">
            {howCardInfo.map((card, index) => (
              <HowToSellCard key={index} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-15 px-5">
        <div className="container-content mx-auto flex flex-col gap-5 max-w-4xl">
          <p className="text-primary font-bold text-base text-center">
            GOOD TO KNOW
          </p>
          <h4 className="font-heading text-xl text-secondary font-bold text-center">
            Frequently Asked Questions
          </h4>

          <div className="flex flex-col px-5 border rounded-2xl border-foreground bg-background divide-y divide-foreground/30 ">
            {faqCardInfo.map((card, index) => (
              <FaqCard key={index} {...card} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
