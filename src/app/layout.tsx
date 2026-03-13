import type { Metadata } from "next";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "filacraft — Premium FilamentPHP Plugins",
    template: "%s | filacraft",
  },
  description:
    "Supercharge your Filament admin panel with powerful, ready-to-use plugins. Theme presets, color palettes, fonts, and more.",
  keywords: [
    "FilamentPHP",
    "Filament plugins",
    "Laravel",
    "admin panel",
    "theme",
    "customization",
    "filacraft",
  ],
  authors: [{ name: "filacraft" }],
  openGraph: {
    title: "filacraft — Premium FilamentPHP Plugins",
    description:
      "Supercharge your Filament admin panel with powerful, ready-to-use plugins.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "filacraft — Premium FilamentPHP Plugins",
    description:
      "Supercharge your Filament admin panel with powerful, ready-to-use plugins.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          geistSans.variable,
          geistMono.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
