"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export type FaqCardProps = {
  question: string;
  answer: string;
};

export default function FaqCard({ question, answer }: FaqCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <article className="flex flex-col gap-3 w-[100%] py-5">
      <button
        className="flex flex-row justify-between gap-5 cursor-pointer items-start"
        onClick={() => setOpen((prev) => !prev)}
      >
        <p className="text-pretty text-lg text-start text-secondary">
          {question}
        </p>
        <Plus
          className={`shrink-0 transition-transform duration- ease-in-out ${open ? "rotate-45" : "rotate-0"}`}
        />
      </button>

      {open && <p>{answer}</p>}
    </article>
  );
}
