import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import { introSkipScript } from "@/lib/intro";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const sans = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TEMPO — La commande à table, sans la course",
  description:
    "Vos clients commandent depuis leur téléphone en scannant un QR code, vos serveurs gardent la main, votre cuisine reçoit des bons clairs. Mise en place en une semaine.",
  openGraph: {
    title: "TEMPO — La commande à table, sans la course",
    description:
      "Vos clients commandent quand ils veulent, vos serveurs gardent la main, votre cuisine reçoit des bons clairs.",
    locale: "fr_FR",
    type: "website",
  },
  // Empêche Safari (iPhone) de transformer le numéro en lien et de modifier la page.
  formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introSkipScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
