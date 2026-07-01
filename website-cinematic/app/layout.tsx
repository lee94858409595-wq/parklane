import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Grain from "@/components/Grain";
import Nav from "@/components/Nav";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.token} — Built to be permanent.`, template: `%s — ${site.token}` },
  description: "A luxury technology experience. ParkLane Token brings architecture, ownership, and the Stellar network into one address.",
  openGraph: { title: `${site.token}`, description: "Built to be permanent.", url: site.url, siteName: site.token, images: ["/assets/og.jpg"], type: "website" },
  twitter: { card: "summary_large_image", title: site.token, description: "Built to be permanent.", images: ["/assets/og.jpg"] },
  icons: { icon: "/assets/parklane-coin.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a href="#architecture" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian">Skip to content</a>
        <Grain />
        <SmoothScroll>
          <Nav />
          {children}
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
