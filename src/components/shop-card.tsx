import type { LucideIcon } from "lucide-react";

export type ShopCardProps = {
  title: string;
  detail: string;
  icon: LucideIcon;
};

export default function ShopCard({ title, detail, icon: Icon }: ShopCardProps) {
  return (
    <article className="flex flex-col gap-5 border border-foreground rounded-2xl p-5 w-full bg-background">
      <Icon className="text-primary" />
      <h3 className="text-xl text-secondary font-heading font-bold">{title}</h3>
      <p className="">{detail}</p>
    </article>
  );
}
