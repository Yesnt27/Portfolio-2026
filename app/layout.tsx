import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import DitherBackground from "@/components/DitherBackground";
import BlendCursor from "@/components/site/BlendCursor";
import SiteFooter from "@/components/site/SiteFooter";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

/* Pixel UI face: nav, labels, captions, footer. SIL OFL (fonts/DepartureMono-LICENSE.txt). */
const departure = localFont({
  src: "../fonts/DepartureMono-Regular.woff2",
  weight: "400",
  variable: "--font-departure",
  display: "swap",
});

/* Display serif for headings. NOTE: these are the Zetafonts *trial* files. */
const bogart = localFont({
  src: [
    { path: "../fonts/Bogart-Regular-Trial.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Bogart-Medium-Trial.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-bogart",
  display: "swap",
});

/* Body copy. */
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/* Used for a few Figma call-outs ("View the pitch video →", player subtitle). */
const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Variable.ttf", weight: "300 900", style: "normal" },
    { path: "../fonts/Satoshi-VariableItalic.ttf", weight: "300 900", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: false,
});

/* Home title and intro. Fontshare files exactly as supplied: the ITF Free Font
   License (fonts/CabinetGrotesk-LICENSE.txt) allows self-hosting but not
   subsetting or converting them. */
const cabinet = localFont({
  src: [
    { path: "../fonts/CabinetGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/CabinetGrotesk-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cabinet",
  display: "swap",
});

const siteTitle = "Kenny Nguyen | Visual & Product Designer";
const siteDescription =
  "Visual and product designer based in Vancouver, BC, designing interactions with an emphasis on creative storytelling.";

/*
  Link previews (X, iMessage, Slack, LinkedIn...). Crawlers read these tags to
  draw the card. metadataBase turns "/og.png" into an absolute https:// URL,
  which crawlers require. public/og.png is a 1200x630 capture of the dark hero.
  No child page sets its own openGraph/twitter, so every route inherits this.
*/
export const metadata: Metadata = {
  metadataBase: new URL("https://kennynguyen27.ca"),
  title: {
    default: siteTitle,
    template: "%s | Kenny Nguyen",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Kenny Nguyen",
    title: "Kenny Nguyen Portfolio",
    description: siteDescription,
    locale: "en_CA",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kenny Nguyen's portfolio: Designing interactions with emphasis on creative storytelling",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenny Nguyen Portfolio",
    description: siteDescription,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#161616",
};

/*
  Dark is the default (data-theme on <html> below). This applies a saved theme
  before first paint, so visitors who chose light never see a dark flash.
*/
const themeScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")d.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${departure.variable} ${bogart.variable} ${geistMono.variable} ${satoshi.variable} ${cabinet.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <DitherBackground />
        {children}
        <SiteFooter />
        <ScrollReveal />
        {/* Last in <body> so it blends over everything. */}
        <BlendCursor />
      </body>
    </html>
  );
}
