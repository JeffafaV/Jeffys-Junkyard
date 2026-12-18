import type { Metadata } from "next";
import { Info, ArrowRight } from "lucide-react";
import RateGuide from "@/components/rate-guide";
import WhySellCard from "@/components/why-sell-card";
import HowToSellCard from "@/components/how-to-sell-card";
import FaqCard from "@/components/faq-card";
import { sellingBenefits, sellingSteps, faqs } from "@/data/page/sell";

export const metadata: Metadata = {
  title: "Sell Your Cards",
};

export default function Sell() {
  return (
    <div className="flex flex-col bg-background-alternative">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto flex flex-col gap-5 items-start">
          <p className="text-primary text-base">
            <strong className="font-bold">SELL TO JEFFY'S JUNKYARD</strong>
          </p>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            Sell Your Trading Cards Quickly And Easily
          </h1>
          <p className="max-w-2xl">
            Do you have cards collecting dust and taking up too much space? Are
            you looking for a way to downsize your collection? Jeffy's Junkyard
            offers a convenient way to sell your unwanted trading cards in just
            three easy steps. When you're ready, click the link below to fill
            out the form!
          </p>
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
            Jeffy's Junkyard Bulk Rates
          </h2>
          <RateGuide />
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto flex flex-col gap-5">
          <span className="text-primary font-bold text-base text-center">
            A BETTER WAY TO SELL
          </span>
          <h2 className="font-heading text-xl text-secondary font-bold text-center">
            Why Sell to Jeffy's Junkyard
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sellingBenefits.map((benefit, index) => (
              <WhySellCard key={index} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content mx-auto flex flex-col gap-5">
          <span className="text-primary font-bold text-base text-center">
            THREE EASY STEPS
          </span>
          <h2 className="font-heading text-xl text-secondary font-bold text-center">
            How Selling Works
          </h2>
          <div className="flex flex-col md:flex-row gap-5">
            {sellingSteps.map((step) => (
              <HowToSellCard key={step.step} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-15 px-5">
        <div className="container-content mx-auto flex flex-col gap-5 max-w-4xl">
          <span className="text-primary font-bold text-base text-center">
            GOOD TO KNOW
          </span>
          <h2 className="font-heading text-xl text-secondary font-bold text-center">
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col px-5 border rounded-2xl border-foreground bg-background divide-y divide-foreground/30 ">
            {faqs.map((faq, index) => (
              <FaqCard key={index} {...faq} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
