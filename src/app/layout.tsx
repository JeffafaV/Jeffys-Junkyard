import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Analytics } from "@vercel/analytics/next";
import "./reset.css";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  fallback: [],
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  fallback: [],
});

export const metadata: Metadata = {
  title: {
    default: "Jeffy's Junkyard",
    template: "%s | Jeffy's Junkyard",
  },
  description: "Buy, sell, and watch trading cards at Jeffy's Junkyard.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fredoka.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-none">{children}</main>
        <Analytics />
        <Footer />
      </body>
    </html>
  );
}
