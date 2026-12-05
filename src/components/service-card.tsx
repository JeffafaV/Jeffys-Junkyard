import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ServiceCardProps = {
  title: string;
  detail: string;
  button: string;
  href: string;
};

export default function ServiceCard({
  title,
  detail,
  button,
  href,
}: ServiceCardProps) {
  return (
    <article className="flex flex-col gap-5 border border-foreground rounded-2xl p-5 justify-between w-full bg-background">
      <h3 className="text-xl text-secondary font-heading font-bold">{title}</h3>
      <p className="text-pretty">{detail}</p>
      {/* link tag */}
      <Link href={href} className="text-primary flex flex-row">
        {button} <ArrowRight />
      </Link>
    </article>
  );
}
