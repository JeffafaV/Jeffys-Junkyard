import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ServiceCardProps = {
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
      <h2 className="text-xl text-secondary font-heading font-bold">{title}</h2>
      <h3 className="text-pretty">{detail}</h3>
      {/* link tag */}
      <Link href={href} className="text-primary flex flex-row">
        {button} <ArrowRight />
      </Link>
    </article>
  );
}
