import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://northline-construction-website.vercel.app"),
  title: {
    default: "Northline Build Co. — Made to feel like it belongs.",
    template: "%s | Northline Build Co.",
  },
  description:
    "An independent residential construction website concept exploring considered homes, thoughtful renovations, and a clear building process.",
  openGraph: {
    title: "Northline Build Co. — Residential Construction Website Concept",
    description:
      "An independent residential construction website concept by HK Labs. Fictional brand and illustrative project content.",
    url: "https://northline-construction-website.vercel.app/",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northline Build Co. — Website Concept",
    description: "An independent construction website concept by HK Labs.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
