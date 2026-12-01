"use client";

import { useState } from "react";
import { MonitorPlay, Camera, Store, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SocialsCardProps = {
  icon: LucideIcon;
  label: string;
  href: string;
};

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

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const [name, setName] = useState(form.name);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(`Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:jeffyv301@gmail.com?subject=${subject}&body=${body}`;
    setName(form.name);
    setForm({ name: "", email: "", message: "" });
    setSent(true);
  }

  return (
    <div className="flex flex-col">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <h2 className="text-primary font-bold text-base">CONTACT</h2>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            Let's Talk Cards
          </h1>
          <h3 className="text-pretty max-w-2xl">
            Have a question about the selling process, or interested in working
            together? Feel free to reach out through our Instagram or email!
          </h3>
        </div>
      </section>

      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-center max-w-4xl">
          <p className="text-xl text-secondary font-bold font-heading">
            Contact Form
          </p>
          <form
            className="flex flex-col gap-5 w-full items-start border border-foreground rounded-2xl bg-background p-5"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col w-full">
              <label htmlFor="name">Name</label>
              <input
                className="border border-foreground/30 py-1 px-3 rounded-xl"
                id="name"
                placeholder="Your name"
                value={form.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>
            <div className="flex flex-col w-full">
              <label htmlFor="email">Email</label>
              <input
                className="border border-foreground/30 py-1 px-3 rounded-xl"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
            <div className="flex flex-col w-full">
              <label htmlFor="message">Message</label>
              <textarea
                className="border border-foreground/30 py-1 px-3 rounded-xl"
                id="message"
                placeholder="Enter message"
                rows={5}
                value={form.message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
              ></textarea>
            </div>

            <button
              className="w-full self-center flex flex-row justify-center gap-2 border border-primary bg-primary text-primary-foreground py-1 px-3 rounded-xl cursor-pointer"
              type="submit"
            >
              <Mail />
              Send Message
            </button>
          </form>

          {sent && (
            <p className="self-start">
              Thanks, {name || "friend"}. Your email app should be opening, if
              not, reach me at:{" "}
              <a className="text-primary" href={`mailto:jeffyv301@gmail.com`}>
                jeffyv301@gmail.com
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="py-15 px-5">
        <div className="container-content flex flex-col mx-auto gap-5 items-center max-w-4xl">
          <p className="text-xl text-secondary font-bold font-heading">
            Find Me Around The Web
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="flex flex-row items-center justify-start p-5 border border-foreground rounded-2xl gap-2 bg-background"
              >
                <social.icon className="text-primary"></social.icon>
                <p className="text-secondary font-bold">{social.label}</p>
              </a>
            ))}
            <a
              key="Email"
              href={"mailto:jeffyv301@gmail.com"}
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
