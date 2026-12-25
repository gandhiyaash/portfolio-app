import type { Metadata } from "next";
import { Inter, Syne, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://buildwithyash.vercel.app"),
  title: "Yash Gandhi | Full-Stack Product Engineer",
  description: "I build web and mobile products end to end with React, React Native and Spring Boot.",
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
    <html lang="en" className="dark">
      <head>
        {/* Only the icons in icon_names are loaded. Add new ones there, in alphabetical order. */}
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&icon_names=account_tree,arrow_back,arrow_forward,build_circle,calendar_month,check_circle,developer_board,error,grid_view,open_in_new,rocket_launch,send,sync&display=block" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} ${syne.variable} ${ibmPlexMono.variable} antialiased font-body overflow-x-hidden bg-background text-on-background`}
      >
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
