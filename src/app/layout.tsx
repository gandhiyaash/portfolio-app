import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "@/lib/links";

// Bundled from npm so builds don't depend on downloading fonts from Google.
const overpass = localFont({
  src: [
    { path: "../../node_modules/@fontsource/overpass/files/overpass-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/overpass/files/overpass-latin-700-normal.woff2", weight: "700" },
    { path: "../../node_modules/@fontsource/overpass/files/overpass-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--ff-overpass",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Yash Gandhi | Product Engineer, Backend Systems",
  description: "Product engineer specialising in backend systems. I build web and mobile products and the systems behind them.",
  authors: [{ name: "Yash Gandhi" }],
  openGraph: { siteName: "Yash Gandhi", type: "website" },
  twitter: { card: "summary_large_image", creator: "@__yashgandhi__" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={overpass.variable}>
      <body className="ground-paper antialiased">
        <a href="#main" className="ground-ink fixed left-4 top-3 z-[70] -translate-y-24 rounded-lg px-5 py-3 font-bold focus:translate-y-0">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
