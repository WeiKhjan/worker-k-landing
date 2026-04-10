import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://workerk.aitomate.it.com"),
  title: "Worker K — Your AI Workforce",
  description:
    "One agent, many roles. Office automation skills for Claude Code. Excel, Word, PDF, research, bank reconciliation, and more — built for accounting and professional service firms.",
  openGraph: {
    title: "Worker K — Your AI Workforce",
    description:
      "Office automation skills for Claude Code. Built for accounting and professional service firms.",
    url: "https://workerk.aitomate.it.com",
    siteName: "Worker K",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Worker K" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Worker K — Your AI Workforce",
    description:
      "Office automation skills for Claude Code.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${pressStart.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0e27] font-sans text-white">
        {children}
      </body>
    </html>
  );
}
