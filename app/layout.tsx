import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans_Arabic,
  Instrument_Sans,
  Instrument_Serif,
  Newsreader,
  Syne,
} from "next/font/google";
import { fontFaceCss } from "@/lib/paths";
import { OdooLiveChat } from "@/components/chat/OdooLiveChat";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://soddeveloper.github.io/sodinfotech-ae-concepts/",
  ),
  title: "SOD Infotech UAE — homepage concepts",
  description:
    "Homepage directions for sodinfotech.ae: Desert Futurism (plus Night Copper and Dawn Dune), Digital Core, and Kinetic Minimal. SOD Raqam, Expert Medico, SOD EduPlus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${newsreader.variable} ${instrumentSerif.variable} ${instrumentSans.variable} ${ibmMono.variable} ${ibmArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss() }} />
        {children}
        <OdooLiveChat />
      </body>
    </html>
  );
}
