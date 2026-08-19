import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lunivarstudios.com"),
  title: "Lunivar Studios | Creating Original Worlds. Inspiring New Universes.",
  description:
    "Lunivar Studios is an independent entertainment studio creating original stories, unforgettable characters, cinematic experiences and future franchises.",
  icons: {
    icon: "/logo-square.png",
    shortcut: "/logo-square.png",
    apple: "/logo-square.png",
  },
  openGraph: {
    title: "Lunivar Studios | Original Cinematic Worlds & Universes",
    description:
      "Lunivar Studios is an independent entertainment studio creating original stories, unforgettable characters, cinematic experiences and future franchises.",
    url: "https://lunivarstudios.com",
    siteName: "Lunivar Studios",
    images: [
      {
        url: "/logo-square.png",
        width: 800,
        height: 800,
        alt: "Lunivar Studios Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lunivar Studios",
    description:
      "Independent entertainment studio creating original stories, characters, and cinematic franchises.",
    images: ["/logo-square.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="bg-[#05070B] text-silver-warm min-h-screen flex flex-col antialiased selection:bg-gold/30 selection:text-white">
        <Starfield />
        <Header />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
