import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, VT323, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./retro.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin", "cyrillic"], weight: ["500", "600", "700"] });
const sans = Inter({ variable: "--font-sans", subsets: ["latin", "cyrillic"] });
const pixel = VT323({ variable: "--font-pixel", subsets: ["latin"], weight: "400" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://old-software-museum.vercel.app"),
  title: { default: "The Museum of Old Software & Websites", template: "%s · Museum of Old Software" },
  description: "Walk through halls of classic software, operating systems and websites, from the Apple II to early YouTube. See them, read why they mattered, and try them again.",
  openGraph: { title: "The Museum of Old Software & Websites", description: "Walk through halls of classic software and websites, and try them again.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable + " " + sans.variable + " " + pixel.variable + " " + mono.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

