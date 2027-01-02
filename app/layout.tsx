import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Noto_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "./components/Navbar";
import MotionProvider from "./components/motion/MotionProvider";
import { Analytics } from '@vercel/analytics/next';

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayush Khalate",
  description: "Portfolio of Ayush Khalate — Associate Engineer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        notoSans.variable,
        instrumentSerif.variable
      )}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#e1dcc3]">
        <MotionProvider>
          <Navbar />
          {children}
        </MotionProvider>
        <Analytics />
      </body>

    </html>
  );
}
