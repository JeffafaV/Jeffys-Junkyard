import type { LucideIcon } from "lucide-react";

export type HowCardProps = {
  step: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

export default function HowToSellCard({
  step,
  title,
  detail,
  icon: Icon,
}: HowCardProps) {
  return (
    <article className="flex flex-col gap-5 border border-foreground rounded-2xl p-5 bg-background w-[100%]">
      <div className="flex flex-row justify-between items-center">
        <p className="text-xl text-primary font-bold bg-primary-accent/30 px-3 py-1 rounded-xl">
          {step}
        </p>
        <Icon className="text-primary" size={24} />
      </div>

      <h4 className="text-xl text-secondary font-heading font-bold">{title}</h4>
      <h3 className="text-pretty">{detail}</h3>
    </article>
  );
}
