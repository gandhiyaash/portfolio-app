import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Bundled from npm so builds don't depend on downloading fonts from Google.
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--ff-inter",
  display: "swap",
});
const syne = localFont({
  src: "../../node_modules/@fontsource-variable/syne/files/syne-latin-wght-normal.woff2",
  weight: "400 800",
  variable: "--ff-syne",
  display: "swap",
});
const ibmPlexMono = localFont({
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--ff-plex-mono",
  display: "swap",
});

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
