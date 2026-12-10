import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { platforms } from "@/data/platforms/platforms";
import { contactInfo } from "@/data/contact/contact";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function Contact() {
  return (
    <div className="flex flex-col">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <p className="text-primary text-base">
            <strong className="font-bold">CONTACT</strong>
          </p>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            Let's Talk Cards
          </h1>
          <p className="max-w-2xl">
            Have a question about the selling process, or interested in working
            together? Feel free to reach out through our Instagram or email!
          </p>
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-center max-w-4xl">
          <h2 className="text-xl text-secondary font-bold font-heading">
            Contact Form
          </h2>
          <ContactForm />
        </div>
      </section>

      <section className="py-15 px-5">
        <div className="container-content flex flex-col mx-auto gap-5 items-center max-w-4xl">
          <h2 className="text-xl text-secondary font-bold font-heading">
            Find Me Around The Web
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-5">
            {Object.values(platforms).map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                className="flex flex-row items-center justify-start p-5 border border-foreground rounded-2xl gap-2 bg-background"
              >
                <platform.icon className="text-primary"></platform.icon>
                <p className="text-secondary font-bold">{platform.name}</p>
              </a>
            ))}
            <a
              key="Email"
              href={`mailto:${contactInfo.email}`}
              className="flex flex-row items-center justify-start p-5 border border-foreground rounded-2xl gap-2 bg-background"
            >
              <Mail className="text-primary" />
              <p className="text-secondary font-bold">Email</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
