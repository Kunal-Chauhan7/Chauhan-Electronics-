import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppIcon } from "@/components/icons";
import { Effects } from "@/components/Effects";
import { revealBootScript } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import { homeDescription, homeTitle, localBusinessSchema, pageMetadata, websiteSchema } from "@/lib/seo";
import { business, siteUrl, whatsappLink } from "@/lib/site";
import "./globals.css";

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Plus_Jakarta_Sans({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: business.name,
  title: { default: homeTitle, template: `%s | ${business.name}` },
  // Defaults for every page; each page adds its own canonical URL via pageMetadata().
  ...pageMetadata({ description: homeDescription }),
  keywords: [
    "Chauhan Electronics",
    "battery shop in Loharu",
    "Exide battery dealer Loharu",
    "Exide battery Bhiwani",
    "Tata Green battery dealer",
    "inverter battery Loharu",
    "Microtek inverter dealer Bhiwani",
    "car battery Loharu",
    "bike battery Loharu",
    "online UPS Bhiwani",
    "servo voltage stabilizer Haryana",
    "solar panel Loharu",
    "solar water heater Bhiwani",
    "चौहान इलेक्ट्रॉनिक्स",
  ],
  authors: [{ name: business.name, url: siteUrl }],
  creator: business.name,
  publisher: business.name,
  category: "Electronics & Batteries",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true, email: true, address: true },
  // Paste the code from Google Search Console here to verify ownership:
  // verification: { google: "XXXXXXXX" },
};

export const viewport: Viewport = {
  themeColor: "#ea6a2b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the boot script adds a class to <html> before React hydrates.
    <html lang="en-IN" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
        <JsonLd data={[localBusinessSchema(), websiteSchema()]} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <div className="scroll-progress" aria-hidden />
        <Effects />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group fixed right-5 bottom-5 z-50 flex items-center gap-3"
        >
          <span className="pointer-events-none translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100">
            Chat with us
          </span>
          <span className="pulse-ring flex size-14 items-center justify-center rounded-full bg-[#25d366] [--ring:#25d366] shadow-lg shadow-black/20 transition group-hover:scale-110">
            <WhatsAppIcon className="size-7 text-white" />
          </span>
        </a>
      </body>
    </html>
  );
}
