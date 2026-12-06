import type { Metadata } from "next";
import { platforms } from "@/data/platforms/platforms";

export const metadata: Metadata = {
  title: "Watch Our Videos",
};

export default function Content() {
  const { youtube, instagram } = platforms;

  return (
    <div className="flex flex-col">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <p className="text-primary text-base">
            <strong className="font-bold">VIDEOS & POSTS</strong>
          </p>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            Watch The Latest
          </h1>
          <p className="max-w-2xl">
            Card openings, mail days, collection tours, and behind-the-scenes
            content. My newest YouTube uploads are pulled in live, with
            Instagram highlights below. Check out the latest videos from our
            YouTube channel and catch up on highlights from Instagram.
          </p>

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
