"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { contactInfo } from "@/data/contact/contact";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(`Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    setSubmittedName(form.name);
  }
  return (
    <div className="w-full flex flex-col mx-auto gap-5 items-center">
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

      {submittedName !== null && (
        <p className="self-start">
          Thanks, {submittedName || "friend"}. Your email app should be opening,
          if not, reach me at:{" "}
          <a className="text-primary" href={`mailto:${contactInfo.email}`}>
            {contactInfo.email}
          </a>
        </p>
      )}
    </div>
  );
}
