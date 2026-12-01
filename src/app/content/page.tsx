import type { Metadata } from "next";
import { MonitorPlay, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Watch Our Videos",
};

export default function Content() {
  return (
    <div className="flex flex-col">
      <section className="py-15 px-5 border-b border-foreground/30">
        <div className="container-content flex flex-col mx-auto gap-5 items-start">
          <h2 className="text-primary font-bold text-base">VIDEOS & POSTS</h2>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            Watch The Latest
          </h1>
          <h3 className="text-pretty max-w-2xl">
            Card openings, mail days, collection tours, and behind-the-scenes
            content. My newest YouTube uploads are pulled in live, with
            Instagram highlights below. Check out the latest videos from our
            YouTube channel and catch up on highlights from Instagram.
          </h3>

          <div className="flex flex-row gap-2">
            <a
              href="https://www.youtube.com/@JeffysJunkyard"
              className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
            >
              <MonitorPlay /> YouTube
            </a>
            <a
              href="https://www.instagram.com/jeffys_junkyard/"
              className="flex flex-row gap-2 bg-primary border border-primary rounded-2xl px-3 py-1 items-center text-primary-foreground"
            >
              <Camera /> Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
