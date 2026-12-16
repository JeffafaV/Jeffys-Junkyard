import { Check } from "lucide-react";

export type WhySellProps = {
  title: string;
  detail: string;
};

export default function WhySellCard({ title, detail }: WhySellProps) {
  return (
    <article className="flex flex-row gap-5 items-start border rounded-2xl bg-background p-3">
      <div className="shrink-0 p-2 bg-primary-accent/30 rounded-2xl">
        <Check size={24} className="text-primary" strokeWidth={2.5} />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl text-secondary font-heading font-bold">
          {title}
        </h3>
        <p className="">{detail}</p>
      </div>
    </article>
  );
}
