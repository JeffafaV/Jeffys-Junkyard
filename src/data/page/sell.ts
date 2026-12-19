import type { WhySellProps } from "@/components/why-sell-card";
import type { HowToSellProps } from "@/components/how-to-sell-card";
import type { FaqProps } from "@/components/faq-card";
import type { PageIntroProps } from "@/components/page-intro";
import { PackageCheck, ClipboardList, CircleDollarSign } from "lucide-react";

export const introData: PageIntroProps = {
  tagline: "SELL TO JEFFY'S JUNKYARD",
  title: "Sell Your Trading Cards Quickly And Easily",
  body: "Do you have cards collecting dust and taking up too much space? Are you looking for a way to downsize your collection? Jeffy's Junkyard offers a convenient way to sell your unwanted trading cards in just three easy steps. When you're ready, click the link below to fill out the form!",
}

export const sellingBenefits: WhySellProps[] = [
  {
    title: "We accept MP to NM condition",
    detail:
      "Most buyers will only accept NM cards. We accept LP to NM for modern cards and MP to NM for older cards!",
  },
  {
    title: "No penalty for unsorted cards",
    detail:
      "Many buyers charge less for unsorted cards. We don't. We just want the cards to arrive safely!",
  },
  {
    title: "Competitive rates",
    detail:
      "Get more for your cards. We focus on offering strong payouts so you can get the most out of your bulk!",
  },
  {
    title: "Quick processing and payment",
    detail:
      "We don't like waiting, and neither should you. We work on your shipments right away so that you can get paid!",
  },
];

export const sellingSteps: HowToSellProps[] = [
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
    title: "Ship your bulk",
    detail:
      "We'll review your submission and reach out with the next steps. If anything needs to be addressed before shipping, we'll let you know.",
  },
  {
    step: "03",
    icon: CircleDollarSign,
    title: "Review your offer",
    detail:
      "Once your cards arrive and we've had a chance to review them, we'll send you an offer. If you accept, we'll arrange payment through PayPal!",
  },
];

export const faqs: FaqProps[] = [
  {
    question: "Are the rates guaranteed offers?",
    answer:
      "No. The rates listed on our rate guide are starting per-card rates, not guaranteed offers. The rates generally apply to modern cards in Lightly Played to Near Mint condition and older cards in Moderately Played to Near Mint condition. Fake cards, damaged cards, code cards, basic energy cards, and non-English cards are not eligible for purchase. We recommend providing as much information as possible about your bulk when filling out the submission form. This helps us evaluate your bulk and let you know which cards are eligible for an offer before you ship anything.",
  },
  {
    question: "Can I sell individual cards or collections?",
    answer:
      "At this time, we're only purchasing bulk trading cards rather than individual cards or complete collections for their individual market value. We're primarily looking for lower value cards in large quantities. If you have boxes of bulk cards collecting dust and are looking to clear out some space, we'd be happy to take a look!",
  },
  {
    question: "What cards are ineligible for an offer?",
    answer:
      "We do not accept fake cards, damaged cards, code cards, basic energy cards, and non-English cards.",
  },
  {
    question: "What is considered an older card?",
    answer:
      "What qualifies as an older card depends on the trading card game and other factors. We consider Pokémon cards printed in 2013 (Black & White era) or earlier as older cards. We are generally more flexible with condition for Pokémon cards and accept them in Moderately Played (MP) condition. We may accept older Yu-Gi-Oh! and Magic: The Gathering cards in MP condition, but offers are not guaranteed. For other TCGs we will only accept Lightly Played to Near Mint condition cards. To get a better understanding of condition, visit TCGplayer's condition guide.",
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
      "It's helpful to have a general idea of what types of cards you have, since your bulk may contain a mix of eligible and ineligible cards. You don't need to identify every individual card, but we recommend providing as much information as possible about your bulk when filling out the submission form. This helps us evaluate your bulk and let you know which cards are eligible for an offer before you ship anything.",
  },
  {
    question: "Do I need a Paypal account to receive payment?",
    answer:
      "Yes. All payments are sent through PayPal using the email address you provide on the submission form. Please make sure the email address is correct and associated with your PayPal account before submitting the form. We are not responsible for payments sent to an incorrect email address, and we cannot issue a second payment if the original payment was successfully sent to the wrong account due to incorrect information provided.",
  },
  {
    question:
      "Do I need to sort my cards by TCG or rarity before sending them?",
    answer:
      "No! Sorting your cards by game or rarity can be helpful, but it's not required. We accept unsorted bulk and won't reduce your offer just because your cards aren't organized. We just ask that everything is packaged securely and arrives safely. We'll take care of the sorting and identification.",
  },
  {
    question:
      "What happens if I ship some cards that are ineligible for purchase?",
    answer:
      "We'll let you know which cards are ineligible for an offer and discuss your options before finalizing the transaction. Generally, you can either choose to have the cards returned at your expense or allow us to keep them at no charge. We recommend providing as much information as possible about your bulk when filling out the submission form. This helps us evaluate your bulk and let you know which cards are eligible for an offer before you ship anything.",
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
