import type { Metadata } from "next";
import { platforms } from "@/data/shared/platforms";
import PageIntro from "@/components/page-intro";
import { introData } from "@/data/page/content";

export const metadata: Metadata = {
  title: "Watch Our Videos",
};

export default function Content() {
  const { youtube, instagram } = platforms;

  return (
    <div className="flex flex-col">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <PageIntro {...introData} />

          <div className="flex flex-row gap-2">
            <a
              href={youtube.href}
              className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
            >
              <youtube.icon /> {youtube.name}
            </a>
            <a
              href={instagram.href}
              className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
            >
              <instagram.icon /> {instagram.name}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
