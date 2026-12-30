import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const title = "Abdullahi Yunus | Software and Security Engineer";
const description =
  "Personal portfolio of Abdullahi Yunus - Software and Security Engineer";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "software engineer",
    "full stack developer",
    "web developer",
    "open source",
    "portfolio",
  ],
  authors: [{ name: "Abdullahi Yunus" }],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "abdulkbk.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jetbrainsMono.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
